import { ml } from "./api";

// Calcula o preço de venda no anúncio Premium com frete grátis para chegar no lucro desejado.
// Usa as tarifas reais do Mercado Livre: a comissão da categoria, o custo fixo
// por unidade (produtos baratos) e quanto o vendedor paga do frete grátis.

export type Entrada = {
  custo: number; // quanto a pessoa paga no produto
  extra: number; // embalagem, etiqueta etc.
  imposto: number; // % sobre a venda (0 se não emite nota)
  lucroTipo: "reais" | "porcento";
  lucro: number; // R$ por venda ou % do preço
};

export type Conta = {
  preco: number;
  comissao: number;
  comissaoPct: number;
  tarifaFixa: number;
  frete: number;
  imposto: number;
  custo: number;
  extra: number;
  lucro: number;
  margem: number;
};

export type Resultado = Conta & { precoMinimo: number; avisos: string[] };

type Contexto = { categoria: string; userId: number; dimensoes: string | null; logistica: string };

const LISTING = "gold_pro"; // Premium

async function tarifa(ctx: Contexto, preco: number, cache: Map<string, any>) {
  const chave = `t${preco}`;
  if (!cache.has(chave)) {
    const q = new URLSearchParams({ price: preco.toFixed(2), category_id: ctx.categoria, listing_type_id: LISTING });
    const r = await ml(`/sites/MLB/listing_prices?${q}`);
    const t = Array.isArray(r) ? r.find((x: any) => x.listing_type_id === LISTING) ?? r[0] : r;
    const total = Number(t?.sale_fee_amount ?? 0);
    const fixa = Number(t?.sale_fee_details?.fixed_fee ?? 0);
    const pct = Number(t?.sale_fee_details?.percentage_fee ?? ((total - fixa) / preco) * 100);
    cache.set(chave, { total, fixa, pct });
  }
  return cache.get(chave) as { total: number; fixa: number; pct: number };
}

async function frete(ctx: Contexto, preco: number, cache: Map<string, any>) {
  if (!ctx.dimensoes) return null;
  const chave = `f${preco}`;
  if (!cache.has(chave)) {
    const q = new URLSearchParams({
      dimensions: ctx.dimensoes,
      item_price: preco.toFixed(2),
      listing_type_id: LISTING,
      mode: "me2",
      condition: "new",
      logistic_type: ctx.logistica,
      verbose: "true",
    });
    const r = await ml(`/users/${ctx.userId}/shipping_options/free?${q}`);
    cache.set(chave, Number(r?.coverage?.all_country?.list_cost ?? 0));
  }
  return cache.get(chave) as number;
}

// Termina em ,90 (ex.: 57,90), sempre arredondando para cima
const bonito = (x: number) => Math.round((Math.ceil(x - 0.9) + 0.9) * 100) / 100;
const r2 = (x: number) => Math.round(x * 100) / 100;

async function conta(ctx: Contexto, e: Entrada, preco: number, cache: Map<string, any>, freteManual: number): Promise<Conta> {
  const t = await tarifa(ctx, preco, cache);
  const f = (await frete(ctx, preco, cache)) ?? freteManual;
  const imposto = (preco * e.imposto) / 100;
  const lucro = preco - t.total - f - imposto - e.custo - e.extra;
  return {
    preco,
    comissao: r2(t.total - t.fixa),
    comissaoPct: r2(t.pct),
    tarifaFixa: r2(t.fixa),
    frete: r2(f),
    imposto: r2(imposto),
    custo: r2(e.custo),
    extra: r2(e.extra),
    lucro: r2(lucro),
    margem: r2((lucro / preco) * 100),
  };
}

async function resolver(ctx: Contexto, e: Entrada, cache: Map<string, any>, freteManual: number) {
  const meta = (p: number) => (e.lucroTipo === "reais" ? e.lucro : (p * e.lucro) / 100);
  let preco = bonito(Math.max(e.custo + e.extra, 1) * 1.5);
  for (let i = 0; i < 12; i++) {
    const c = await conta(ctx, e, preco, cache, freteManual);
    if (c.lucro >= meta(preco) - 0.005 && i > 0) {
      // Já chega; tenta um degrau abaixo para não cobrar a mais
      const menor = bonito(preco - 1);
      if (menor < preco) {
        const c2 = await conta(ctx, e, menor, cache, freteManual);
        if (c2.lucro >= meta(menor) - 0.005) { preco = menor; continue; }
      }
      return c;
    }
    // Isola o preço: lucro = p - pct*p - fixa - frete - imposto*p - custo - extra
    const fixos = c.tarifaFixa + c.frete + e.custo + e.extra + (e.lucroTipo === "reais" ? e.lucro : 0);
    const pcts = (c.comissaoPct + e.imposto + (e.lucroTipo === "porcento" ? e.lucro : 0)) / 100;
    if (pcts >= 1) throw new Error("Com essa margem não existe preço possível: comissão + imposto + lucro passam de 100%.");
    const novo = bonito(fixos / (1 - pcts));
    preco = novo === preco ? bonito(preco + 1) : novo;
  }
  return conta(ctx, e, preco, cache, freteManual);
}

export async function calcularPreco(
  item: { category_id: string; shipping?: { logistic_type?: string } },
  userId: number,
  dims: string | null,
  e: Entrada,
  freteManual = 0,
): Promise<Resultado> {
  const ctx: Contexto = {
    categoria: item.category_id,
    userId,
    dimensoes: dims,
    logistica: item.shipping?.logistic_type && item.shipping.logistic_type !== "not_specified" ? item.shipping.logistic_type : "drop_off",
  };
  const cache = new Map<string, any>();
  const avisos: string[] = [];
  if (!dims) avisos.push("O anúncio não tem peso e medidas do pacote, então usei o frete que você informou. Preencha as medidas no anúncio para o cálculo ficar exato.");
  const final = await resolver(ctx, e, cache, freteManual);
  const minimo = await resolver(ctx, { ...e, lucroTipo: "reais", lucro: 0 }, cache, freteManual);
  if (final.preco < 79) avisos.push("Abaixo de R$ 79 o Mercado Livre cobra um custo fixo por unidade vendida; ele já está na conta.");
  return { ...final, precoMinimo: minimo.preco, avisos };
}
