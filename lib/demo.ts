// Site demo automático de cada lead: o mesmo modelo, personalizado com o nome,
// nicho, cidade, nota e WhatsApp da empresa. Serve para mostrar ao cliente
// "como ficaria o site de vocês" antes de ele pagar.

import type { CodigoPais } from "./locais";
import type { Lead } from "./filtro";

export type DadosDemo = {
  nome: string;
  nicho: string;
  cidade: string;
  whatsapp: string | null;
  instagram: string | null;
  nota: number | null;
  avaliacoes: number;
  endereco: string;
  mapa: string;
  pais: CodigoPais;
  meuNome: string;
};

type Idioma = "pt" | "pt-PT" | "es" | "en";
export function idiomaDe(pais: CodigoPais): Idioma {
  return pais === "ES" ? "es" : pais === "GB" ? "en" : pais === "PT" ? "pt-PT" : "pt";
}

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

// ---------- Visual por tipo de negócio ----------
export type Tema = {
  id: string;
  fundo: string;
  texto: string;
  suave: string;
  destaque: string;
  destaqueTexto: string;
  cartao: string;
  fonteTitulo: string;
  googleFonts: string;
  icones: string[];
};

const TEMAS: { chaves: RegExp; tema: Tema }[] = [
  {
    chaves: /pilates|yoga|fisio|osteop|quiropr|massag|physio/,
    tema: {
      id: "calma", fundo: "#f4f1ea", texto: "#1f2a22", suave: "#5f6b62", destaque: "#4f7356", destaqueTexto: "#fff",
      cartao: "#fffdf8", fonteTitulo: "'Fraunces', Georgia, serif",
      googleFonts: "Fraunces:opsz,wght@9..144,500;9..144,700", icones: ["🧘", "🌿", "💪", "🤍"],
    },
  },
  {
    chaves: /pet|tosa|canin|perr|mascot|grooming|dog|veterin|cachorr/,
    tema: {
      id: "pet", fundo: "#fff6ec", texto: "#2b1c12", suave: "#7a6150", destaque: "#e46a24", destaqueTexto: "#fff",
      cartao: "#ffffff", fonteTitulo: "'Fredoka', system-ui, sans-serif",
      googleFonts: "Fredoka:wght@500;600;700", icones: ["🐶", "🛁", "✂️", "❤️"],
    },
  },
  {
    chaves: /barb|barber/,
    tema: {
      id: "barbearia", fundo: "#111111", texto: "#f4efe6", suave: "#b9b1a5", destaque: "#c9a15b", destaqueTexto: "#111",
      cartao: "#1b1b1b", fonteTitulo: "'Oswald', Impact, sans-serif",
      googleFonts: "Oswald:wght@500;700", icones: ["💈", "✂️", "🧔", "⭐"],
    },
  },
  {
    chaves: /estetic|beleza|unha|nail|sobrancel|lash|cilio|harmoniz|beauty|salao|salon|cabel|peluquer|hair|depil|maquia|spa/,
    tema: {
      id: "beleza", fundo: "#f9efeb", texto: "#2e1d20", suave: "#7d6166", destaque: "#b0566a", destaqueTexto: "#fff",
      cartao: "#fffaf8", fonteTitulo: "'Cormorant Garamond', Georgia, serif",
      googleFonts: "Cormorant+Garamond:wght@500;700", icones: ["✨", "💅", "🌸", "💖"],
    },
  },
  {
    chaves: /reform|marmor|constru|pedreir|fontan|encanad|eletric|pintor|serralh|vidrac|telhad|builder|plumb|roof|carpint|aluminio|albanil/,
    tema: {
      id: "obra", fundo: "#1c2228", texto: "#f1f3f5", suave: "#aab4be", destaque: "#f2a33a", destaqueTexto: "#1c2228",
      cartao: "#252d35", fonteTitulo: "'Archivo Black', Impact, sans-serif",
      googleFonts: "Archivo+Black", icones: ["🏗️", "📐", "🔧", "✅"],
    },
  },
];

const TEMA_PADRAO: Tema = {
  id: "padrao", fundo: "#f5f7fb", texto: "#14213d", suave: "#5b6478", destaque: "#1f5eff", destaqueTexto: "#fff",
  cartao: "#ffffff", fonteTitulo: "'Manrope', system-ui, sans-serif",
  googleFonts: "Manrope:wght@600;800", icones: ["⭐", "🤝", "📍", "💬"],
};

