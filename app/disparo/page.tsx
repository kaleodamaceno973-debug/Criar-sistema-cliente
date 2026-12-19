"use client";

import { useEffect, useMemo, useState } from "react";
import type { Lead } from "@/lib/filtro";
import { cidadeDoEndereco } from "@/lib/filtro";
import { chanceDeFechar, ordenarPorChance, porteDaCidade } from "@/lib/chance";

// Os que valem a pena: alta chance de fechar e numa cidade pequena.
const eMelhor = (l: Lead) => chanceDeFechar(l).nivel === "alta" && porteDaCidade(l.cidade, l.pais) === "pequena";
import { ABORDAGEM_GERENTE, montarMensagem } from "@/lib/mensagem";
import { LINHA_DEMO, linkDemo, linkDirect } from "@/lib/demo";

// Página para mandar a primeira mensagem a todos os leads de um CSV,
// um por um, marcando quem já foi chamado. Tudo fica salvo no navegador.

type Status = "pendente" | "enviado" | "respondeu";
type Filtro = "pendente" | "enviado" | "respondeu" | "todos";

const CHAVE_LEADS = "disparo_leads";
const CHAVE_STATUS = "disparo_status";
const CHAVE_NICHO = "disparo_nicho";
const CHAVE_HOJE = "disparo_hoje";

// Lê CSV com ; ou , e campos entre aspas (o mesmo formato que o site exporta)
function lerCsv(texto: string): string[][] {
  texto = texto.replace(/^﻿/, "");
  const sep = (texto.split("\n")[0].match(/;/g) ?? []).length >= 2 ? ";" : ",";
  const linhas: string[][] = [];
  let campo = "";
  let linha: string[] = [];
  let aspas = false;
  for (let i = 0; i < texto.length; i++) {
    const c = texto[i];
    if (aspas) {
      if (c === '"' && texto[i + 1] === '"') { campo += '"'; i++; }
      else if (c === '"') aspas = false;
      else campo += c;
    } else if (c === '"') aspas = true;
    else if (c === sep) { linha.push(campo); campo = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && texto[i + 1] === "\n") i++;
      linha.push(campo); campo = "";
      if (linha.some((v) => v.trim())) linhas.push(linha);
      linha = [];
    } else campo += c;
  }
  linha.push(campo);
  if (linha.some((v) => v.trim())) linhas.push(linha);
  return linhas;
}

function csvParaLeads(texto: string): Lead[] {
  const [cab, ...linhas] = lerCsv(texto);
  if (!cab) return [];
  const norm = (s: string) => s.trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const col = (nome: string) => cab.findIndex((c) => norm(c) === nome);
  const iNome = col("nome"), iCat = col("categoria"), iTel = col("telefone"), iWpp = col("whatsapp");
  const iInsta = col("instagram"), iNota = col("nota"), iAval = col("avaliacoes"), iEnd = col("endereco");
  const iMapa = col("google maps"), iId = col("id google");
  const pega = (l: string[], i: number) => (i >= 0 ? (l[i] ?? "").trim() : "");

  const vistos = new Set<string>();
  const leads: Lead[] = [];
  for (const l of linhas) {
    const numero = (pega(l, iWpp).match(/\d{10,}/)?.[0] ?? pega(l, iTel).replace(/\D/g, "")) || "";
    if (numero.length < 10 || vistos.has(numero)) continue;
    vistos.add(numero);
    // Portugal 351 + 9 dígitos; Espanha 34 + 9 dígitos (começa com 6 ou 7);
    // Reino Unido 44 + 7 + 9 dígitos; o resto é Brasil
    const pais = numero.startsWith("351")
      ? "PT"
      : /^34[67]\d{8}$/.test(numero)
        ? "ES"
        : /^447\d{9}$/.test(numero)
          ? "GB"
          : "BR";
    const whatsapp = pais !== "BR" || numero.startsWith("55") ? numero : "55" + numero;
    const endereco = pega(l, iEnd);
    const nota = parseFloat(pega(l, iNota).replace(",", "."));
    leads.push({
      id: whatsapp,
      nome: pega(l, iNome),
      endereco,
      categoria: pega(l, iCat),
      telefone: pega(l, iTel),
      whatsapp,
      instagram: pega(l, iInsta) || null,
      linkSite: null,
      nota: Number.isFinite(nota) ? nota : null,
      avaliacoes: parseInt(pega(l, iAval)) || 0,
      mapa: pega(l, iMapa),
      cidade: cidadeDoEndereco(endereco, pais),
      pais,
      placeId: pega(l, iId) || undefined,
    });
  }
  return ordenarPorChance(leads);
}

