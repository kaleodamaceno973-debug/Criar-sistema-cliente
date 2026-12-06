// Regras que decidem se uma empresa é um lead:
// sem site próprio + com WhatsApp + com Instagram.

export type Lead = {
  id: string;
  nome: string;
  endereco: string;
  categoria: string;
  telefone: string;
  whatsapp: string | null; // número no formato 55DDNNNNNNNNN
  instagram: string | null; // link do perfil, quando o Google informa
  linkSite: string | null; // o que a empresa colocou como "site" no Google
  nota: number | null;
  avaliacoes: number;
  mapa: string;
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

// Celular no Brasil: DDD + 9 dígitos começando com 9. Quase todo celular
// comercial tem WhatsApp. Links wa.me também contam.
export function extrairWhatsapp(
  telefone: string | undefined | null,
  url: string | undefined | null
): string | null {
  if (url) {
    const m = url.match(/(?:wa\.me\/|phone=)(\d{10,13})/);
    if (m) return m[1].startsWith("55") ? m[1] : "55" + m[1];
  }
  if (!telefone) return null;
  let d = telefone.replace(/\D/g, "");
  if (d.startsWith("55") && d.length >= 12) d = d.slice(2);
  if (d.startsWith("0")) d = d.slice(1);
  if (d.length === 11 && d[2] === "9") return "55" + d;
  return null;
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
export function avaliarLugar(p: LugarGoogle): Lead | null {
  if (p.businessStatus && p.businessStatus !== "OPERATIONAL") return null;
  if (temSiteProprio(p.websiteUri)) return null;
  const telefone = p.nationalPhoneNumber || p.internationalPhoneNumber || "";
  const whatsapp = extrairWhatsapp(telefone, p.websiteUri);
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
  };
}