export function temaDo(nicho: string): Tema {
  const n = norm(nicho);
  return TEMAS.find((t) => t.chaves.test(n))?.tema ?? TEMA_PADRAO;
}

// ---------- Textos ----------
type Servicos = Record<string, [string, string][]>;

const SERVICOS: Record<Idioma, Servicos> = {
  pt: {
    calma: [["Aulas individuais", "Atenção total ao seu corpo e ao seu ritmo."], ["Aulas em grupo", "Turmas pequenas, com acompanhamento de perto."], ["Postura e dores", "Exercícios para aliviar a coluna e o dia a dia."], ["Aula experimental", "Venha conhecer o espaço antes de começar."]],
    pet: [["Banho", "Produtos suaves e secagem com carinho."], ["Tosa", "Higiênica, na tesoura ou na máquina, do jeito que você gosta."], ["Hidratação", "Pelo macio, brilhante e cheiroso por mais tempo."], ["Leva e traz", "Buscamos e entregamos o seu pet, consulte."]],
    barbearia: [["Corte", "Do clássico ao moderno, com acabamento na navalha."], ["Barba", "Toalha quente e desenho alinhado ao seu rosto."], ["Corte + barba", "O combo completo para sair renovado."], ["Sobrancelha", "Detalhe que faz diferença no visual."]],
    beleza: [["Tratamentos faciais", "Pele cuidada com técnicas atuais."], ["Unhas", "Manicure, pedicure e alongamento."], ["Sobrancelhas e cílios", "Design que valoriza o seu olhar."], ["Avaliação", "Conversamos para indicar o melhor para você."]],
    obra: [["Reformas completas", "Do projeto à entrega, com prazo combinado."], ["Acabamentos", "Pisos, revestimentos e pintura com capricho."], ["Pequenos reparos", "Resolvemos rápido o que está incomodando."], ["Orçamento sem custo", "Visitamos e passamos o valor certinho."]],
    padrao: [["Atendimento de qualidade", "Cuidado em cada detalhe do serviço."], ["Profissionais experientes", "Quem entende do assunto cuidando de você."], ["Preço justo", "Orçamento claro, sem surpresa."], ["Fácil de falar", "Chame no WhatsApp e responda na hora."]],
  },
  "pt-PT": {} as Servicos,
  es: {
    calma: [["Clases individuales", "Atención total a tu cuerpo y a tu ritmo."], ["Clases en grupo", "Grupos reducidos y seguimiento cercano."], ["Postura y dolores", "Ejercicios para aliviar la espalda."], ["Clase de prueba", "Ven a conocer el centro antes de empezar."]],
    pet: [["Baño", "Productos suaves y secado con mimo."], ["Corte y arreglo", "A tijera o a máquina, como más te guste."], ["Hidratación", "Pelo suave, brillante y oliendo bien."], ["Recogida", "Recogemos y llevamos a tu mascota, consúltanos."]],
    barbearia: [["Corte", "Del clásico al moderno, con acabado a navaja."], ["Barba", "Toalla caliente y perfilado a tu medida."], ["Corte + barba", "El combo completo para salir como nuevo."], ["Cejas", "Un detalle que cambia el look."]],
    beleza: [["Tratamientos faciales", "Tu piel cuidada con técnicas actuales."], ["Uñas", "Manicura, pedicura y esmaltado."], ["Cejas y pestañas", "Un diseño que realza tu mirada."], ["Valoración", "Te aconsejamos lo mejor para ti."]],
    obra: [["Reformas integrales", "Del proyecto a la entrega, en el plazo acordado."], ["Acabados", "Suelos, alicatados y pintura con cuidado."], ["Pequeñas reparaciones", "Lo arreglamos rápido."], ["Presupuesto sin compromiso", "Vamos, medimos y te damos precio cerrado."]],
    padrao: [["Atención de calidad", "Cuidamos cada detalle."], ["Profesionales con experiencia", "Gente que sabe lo que hace."], ["Precio justo", "Presupuesto claro, sin sorpresas."], ["Fácil de contactar", "Escríbenos por WhatsApp."]],
  },
  en: {
    calma: [["Private sessions", "Full attention to your body and pace."], ["Group classes", "Small groups with close guidance."], ["Posture & pain relief", "Exercises that ease your back."], ["Trial class", "Come and see the studio first."]],
    pet: [["Bath & dry", "Gentle products and careful drying."], ["Full groom", "Scissor or clipper cut, just how you like it."], ["Coat treatment", "Soft, shiny and smelling great."], ["Pick-up & drop-off", "We collect and return your pet, just ask."]],
    barbearia: [["Haircut", "Classic to modern, with a sharp finish."], ["Beard trim", "Hot towel and a clean line-up."], ["Cut + beard", "The full package."], ["Eyebrows", "The detail that sharpens the look."]],
    beleza: [["Facials", "Skin care with up-to-date techniques."], ["Nails", "Manicure, pedicure and extensions."], ["Brows & lashes", "A design that frames your eyes."], ["Consultation", "We'll recommend what suits you best."]],
    obra: [["Full renovations", "From plan to handover, on schedule."], ["Finishes", "Flooring, tiling and decorating done right."], ["Small repairs", "Fixed quickly and properly."], ["Free quote", "We visit, measure and give a fixed price."]],
    padrao: [["Quality service", "Care in every detail."], ["Experienced team", "People who know what they're doing."], ["Fair prices", "Clear quotes, no surprises."], ["Easy to reach", "Message us on WhatsApp."]],
  },
};
SERVICOS["pt-PT"] = SERVICOS.pt;

