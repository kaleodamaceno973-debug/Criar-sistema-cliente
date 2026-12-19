import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteDemo from "./SiteDemo";
import { PAISES, type CodigoPais } from "@/lib/locais";
import type { DadosDemo } from "@/lib/demo";

// Site demo com os dados dentro do link (para contatos sem ID do Google,
// como os de CSV antigos): /demo?d=<dados>&n=nicho&m=seu-nome&p=BR

type Props = { searchParams: Promise<Record<string, string | undefined>> };

const texto = (v: unknown, max: number) => (typeof v === "string" ? v.slice(0, max) : "");

function ler(q: Record<string, string | undefined>): DadosDemo | null {
  try {
    const j = JSON.parse(Buffer.from(q.d ?? "", "base64url").toString("utf8"));
    const pais = (q.p && q.p in PAISES ? q.p : "BR") as CodigoPais;
    const wpp = texto(j.whatsapp, 20).replace(/\D/g, "");
    const insta = texto(j.instagram, 200);
    const mapa = texto(j.mapa, 300);
    return {
      nome: texto(j.nome, 120),
      nicho: texto(q.n, 60),
      cidade: texto(j.cidade, 80),
      whatsapp: wpp || null,
      instagram: /^https:\/\/(www\.)?instagram\.com\//.test(insta) ? insta : null,
      nota: typeof j.nota === "number" ? j.nota : null,
      avaliacoes: typeof j.avaliacoes === "number" ? j.avaliacoes : 0,
      endereco: texto(j.endereco, 200),
      mapa: /^https:\/\/(maps\.google\.com|www\.google\.com\/maps|maps\.app\.goo\.gl)/.test(mapa) ? mapa : "",
      pais,
      meuNome: texto(q.m, 40),
    };
  } catch {
    return null;
  }
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  return { title: ler(await searchParams)?.nome || "Site", robots: { index: false, follow: false } };
}

export default async function Pagina({ searchParams }: Props) {
  const d = ler(await searchParams);
  if (!d || !d.nome) notFound();
  return <SiteDemo d={d} />;
}
