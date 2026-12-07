import { NextResponse } from "next/server";
import { avaliarLugar, type Lead, type LugarGoogle } from "@/lib/filtro";
import { PAISES, type CodigoPais } from "@/lib/locais";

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
  "nextPageToken",
].join(",");

// Busca "<nicho> em <local>" no Google (até 3 páginas = 60 empresas)
// e devolve só as que passam no filtro.
export async function POST(req: Request) {
  const chave = process.env.GOOGLE_PLACES_API_KEY;
  if (!chave) {
    return NextResponse.json(
      { erro: "Falta configurar a variável GOOGLE_PLACES_API_KEY no servidor." },
      { status: 500 }
    );
  }

  const { nicho, local, pais: codigo } = (await req.json()) as {
    nicho?: string;
    local?: string;
    pais?: CodigoPais;
  };
  const pais = PAISES[codigo ?? "BR"] ?? PAISES.BR;
  if (!nicho?.trim() || !local?.trim()) {
    return NextResponse.json({ erro: "Informe o nicho e o local." }, { status: 400 });
  }

  const leads: Lead[] = [];
  let analisadas = 0;
  let pageToken: string | undefined;

  for (let pagina = 0; pagina < 3; pagina++) {
    const resp = await fetch("https://places.googleapis.com/v1/places:searchText", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": chave,
        "X-Goog-FieldMask": CAMPOS,
      },
      body: JSON.stringify({
        textQuery: `${nicho.trim()} em ${local.trim()}`,
        languageCode: pais.idioma,
        regionCode: pais.codigo,
        pageSize: 20,
        ...(pageToken ? { pageToken } : {}),
      }),
    });

    if (!resp.ok) {
      const detalhe = await resp.text();
      return NextResponse.json(
        { erro: `Erro da Google Places API (${resp.status}): ${detalhe.slice(0, 300)}` },
        { status: 502 }
      );
    }

    const dados = (await resp.json()) as { places?: LugarGoogle[]; nextPageToken?: string };
    for (const lugar of dados.places ?? []) {
      analisadas++;
      const lead = avaliarLugar(lugar, pais.codigo);
      if (lead) {
        // Sem cidade no endereço: usa o local pesquisado
        if (!lead.cidade) lead.cidade = local.split(",")[0].replace(/^(estado|distrito) de /, "").trim();
        leads.push(lead);
      }
    }
    pageToken = dados.nextPageToken;
    if (!pageToken) break;
  }

  return NextResponse.json({ leads, analisadas });
}
