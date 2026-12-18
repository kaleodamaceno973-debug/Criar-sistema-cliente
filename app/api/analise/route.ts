import { NextResponse } from "next/server";
import { avaliarLugar, type LugarGoogle } from "@/lib/filtro";
import { PAISES, type CodigoPais } from "@/lib/locais";

// Rota TEMPORÁRIA de análise (só leitura): busca empresas sem site com WhatsApp
// e devolve também as fotos do Google. Será removida depois da análise.
//   /api/analise?nicho=...&cidade=...&pais=ES
//   /api/analise?foto=places/XXX/photos/YYY   -> link da imagem

const CAMPOS = [
  "places.id",
  "places.displayName",
  "places.formattedAddress",
  "places.nationalPhoneNumber",
  "places.internationalPhoneNumber",
  "places.websiteUri",
  "places.rating",
  "places.userRatingCount",
  "places.googleMapsUri",
  "places.primaryTypeDisplayName",
  "places.businessStatus",
  "places.photos",
  "nextPageToken",
].join(",");

type ComFotos = LugarGoogle & { photos?: { name: string; widthPx?: number; heightPx?: number }[] };

export async function GET(req: Request) {
  const chave = process.env.GOOGLE_PLACES_API_KEY;
  if (!chave) return NextResponse.json({ erro: "sem chave" }, { status: 500 });
  const url = new URL(req.url);

  const foto = url.searchParams.get("foto");
  if (foto) {
    if (!/^places\/[\w-]+\/photos\/[\w-]+$/.test(foto)) return NextResponse.json({ erro: "foto inválida" }, { status: 400 });
    const r = await fetch(
      `https://places.googleapis.com/v1/${foto}/media?maxWidthPx=480&skipHttpRedirect=true&key=${chave}`
    );
    return NextResponse.json(await r.json(), { status: r.status });
  }

  // Detalhe de uma empresa (fotos), quando a busca não traz as fotos
  const detalhe = url.searchParams.get("detalhe");
  if (detalhe) {
    if (!/^[\w-]+$/.test(detalhe)) return NextResponse.json({ erro: "id inválido" }, { status: 400 });
    const r = await fetch(`https://places.googleapis.com/v1/places/${detalhe}`, {
      headers: { "X-Goog-Api-Key": chave, "X-Goog-FieldMask": "id,displayName,photos" },
    });
    const d = await r.json();
    return NextResponse.json(
      { nome: d.displayName?.text, fotos: (d.photos ?? []).map((f: { name: string; widthPx: number; heightPx: number }) => ({ name: f.name, w: f.widthPx, h: f.heightPx })), erro: d.error },
      { status: r.status }
    );
  }

  const nicho = url.searchParams.get("nicho")?.trim();
  const cidade = url.searchParams.get("cidade")?.trim();
  const codigo = (url.searchParams.get("pais") ?? "ES") as CodigoPais;
  const pais = PAISES[codigo] ?? PAISES.ES;
  if (!nicho || !cidade) return NextResponse.json({ erro: "falta nicho ou cidade" }, { status: 400 });

  const empresas: unknown[] = [];
  let analisadas = 0;
  let pageToken: string | undefined;
  for (let pagina = 0; pagina < 3; pagina++) {
    const resp = await fetch("https://places.googleapis.com/v1/places:searchText", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Goog-Api-Key": chave, "X-Goog-FieldMask": CAMPOS },
      body: JSON.stringify({
        textQuery: `${nicho} ${pais.conector} ${pais.buscaCidade(cidade, pais.regioes[0])}`,
        languageCode: pais.idioma,
        regionCode: pais.codigo,
        pageSize: 20,
        ...(pageToken ? { pageToken } : {}),
      }),
    });
    if (!resp.ok) return NextResponse.json({ erro: resp.status, detalhe: (await resp.text()).slice(0, 300) }, { status: 502 });
    const dados = (await resp.json()) as { places?: ComFotos[]; nextPageToken?: string };
    for (const p of dados.places ?? []) {
      analisadas++;
      const lead = avaliarLugar(p, pais.codigo);
      empresas.push({
        id: p.id,
        nome: p.displayName?.text,
        categoria: p.primaryTypeDisplayName?.text,
        cidade: lead?.cidade ?? "",
        endereco: p.formattedAddress,
        telefone: p.nationalPhoneNumber ?? p.internationalPhoneNumber ?? "",
        site: p.websiteUri ?? null,
        lead: !!lead,
        whatsapp: lead?.whatsapp ?? null,
        instagram: lead?.instagram ?? null,
        nota: p.rating ?? null,
        avaliacoes: p.userRatingCount ?? 0,
        fotos: p.photos?.length ?? 0,
        fotoNomes: (p.photos ?? []).slice(0, 3).map((f) => f.name),
        mapa: p.googleMapsUri,
      });
    }
    pageToken = dados.nextPageToken;
    if (!pageToken) break;
  }
  return NextResponse.json({ consulta: `${nicho} — ${cidade}`, analisadas, empresas });
}
