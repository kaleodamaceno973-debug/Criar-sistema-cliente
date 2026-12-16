export type CodigoPais = "BR" | "PT" | "ES" | "GB";

export type Regiao = {
  id: string;
  nome: string; // nome do estado / distrito
  capital: string; // cidade usada na busca "país inteiro"
};

export type Pais = {
  codigo: CodigoPais;
  nome: string;
  idioma: string; // languageCode da Google Places API
  ddi: string; // código do país no WhatsApp
  nomeRegiao: string; // "Estado" ou "Distrito"
  bandeira: string;
  opcaoPais: string; // texto da opção "país inteiro"
  opcaoRegiao: string; // texto da opção "uma região"
  exemploCidade: string;
  conector: string; // "em" / "en" / "in" no texto da busca
  regioes: Regiao[];
  // Textos de busca enviados ao Google para cada tipo de abrangência
  buscaPais: (r: Regiao) => string;
  buscaRegiao: (r: Regiao) => string;
  buscaCidade: (cidade: string, r: Regiao) => string;
};

const ESTADOS: Regiao[] = [
  { id: "AC", nome: "Acre", capital: "Rio Branco" },
  { id: "AL", nome: "Alagoas", capital: "Maceió" },
  { id: "AP", nome: "Amapá", capital: "Macapá" },
  { id: "AM", nome: "Amazonas", capital: "Manaus" },
  { id: "BA", nome: "Bahia", capital: "Salvador" },
  { id: "CE", nome: "Ceará", capital: "Fortaleza" },
  { id: "DF", nome: "Distrito Federal", capital: "Brasília" },
  { id: "ES", nome: "Espírito Santo", capital: "Vitória" },
  { id: "GO", nome: "Goiás", capital: "Goiânia" },
  { id: "MA", nome: "Maranhão", capital: "São Luís" },
  { id: "MT", nome: "Mato Grosso", capital: "Cuiabá" },
  { id: "MS", nome: "Mato Grosso do Sul", capital: "Campo Grande" },
  { id: "MG", nome: "Minas Gerais", capital: "Belo Horizonte" },
  { id: "PA", nome: "Pará", capital: "Belém" },
  { id: "PB", nome: "Paraíba", capital: "João Pessoa" },
  { id: "PR", nome: "Paraná", capital: "Curitiba" },
  { id: "PE", nome: "Pernambuco", capital: "Recife" },
  { id: "PI", nome: "Piauí", capital: "Teresina" },
  { id: "RJ", nome: "Rio de Janeiro", capital: "Rio de Janeiro" },
  { id: "RN", nome: "Rio Grande do Norte", capital: "Natal" },
  { id: "RS", nome: "Rio Grande do Sul", capital: "Porto Alegre" },
  { id: "RO", nome: "Rondônia", capital: "Porto Velho" },
  { id: "RR", nome: "Roraima", capital: "Boa Vista" },
  { id: "SC", nome: "Santa Catarina", capital: "Florianópolis" },
  { id: "SP", nome: "São Paulo", capital: "São Paulo" },
  { id: "SE", nome: "Sergipe", capital: "Aracaju" },
  { id: "TO", nome: "Tocantins", capital: "Palmas" },
];

const DISTRITOS: Regiao[] = [
  { id: "AVR", nome: "Aveiro", capital: "Aveiro" },
  { id: "BEJ", nome: "Beja", capital: "Beja" },
  { id: "BRG", nome: "Braga", capital: "Braga" },
  { id: "BGC", nome: "Bragança", capital: "Bragança" },
  { id: "CTB", nome: "Castelo Branco", capital: "Castelo Branco" },
  { id: "CBR", nome: "Coimbra", capital: "Coimbra" },
  { id: "EVR", nome: "Évora", capital: "Évora" },
  { id: "FAR", nome: "Faro", capital: "Faro" },
  { id: "GRD", nome: "Guarda", capital: "Guarda" },
  { id: "LRA", nome: "Leiria", capital: "Leiria" },
  { id: "LSB", nome: "Lisboa", capital: "Lisboa" },
  { id: "PTG", nome: "Portalegre", capital: "Portalegre" },
  { id: "PRT", nome: "Porto", capital: "Porto" },
  { id: "STR", nome: "Santarém", capital: "Santarém" },
  { id: "STB", nome: "Setúbal", capital: "Setúbal" },
  { id: "VCT", nome: "Viana do Castelo", capital: "Viana do Castelo" },
  { id: "VRL", nome: "Vila Real", capital: "Vila Real" },
  { id: "VIS", nome: "Viseu", capital: "Viseu" },
  { id: "ACO", nome: "Açores", capital: "Ponta Delgada" },
  { id: "MAD", nome: "Madeira", capital: "Funchal" },
];

