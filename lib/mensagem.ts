import type { CodigoPais } from "./locais";
import type { Lead } from "./filtro";

// Campos preenchidos sozinhos em cada mensagem:
// {saudacao}   Bom dia / Boa tarde / Boa noite (pelo horário do país do cliente)
// {meunome}    seu nome (campo "Seu nome" no site)
// {nome}       nome da empresa
// {nicho}      o que você pesquisou (ex.: barbearia)
// {cidade}     cidade da empresa
// {observacao} o que você "notou" no cliente: Instagram, nota e avaliações no Google
//
// Versões separadas por uma linha com --- : cada empresa recebe uma versão,
// assim as mensagens não ficam todas iguais (parece menos disparo em massa).

export const SEPARADOR = /\n\s*---\s*\n/;

export const MENSAGENS_PADRAO: Record<CodigoPais, string> = {
  BR: `{saudacao}, tudo bem? Pesquisei "{nicho} em {cidade}" no Google e vocês não aparecem, só a concorrência. Quem precisa pesquisa no Google e fecha com quem acha primeiro.

Eu sou o {meunome}. Faço criação de sites que colocam vocês nessa pesquisa. Posso te mostrar como ficaria o de vocês?

---

{saudacao}! Sou o {meunome}. Faço criação de sites.

Vi que vocês ainda não têm site, e hoje quem pesquisa "{nicho} em {cidade}" no Google acaba fechando com a concorrência. Um cliente a mais já paga o site.

Quer ver como ficaria o de vocês? Sem compromisso.

---

{saudacao}, tudo bem? {observacao}

Mas notei que vocês ainda não têm site, e quem pesquisa "{nicho} em {cidade}" no Google acaba indo pra concorrência. Eu sou o {meunome}. Crio sites pra negócios como o de vocês. Posso te mandar um exemplo de como ficaria?`,

  PT: `{saudacao}, tudo bem? Uma pergunta rápida: têm site ou trabalham só pelo Instagram?

---

{saudacao}! Procurei "{nicho} em {cidade}" no Google e não encontrei o vosso site. Têm algum?

---

Olá, tudo bem? Só uma dúvida: {nome} tem site ou está só no Instagram?`,
};

function saudacao(pais: CodigoPais): string {
  const fuso = pais === "PT" ? "Europe/Lisbon" : "America/Sao_Paulo";
  const h = Number(
    new Intl.DateTimeFormat("pt-BR", { hour: "numeric", hourCycle: "h23", timeZone: fuso }).format(new Date())
  );
  if (h < 12) return "Bom dia";
  if (h < 19) return "Boa tarde";
  return "Boa noite";
}

function hash(id: string): number {
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h;
}
const escolher = (opcoes: string[], id: string) => opcoes[hash(id + "obs") % opcoes.length];

// O que você "notou" no cliente, escrito como uma pessoa falaria.
// Tem mais de um jeito de dizer cada coisa, pra não repetir igual em todas.
export function observacao(l: Lead): string {
  const n = l.nota !== null ? l.nota.toFixed(1).replace(".", ",") : "";
  const a = l.avaliacoes;
  const notaBoa = l.nota !== null && l.nota >= 4.5 && a >= 15;
  const pt = l.pais === "PT";

  if (l.instagram && notaBoa)
    return escolher(
      pt
        ? [
            `Estive a ver o vosso Instagram e depois fui ao Google: nota ${n} com ${a} avaliações. Nota-se que os clientes gostam mesmo do vosso trabalho.`,
            `Vi o vosso Instagram e fiquei curioso, fui ao Google e vi ${a} avaliações com nota ${n}. Está muito bem conseguido.`,
            `Dei com o vosso Instagram e depois vi que têm nota ${n} no Google, com ${a} avaliações. Isso diz muito do vosso trabalho.`,
          ]
        : [
            `Tava vendo o Instagram de vocês e depois fui no Google: nota ${n} com ${a} avaliações. Dá pra ver que o pessoal gosta mesmo do trabalho de vocês.`,
            `Vi o Instagram de vocês e fiquei curioso, fui no Google e vi ${a} avaliações com nota ${n}. Mandaram muito bem.`,
            `Caí no Instagram de vocês e depois vi que vocês têm nota ${n} no Google, com ${a} avaliações. Isso fala muito do trabalho de vocês.`,
          ],
      l.id
    );
  if (notaBoa)
    return escolher(
      pt
        ? [
            `Vi-vos no Google, nota ${n} com ${a} avaliações. Não é qualquer um que consegue isso.`,
            `Encontrei-vos no Google e reparei na nota, ${n} com ${a} avaliações. Muito bom.`,
          ]
        : [
            `Vi vocês no Google, nota ${n} com ${a} avaliações. Não é qualquer um que tem isso.`,
            `Achei vocês no Google e reparei na nota, ${n} com ${a} avaliações. Muito bom mesmo.`,
          ],
      l.id
    );
  if (l.instagram)
    return escolher(
      pt
        ? [`Estive a ver o vosso Instagram, o trabalho está muito bem feito.`, `Vi o vosso Instagram, gostei muito do trabalho.`]
        : [`Tava vendo o Instagram de vocês, o trabalho tá muito bem feito.`, `Vi o Instagram de vocês, curti muito o trabalho.`],
      l.id
    );
  return pt ? `Encontrei-vos pelo Google Maps.` : `Achei vocês aqui pelo Google Maps.`;
}

// Escolhe sempre a mesma versão para a mesma empresa
function versao(modelo: string, id: string): string {
  const versoes = modelo.split(SEPARADOR).map((v) => v.trim()).filter(Boolean);
  if (versoes.length === 0) return "";
  return versoes[hash(id) % versoes.length];
}

export function preencher(texto: string, l: Lead, nicho: string, meuNome: string): string {
  let t = texto;
  // Sem nome preenchido: tira a frase onde ele aparece
  if (!meuNome.trim())
    t = t.replace(/(^|[.!?\n])[^.!?\n]*\{meunome\}[^.!?\n]*[.!?]?/gm, "$1").replace(/^[ \t]+/gm, "");
  return t
    .replaceAll("{saudacao}", saudacao(l.pais))
    .replaceAll("{meunome}", meuNome.trim())
    .replaceAll("{nome}", l.nome)
    .replaceAll("{nicho}", nicho.trim().toLowerCase())
    .replaceAll("{cidade}", l.cidade)
    .replaceAll("{observacao}", observacao(l))
    .replaceAll("{elogio}", observacao(l)) // mensagens antigas
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function montarMensagem(modelo: string, l: Lead, nicho: string, meuNome: string): string {
  return preencher(versao(modelo, l.id), l, nicho, meuNome);
}
