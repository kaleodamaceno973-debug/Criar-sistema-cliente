// Regras que decidem se uma empresa é um lead:
// sem site próprio + com WhatsApp + com Instagram.

import type { CodigoPais } from "./locais";

export type Lead = {
  id: string;
  nome: string;
  endereco: string;
  categoria: string;
  telefone: string;
  whatsapp: string | null; // número com código do país, só dígitos
  instagram: string | null; // link do perfil, quando o Google informa
  linkSite: string | null; // o que a empresa colocou como "site" no Google
  nota: number | null;
  avaliacoes: number;
  mapa: string;
  cidade: string;
  pais: CodigoPais;
};

// Domínios que NÃO são um site próprio (rede social, link de bio, WhatsApp).
const NAO_E_SITE = [
  "instagram.com",
  "instagr.am",
  "wa.me",
  "whatsapp.com",
  "facebook.com",
  "fb.com",
  "linktr.ee",
  "linktree.com",
  "beacons.ai",
  "bio.link",
  "tiktok.com",
  "ifood.com.br",
  "goo.gl",
  "g.page",
  "business.site",
  "linkin.bio",
  "taplink.cc",
  "bit.ly",
  "wa.link",
  // páginas de agendamento (comuns em salões e estética)
  "booksy.com",
  "booking.com",
  "airbnb.com",
  "airbnb.pt",
  "airbnb.es",
  "airbnb.co.uk",
  "airbnb.com.br",
  "fresha.com",
  "treatwell.es",
  "treatwell.co.uk",
  "treatwell.pt",
  "treatwell.com",
  "setmore.com",
  "calendly.com",
];

function dominio(url: string): string {
  try {
    return new URL(url).hostname.toLowerCase().replace(/^www\./, "");
  } catch {
    return "";
  }
}

export function temSiteProprio(url: string | undefined | null): boolean {
  if (!url) return false;
  const host = dominio(url);
  if (!host) return false;
  return !NAO_E_SITE.some((d) => host === d || host.endsWith("." + d));
}

export function extrairInstagram(url: string | undefined | null): string | null {
  if (!url) return null;
  const host = dominio(url);
  if (host === "instagram.com" || host.endsWith(".instagram.com") || host === "instagr.am") {
    return url;
  }
  return null;
}

// Celular = quase sempre tem WhatsApp. Links wa.me também contam.
// Brasil: DDD + 9 dígitos começando com 9  -> 55DD9XXXXXXXX
// Portugal: 9 dígitos começando com 91/92/93/96 -> 3519XXXXXXXX
// Espanha: 9 dígitos começando com 6 ou 7 -> 34XXXXXXXXX
export function extrairWhatsapp(
  telefone: string | undefined | null,
  url: string | undefined | null,
  pais: CodigoPais = "BR"
): string | null {
  const ddi = pais === "PT" ? "351" : pais === "ES" ? "34" : pais === "GB" ? "44" : "55";
  if (url) {
    const m = url.match(/(?:wa\.me\/|phone=)\+?(\d{9,13})/);
    if (m) return m[1].startsWith(ddi) ? m[1] : ddi + m[1];
  }
  if (!telefone) return null;
  let d = telefone.replace(/\D/g, "");
  if (d.startsWith("00")) d = d.slice(2);

  if (pais === "GB") {
    // Celular britânico: 07xxx xxxxxx (070 e 076 não são celular)
    if (d.startsWith("44") && d.length === 12) d = d.slice(2);
    if (d.startsWith("0")) d = d.slice(1);
    if (d.length === 10 && /^7[1-57-9]/.test(d)) return "44" + d;
    return null;
  }

  if (pais === "ES") {
    if (d.startsWith("34") && d.length === 11) d = d.slice(2);
    if (d.length === 9 && /^[67]/.test(d)) return "34" + d;
    return null;
  }

  if (pais === "PT") {
    if (d.startsWith("351") && d.length === 12) d = d.slice(3);
    if (d.length === 9 && /^9[1236]/.test(d)) return "351" + d;
    return null;
  }

  if (d.startsWith("55") && d.length >= 12) d = d.slice(2);
  if (d.startsWith("0")) d = d.slice(1);
  if (d.length === 11 && d[2] === "9") return "55" + d;
  return null;
}

// Tira a cidade do endereço do Google.
// Brasil:   "Rua X, 10 - Centro, Campinas - SP, 13010-000, Brasil"
// Portugal: "Rua X 10, 4700-001 Braga, Portugal"
// Espanha:  "Calle X, 10, 46001 Valencia, España"
// Reino Unido: "10 High St, Manchester M1 1AA, UK"
export function cidadeDoEndereco(endereco: string, pais: CodigoPais): string {
  const partes = endereco.split(",").map((p) => p.trim());
  if (pais === "GB") {
    const cp = /\s*[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/;
    const i = partes.findLastIndex((p) => cp.test(p));
    if (i < 0) return "";
    const resto = partes[i].replace(cp, "").trim();
    return resto || (i > 0 ? partes[i - 1] : "");
  }
  if (pais === "ES") {
    const comCp = [...partes].reverse().find((p) => /^\d{5}\s/.test(p));
    return comCp ? comCp.replace(/^\d{5}\s+/, "") : "";
  }
  if (pais === "PT") {
    const comCep = [...partes].reverse().find((p) => /^\d{4}-\d{3}\s/.test(p));
    return comCep ? comCep.replace(/^\d{4}-\d{3}\s+/, "") : "";
  }
  const comUf = [...partes].reverse().find((p) => / - [A-Z]{2}$/.test(p));
  return comUf ? comUf.replace(/ - [A-Z]{2}$/, "") : "";
}

// Formato de um lugar devolvido pela Google Places API (New).
export type LugarGoogle = {
  id: string;
  displayName?: { text?: string };
  formattedAddress?: string;
  nationalPhoneNumber?: string;
  internationalPhoneNumber?: string;
  websiteUri?: string;
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  primaryTypeDisplayName?: { text?: string };
  businessStatus?: string;
};

// Devolve o lead se a empresa não tem site e tem WhatsApp; senão null.
// O Instagram vem preenchido só quando o Google informa o link.
export function avaliarLugar(p: LugarGoogle, pais: CodigoPais = "BR"): Lead | null {
  if (p.businessStatus && p.businessStatus !== "OPERATIONAL") return null;
  if (temSiteProprio(p.websiteUri)) return null;
  const telefone = p.nationalPhoneNumber || p.internationalPhoneNumber || "";
  const whatsapp = extrairWhatsapp(telefone, p.websiteUri, pais);
  if (!whatsapp) return null;
  return {
    id: p.id,
    nome: p.displayName?.text ?? "(sem nome)",
    endereco: p.formattedAddress ?? "",
    categoria: p.primaryTypeDisplayName?.text ?? "",
    telefone,
    whatsapp,
    instagram: extrairInstagram(p.websiteUri),
    linkSite: p.websiteUri ?? null,
    nota: p.rating ?? null,
    avaliacoes: p.userRatingCount ?? 0,
    mapa: p.googleMapsUri ?? "",
    cidade: cidadeDoEndereco(p.formattedAddress ?? "", pais),
    pais,
  };
}
