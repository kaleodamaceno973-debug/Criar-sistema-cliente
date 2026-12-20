import { ml, respostaDeErro, usuarioId } from "@/lib/ml/api";
import type { Item } from "@/lib/ml/anuncio";

const CAMPOS = "id,title,price,status,listing_type_id,permalink,thumbnail,secure_thumbnail,sold_quantity,available_quantity,shipping";

// Lista os anúncios ativos e pausados da conta conectada.
export async function GET() {
  try {
    const uid = await usuarioId();
    const ids: string[] = [];
    for (const status of ["active", "paused"]) {
      for (let offset = 0; offset < 1000; offset += 100) {
        const r = await ml<{ results: string[]; paging: { total: number } }>(
          `/users/${uid}/items/search?status=${status}&limit=100&offset=${offset}`,
        );
        ids.push(...r.results);
        if (offset + 100 >= r.paging.total) break;
      }
    }
    const itens: Partial<Item>[] = [];
    for (let i = 0; i < ids.length; i += 20) {
      const lote = await ml<{ code: number; body: Item }[]>(`/items?ids=${ids.slice(i, i + 20).join(",")}&attributes=${CAMPOS}`);
      for (const x of lote) if (x.code === 200) itens.push(x.body);
    }
    const eu = await ml<{ nickname: string }>(`/users/${uid}`);
    return Response.json({ conta: eu.nickname, itens });
  } catch (e) {
    return respostaDeErro(e);
  }
}
