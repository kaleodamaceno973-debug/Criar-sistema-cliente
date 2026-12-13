// =========================================================
// Tainá Batista · Estética Auricular — edite aqui preços e joias.
// regions: lobulo | helix | flat | conch | daith | umbigo
// =========================================================

export const WHATSAPP = '556392726110';

export const REGIONS = {
  lobulo: 'Lóbulo',
  helix: 'Hélix',
  flat: 'Flat',
  conch: 'Conch',
  daith: 'Daith',
  umbigo: 'Umbigo'
};

const LABRET = ['helix', 'conch', 'flat', 'lobulo'];

export const JEWELS = [
  { id: 'correntaria', name: 'Correntaria', desc: 'Corrente com labrets nas extremidades. Para perfuração e atualização.', price: 230, regions: ['helix', 'lobulo'], badge: 'Destaque' },
  { id: 'celeste', name: 'Argolas Celeste', desc: 'Par de argolas cravejadas para lóbulo. 8 mm e 10 mm.', price: 200, regions: ['lobulo'] },
  { id: 'trevo', name: 'Argola Trevo', desc: 'Argola dupla cravejada para conch. 10 mm.', price: 180, regions: ['conch'] },
  { id: 'lary-dourada', name: 'Argola Lary dourada', desc: 'Par de argolas cravejadas para lóbulo. 8 mm.', price: 150, regions: ['lobulo'] },
  { id: 'lary-prata', name: 'Argola Lary prata', desc: 'Argola cravejada para lóbulo. 10 mm.', price: 150, regions: ['lobulo'] },
  { id: 'luxo', name: 'Argola Luxo', desc: 'Argola com cristais para daith.', price: 150, regions: ['daith'] },
  { id: 'umbilical', name: 'Piercing umbilical', desc: 'Piercing para umbigo com cristais.', price: 150, regions: ['umbigo'] },
  { id: 'ramo', name: 'Labret Ramo', desc: 'Ramo de cristais navete.', price: 130, regions: LABRET },
  { id: 'abelha', name: 'Labret Abelha', desc: 'Abelha dourada com cristais.', price: 130, regions: LABRET },
  { id: 'lunna', name: 'Argola Lunna', desc: 'Par de argolas com pingente de coração. 10 mm.', price: 120, regions: ['lobulo'] },
  { id: 'daith', name: 'Argola Daith', desc: 'Argola trabalhada com cristais para daith.', price: 120, regions: ['daith'] },
  { id: 'morcego', name: 'Argola Morcego', desc: 'Argola com morcego de cristais para daith.', price: 120, regions: ['daith'] },
  { id: 'frida', name: 'Argola Frida', desc: 'Argola com bolinhas e cristais para daith.', price: 120, regions: ['daith'] },
  { id: 'flor-colorida', name: 'Labret Flor colorida', desc: 'Florzinha com cristais coloridos.', price: 120, regions: LABRET },
  { id: 'luz', name: 'Argola Luz', desc: 'Argola cravejada com detalhe de bolinhas para daith.', price: 115, regions: ['daith'] },
  { id: 'glamour', name: 'Labret Glamour', desc: 'Curva de cristais para hélix, conch, flat e lóbulo. 8 mm.', price: 110, regions: LABRET },
  { id: 'd-ring', name: 'Argola D-ring', desc: 'Argola em D com cristais para conch. 12 mm.', price: 100, regions: ['conch'] },
  { id: 'festa', name: 'Argola Festa', desc: 'Argola dupla com cristais coloridos para conch.', price: 100, regions: ['conch'] },
  { id: 'mini-flor', name: 'Labret mini flor', desc: 'Florzinha delicada de cristais.', price: 90, regions: LABRET },
  { id: 'basic', name: 'Argola Basic', desc: 'Argola lisa para hélix, daith, aba nasal e lóbulo. 8 mm.', price: 70, regions: ['helix', 'daith', 'lobulo'] },
  { id: 'rosa', name: 'Labret Rosa', desc: 'Cristal rosa delicado.', price: 70, regions: LABRET },
  { id: 'ponto-de-luz', name: 'Labret ponto de luz', desc: 'Um ponto de brilho, discreto e elegante.', price: 50, regions: LABRET }
];
