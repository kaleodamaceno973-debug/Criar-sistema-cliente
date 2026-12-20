"use client";

import { useEffect, useState } from "react";

// Arruma os anúncios da conta do Mercado Livre: Premium, frete grátis,
// preço com o lucro certo e descrição profissional.

type ItemLista = {
  id: string;
  title: string;
  price: number;
  status: string;
  listing_type_id: string;
  permalink: string;
  thumbnail: string;
  secure_thumbnail?: string;
  sold_quantity: number;
  shipping?: { free_shipping?: boolean };
};

type Conta = {
  preco: number; comissao: number; comissaoPct: number; tarifaFixa: number; frete: number;
  imposto: number; custo: number; extra: number; lucro: number; margem: number;
  precoMinimo: number; avisos: string[];
};

type Analise = {
  item: { id: string; titulo: string; preco: number; tipo: string; freteGratis: boolean; vendidos: number; variacoes: number };
  conta: Conta;
  tituloSugerido: string;
  podeMudarTitulo: boolean;
  descricaoSugerida: string;
  faltando: string[];
};

type Passo = { passo: string; ok: boolean; detalhe?: string };

type Padroes = { lucroTipo: "reais" | "porcento"; lucro: number; imposto: number; extra: number; freteManual: number };

const CHAVE_PADROES = "ml_padroes";
const CHAVE_CUSTOS = "ml_custos";
const PADROES: Padroes = { lucroTipo: "porcento", lucro: 20, imposto: 0, extra: 0, freteManual: 25 };

const reais = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const tipoNome = (t: string) => (t === "gold_pro" ? "Premium" : t === "gold_special" ? "Clássico" : t === "free" ? "Grátis" : t);

async function postar<T>(url: string, corpo: unknown): Promise<T> {
  const r = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(corpo) });
  const j = await r.json();
  if (!r.ok) throw new Error(j.erro ?? "Erro");
  return j;
}