const COMUNIDADES: Regiao[] = [
  { id: "AND", nome: "Andalucía", capital: "Sevilla" },
  { id: "ARA", nome: "Aragón", capital: "Zaragoza" },
  { id: "AST", nome: "Asturias", capital: "Oviedo" },
  { id: "BAL", nome: "Islas Baleares", capital: "Palma" },
  { id: "CAN", nome: "Canarias", capital: "Las Palmas de Gran Canaria" },
  { id: "CNT", nome: "Cantabria", capital: "Santander" },
  { id: "CLM", nome: "Castilla-La Mancha", capital: "Toledo" },
  { id: "CYL", nome: "Castilla y León", capital: "Valladolid" },
  { id: "CAT", nome: "Cataluña", capital: "Barcelona" },
  { id: "VAL", nome: "Comunidad Valenciana", capital: "Valencia" },
  { id: "EXT", nome: "Extremadura", capital: "Badajoz" },
  { id: "GAL", nome: "Galicia", capital: "Vigo" },
  { id: "MAD", nome: "Comunidad de Madrid", capital: "Madrid" },
  { id: "MUR", nome: "Región de Murcia", capital: "Murcia" },
  { id: "NAV", nome: "Navarra", capital: "Pamplona" },
  { id: "PVA", nome: "País Vasco", capital: "Bilbao" },
  { id: "RIO", nome: "La Rioja", capital: "Logroño" },
];

const CIDADES_UK: Regiao[] = [
  { id: "LON", nome: "London", capital: "London" },
  { id: "BIR", nome: "Birmingham", capital: "Birmingham" },
  { id: "MAN", nome: "Manchester", capital: "Manchester" },
  { id: "LDS", nome: "Leeds", capital: "Leeds" },
  { id: "LIV", nome: "Liverpool", capital: "Liverpool" },
  { id: "SHF", nome: "Sheffield", capital: "Sheffield" },
  { id: "BRS", nome: "Bristol", capital: "Bristol" },
  { id: "NCL", nome: "Newcastle upon Tyne", capital: "Newcastle upon Tyne" },
  { id: "NOT", nome: "Nottingham", capital: "Nottingham" },
  { id: "LEI", nome: "Leicester", capital: "Leicester" },
  { id: "SOU", nome: "Southampton", capital: "Southampton" },
  { id: "BRI", nome: "Brighton", capital: "Brighton" },
  { id: "CDF", nome: "Cardiff (Wales)", capital: "Cardiff" },
  { id: "GLA", nome: "Glasgow (Scotland)", capital: "Glasgow" },
  { id: "EDI", nome: "Edinburgh (Scotland)", capital: "Edinburgh" },
  { id: "BEL", nome: "Belfast (N. Ireland)", capital: "Belfast" },
];

export const PAISES: Record<CodigoPais, Pais> = {
  BR: {
    codigo: "BR",
    nome: "Brasil",
    idioma: "pt-BR",
    ddi: "55",
    nomeRegiao: "Estado",
    bandeira: "🇧🇷",
    opcaoPais: "Todo o Brasil (27 capitais)",
    opcaoRegiao: "Um estado",
    exemploCidade: "ex.: Campinas",
    conector: "em",
    regioes: ESTADOS,
    buscaPais: (r) => `${r.capital}, ${r.id}`,
    buscaRegiao: (r) => `estado de ${r.nome}`,
    buscaCidade: (c, r) => `${c}, ${r.id}`,
  },
  PT: {
    codigo: "PT",
    nome: "Portugal",
    idioma: "pt-PT",
    ddi: "351",
    nomeRegiao: "Distrito",
    bandeira: "🇵🇹",
    opcaoPais: "Todo Portugal (20 distritos e ilhas)",
    opcaoRegiao: "Um distrito",
    exemploCidade: "ex.: Guimarães",
    conector: "em",
    regioes: DISTRITOS,
    buscaPais: (r) => `${r.capital}, Portugal`,
    buscaRegiao: (r) =>
      r.id === "ACO" || r.id === "MAD" ? `${r.nome}, Portugal` : `distrito de ${r.nome}, Portugal`,
    buscaCidade: (c) => `${c}, Portugal`,
  },
  ES: {
    codigo: "ES",
    nome: "Espanha",
    idioma: "es",
    ddi: "34",
    nomeRegiao: "Comunidade",
    bandeira: "🇪🇸",
    opcaoPais: "Toda a Espanha (17 comunidades)",
    opcaoRegiao: "Uma comunidade",
    exemploCidade: "ex.: Valencia",
    conector: "en",
    regioes: COMUNIDADES,
    buscaPais: (r) => `${r.capital}, España`,
    buscaRegiao: (r) => `${r.nome}, España`,
    buscaCidade: (c) => `${c}, España`,
  },
  GB: {
    codigo: "GB",
    nome: "Reino Unido",
    idioma: "en-GB",
    ddi: "44",
    nomeRegiao: "Cidade grande",
    bandeira: "🇬🇧",
    opcaoPais: "Todo o Reino Unido (16 cidades grandes)",
    opcaoRegiao: "Uma cidade grande da lista",
    exemploCidade: "ex.: Reading",
    conector: "in",
    regioes: CIDADES_UK,
    buscaPais: (r) => `${r.capital}, UK`,
    buscaRegiao: (r) => `${r.capital}, UK`,
    buscaCidade: (c) => `${c}, UK`,
  },
};
