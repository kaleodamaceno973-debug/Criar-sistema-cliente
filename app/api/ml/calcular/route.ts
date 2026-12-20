import { ml, respostaDeErro, usuarioId } from "@/lib/ml/api";
import { descricaoProfissional, dimensoes, tituloLimpo, type Item } from "@/lib/ml/anuncio";
import { calcularPreco, type Entrada } from "@/lib/ml/preco";

// Analisa um anúncio: preço com lucro, título, descrição e o que falta na ficha técnica.
export async function POST(req: Request) {
  try {
    const { id, entrada, freteManual } = (await req.json()) as { id: string; entrada: Entrada; freteManual?: number };
    if (!/^MLB\d+$/.test(id)) return Response.json({ erro: "Anúncio inválido." }, { status: 400 });
    if (!(entrada?.custo > 0)) return Response.json({ erro: "Informe quanto você paga no produto." }, { status: 400 });
    const uid = await usuarioId();
    const item = await ml<Item>(`/items/${id}`);
    const desc = await ml<{ plain_text?: string }>(`/items/${id}/description`).catch(() => ({ plain_text: "" }));
    const atributos = await ml<{ id: string; name: string; tags?: Record<string, boolean> }[]>(
      `/categories/${item.category_id}/attributes`,
    ).catch(() => []);

    const dims = dimensoes(item);
    const conta = await calcularPreco(item, uid, dims, entrada, freteManual ?? 0);
    const preenchidos = new Set(item.attributes.filter((a) => a.value_name).map((a) => a.id));
    const faltando = atributos
      .filter((a) => (a.tags?.required || a.tags?.catalog_required) && !preenchidos.has(a.id))
      .map((a) => a.name);
    const titulo = tituloLimpo(item.title);

    return Response.json({
      item: {
        id: item.id,
        titulo: item.title,
        preco: item.price,
        tipo: item.listing_type_id,
        freteGratis: !!item.shipping?.free_shipping,
        vendidos: item.sold_quantity,
        variacoes: item.variations?.length ?? 0,
        dimensoes: dims,
      },
      conta,
      tituloSugerido: titulo,
      podeMudarTitulo: item.sold_quantity === 0,
      descricaoAtual: desc.plain_text ?? "",
      descricaoSugerida: descricaoProfissional(item, desc.plain_text ?? "", titulo),
      faltando,
    });
  } catch (e) {
    return respostaDeErro(e);
  }
}
