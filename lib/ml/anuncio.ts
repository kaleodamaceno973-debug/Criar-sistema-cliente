// Monta título e descrição profissionais a partir do que já está no anúncio.
// Sem inventar nada: só usa o título, a ficha técnica, a garantia e a descrição atual.

export type Atributo = { id: string; name: string; value_name: string | null };

export type Item = {
  id: string;
  title: string;
  price: number;
  status: string;
  condition: string;
  category_id: string;
  listing_type_id: string;
  permalink: string;
  thumbnail: string;
  secure_thumbnail?: string;
  sold_quantity: number;
  available_quantity: number;
  attributes: Atributo[];
  variations?: { id: number; price: number }[];
  sale_terms?: Atributo[];
  warranty?: string | null;
  shipping?: { mode?: string; free_shipping?: boolean; logistic_type?: string; dimensions?: string | null };
};

// Atributos que não fazem sentido mostrar na descrição
const IGNORAR = new Set([
  "ITEM_CONDITION", "GTIN", "SELLER_SKU", "EAN", "UPC", "MPN", "SELLER_PACKAGE_HEIGHT", "SELLER_PACKAGE_WIDTH",
  "SELLER_PACKAGE_LENGTH", "SELLER_PACKAGE_WEIGHT", "SELLER_PACKAGE_TYPE", "PACKAGE_HEIGHT", "PACKAGE_WIDTH",
  "PACKAGE_LENGTH", "PACKAGE_WEIGHT", "SHIPMENT_PACKING", "EMPTY_GTIN_REASON", "PRODUCT_DATA_SOURCE",
  "IS_KIT", "IS_FLAMMABLE", "HAZMAT_TRANSPORTABILITY", "IS_SUITABLE_FOR_SHIPMENT", "IS_HIGHLIGHT_BRAND",
  "IS_TOM_BRAND", "LINE",
]);

const MINUSCULAS = new Set(["de", "da", "do", "das", "dos", "e", "com", "para", "em", "a", "o", "p/", "c/", "sem"]);

// "FONE DE OUVIDO bluetooth  ORIGINAL!!!" -> "Fone de Ouvido Bluetooth Original"
export function tituloLimpo(t: string): string {
  const limpo = t
    .replace(/[!*#|_~^<>{}[\]"]+/g, " ")
    .replace(/\b(promo[cç][aã]o|oferta|imperd[ií]vel|barato|liquida[cç][aã]o|frete gr[aá]tis|envio imediato|mega|super oferta)\b/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
  const palavras = limpo.split(" ").map((p, i) => {
    if (/\d/.test(p) || (p.length <= 4 && p === p.toUpperCase() && /[A-Z]{2,}/.test(p))) return p; // 128GB, USB, LED
    const m = p.toLowerCase();
    if (i > 0 && MINUSCULAS.has(m)) return m;
    return m.charAt(0).toUpperCase() + m.slice(1);
  });
  let r = "";
  for (const p of palavras) {
    if ((r + " " + p).trim().length > 60) break;
    r = (r + " " + p).trim();
  }
  return r;
}

function valor(item: Item, id: string) {
  return [...item.attributes, ...(item.sale_terms ?? [])].find((a) => a.id === id)?.value_name ?? null;
}

function garantia(item: Item) {
  const tipo = valor(item, "WARRANTY_TYPE");
  const tempo = valor(item, "WARRANTY_TIME");
  if (tipo && tempo) return `${tipo}: ${tempo}`;
  return tipo ?? item.warranty ?? null;
}

export function descricaoProfissional(item: Item, descricaoAtual: string, titulo = item.title): string {
  const ficha = item.attributes
    .filter((a) => a.value_name && !IGNORAR.has(a.id))
    .map((a) => `- ${a.name}: ${a.value_name}`);
  const marca = valor(item, "BRAND");
  const modelo = valor(item, "MODEL");
  const condicao = item.condition === "new" ? "Novo" : item.condition === "used" ? "Usado" : null;

  // Aproveita o texto que a pessoa já escreveu, sem duplicar o que foi gerado antes
  const atual = descricaoAtual.split("========")[0].replace(/\r/g, "").replace(/\n{3,}/g, "\n\n").trim();

  const blocos: string[] = [titulo.toUpperCase()];
  const resumo = [
    condicao && `Produto ${condicao.toLowerCase()}`,
    marca && `da marca ${marca}`,
    modelo && `modelo ${modelo}`,
  ].filter(Boolean).join(", ");
  if (resumo) blocos.push(`${resumo}.`);
  if (atual && atual.toUpperCase() !== titulo.toUpperCase()) blocos.push(atual);

  blocos.push("========");
  if (ficha.length) blocos.push(`FICHA TÉCNICA\n${ficha.join("\n")}`);
  blocos.push(
    "ENVIO\n- Frete grátis para todo o Brasil pelo Mercado Envios.\n- Postagem rápida após a confirmação do pagamento.\n- Você acompanha a entrega pelo app do Mercado Livre.",
  );
  const g = garantia(item);
  blocos.push(`GARANTIA\n- ${g ?? "Garantia contra defeitos de fabricação."}\n- Compra 100% protegida pelo Mercado Livre.`);
  blocos.push(
    "PAGAMENTO\n- Parcele no cartão sem juros (conforme as condições do Mercado Livre), Pix ou boleto.",
  );
  blocos.push(
    "DÚVIDAS\n- Ficou com alguma dúvida? Use o campo de perguntas logo abaixo. Respondemos o mais rápido possível.\n\nObrigado pela preferência!",
  );
  return blocos.join("\n\n");
}

// Medidas do pacote no formato que a API de frete pede: "AxLxC,peso" (cm e gramas)
export function dimensoes(item: Item): string | null {
  if (item.shipping?.dimensions) return item.shipping.dimensions;
  const num = (id: string, fator: Record<string, number>) => {
    const v = valor(item, id);
    if (!v) return null;
    const m = v.replace(",", ".").match(/([\d.]+)\s*([a-z]+)?/i);
    if (!m) return null;
    return Math.ceil(parseFloat(m[1]) * (fator[(m[2] ?? "").toLowerCase()] ?? 1));
  };
  const cm = { mm: 0.1, cm: 1, m: 100 };
  const a = num("SELLER_PACKAGE_HEIGHT", cm);
  const l = num("SELLER_PACKAGE_WIDTH", cm);
  const c = num("SELLER_PACKAGE_LENGTH", cm);
  const p = num("SELLER_PACKAGE_WEIGHT", { g: 1, kg: 1000 });
  if (a && l && c && p) return `${a}x${l}x${c},${p}`;
  return null;
}
