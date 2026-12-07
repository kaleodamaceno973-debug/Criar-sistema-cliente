import type { CodigoPais } from "./locais";
import type { Lead } from "./filtro";

// Campos que podem ser usados na mensagem:
// {saudacao} Bom dia / Boa tarde / Boa noite (pela hora atual)
// {nome}     nome da empresa
// {nicho}    o que você pesquisou (ex.: barbearia)
// {cidade}   cidade da empresa
// {elogio}   frase citando a nota no Google (só aparece se a nota for boa)

export const MENSAGENS_PADRAO: Record<CodigoPais, string> = {
  BR: `{saudacao}! Falo com o responsável por {nome}?

{elogio}Mas notei uma coisa: vocês ainda não têm um site. Hoje, quando alguém pesquisa "{nicho} em {cidade}" no Google, quem tem site aparece primeiro, e esse cliente acaba indo para o concorrente.

Eu crio sites profissionais para negócios como o de vocês:
✅ Aparece no Google
✅ Botão direto para o WhatsApp
✅ Bonito e rápido no celular
✅ Pronto em poucos dias

Já pensei em um modelo para {nome}. Posso te mandar uma prévia gratuita, sem compromisso?`,

  PT: `{saudacao}! Falo com o responsável por {nome}?

{elogio}No entanto, reparei que ainda não têm um site. Hoje, quando alguém procura "{nicho} em {cidade}" no Google, quem tem site aparece primeiro, e esse cliente acaba por ir para a concorrência.

Crio sites profissionais para negócios como o vosso:
✅ Visível no Google
✅ Botão direto para o WhatsApp
✅ Rápido e bonito no telemóvel
✅ Pronto em poucos dias

Já pensei num modelo para {nome}. Posso enviar-lhe uma pré-visualização gratuita, sem compromisso?`,
};

// Usa o horário do país do cliente (Portugal está 3 a 4h à frente do Brasil)
function saudacao(pais: CodigoPais): string {
  const fuso = pais === "PT" ? "Europe/Lisbon" : "America/Sao_Paulo";
  const h = Number(new Intl.DateTimeFormat("pt-BR", { hour: "numeric", hourCycle: "h23", timeZone: fuso }).format(new Date()));
  if (h < 12) return "Bom dia";
  if (h < 19) return "Boa tarde";
  return "Boa noite";
}

function elogio(l: Lead): string {
  if (l.nota === null || l.nota < 4 || l.avaliacoes < 10) return "";
  const nota = l.nota.toFixed(1).replace(".", ",");
  return l.pais === "PT"
    ? `Vi que têm nota ${nota} com ${l.avaliacoes} avaliações no Google, o que mostra a qualidade do vosso trabalho. `
    : `Vi que vocês têm nota ${nota} com ${l.avaliacoes} avaliações no Google, dá pra ver que o trabalho é bem feito. `;
}

export function montarMensagem(modelo: string, l: Lead, nicho: string): string {
  return modelo
    .replaceAll("{saudacao}", saudacao(l.pais))
    .replaceAll("{nome}", l.nome)
    .replaceAll("{nicho}", nicho.trim().toLowerCase())
    .replaceAll("{cidade}", l.cidade)
    .replaceAll("{elogio}", elogio(l));
}
