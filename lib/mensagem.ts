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
  // Brasil: mesma estratégia da Espanha. Só descobre quem decide; a oferta vem
  // depois, nas respostas prontas.
  BR: `{saudacao}, tudo bem?

Por gentileza, poderia me informar quem é o responsável pela empresa ou pelas decisões sobre o site e a presença dela na internet?

Desde já, agradeço!

---

{saudacao}! Tudo bem?

Poderia me dizer, por favor, quem cuida da parte de site e internet da empresa? Queria falar com a pessoa responsável.

Obrigado!

---

Olá, {saudacao}!

Com quem eu poderia falar sobre o site e a divulgação da empresa na internet? Seria com o dono ou com o gerente?

Agradeço desde já!

---

{saudacao}, tudo certo?

Gostaria de falar com o responsável pela empresa sobre a presença dela na internet. Seria com você mesmo?

Obrigado!`,

  PT: `{saudacao}, tudo bem? Uma pergunta rápida: têm site ou trabalham só pelo Instagram?

---

{saudacao}! Procurei "{nicho} em {cidade}" no Google e não encontrei o vosso site. Têm algum?

---

Olá, tudo bem? Só uma dúvida: {nome} tem site ou está só no Instagram?`,

  // Espanha: só descobre quem decide. A oferta vem depois, nas respostas prontas.
  ES: `¡Hola! ¿Qué tal?

¿Podrías decirme quién es la persona encargada del negocio o de decidir sobre su página web y su presencia en internet?

¡Muchas gracias!

---

¡{saudacao}! ¿Qué tal?

¿Con quién podría hablar sobre la web y la presencia en internet del negocio? ¿Con el encargado o con el dueño?

¡Gracias de antemano!

---

¡Hola!

Me gustaría hablar con la persona responsable del negocio sobre su presencia en internet. ¿Eres tú?

¡Muchas gracias!`,

  // Reino Unido: só descobre quem decide. A oferta vem depois, nas respostas prontas.
  GB: `Hi! Hope you're doing well.

Could you please tell me who is responsible for managing the business or making decisions about its website and online presence?

Thank you!

---

{saudacao}!

Could you let me know who looks after the business's website and online presence? I'd like to speak with the person in charge.

Many thanks!

---

Hi there!

Who would be the best person to speak to about the business's website and online presence? Is it the owner or the manager?

Thanks a lot!`,
};

