// Nota de 0 a 100 de "chance de fechar a venda" de um lead.
// Ideia: empresa já estabelecida (tem avaliações), bem avaliada, numa cidade
// pequena (menos concorrência de quem vende site e o dono responde ele mesmo).

import type { Lead } from "./filtro";
import type { CodigoPais } from "./locais";

const norm = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();

// Cidades grandes de cada país (o resto conta como cidade pequena/média).
const GRANDES: Record<CodigoPais, string[]> = {
  BR: [
    "São Paulo", "Rio de Janeiro", "Belo Horizonte", "Brasília", "Salvador", "Fortaleza", "Curitiba", "Recife",
    "Porto Alegre", "Manaus", "Belém", "Goiânia", "Guarulhos", "Campinas", "São Luís", "São Gonçalo", "Maceió",
    "Duque de Caxias", "Natal", "Teresina", "Campo Grande", "São Bernardo do Campo", "João Pessoa", "Osasco",
    "Santo André", "Jaboatão dos Guararapes", "Ribeirão Preto", "Uberlândia", "Contagem", "Sorocaba", "Aracaju",
    "Feira de Santana", "Cuiabá", "Joinville", "Juiz de Fora", "Londrina", "Aparecida de Goiânia", "Florianópolis",
    "Niterói", "Ananindeua", "Porto Velho", "Serra", "Caxias do Sul", "Vila Velha", "Macapá", "Mogi das Cruzes",
    "São José dos Campos", "Santos", "Vitória", "Boa Vista", "Palmas", "Rio Branco", "Nova Iguaçu", "Belford Roxo",
  ],
  PT: [
    "Lisboa", "Porto", "Vila Nova de Gaia", "Amadora", "Braga", "Coimbra", "Funchal", "Setúbal", "Almada",
    "Sintra", "Cascais", "Loures", "Oeiras", "Odivelas", "Matosinhos", "Gondomar", "Maia",
  ],
  ES: [
    "Madrid", "Barcelona", "Valencia", "València", "Sevilla", "Zaragoza", "Málaga", "Murcia", "Palma",
    "Palma de Mallorca", "Las Palmas de Gran Canaria", "Bilbao", "Alicante", "Alacant", "Córdoba", "Valladolid",
    "Vigo", "Gijón", "L'Hospitalet de Llobregat", "Vitoria-Gasteiz", "A Coruña", "Granada", "Elche", "Elx",
    "Oviedo", "Badalona", "Cartagena", "Terrassa", "Jerez de la Frontera", "Sabadell", "Móstoles",
    "Santa Cruz de Tenerife", "Pamplona", "Almería", "Alcalá de Henares", "Fuenlabrada", "Leganés",
    "San Sebastián", "Donostia", "Getafe", "Burgos", "Albacete", "Santander", "Castellón de la Plana", "Alcorcón",
    "Logroño", "Badajoz", "Salamanca", "Huelva", "Marbella", "Lleida", "Tarragona", "León", "Cádiz",
  ],
  GB: [
    "London", "Birmingham", "Manchester", "Leeds", "Liverpool", "Sheffield", "Bristol", "Newcastle upon Tyne",
    "Newcastle", "Nottingham", "Leicester", "Southampton", "Brighton", "Cardiff", "Glasgow", "Edinburgh", "Belfast",
    "Bradford", "Coventry", "Wolverhampton", "Plymouth", "Stoke-on-Trent", "Derby", "Reading", "Portsmouth",
  ],
};
const GRANDES_NORM: Record<CodigoPais, Set<string>> = Object.fromEntries(
  Object.entries(GRANDES).map(([k, v]) => [k, new Set(v.map(norm))])
) as Record<CodigoPais, Set<string>>;

export type Porte = "pequena" | "grande" | "desconhecida";

export function porteDaCidade(cidade: string, pais: CodigoPais): Porte {
  if (!cidade.trim()) return "desconhecida";
  return GRANDES_NORM[pais]?.has(norm(cidade)) ? "grande" : "pequena";
}

export type Chance = { pontos: number; nivel: "alta" | "boa" | "baixa"; motivos: string[] };

export function chanceDeFechar(l: Lead): Chance {
  let pontos = 0;
  const motivos: string[] = [];

  // Cidade pequena: menos gente oferecendo site e o dono costuma atender.
  const porte = porteDaCidade(l.cidade, l.pais);
  if (porte === "pequena") {
    pontos += 30;
    motivos.push("cidade pequena");
  } else if (porte === "desconhecida") pontos += 12;

  // Avaliações = empresa ativa, com clientes e dinheiro entrando.
  const a = l.avaliacoes;
  if (a >= 100 && a <= 500) { pontos += 35; motivos.push(`${a} avaliações`); }
  else if (a > 500) { pontos += 28; motivos.push(`${a} avaliações`); }
  else if (a >= 30) { pontos += 30; motivos.push(`${a} avaliações`); }
  else if (a >= 10) pontos += 20;
  else if (a >= 1) pontos += 8;

  // Nota alta = dono que cuida do negócio e se importa com a imagem.
  const n = l.nota ?? 0;
  if (n >= 4.7) { pontos += 25; motivos.push("nota alta"); }
  else if (n >= 4.4) pontos += 18;
  else if (n >= 4.0) pontos += 10;

  // Instagram ativo = já investe em aparecer.
  if (l.instagram) { pontos += 10; motivos.push("tem Instagram"); }

  pontos = Math.min(100, pontos);
  const nivel = pontos >= 75 ? "alta" : pontos >= 50 ? "boa" : "baixa";
  return { pontos, nivel, motivos };
}

export function ordenarPorChance<T extends Lead>(leads: T[]): T[] {
  return [...leads].sort(
    (a, b) => chanceDeFechar(b).pontos - chanceDeFechar(a).pontos || b.avaliacoes - a.avaliacoes
  );
}