type Textos = {
  chamar: string; em: string; avaliacoes: string; semAvaliacao: string; servicos: string; porque: (n?: string) => string;
  motivos: (d: DadosDemo) => [string, string][]; galeria: string; foto: string; onde: string; verMapa: string;
  ctaTitulo: string; ctaTexto: string; instagram: string; faixa: (m: string) => string; rodape: string;
};

const estrela = (d: DadosDemo, sep: string) => (d.nota ? d.nota.toFixed(1).replace(".", sep) : "");

export const TEXTOS: Record<Idioma, Textos> = {
  pt: {
    chamar: "Chamar no WhatsApp", em: "em", avaliacoes: "avaliações no Google", semAvaliacao: "Atendimento de confiança",
    servicos: "O que fazemos", porque: () => "Por que escolher a gente",
    motivos: (d) => [
      ["Bem avaliada", d.nota ? `Nota ${estrela(d, ",")} no Google, com ${d.avaliacoes} avaliações de clientes.` : "Clientes que voltam e indicam."],
      ["Perto de você", `Atendimento em ${d.cidade || "sua região"}, sem complicação.`],
      ["Fácil de agendar", "Chame no WhatsApp e combine o melhor horário."],
    ],
    galeria: "Nosso trabalho", foto: "Foto de vocês aqui", onde: "Onde estamos", verMapa: "Abrir no Google Maps",
    ctaTitulo: "Vamos conversar?", ctaTexto: "Mande uma mensagem e responderemos o mais rápido possível.", instagram: "Instagram",
    faixa: (m) => `Prévia do site feita${m ? ` por ${m}` : ""}. As fotos e textos de vocês entram aqui.`, rodape: "Todos os direitos reservados.",
  },
  "pt-PT": {
    chamar: "Falar no WhatsApp", em: "em", avaliacoes: "avaliações no Google", semAvaliacao: "Atendimento de confiança",
    servicos: "O que fazemos", porque: () => "Porquê escolher-nos",
    motivos: (d) => [
      ["Bem avaliada", d.nota ? `Nota ${estrela(d, ",")} no Google, com ${d.avaliacoes} avaliações de clientes.` : "Clientes que voltam e recomendam."],
      ["Perto de si", `Atendimento em ${d.cidade || "na sua zona"}, sem complicações.`],
      ["Fácil de marcar", "Envie mensagem pelo WhatsApp e combine o melhor horário."],
    ],
    galeria: "O nosso trabalho", foto: "A vossa foto aqui", onde: "Onde estamos", verMapa: "Abrir no Google Maps",
    ctaTitulo: "Vamos falar?", ctaTexto: "Envie uma mensagem e respondemos o mais rápido possível.", instagram: "Instagram",
    faixa: (m) => `Pré-visualização do site feita${m ? ` por ${m}` : ""}. As vossas fotos e textos entram aqui.`, rodape: "Todos os direitos reservados.",
  },
  es: {
    chamar: "Escríbenos por WhatsApp", em: "en", avaliacoes: "reseñas en Google", semAvaliacao: "Atención de confianza",
    servicos: "Nuestros servicios", porque: () => "Por qué elegirnos",
    motivos: (d) => [
      ["Muy bien valorados", d.nota ? `${estrela(d, ",")} en Google, con ${d.avaliacoes} reseñas de clientes.` : "Clientes que repiten y nos recomiendan."],
      ["Cerca de ti", `Te atendemos en ${d.cidade || "tu zona"}, sin complicaciones.`],
      ["Fácil de reservar", "Escríbenos por WhatsApp y elige tu hora."],
    ],
    galeria: "Nuestro trabajo", foto: "Vuestra foto aquí", onde: "Dónde estamos", verMapa: "Abrir en Google Maps",
    ctaTitulo: "¿Hablamos?", ctaTexto: "Mándanos un mensaje y te respondemos lo antes posible.", instagram: "Instagram",
    faixa: (m) => `Vista previa de la web hecha${m ? ` por ${m}` : ""}. Aquí irán vuestras fotos y textos.`, rodape: "Todos los derechos reservados.",
  },
  en: {
    chamar: "Message us on WhatsApp", em: "in", avaliacoes: "Google reviews", semAvaliacao: "Trusted local service",
    servicos: "What we do", porque: () => "Why choose us",
    motivos: (d) => [
      ["Highly rated", d.nota ? `Rated ${estrela(d, ".")} on Google from ${d.avaliacoes} customer reviews.` : "Customers who come back and recommend us."],
      ["Local to you", `Serving ${d.cidade || "your area"}, hassle-free.`],
      ["Easy to book", "Message us on WhatsApp and pick a time."],
    ],
    galeria: "Our work", foto: "Your photo here", onde: "Find us", verMapa: "Open in Google Maps",
    ctaTitulo: "Let's talk", ctaTexto: "Send us a message and we'll get back to you quickly.", instagram: "Instagram",
    faixa: (m) => `Website preview made${m ? ` by ${m}` : ""}. Your own photos and text go here.`, rodape: "All rights reserved.",
  },
};

