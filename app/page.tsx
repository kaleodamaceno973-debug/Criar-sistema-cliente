"use client";

import { useEffect, useMemo, useState } from "react";
import { PAISES, type CodigoPais } from "@/lib/locais";
import type { Lead } from "@/lib/filtro";
import { chanceDeFechar, ordenarPorChance } from "@/lib/chance";
import { semEspanhaAntiga, MENSAGENS_PADRAO, montarMensagem, preencher } from "@/lib/mensagem";
import { ROTEIRO } from "@/lib/roteiro";
import { LINHA_DEMO, linkDemo, linkDirect } from "@/lib/demo";

type Abrangencia = "pais" | "regiao" | "cidade";

function locaisDaBusca(codigo: CodigoPais, abr: Abrangencia, regiaoId: string, cidade: string): string[] {
  const pais = PAISES[codigo];
  if (abr === "pais") return pais.regioes.map(pais.buscaPais);
  const regiao = pais.regioes.find((r) => r.id === regiaoId);
  if (!regiao) return [];
  if (abr === "regiao") return [pais.buscaRegiao(regiao)];
  return cidade.trim() ? [pais.buscaCidade(cidade.trim(), regiao)] : [];
}

function baixarCsv(leads: Lead[]) {
  const cab = ["Nome", "Categoria", "Telefone", "WhatsApp", "Instagram", "Nota", "Avaliações", "Endereço", "Google Maps", "Chance de fechar", "ID Google"];
  const esc = (v: string | number | null) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const linhas = leads.map((l) =>
    [l.nome, l.categoria, l.telefone, `https://wa.me/${l.whatsapp}`, l.instagram, l.nota, l.avaliacoes, l.endereco, l.mapa, `${chanceDeFechar(l).pontos}/100`, l.placeId ?? l.id]
      .map(esc)
      .join(";")
  );
  const blob = new Blob(["﻿" + [cab.join(";"), ...linhas].join("\n")], { type: "text/csv;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "leads-sem-site.csv";
  a.click();
  URL.revokeObjectURL(a.href);
}

export default function Pagina() {
  const [codigoPais, setCodigoPais] = useState<CodigoPais>("BR");
  const [nicho, setNicho] = useState("");
  const [nichoBuscado, setNichoBuscado] = useState("");
  const [abr, setAbr] = useState<Abrangencia>("pais");
  const [regiaoId, setRegiaoId] = useState("SP");
  const [cidade, setCidade] = useState("");
  const [mensagens, setMensagens] = useState(MENSAGENS_PADRAO);
  const [meuNome, setMeuNome] = useState("");
  const [copiado, setCopiado] = useState("");
  const pais = PAISES[codigoPais];
  const mensagem = mensagens[codigoPais];

  // Guarda a mensagem editada e o seu nome no navegador
  useEffect(() => {
    const salvas = localStorage.getItem("mensagens_v5") ?? semEspanhaAntiga(localStorage.getItem("mensagens_v4") ?? localStorage.getItem("mensagens_v3"));
    if (salvas) setMensagens({ ...MENSAGENS_PADRAO, ...JSON.parse(salvas) });
    setMeuNome(localStorage.getItem("meuNome") ?? "");
  }, []);
  function editarMensagem(texto: string) {
    const novas = { ...mensagens, [codigoPais]: texto };
    setMensagens(novas);
    localStorage.setItem("mensagens_v5", JSON.stringify(novas));
  }
  function editarMeuNome(nome: string) {
    setMeuNome(nome);
    localStorage.setItem("meuNome", nome);
  }
  async function copiar(chave: string, texto: string) {
    await navigator.clipboard.writeText(texto);
    setCopiado(chave);
    setTimeout(() => setCopiado((c) => (c === chave ? "" : c)), 1500);
  }
  function trocarPais(c: CodigoPais) {
    setCodigoPais(c);
    setRegiaoId(PAISES[c].regioes[0].id);
    setCidade("");
  }
  const [soInstaConfirmado, setSoInstaConfirmado] = useState(false);
  const [soMelhores, setSoMelhores] = useState(false);

  const [leads, setLeads] = useState<Lead[]>([]);
  const [analisadas, setAnalisadas] = useState(0);
  const [progresso, setProgresso] = useState({ feito: 0, total: 0 });
  const [buscando, setBuscando] = useState(false);
  const [erro, setErro] = useState("");

  async function buscar(e: React.FormEvent) {
    e.preventDefault();
    const locais = locaisDaBusca(codigoPais, abr, regiaoId, cidade);
    if (!nicho.trim()) return setErro("Digite o nicho (ex.: barbearia).");
    if (locais.length === 0) return setErro("Digite a cidade.");

    setErro("");
    setNichoBuscado(nicho);
    setBuscando(true);
    setLeads([]);
    setAnalisadas(0);
    setProgresso({ feito: 0, total: locais.length });

    const vistos = new Set<string>();
    for (let i = 0; i < locais.length; i++) {
      try {
        const resp = await fetch("/api/buscar", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ nicho, local: locais[i], pais: codigoPais }),
        });
        const dados = await resp.json();
        if (!resp.ok) {
          setErro(dados.erro ?? "Erro na busca.");
          break;
        }
        const novos = (dados.leads as Lead[]).filter((l) => !vistos.has(l.id));
        novos.forEach((l) => vistos.add(l.id));
        setLeads((ant) => [...ant, ...novos]);
        setAnalisadas((n) => n + (dados.analisadas as number));
      } catch {
        setErro("Falha de conexão com o servidor.");
        break;
      }
      setProgresso({ feito: i + 1, total: locais.length });
    }
    setBuscando(false);
  }

  const visiveis = useMemo(
    () =>
      ordenarPorChance(leads).filter(
        (l) => (!soInstaConfirmado || l.instagram) && (!soMelhores || chanceDeFechar(l).nivel === "alta")
      ),
    [leads, soInstaConfirmado, soMelhores]
  );
  const comInsta = leads.filter((l) => l.instagram).length;
  const altaChance = leads.filter((l) => chanceDeFechar(l).nivel === "alta").length;

  function linkWhatsapp(l: Lead) {
    return `https://wa.me/${l.whatsapp}?text=${encodeURIComponent(montarMensagem(mensagem, l, nichoBuscado, meuNome))}`;
  }
  function demo(l: Lead) {
    return linkDemo(l, nichoBuscado, meuNome, window.location.origin);
  }
  // Instagram não deixa abrir o Direct com o texto pronto: copia a mensagem
  // (com o link do site demo no fim) e abre o Direct da empresa para colar.
  async function mandarInstagram(l: Lead) {
    const texto =
      montarMensagem(mensagens[l.pais], l, nichoBuscado, meuNome) + "\n\n" + LINHA_DEMO[l.pais].replace("{link}", demo(l));
    const destino = linkDirect(l.instagram) ?? linkProcurarInsta(l);
    window.open(destino, "_blank");
    await copiar(`insta-${l.id}`, texto);
  }
  function linkProcurarInsta(l: Lead) {
    const cidadeLead = l.endereco.split(",").slice(-3, -2)[0]?.trim() ?? "";
    return `https://www.google.com/search?q=${encodeURIComponent(`site:instagram.com "${l.nome}" ${cidadeLead}`)}`;
  }

  return (
    <main>
      <h1>Caçador de Clientes</h1>
      <p className="sub">Empresas do Brasil, Portugal, Espanha e Reino Unido com WhatsApp e Instagram que ainda não têm site.</p>
      <p className="sub"><a className="link" href="/disparo">📤 Já tem um CSV? Disparar mensagens para a lista →</a></p>

      <form className="painel" onSubmit={buscar}>
        <div className="paises">
          {(Object.keys(PAISES) as CodigoPais[]).map((c) => (
            <button
              key={c}
              type="button"
              className={c === codigoPais ? "pais ativo" : "pais"}
              onClick={() => trocarPais(c)}
              disabled={buscando}
            >
              {PAISES[c].bandeira} {PAISES[c].nome}
            </button>
          ))}
        </div>
        <div className="linha">
          <label>
            Nicho
            <input value={nicho} onChange={(e) => setNicho(e.target.value)} placeholder="ex.: barbearia, pet shop, academia" />
          </label>
          <label>
            Onde buscar
            <select value={abr} onChange={(e) => setAbr(e.target.value as Abrangencia)}>
              <option value="pais">{pais.opcaoPais}</option>
              <option value="regiao">{pais.opcaoRegiao}</option>
              <option value="cidade">Uma cidade</option>
            </select>
          </label>
          {abr === "regiao" || (abr === "cidade" && codigoPais === "BR") ? (
            <label>
              {pais.nomeRegiao}
              <select value={regiaoId} onChange={(e) => setRegiaoId(e.target.value)}>
                {pais.regioes.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.nome}
                  </option>
                ))}
              </select>
            </label>
          ) : (
            <div />
          )}
        </div>
        {abr === "cidade" && (
          <label>
            Cidade
            <input value={cidade} onChange={(e) => setCidade(e.target.value)} placeholder={pais.exemploCidade} />
          </label>
        )}
        <label>
          Seu nome (aparece na mensagem)
          <input value={meuNome} onChange={(e) => editarMeuNome(e.target.value)} placeholder="ex.: Kaleo" />
        </label>
        <label>
          Primeira mensagem do WhatsApp ({pais.nome})
          <textarea className="mensagem" value={mensagem} onChange={(e) => editarMensagem(e.target.value)} />
          <span className="ajuda">
            Cada empresa recebe uma das versões (separadas por ---), pra não ficar tudo igual. Preenchido sozinho:{" "}
            {"{saudacao}"} bom dia/boa tarde · {"{meunome}"} seu nome · {"{nome}"} empresa · {"{nicho}"} o que você buscou ·{" "}
            {"{cidade}"} cidade · {"{observacao}"} o que você notou no cliente (Instagram, nota e avaliações no Google).{" "}
            {mensagem !== MENSAGENS_PADRAO[codigoPais] && (
              <button type="button" className="link" onClick={() => editarMensagem(MENSAGENS_PADRAO[codigoPais])}>
                Restaurar mensagem padrão
              </button>
            )}
          </span>
        </label>
        <div className="acoes">
          <button className="primario" type="submit" disabled={buscando}>
            {buscando ? "Buscando..." : "Buscar clientes"}
          </button>
          {buscando && (
            <span className="status">
              {progresso.feito} de {progresso.total} locais
            </span>
          )}
          {erro && <span className="erro">{erro}</span>}
        </div>
        {buscando && progresso.total > 1 && (
          <div className="barra">
            <div style={{ width: `${(progresso.feito / progresso.total) * 100}%` }} />
          </div>
        )}
      </form>

      {(leads.length > 0 || analisadas > 0) && (
        <div className="resumo">
          <span className="status">
            {analisadas} empresas analisadas · {leads.length} sem site com WhatsApp · {comInsta} com Instagram confirmado · <b>{altaChance} com alta chance de fechar</b>
          </span>
          <div className="acoes">
            <label className="check">
              <input type="checkbox" checked={soMelhores} onChange={(e) => setSoMelhores(e.target.checked)} />
              Só os melhores (alta chance)
            </label>
            <label className="check">
              <input type="checkbox" checked={soInstaConfirmado} onChange={(e) => setSoInstaConfirmado(e.target.checked)} />
              Só Instagram confirmado
            </label>
            <button className="secundario" type="button" onClick={() => baixarCsv(visiveis)} disabled={!visiveis.length}>
              Baixar planilha (CSV)
            </button>
          </div>
        </div>
      )}

      <div className="lista">
        {visiveis.map((l) => {
          const ch = chanceDeFechar(l);
          return (
          <article className={`lead chance-${ch.nivel}`} key={l.id}>
            <div>
              <div className={`chance ${ch.nivel}`}>
                {ch.nivel === "alta" ? "🔥 Alta chance" : ch.nivel === "boa" ? "👍 Boa chance" : "Chance baixa"} de fechar · {ch.pontos}/100
                {ch.motivos.length > 0 && <span> — {ch.motivos.join(", ")}</span>}
              </div>
              <h3>{l.nome}</h3>
              <div className="meta">
                <span>{l.categoria}</span>
                <span>{l.endereco}</span>
                <span>
                  {l.telefone}
                  {l.nota !== null && ` · ★ ${l.nota.toFixed(1)} (${l.avaliacoes} avaliações)`}
                </span>
              </div>
              <div className="tags">
                <span className="tag ok">Sem site</span>
                <span className="tag ok">WhatsApp</span>
                {l.instagram ? <span className="tag ok">Instagram</span> : <span className="tag aviso">Instagram a verificar</span>}
              </div>
            </div>
            <div className="botoes">
              <a className="botao wpp" href={linkWhatsapp(l)} target="_blank" rel="noreferrer">
                Chamar no WhatsApp
              </a>
              <button type="button" className="botao insta" onClick={() => mandarInstagram(l)}>
                {copiado === `insta-${l.id}`
                  ? "Mensagem copiada! Cole no Direct"
                  : l.instagram
                    ? "Mandar no Instagram"
                    : "Achar Instagram e mandar"}
              </button>
              <button type="button" className="botao secundario" onClick={() => window.open(demo(l), "_blank")}>
                🌐 Ver site demo
              </button>
              <button type="button" className="botao secundario" onClick={() => copiar(`demo-${l.id}`, demo(l))}>
                {copiado === `demo-${l.id}` ? "Link copiado!" : "Copiar link do demo"}
              </button>
              {l.mapa && (
                <a className="botao secundario" href={l.mapa} target="_blank" rel="noreferrer">
                  Ver no Google Maps
                </a>
              )}
            </div>
            <details className="roteiro">
              <summary>Respostas prontas para a conversa</summary>
              <ul>
                {ROTEIRO[l.pais].map((r, i) => {
                  const texto = preencher(r.texto, l, nichoBuscado, meuNome);
                  const chave = `${l.id}-${i}`;
                  return (
                    <li key={chave}>
                      <div>
                        <strong>{r.quando}</strong>
                        <p>{texto}</p>
                      </div>
                      <button type="button" className="secundario" onClick={() => copiar(chave, texto)}>
                        {copiado === chave ? "Copiado!" : "Copiar"}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </details>
          </article>
          );
        })}
        {!buscando && analisadas > 0 && visiveis.length === 0 && (
          <p className="vazio">
            Nenhum lead encontrado com esses filtros.
            {(soInstaConfirmado || soMelhores) && leads.length > 0 && " Desmarque os filtros acima para ver todas as empresas."}
          </p>
        )}
      </div>
    </main>
  );
}
