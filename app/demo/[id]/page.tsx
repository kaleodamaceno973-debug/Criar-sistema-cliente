import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteDemo from "../SiteDemo";
import { cidadeDoEndereco, extrairInstagram, extrairWhatsapp } from "@/lib/filtro";
import { PAISES, type CodigoPais } from "@/lib/locais";
import type { DadosDemo } from "@/lib/demo";

// Site demo pelo ID do Google: /demo/<placeId>?n=nicho&m=seu-nome&p=BR
// Os dados vêm do Google na hora (com cache de 1 dia).

type Props = { params: Promise<{ id: string }>; searchParams: Promise<Record<string, string | undefined>> };

async function carregar(id: string, q: Record<string, string | undefined>): Promise<DadosDemo | null> {
  const chave = process.env.GOOGLE_PLACES_API_KEY;
  if (!chave || !/^[A-Za-z0-9_-]{10,}$/.test(id)) return null;
  const pais = (q.p && q.p in PAISES ? q.p : "BR") as CodigoPais;
  const r = await fetch(`https://places.googleapis.com/v1/places/${id}?languageCode=${PAISES[pais].idioma}`, {
    headers: {
      "X-Goog-Api-Key": chave,
      "X-Goog-FieldMask":
        "displayName,formattedAddress,nationalPhoneNumber,internationalPhoneNumber,rating,userRatingCount,websiteUri,googleMapsUri",
    },
    next: { revalidate: 86400 },
  });
  if (!r.ok) return null;
  const p = await r.json();
  const endereco: string = p.formattedAddress ?? "";
  return {
    nome: p.displayName?.text ?? "",
    nicho: (q.n ?? "").slice(0, 60),
    cidade: cidadeDoEndereco(endereco, pais),
    whatsapp: extrairWhatsapp(p.nationalPhoneNumber || p.internationalPhoneNumber || "", p.websiteUri, pais),
    instagram: extrairInstagram(p.websiteUri),
    nota: p.rating ?? null,
    avaliacoes: p.userRatingCount ?? 0,
    endereco,
    mapa: p.googleMapsUri ?? "",
    pais,
    meuNome: (q.m ?? "").slice(0, 40),
  };
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const d = await carregar((await params).id, await searchParams);
  return { title: d?.nome || "Site", robots: { index: false, follow: false } };
}

export default async function Pagina({ params, searchParams }: Props) {
  const d = await carregar((await params).id, await searchParams);
  if (!d || !d.nome) notFound();
  return <SiteDemo d={d} />;
}
