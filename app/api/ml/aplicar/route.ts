import { ml, respostaDeErro } from "@/lib/ml/api";
import type { Item } from "@/lib/ml/anuncio";

type Pedido = { id: string; preco: number; descricao?: string; titulo?: string };

// Aplica tudo no anúncio: Premium, frete grátis, preço, título e descrição.
// Cada passo é feito separado para um erro não impedir os outros.
export async function POST(req: Request) {
  try {
    const p = (await req.json()) as Pedido;
    if (!/^MLB\d+$/.test(p.id)) return Response.json({ erro: "Anúncio inválido." }, { status: 400 });
    if (!(p.preco > 0)) return Response.json({ erro: "Preço inválido." }, { status: 400 });
    const item = await ml<Item>(`/items/${p.id}`);
    const passos: { passo: string; ok: boolean; detalhe?: string }[] = [];
    const fazer = async (passo: string, f: () => Promise<unknown>) => {
      try {
        await f();
        passos.push({ passo, ok: true });
      } catch (e) {
        passos.push({ passo, ok: false, detalhe: e instanceof Error ? e.message : String(e) });
      }
    };
    const put = (caminho: string, corpo: unknown) => ml(caminho, { method: "PUT", body: JSON.stringify(corpo) });

    if (item.listing_type_id !== "gold_pro")
      await fazer("Mudar para Premium", () =>
        ml(`/items/${p.id}/listing_type`, { method: "POST", body: JSON.stringify({ id: "gold_pro" }) }),
      );
    else passos.push({ passo: "Premium", ok: true, detalhe: "já era Premium" });

    await fazer("Preço", () =>
      item.variations?.length
        ? put(`/items/${p.id}`, { variations: item.variations.map((v) => ({ id: v.id, price: p.preco })) })
        : put(`/items/${p.id}`, { price: p.preco }),
    );

    if (!item.shipping?.free_shipping)
      await fazer("Frete grátis", () => put(`/items/${p.id}`, { shipping: { mode: "me2", free_shipping: true } }));
    else passos.push({ passo: "Frete grátis", ok: true, detalhe: "já tinha" });

    if (p.titulo && p.titulo !== item.title) {
      if (item.sold_quantity > 0)
        passos.push({ passo: "Título", ok: false, detalhe: "o Mercado Livre não deixa mudar o título depois da primeira venda" });
      else await fazer("Título", () => put(`/items/${p.id}`, { title: p.titulo }));
    }

    if (p.descricao?.trim())
      await fazer("Descrição", () => put(`/items/${p.id}/description?api_version=2`, { plain_text: p.descricao }));

    return Response.json({ passos });
  } catch (e) {
    return respostaDeErro(e);
  }
}