export function servicosDe(tema: Tema, pais: CodigoPais): [string, string][] {
  return SERVICOS[idiomaDe(pais)][tema.id] ?? SERVICOS[idiomaDe(pais)].padrao;
}

// ---------- Links ----------
// Place ID do Google (começa com ChIJ, Eh, Gh...): link curto /demo/<id>.
// Sem ele (CSV antigo): os dados vão no próprio link, codificados.
const ePlaceId = (s: string | undefined | null) => !!s && /^[A-Za-z0-9_-]{20,}$/.test(s) && !/^\d+$/.test(s);

function base64url(texto: string): string {
  const bytes = new TextEncoder().encode(texto);
  let bin = "";
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function linkDemo(l: Lead, nicho: string, meuNome: string, origem: string): string {
  const q = new URLSearchParams();
  if (nicho.trim()) q.set("n", nicho.trim());
  if (meuNome.trim()) q.set("m", meuNome.trim());
  q.set("p", l.pais);
  const pid = l.placeId ?? (ePlaceId(l.id) ? l.id : null);
  if (pid) return `${origem}/demo/${pid}?${q}`;
  const d = {
    nome: l.nome, cidade: l.cidade, whatsapp: l.whatsapp, instagram: l.instagram, nota: l.nota,
    avaliacoes: l.avaliacoes, endereco: l.endereco, mapa: l.mapa,
  };
  q.set("d", base64url(JSON.stringify(d)));
  return `${origem}/demo?${q}`;
}

// ---------- Instagram ----------
export function usuarioInstagram(url: string | null | undefined): string | null {
  const m = url?.match(/instagram\.com\/([A-Za-z0-9._]+)/i);
  if (!m) return null;
  const u = m[1];
  return ["p", "reel", "explore", "stories", "accounts"].includes(u.toLowerCase()) ? null : u;
}

export function linkDirect(url: string | null | undefined): string | null {
  const u = usuarioInstagram(url);
  return u ? `https://ig.me/m/${u}` : null;
}

// Linha que vai no fim da mensagem do Instagram, com o link do site demo.
export const LINHA_DEMO: Record<CodigoPais, string> = {
  BR: "Inclusive, já preparei uma prévia de como poderia ficar o site de vocês: {link}",
  PT: "Aliás, já preparei uma pré-visualização de como poderia ficar o vosso site: {link}",
  ES: "Por cierto, ya he preparado una vista previa de cómo podría quedar vuestra web: {link}",
  GB: "By the way, I've already put together a preview of how your website could look: {link}",
};