const hojeStr = () => new Date().toLocaleDateString("pt-BR");

export default function Disparo() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [status, setStatus] = useState<Record<string, Status>>({});
  const [nicho, setNicho] = useState("harmonização facial");
  const [meuNome, setMeuNome] = useState("");
  const [soMelhores, setSoMelhores] = useState(true);
  const [filtro, setFiltro] = useState<Filtro>("pendente");
  const [hoje, setHoje] = useState(0);
  const [aviso, setAviso] = useState("");

  useEffect(() => {
    try {
      setLeads(JSON.parse(localStorage.getItem(CHAVE_LEADS) ?? "[]"));
      setStatus(JSON.parse(localStorage.getItem(CHAVE_STATUS) ?? "{}"));
      const h = JSON.parse(localStorage.getItem(CHAVE_HOJE) ?? "null");
      if (h && h.dia === hojeStr()) setHoje(h.n);
    } catch {}
    setMeuNome(localStorage.getItem("meuNome") ?? "");
    setNicho(localStorage.getItem(CHAVE_NICHO) ?? "harmonização facial");
  }, []);

  function mudarStatus(id: string, s: Status) {
    const novo = { ...status, [id]: s };
    if (s === "pendente") delete novo[id];
    setStatus(novo);
    localStorage.setItem(CHAVE_STATUS, JSON.stringify(novo));
  }

  async function carregar(arquivo: File | undefined) {
    if (!arquivo) return;
    const novos = csvParaLeads(await arquivo.text());
    if (!novos.length) {
      setAviso("Não achei contatos nesse arquivo. Use o CSV baixado pelo Caçador de Clientes.");
      return;
    }
    // Junta com a lista que já existe, sem repetir quem já estava
    const ids = new Set(leads.map((l) => l.id));
    const juntos = [...leads, ...novos.filter((l) => !ids.has(l.id))]; 
    setLeads(juntos);
    localStorage.setItem(CHAVE_LEADS, JSON.stringify(juntos));
    setAviso(`${juntos.length - leads.length} contatos novos carregados (${novos.length - (juntos.length - leads.length)} já estavam na lista).`);
  }

  function limpar() {
    if (!confirm("Apagar a lista e todas as marcações?")) return;
    setLeads([]);
    setStatus({});
    localStorage.removeItem(CHAVE_LEADS);
    localStorage.removeItem(CHAVE_STATUS);
    setAviso("");
  }

  function link(l: Lead) {
    const texto = montarMensagem(ABORDAGEM_GERENTE[l.pais], l, nicho, meuNome);
    return `https://wa.me/${l.whatsapp}?text=${encodeURIComponent(texto)}`;
  }

  const [copiado, setCopiado] = useState("");
  async function copiar(chave: string, texto: string) {
    await navigator.clipboard.writeText(texto);
    setCopiado(chave);
    setTimeout(() => setCopiado((c) => (c === chave ? "" : c)), 2000);
  }
  const demo = (l: Lead) => linkDemo(l, nicho, meuNome, window.location.origin);
  // Instagram: copia a mensagem (com o link do site demo) e abre o Direct.
  async function mandarInstagram(l: Lead) {
    const texto =
      montarMensagem(ABORDAGEM_GERENTE[l.pais], l, nicho, meuNome) + "\n\n" + LINHA_DEMO[l.pais].replace("{link}", demo(l));
    const cidade = l.cidade || l.endereco.split(",").slice(-2, -1)[0]?.trim() || "";
    window.open(
      linkDirect(l.instagram) ??
        `https://www.google.com/search?q=${encodeURIComponent(`site:instagram.com "${l.nome}" ${cidade}`)}`,
      "_blank"
    );
    await copiar(`insta-${l.id}`, texto);
    if (!status[l.id]) {
      mudarStatus(l.id, "enviado");
      const n = hoje + 1;
      setHoje(n);
      localStorage.setItem(CHAVE_HOJE, JSON.stringify({ dia: hojeStr(), n }));
    }
  }

  function enviar(l: Lead) {
    window.open(link(l), "_blank");
    if (!status[l.id]) {
      mudarStatus(l.id, "enviado");
      const n = hoje + 1;
      setHoje(n);
      localStorage.setItem(CHAVE_HOJE, JSON.stringify({ dia: hojeStr(), n }));
    }
  }

  const st = (l: Lead): Status => status[l.id] ?? "pendente";
  const base = soMelhores ? leads.filter(eMelhor) : leads;
  const melhores = leads.filter(eMelhor).length;
  const contagem = useMemo(() => {
    const c = { pendente: 0, enviado: 0, respondeu: 0 };
    for (const l of base) c[st(l)]++;
    return c;
  }, [base, status]); // eslint-disable-line react-hooks/exhaustive-deps
  const visiveis = ordenarPorChance(base.filter((l) => filtro === "todos" || st(l) === filtro));
  const proximo = ordenarPorChance(base).find((l) => st(l) === "pendente");
  const feitos = contagem.enviado + contagem.respondeu;

  return (
    <main>
      <p className="sub"><a className="link" href="/">← Voltar para a busca</a></p>
      <h1>Disparar mensagens</h1>
      <p className="sub">
        Carregue o CSV dos leads. Cada botão abre o WhatsApp com a mensagem pronta para aquela empresa; é só apertar
        enviar. O site marca quem você já chamou.
      </p>

      <div className="painel">
        <div className="linha">
          <label>
            Arquivo CSV dos leads
            <input type="file" accept=".csv,text/csv" onChange={(e) => { carregar(e.target.files?.[0]); e.target.value = ""; }} />
          </label>
          <label>
            Nicho (aparece na mensagem)
            <input value={nicho} onChange={(e) => { setNicho(e.target.value); localStorage.setItem(CHAVE_NICHO, e.target.value); }} />
          </label>
          <label>
            Seu nome
            <input value={meuNome} placeholder="ex.: Kaleo" onChange={(e) => { setMeuNome(e.target.value); localStorage.setItem("meuNome", e.target.value); }} />
          </label>
        </div>
        <label className="check">
          <input type="checkbox" checked={soMelhores} onChange={(e) => setSoMelhores(e.target.checked)} />
          Só os melhores: 🔥 alta chance de fechar e em cidade pequena
          {leads.length > 0 && ` (${melhores} de ${leads.length})`}
        </label>
        <span className="ajuda">
          Abordagem pronta: a primeira mensagem só pergunta quem é o responsável (o gerente ou dono) pelo negócio e pelo
          site, no idioma do país do número. Os contatos ficam em ordem de chance de fechar.
        </span>
        <details className="roteiro">
          <summary>Ver a mensagem que vai ser enviada</summary>
          {(["ES", "GB", "PT", "BR"] as const).map((p) => (
            <pre key={p} className="mensagem-previa">{ABORDAGEM_GERENTE[p]}</pre>
          ))}
        </details>
        {aviso && <span className="status">{aviso}</span>}
      </div>

      {leads.length > 0 && (
        <>
          <div className="painel">
            <div className="barra"><div style={{ width: `${(feitos / Math.max(base.length, 1)) * 100}%` }} /></div>
            <div className="resumo" style={{ margin: 0 }}>
              <span>
                <strong>{feitos}</strong> de {base.length} chamados · {contagem.respondeu} responderam · {hoje} hoje
              </span>
              {proximo ? (
                <button className="botao wpp" onClick={() => enviar(proximo)}>
                  Chamar o próximo: {proximo.nome.slice(0, 30)}
                </button>
              ) : (
                <strong>Todos chamados! 🎉</strong>
              )}
            </div>
            {hoje >= 30 && (
              <span className="erro">
                Você já chamou {hoje} contatos hoje. Para o WhatsApp não bloquear seu número, pare por hoje e continue amanhã.
              </span>
            )}
            <span className="ajuda">
              Para não ser bloqueado no WhatsApp: no máximo uns 30 contatos novos por dia, com 1 ou 2 minutos entre um e outro.
            </span>
          </div>

          <div className="resumo">
            <div className="paises">
              {(["pendente", "enviado", "respondeu", "todos"] as Filtro[]).map((f) => (
                <button key={f} type="button" className={`pais${filtro === f ? " ativo" : ""}`} onClick={() => setFiltro(f)}>
                  {{ pendente: "Falta chamar", enviado: "Chamados", respondeu: "Responderam", todos: "Todos" }[f]} (
                  {f === "todos" ? base.length : contagem[f]})
                </button>
              ))}
            </div>
            <button className="link" onClick={limpar}>Apagar lista</button>
          </div>

          <div className="lista">
            {visiveis.length === 0 && (
              <p className="vazio">
                Nada aqui.{soMelhores && leads.length > melhores && " Desmarque “Só os melhores” lá em cima para ver todos os contatos."}
              </p>
            )}
            {visiveis.map((l) => (
              <div className="lead" key={l.id}>
                <div>
                  {(() => {
                    const ch = chanceDeFechar(l);
                    return (
                      <div className={`chance ${ch.nivel}`}>
                        {ch.nivel === "alta" ? "🔥 Alta chance" : ch.nivel === "boa" ? "👍 Boa chance" : "Chance baixa"} · {ch.pontos}/100
                        {ch.motivos.length > 0 && <span> — {ch.motivos.join(", ")}</span>}
                      </div>
                    );
                  })()}
                  <h3>{l.nome}</h3>
                  <div className="meta">
                    <span>{l.cidade || l.endereco}</span>
                    <span>{l.telefone}</span>
                  </div>
                  <div className="tags">
                    {l.nota !== null && <span className="tag">⭐ {l.nota} ({l.avaliacoes} avaliações)</span>}
                    {l.avaliacoes >= 50 && <span className="tag ok">Muito movimento</span>}
                    {st(l) === "enviado" && <span className="tag aviso">Chamado</span>}
                    {st(l) === "respondeu" && <span className="tag ok">Respondeu</span>}
                  </div>
                </div>
                <div className="botoes">
                  <button className="botao wpp" onClick={() => enviar(l)}>
                    {st(l) === "pendente" ? "Chamar no WhatsApp" : "Abrir conversa de novo"}
                  </button>
                  <button className="botao insta" onClick={() => mandarInstagram(l)}>
                    {copiado === `insta-${l.id}` ? "Copiada! Cole no Direct" : l.instagram ? "Mandar no Instagram" : "Achar Instagram e mandar"}
                  </button>
                  <button className="botao secundario" onClick={() => window.open(demo(l), "_blank")}>🌐 Site demo</button>
                  <button className="botao secundario" onClick={() => copiar(`demo-${l.id}`, demo(l))}>
                    {copiado === `demo-${l.id}` ? "Link copiado!" : "Copiar link do demo"}
                  </button>
                  {st(l) === "enviado" && (
                    <button className="botao secundario" onClick={() => mudarStatus(l.id, "respondeu")}>Marcar que respondeu</button>
                  )}
                  {st(l) !== "pendente" && (
                    <button className="link" onClick={() => mudarStatus(l.id, "pendente")}>Desmarcar</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </main>
  );
}
