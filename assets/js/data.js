// =========================================================
// Catálogo DR Tricogold — edite preços e itens aqui.
// price: número em reais. old: preço "de" (opcional).
// cat: crescimento | tratamento | finalizacao | suplementos (pode ter mais de uma)
// =========================================================

export const WHATSAPP = '5595999044277';

export const PRODUCTS = [
  { id: 'boost-hair', name: 'Daisy Boost Hair', desc: 'Kit de tratamento para estimular o crescimento capilar.', price: 350, old: 380, cat: ['crescimento'], img: 'boost-hair', badge: 'Crescimento' },
  { id: 'nutrihair', name: 'Daisy Nutrihair', desc: 'Suplemento em cápsulas: fórmula premium para cabelo, pele e unhas.', price: 139.9, old: 149, cat: ['crescimento', 'suplementos'], img: 'nutrihair', badge: 'Queda' },
  { id: 'grow-up', name: 'Grow Up Therapy', desc: 'Cuidado completo para cabelos mais fortes e saudáveis.', price: 229.9, cat: ['crescimento'], img: 'grow-up' },
  { id: 'revita-therapy', name: 'Revita Therapy', desc: 'Linha de fortalecimento e terapia capilar com melaleuca e alecrim.', price: 249.9, cat: ['crescimento', 'tratamento'], img: 'revita-therapy' },
  { id: 'monjaro-defense', name: 'Monjaro Defense', desc: 'Tônico capilar DR Tricogold.', price: 109.9, cat: ['crescimento'], img: 'monjaro-defense' },
  { id: 'realinhamento', name: 'Realinhamento Terapêutico', desc: 'Sem pausa, com tecnologia de ozônio: alinhamento, brilho e redução do frizz.', price: 380, cat: ['tratamento'], img: 'realinhamento' },
  { id: 'cronograma', name: 'Cronograma Capilar', desc: 'Kit completo de nutrição, reconstrução e hidratação.', price: 379.9, cat: ['tratamento'], img: 'cronograma' },
  { id: 'cauterizacao', name: 'Cauterização 1 L', desc: 'Passo único: repara, protege e sela os fios.', price: 169.9, cat: ['tratamento'], img: 'cauterizacao' },
  { id: 'banana-mel', name: 'Kit Banana & Mel', desc: 'Shampoo, leave-in e máscara efeito teia com extrato de banana, mel e aminoácidos.', price: 169.9, cat: ['tratamento'], img: 'banana-mel' },
  { id: 'repair-therapy', name: 'Repair Therapy', desc: 'Fluido fortificante para fios fragilizados.', price: 129.9, cat: ['tratamento'], img: 'repair-therapy' },
  { id: 'nutrisilk', name: 'NutriSilk', desc: 'Máscara efeito teia de reparação e nutrição intensa, 300 g.', price: 79.9, cat: ['tratamento'], img: 'nutrisilk' },
  { id: 'coconut', name: 'Coconut', desc: 'Máscara capilar com óleo de coco, aminoácidos e vitamina E, 300 g.', price: 69.99, cat: ['tratamento'], img: 'coconut' },
  { id: 'cachea', name: 'Cacheá', desc: 'Modelador de cachos: definição prolongada, brilho e controle do frizz.', price: 139.9, cat: ['finalizacao'], img: 'cachea' },
  { id: 'reparador-pontas', name: 'Reparador de Pontas', desc: 'Silicone + vitamina E para pontas seladas e brilhantes.', price: 79.9, cat: ['finalizacao'], img: 'reparador-pontas' },
  { id: 'bb-cream', name: 'BB Cream 10 em 1', desc: 'Leave-in multifuncional com proteção térmica.', price: 69.9, cat: ['finalizacao'], img: 'bb-cream' },
  { id: 'defrizante', name: 'Defrizante Termoativado', desc: 'Disciplina e proteção: controle do frizz, brilho intenso e toque sedoso.', price: 67.9, cat: ['finalizacao'], img: 'defrizante',
    variants: [{ label: '120 ml', price: 67.9 }, { label: '300 ml', price: 89.9 }] },
  { id: 'creatina', name: 'Creatina White Gold', desc: '100% creatina monohidratada, zero açúcar, 300 g. Laudo de pureza.', price: 129.9, cat: ['suplementos'], img: 'creatina', badge: 'Lançamento' }
];

// Materiais digitais (vendidos pela Eduzz).
// Quando tiver o link do checkout, preencha "url" e o botão abre direto a Eduzz.
export const DIGITALS = [
  { name: 'Guia de Fórmulas TricoExpert — 50 fórmulas + protocolos', price: 97, img: 'guia-tricoexpert', url: '' },
  { name: 'Apostila Terapia Capilar Estética', price: 79, img: 'apostila-terapia', url: '' },
  { name: 'Apostila editável Micropigmentação Labial', price: 69.9, img: 'apostila-labial', url: '' },
  { name: 'Apostila de Micropigmentação', price: 59.9, img: 'apostila-micropigmentacao', url: '' },
  { name: 'E-book Henna Lips', price: 59.9, img: 'ebook-henna-lips', url: '' },
  { name: 'Apostila editável Lash', price: 47.9, img: 'apostila-lash', url: '' },
  { name: 'Curso de Automaquiagem', price: 27, img: 'automaquiagem', url: '' },
  { name: 'Ficha de Anamnese Capilar', price: 14.9, img: 'ficha-anamnese', url: '' }
];