function saudacao(pais: CodigoPais): string {
  const fuso =
    pais === "PT" ? "Europe/Lisbon" : pais === "ES" ? "Europe/Madrid" : pais === "GB" ? "Europe/London" : "America/Sao_Paulo";
  const h = Number(
    new Intl.DateTimeFormat("pt-BR", { hour: "numeric", hourCycle: "h23", timeZone: fuso }).format(new Date())
  );
  if (pais === "GB") {
    if (h < 12) return "Good morning";
    if (h < 18) return "Good afternoon";
    return "Good evening";
  }
  if (pais === "ES") {
    // Na Espanha a "tarde" vai até umas 21h
    if (h < 14) return "Buenos días";
    if (h < 21) return "Buenas tardes";
    return "Buenas noches";
  }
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
// Só fala de Instagram quando a empresa tem Instagram.
type Frases = { instaNota: string[]; nota: string[]; insta: string[]; maps: string };
function frases(pais: CodigoPais, n: string, a: number): Frases {
  if (pais === "PT")
    return {
      instaNota: [
        `Estive a ver o vosso Instagram e depois fui ao Google: nota ${n} com ${a} avaliações. Nota-se que os clientes gostam mesmo do vosso trabalho.`,
        `Vi o vosso Instagram e fiquei curioso, fui ao Google e vi ${a} avaliações com nota ${n}. Está muito bem conseguido.`,
        `Dei com o vosso Instagram e depois vi que têm nota ${n} no Google, com ${a} avaliações. Isso diz muito do vosso trabalho.`,
      ],
      nota: [
        `Vi-vos no Google, nota ${n} com ${a} avaliações. Não é qualquer um que consegue isso.`,
        `Encontrei-vos no Google e reparei na nota, ${n} com ${a} avaliações. Muito bom.`,
      ],
      insta: [`Estive a ver o vosso Instagram, o trabalho está muito bem feito.`, `Vi o vosso Instagram, gostei muito do trabalho.`],
      maps: `Encontrei-vos pelo Google Maps.`,
    };
  if (pais === "GB")
    return {
      instaNota: [
        `I came across your Instagram and then saw your Google reviews: ${n} stars from ${a} reviews. Your customers clearly love what you do.`,
        `I saw your Instagram and your ${n}-star rating on Google with ${a} reviews. Really impressive work.`,
      ],
      nota: [
        `I saw you on Google, ${n} stars from ${a} reviews. That's not easy to get.`,
        `I came across you on Google and noticed your rating, ${n} stars from ${a} reviews. Great job.`,
      ],
      insta: [`I had a look at your Instagram, the work looks great.`, `I saw your Instagram and really liked your work.`],
      maps: `I came across you on Google Maps.`,
    };
  if (pais === "ES")
    return {
      instaNota: [
        `Estuve viendo vuestro Instagram y luego os busqué en Google: un ${n} con ${a} reseñas. Se nota que a la gente le gusta mucho vuestro trabajo.`,
        `Vi vuestro Instagram y me picó la curiosidad, os busqué en Google y vi ${a} reseñas con un ${n}. Muy buen trabajo.`,
        `Di con vuestro Instagram y luego vi que tenéis un ${n} en Google con ${a} reseñas. Eso dice mucho de vuestro trabajo.`,
      ],
      nota: [
        `Os vi en Google, un ${n} con ${a} reseñas. No todo el mundo lo consigue.`,
        `Os encontré en Google y me fijé en la nota, un ${n} con ${a} reseñas. Muy bien.`,
      ],
      insta: [`Estuve viendo vuestro Instagram, el trabajo está muy bien hecho.`, `Vi vuestro Instagram, me gustó mucho el trabajo.`],
      maps: `Os encontré por Google Maps.`,
    };
  return {
    instaNota: [
      `Tava vendo o Instagram de vocês e depois fui no Google: nota ${n} com ${a} avaliações. Dá pra ver que o pessoal gosta mesmo do trabalho de vocês.`,
      `Vi o Instagram de vocês e fiquei curioso, fui no Google e vi ${a} avaliações com nota ${n}. Mandaram muito bem.`,
      `Caí no Instagram de vocês e depois vi que vocês têm nota ${n} no Google, com ${a} avaliações. Isso fala muito do trabalho de vocês.`,
    ],
    nota: [
      `Vi vocês no Google, nota ${n} com ${a} avaliações. Não é qualquer um que tem isso.`,
      `Achei vocês no Google e reparei na nota, ${n} com ${a} avaliações. Muito bom mesmo.`,
    ],
    insta: [`Tava vendo o Instagram de vocês, o trabalho tá muito bem feito.`, `Vi o Instagram de vocês, curti muito o trabalho.`],
    maps: `Achei vocês aqui pelo Google Maps.`,
  };
}

export function observacao(l: Lead): string {
  const n = l.nota === null ? "" : l.pais === "GB" ? l.nota.toFixed(1) : l.nota.toFixed(1).replace(".", ",");
  const notaBoa = l.nota !== null && l.nota >= 4.5 && l.avaliacoes >= 15;
  const f = frases(l.pais, n, l.avaliacoes);
  if (l.instagram && notaBoa) return escolher(f.instaNota, l.id);
  if (notaBoa) return escolher(f.nota, l.id);
  if (l.instagram) return escolher(f.insta, l.id);
  return f.maps;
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

// Mensagens editadas na versão anterior: mantém tudo menos as do Brasil e da
// Espanha, que mudaram para a abordagem de perguntar quem é o responsável.
export function semEspanhaAntiga(json: string | null): string | null {
  if (!json) return null;
  try {
    const m = JSON.parse(json);
    delete m.ES;
    delete m.BR;
    delete m.GB;
    return JSON.stringify(m);
  } catch {
    return null;
  }
}

// Primeira abordagem do disparo: só pergunta quem é o responsável (o gerente/dono)
// pelo negócio e pelo site. Curta e sem dizer que a empresa "não aparece".
export const ABORDAGEM_GERENTE: Record<CodigoPais, string> = {
  BR: MENSAGENS_PADRAO.BR,
  PT: `Olá! Tudo bem?

Poderia dizer-me quem é a pessoa responsável pelo negócio ou por decidir sobre o site e a presença online?

Muito obrigado!

---

{saudacao}! Tudo bem?

Com quem posso falar sobre o site e a presença online da empresa? Seria com o responsável ou com o gerente?

Obrigado desde já!

---

Olá, {saudacao}!

Gostaria de falar com a pessoa responsável pela empresa sobre a presença dela na internet. Seria consigo?

Muito obrigado!`,
  ES: MENSAGENS_PADRAO.ES,
  GB: MENSAGENS_PADRAO.GB,
};