export default function MercadoLivre() {
  const [conta, setConta] = useState<string | null>(null);
  const [itens, setItens] = useState<ItemLista[]>([]);
  const [estado, setEstado] = useState<"carregando" | "desconectado" | "pronto" | "erro">("carregando");
  const [erro, setErro] = useState("");
  const [padroes, setPadroes] = useState<Padroes>(PADROES);
  const [custos, setCustos] = useState<Record<string, number>>({});
  const [analises, setAnalises] = useState<Record<string, Analise>>({});
  const [edicao, setEdicao] = useState<Record<string, { titulo: string; mudarTitulo: boolean; descricao: string }>>({});
  const [resultados, setResultados] = useState<Record<string, Passo[]>>({});
  const [ocupado, setOcupado] = useState<Record<string, string>>({});
  const [errosItem, setErrosItem] = useState<Record<string, string>>({});
  const [lote, setLote] = useState("");
  const [melhorarTitulos, setMelhorarTitulos] = useState(false);

  useEffect(() => {
    try {
      setPadroes({ ...PADROES, ...JSON.parse(localStorage.getItem(CHAVE_PADROES) ?? "{}") });
      setCustos(JSON.parse(localStorage.getItem(CHAVE_CUSTOS) ?? "{}"));
    } catch {}
    const e = new URLSearchParams(location.search).get("erro");
    if (e) setErro(e);
    carregar();
  }, []);

  async function carregar() {
    setEstado("carregando");
    const r = await fetch("/api/ml/anuncios");
    const j = await r.json();
    if (r.status === 401) return setEstado("desconectado");
    if (!r.ok) {
      setErro(j.erro);
      return setEstado(j.erro?.includes("ML_CLIENT_ID") ? "desconectado" : "erro");
    }
    setConta(j.conta);
    setItens(j.itens);
    setEstado("pronto");
  }

  function mudarPadrao<K extends keyof Padroes>(k: K, v: Padroes[K]) {
    const novo = { ...padroes, [k]: v };
    setPadroes(novo);
    localStorage.setItem(CHAVE_PADROES, JSON.stringify(novo));
  }

  function mudarCusto(id: string, v: number) {
    const novo = { ...custos, [id]: v };
    setCustos(novo);
    localStorage.setItem(CHAVE_CUSTOS, JSON.stringify(novo));
  }

  async function analisar(id: string): Promise<Analise | null> {
    setErrosItem((e) => ({ ...e, [id]: "" }));
    setOcupado((o) => ({ ...o, [id]: "Calculando…" }));
    try {
      const a = await postar<Analise>("/api/ml/calcular", {
        id,
        entrada: { custo: custos[id] ?? 0, extra: padroes.extra, imposto: padroes.imposto, lucroTipo: padroes.lucroTipo, lucro: padroes.lucro },
        freteManual: padroes.freteManual,
      });
      setAnalises((x) => ({ ...x, [id]: a }));
      const ed = { titulo: a.tituloSugerido, mudarTitulo: false, descricao: a.descricaoSugerida };
      setEdicao((x) => ({ ...x, [id]: ed }));
      return a;
    } catch (e) {
      setErrosItem((x) => ({ ...x, [id]: (e as Error).message }));
      return null;
    } finally {
      setOcupado((o) => ({ ...o, [id]: "" }));
    }
  }

  async function aplicar(id: string, a: Analise, ed: { titulo: string; mudarTitulo: boolean; descricao: string }) {
    setOcupado((o) => ({ ...o, [id]: "Aplicando…" }));
    try {
      const r = await postar<{ passos: Passo[] }>("/api/ml/aplicar", {
        id,
        preco: a.conta.preco,
        descricao: ed.descricao,
        titulo: ed.mudarTitulo && a.podeMudarTitulo ? ed.titulo : undefined,
      });
      setResultados((x) => ({ ...x, [id]: r.passos }));
      if (r.passos.some((p) => p.ok))
        setItens((l) => l.map((i) => (i.id === id ? { ...i, price: a.conta.preco, listing_type_id: "gold_pro", shipping: { free_shipping: true } } : i)));
    } catch (e) {
      setErrosItem((x) => ({ ...x, [id]: (e as Error).message }));
    } finally {
      setOcupado((o) => ({ ...o, [id]: "" }));
    }
  }

  async function arrumarTodos() {
    const alvo = itens.filter((i) => (custos[i.id] ?? 0) > 0);
    if (!alvo.length) return alert("Coloque o custo de pelo menos um produto.");
    if (!confirm(`Vou arrumar ${alvo.length} anúncio(s) direto na sua conta: Premium, frete grátis, preço novo e descrição nova. Continuar?`)) return;
    for (let n = 0; n < alvo.length; n++) {
      const i = alvo[n];
      setLote(`Arrumando ${n + 1} de ${alvo.length}: ${i.title}`);
      const a = await analisar(i.id);
      if (!a) continue;
      await aplicar(i.id, a, { titulo: a.tituloSugerido, mudarTitulo: melhorarTitulos, descricao: a.descricaoSugerida });
    }
    setLote("Pronto! Confira o resultado em cada anúncio.");
  }

  async function desconectar() {
    await fetch("/api/ml/sair", { method: "POST" });
    setEstado("desconectado");
  }

  return (
    <main>
      <h1>Mercado Livre</h1>
      <p className="sub">Você publica o produto, o sistema arruma: Premium, frete grátis, preço com o lucro certo e anúncio profissional.</p>
      {erro && <p className="erro">{erro}</p>}

      {estado === "carregando" && <p className="status">Carregando seus anúncios…</p>}
      {estado === "erro" && <button className="secundario" onClick={carregar}>Tentar de novo</button>}

      {estado === "desconectado" && (
        <div className="painel">
          <a className="botao primario" href="/api/ml/entrar" style={{ justifySelf: "start" }}>Conectar minha conta do Mercado Livre</a>
          <details className="roteiro">
            <summary>Primeira vez? Como criar o app no Mercado Livre (5 minutos)</summary>
            <ol className="passos">
              <li>Entre em <b>developers.mercadolivre.com.br</b> com a sua conta de vendedor e clique em <b>Criar aplicação</b>.</li>
              <li>Em <b>URI de redirect</b>, coloque o endereço do seu site seguido de <code>/api/ml/retorno</code> (ex.: <code>https://seu-site.vercel.app/api/ml/retorno</code>).</li>
              <li>Em escopos, marque <b>leitura e escrita</b> e o tópico <b>Items</b>.</li>
              <li>Copie o <b>Client ID</b> e a <b>Client Secret</b> e coloque na Vercel como <code>ML_CLIENT_ID</code>, <code>ML_CLIENT_SECRET</code> e <code>ML_REDIRECT_URI</code> (o mesmo endereço do passo 2).</li>
              <li>Volte aqui e clique em <b>Conectar</b>.</li>
            </ol>
          </details>
        </div>
      )}

      {estado === "pronto" && (
        <>
          <div className="painel">
            <div className="acoes" style={{ justifyContent: "space-between" }}>
              <span className="status">Conta conectada: <b>{conta}</b></span>
              <button className="link" onClick={desconectar}>Desconectar</button>
            </div>
            <div className="grade-ml">
              <label>
                Lucro que eu quero
                <div className="acoes" style={{ flexWrap: "nowrap" }}>
                  <input type="number" min={0} step="0.5" value={padroes.lucro} onChange={(e) => mudarPadrao("lucro", +e.target.value)} />
                  <select value={padroes.lucroTipo} onChange={(e) => mudarPadrao("lucroTipo", e.target.value as Padroes["lucroTipo"])} style={{ width: 150 }}>
                    <option value="porcento">% do preço</option>
                    <option value="reais">R$ por venda</option>
                  </select>
                </div>
              </label>
              <label>
                Imposto (%)
                <input type="number" min={0} step="0.1" value={padroes.imposto} onChange={(e) => mudarPadrao("imposto", +e.target.value)} />
                <span className="ajuda">0 se não emite nota. MEI costuma ser 0; Simples, 4% a 6%.</span>
              </label>
              <label>
                Embalagem por venda (R$)
                <input type="number" min={0} step="0.5" value={padroes.extra} onChange={(e) => mudarPadrao("extra", +e.target.value)} />
              </label>
              <label>
                Frete se faltar medida (R$)
                <input type="number" min={0} step="0.5" value={padroes.freteManual} onChange={(e) => mudarPadrao("freteManual", +e.target.value)} />
                <span className="ajuda">Só usado se o anúncio não tiver peso e medidas.</span>
              </label>
            </div>
            <div className="acoes">
              <button className="primario" onClick={arrumarTodos} disabled={!!lote && !lote.startsWith("Pronto")}>Arrumar todos automaticamente</button>
              <label className="check"><input type="checkbox" checked={melhorarTitulos} onChange={(e) => setMelhorarTitulos(e.target.checked)} /> Também melhorar títulos (só anúncios sem vendas)</label>
            </div>
            {lote && <p className="status">{lote}</p>}
            <p className="ajuda">Coloque o custo de cada produto abaixo. Fica salvo neste navegador.</p>
          </div>

          <div className="resumo"><strong>{itens.length} anúncio(s)</strong></div>
          {itens.length === 0 && <p className="vazio">Nenhum anúncio ativo ou pausado. Publique um produto no Mercado Livre e clique em atualizar.</p>}

          <div className="lista">
            {itens.map((i) => {
              const a = analises[i.id];
              const ed = edicao[i.id];
              const res = resultados[i.id];
              return (
                <div key={i.id} className="lead ml">
                  <img src={i.secure_thumbnail ?? i.thumbnail} alt="" className="foto-ml" />
                  <div>
                    <h3><a href={i.permalink} target="_blank" rel="noreferrer">{i.title}</a></h3>
                    <div className="meta">
                      <span>{reais(i.price)} · {i.sold_quantity} vendido(s) · {i.status === "active" ? "ativo" : "pausado"}</span>
                    </div>
                    <div className="tags">
                      <span className={`tag ${i.listing_type_id === "gold_pro" ? "ok" : "aviso"}`}>{tipoNome(i.listing_type_id)}</span>
                      <span className={`tag ${i.shipping?.free_shipping ? "ok" : "aviso"}`}>{i.shipping?.free_shipping ? "Frete grátis" : "Sem frete grátis"}</span>
                    </div>
                  </div>
                  <div className="botoes">
                    <label>
                      Meu custo (R$)
                      <input type="number" min={0} step="0.01" value={custos[i.id] ?? ""} onChange={(e) => mudarCusto(i.id, +e.target.value)} />
                    </label>
                    <button className="secundario" onClick={() => analisar(i.id)} disabled={!!ocupado[i.id] || !(custos[i.id] > 0)}>
                      {ocupado[i.id] || "Calcular e arrumar"}
                    </button>
                  </div>

                  {errosItem[i.id] && <p className="erro roteiro">{errosItem[i.id]}</p>}

                  {a && ed && (
                    <div className="roteiro">
                      <table className="conta">
                        <tbody>
                          <tr className="destaque"><td>Preço de venda</td><td>{reais(a.conta.preco)}</td></tr>
                          <tr><td>Comissão Premium ({a.conta.comissaoPct.toLocaleString("pt-BR")}%)</td><td>− {reais(a.conta.comissao)}</td></tr>
                          {a.conta.tarifaFixa > 0 && <tr><td>Custo fixo por unidade</td><td>− {reais(a.conta.tarifaFixa)}</td></tr>}
                          <tr><td>Frete grátis (sua parte)</td><td>− {reais(a.conta.frete)}</td></tr>
                          {a.conta.imposto > 0 && <tr><td>Imposto</td><td>− {reais(a.conta.imposto)}</td></tr>}
                          <tr><td>Custo do produto</td><td>− {reais(a.conta.custo)}</td></tr>
                          {a.conta.extra > 0 && <tr><td>Embalagem</td><td>− {reais(a.conta.extra)}</td></tr>}
                          <tr className="destaque lucro"><td>Seu lucro por venda</td><td>{reais(a.conta.lucro)} ({a.conta.margem.toLocaleString("pt-BR")}%)</td></tr>
                        </tbody>
                      </table>
                      <p className="ajuda">Preço mínimo sem prejuízo: <b>{reais(a.conta.precoMinimo)}</b>. Preço atual: {reais(a.item.preco)}.</p>
                      {a.conta.avisos.map((t) => <p key={t} className="ajuda">⚠️ {t}</p>)}
                      {a.item.variacoes > 0 && <p className="ajuda">Este anúncio tem {a.item.variacoes} variações; todas ficam com o mesmo preço.</p>}

                      <label style={{ marginTop: 12 }}>
                        Título sugerido ({ed.titulo.length}/60)
                        <input value={ed.titulo} maxLength={60} onChange={(e) => setEdicao((x) => ({ ...x, [i.id]: { ...ed, titulo: e.target.value } }))} />
                      </label>
                      {a.podeMudarTitulo ? (
                        <label className="check"><input type="checkbox" checked={ed.mudarTitulo} onChange={(e) => setEdicao((x) => ({ ...x, [i.id]: { ...ed, mudarTitulo: e.target.checked } }))} /> Trocar o título também</label>
                      ) : (
                        <p className="ajuda">O título não pode mudar porque o anúncio já tem vendas.</p>
                      )}

                      <label style={{ marginTop: 12 }}>
                        Descrição (pode editar antes de aplicar)
                        <textarea className="mensagem" value={ed.descricao} onChange={(e) => setEdicao((x) => ({ ...x, [i.id]: { ...ed, descricao: e.target.value } }))} />
                      </label>

                      {a.faltando.length > 0 && (
                        <p className="ajuda">Ficha técnica incompleta (preencha no Mercado Livre para aparecer mais na busca): {a.faltando.join(", ")}.</p>
                      )}

                      <div className="acoes" style={{ marginTop: 12 }}>
                        <button className="primario" onClick={() => aplicar(i.id, a, ed)} disabled={!!ocupado[i.id]}>
                          {ocupado[i.id] || `Aplicar no anúncio (Premium, frete grátis, ${reais(a.conta.preco)})`}
                        </button>
                      </div>
                    </div>
                  )}

                  {res && (
                    <ul className="roteiro resultado">
                      {res.map((p) => (
                        <li key={p.passo}>{p.ok ? "✅" : "❌"} {p.passo}{p.detalhe ? `: ${p.detalhe}` : ""}</li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}
    </main>
  );
}
