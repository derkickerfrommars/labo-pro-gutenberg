/* Labo Pro Gutenberg : « La Relève », tous les dessins du jeu (SVG originaux, aucun fichier image).
   Fonctions pures : elles reçoivent des réglages et renvoient du SVG en texte. Aucun accès à la page. */

export const svg = (dedans, vb = '0 0 800 760', plus = 'preserveAspectRatio="xMidYMin slice"') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" ${plus} aria-hidden="true" focusable="false">${dedans}</svg>`;

// ------------------------------------------------------------------ icônes d'interface (24 × 24, au trait)

const TRAITS = {
  accueil: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',
  album: '<rect x="4" y="6" width="11" height="15" rx="2"/><path d="M9 3h9a2 2 0 012 2v12"/>',
  trophee: '<path d="M7 4h10v5a5 5 0 01-10 0zM7 6H4c0 3 1 5 4 5M17 6h3c0 3-1 5-4 5M12 14v4M8 21h8M9 18h6"/>',
  mission: '<rect x="5" y="5" width="14" height="16" rx="2"/><path d="M9 3h6v4H9zM9 12h6M9 16h4"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  fermer: '<path d="M5 5l14 14M19 5L5 19"/>',
  son: '<path d="M4 9h4l5-4v14l-5-4H4zM16.500 9a4 4 0 010 6M19 6.500a8 8 0 010 11"/>',
  muet: '<path d="M4 9h4l5-4v14l-5-4H4zM17 9.500l5 5M22 9.500l-5 5"/>',
  lire: '<path d="M8 5l11 7-11 7z" fill="currentColor"/>',
  sauver: '<path d="M12 3v11M8 10l4 4 4-4M4 16v4h16v-4"/>',
  joueurs: '<circle cx="9" cy="8" r="3.500"/><path d="M3 20c0-4 2.500-6 6-6s6 2 6 6M16 5a3.500 3.500 0 010 6.500M18 14.500c2 .8 3 2.700 3 5.500"/>',
  aide: '<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500A2.600 2.600 0 0112 7.500c1.500 0 2.600 1 2.600 2.300 0 2-2.600 2-2.600 3.900M12 16.800v.2"/>',
  labo: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3M8 15h8"/>',
  mouvement: '<path d="M3 8h11a3 3 0 10-3-3M3 12h15a3 3 0 11-3 3M3 16h7a2.500 2.500 0 11-2.500 2.500"/>',
  coeur: '<path d="M12 20S4 15 4 9a4 4 0 018-1.500A4 4 0 0120 9c0 6-8 11-8 11z"/>',
  coeurplein: '<path d="M12 20S4 15 4 9a4 4 0 018-1.500A4 4 0 0120 9c0 6-8 11-8 11z" fill="currentColor"/>',
  ampoule: '<path d="M9 17c0-2-3-3.500-3-7.500a6 6 0 0112 0c0 4-3 5.500-3 7.500zM10 21h4"/>',
  eclair: '<path d="M13 3L5 14h6l-1 7 8-11h-6z" fill="currentColor"/>',
  etoile: '<path d="M12 3l2.700 5.700 6.300.8-4.600 4.300 1.200 6.200L12 17l-5.600 3 1.200-6.200L3 9.500l6.300-.8z" fill="currentColor"/>',
  jours: '<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M4 10h16M8 3v4M16 3v4M9 15l2 2 4-4"/>',
  ecrire: '<path d="M4 20l1-5L16 4l4 4L9 19zM13.500 6.500l4 4"/>',
  imprimer: '<path d="M7 9V3h10v6M7 17H4V9h16v8h-3M7 14h10v7H7z"/>',
  cadenas: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',
  oui: '<path d="M5 12.500l5 5L19.500 7"/>',
  refaire: '<path d="M19 8a8 8 0 10.8 6M20 3v5.500h-5.500"/>',
  partager: '<path d="M12 15V3M8 6.500L12 3l4 3.500M6 11H4v10h16V11h-2"/>',
  copier: '<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V3H4v13h4"/>',
  epingle: '<path d="M12 21s7-6.500 7-11.500a7 7 0 00-14 0C5 14.500 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>',
  cible: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.500"/><path d="M12 12v.1"/>',
  fins: '<path d="M4 20V4M4 5h13l-2.500 4L17 13H4"/>',
  fleche: '<path d="M4 12h15M13 6l6 6-6 6"/>',
  loupe: '<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21"/>',
  alerte: '<path d="M12 4l9.500 16h-19zM12 10v4.500M12 17.300v.1"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.500M12 7.500v.1"/>',
  bouclier: '<path d="M12 3l8 3v6c0 5-3.500 7.500-8 9-4.500-1.500-8-4-8-9V6z"/>',
  mains: '<path d="M3 11l5-4 4 2.500L16 7l5 4-9 8zM12 9.500l-3 3.500"/>',
  oeil: '<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="3"/>',
  balance: '<path d="M12 4v16M7 20h10M5 7h14M5 7l-3 7h6zM19 7l-3 7h6z"/>',
  demi: '<circle cx="12" cy="12" r="8.500"/><path d="M12 3.500a8.500 8.500 0 010 17z" fill="currentColor"/>',
  lettres: '<path d="M3 18L8 6l5 12M4.700 14h6.600M16 18c-1.700 0-2.500-1-2.500-2.200 0-3 6-1 6-3.800 0-1.200-1-2-2.500-2s-2.500.7-2.800 1.600M19.500 12v6"/>',
  panier: '<path d="M4 10h16l-2 10H6zM8 10l3-6M16 10l-3-6"/>',
};
export const ic = (nom, classe = '') =>
  `<svg class="ic ${classe}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${TRAITS[nom]}</svg>`;

/** Signes encore écrits en emoji dans les textes d'interface : l'application les remplace par ces icônes. */
export const SIGNES = {
  '⭐': 'etoile', '💡': 'ampoule', '⚡': 'eclair', '🔁': 'refaire', '↻': 'refaire', '✅': 'oui', '✔': 'oui', '✘': 'fermer', '✕': 'fermer',
  '🃏': 'album', '🔊': 'son', '🔒': 'cadenas', '✏️': 'ecrire', '✍️': 'ecrire', '🖨️': 'imprimer', '📋': 'copier', '⬇️': 'sauver', '🎯': 'cible',
  '📌': 'epingle', '📍': 'epingle', '🔎': 'loupe', '🖍️': 'ecrire', '⚠️': 'alerte', 'ℹ️': 'info', '📝': 'ecrire', '❤️': 'coeurplein', '🖤': 'coeur', '🟡': 'demi',
};

// ------------------------------------------------------------------ lieux de stage (64 × 64)

const E = '#0c2629';
const LIEUX = {
  creche: `<path d="M6 34h24v24H6z" fill="#ff8f6b"/><path d="M34 34h24v24H34z" fill="#2fa79b"/><path d="M20 8h24v24H20z" fill="#ffcf70"/><circle cx="18" cy="46" r="6" fill="#fff3e4"/><path d="M46 38l7 14H39z" fill="#fff3e4"/><path d="M26 14h12v12H26z" fill="#c9533a"/>`,
  pmi: `<path d="M8 40h48v16H8z" fill="#2fa79b"/><path d="M4 26q28 18 56 0l-6 14H10z" fill="#fff3e4"/><circle cx="32" cy="48" r="6" fill="#fff3e4"/><path d="M32 48l3-4" stroke="${E}" stroke-width="2.500"/><circle cx="20" cy="20" r="8" fill="#f1bf9b"/><path d="M26 28q2-12 14-10 12 0 12 10-12 8-26 0z" fill="#ffb987"/>`,
  relais: `<path d="M32 6L4 30h8v28h40V30h8z" fill="#ff8f6b"/><path d="M32 6L4 30h8l20-16 20 16h8z" fill="#c9533a"/><path d="M32 52S18 43 18 34a7 7 0 0114-3 7 7 0 0114 3c0 9-14 18-14 18z" fill="#fff3e4"/>`,
  amenagement: `<path d="M6 10h52v44H6z" fill="#fff3e4"/><path d="M12 16h18v16H12zM34 16h18v10H34zM12 36h10v12H12z" fill="none" stroke="#2d7f86" stroke-width="3"/><path d="M58 24v34H24z" fill="#ffcf70"/><path d="M51 41v10H41z" fill="#c9533a"/>`,
  bibliotheque: `<path d="M8 12h12v44H8z" fill="#ff8f6b"/><path d="M22 8h10v48H22z" fill="#2fa79b"/><path d="M36 14l11-3 11 43-11 3z" fill="#ffcf70"/><path d="M8 20h12v4H8zM22 16h10v4H22zM8 46h12v4H8z" fill="#fff3e4"/><path d="M4 56h56v4H4z" fill="${E}"/>`,
  'bio-labo': `<path d="M12 54h42v6H12z" fill="#fff3e4"/><path d="M42 20q14 14 0 34h-8q16-18 4-28z" fill="#2fa79b"/><path d="M22 8l12-4 12 30-12 5z" fill="#ffb987"/><path d="M20 5l12-4 3 8-12 4z" fill="#c9533a"/><path d="M14 42h22v5H14z" fill="#fff3e4"/>`,
  'bio-microbes': `<circle cx="32" cy="32" r="27" fill="#fff3e4"/><circle cx="32" cy="32" r="22" fill="#ffcf70"/><path d="M20 24l7 5M38 18l3 8M22 44l9-2" stroke="#c9533a" stroke-width="5" stroke-linecap="round"/><circle cx="42" cy="36" r="4" fill="#125057"/><circle cx="36" cy="33" r="4" fill="#125057"/><circle cx="46" cy="43" r="4" fill="#125057"/>`,
  'bio-vaccins': `<g transform="rotate(45 32 32)"><path d="M24 12h16v30H24z" fill="#fff3e4"/><path d="M24 24h16v18H24z" fill="#4db8c4"/><path d="M20 10h24v5H20zM29 0h6v12h-6zM24-4h16v5H24z" fill="#ffb987"/><path d="M28 42h8v6h-8z" fill="#c9533a"/><path d="M31 48h2v18h-2z" fill="#fff3e4"/></g>`,
  'bio-hopital': `<path d="M32 58S4 42 4 22a14 14 0 0128-5 14 14 0 0128 5c0 20-28 36-28 36z" fill="#ff5a43"/><path d="M4 32h16l5-10 8 20 6-14 3 4h18" fill="none" stroke="#fff3e4" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`,
  'bio-neuro': `<path d="M3 32S14 12 32 12s29 20 29 20-11 20-29 20S3 32 3 32z" fill="#fff3e4"/><circle cx="32" cy="32" r="14" fill="#2fa79b"/><circle cx="32" cy="32" r="7" fill="${E}"/><circle cx="36" cy="27" r="3.500" fill="#fff3e4"/><path d="M14 8l5 7M32 3v6M50 8l-5 7" stroke="#ffcf70" stroke-width="4" stroke-linecap="round"/>`,
  'bio-soins': `<g transform="rotate(-38 32 32)"><rect x="1" y="19" width="62" height="26" rx="13" fill="#ffb987"/><path d="M20 19h24v26H20z" fill="#fff3e4"/><g fill="#c9533a"><circle cx="27" cy="27" r="2"/><circle cx="37" cy="27" r="2"/><circle cx="32" cy="32" r="2"/><circle cx="27" cy="37" r="2"/><circle cx="37" cy="37" r="2"/></g></g>`,
  'bio-maternite': `<path d="M18 24h28v32q0 5-5 5H23q-5 0-5-5z" fill="#fff3e4"/><path d="M18 36h28v20q0 5-5 5H23q-5 0-5-5z" fill="#ffe0b8"/><path d="M15 16h34v9H15z" fill="#2fa79b"/><path d="M25 16q0-5 4-6V6q0-3 3-3t3 3v4q4 1 4 6z" fill="#ffb987"/><path d="M39 32h7M41 41h5M39 50h7" stroke="#c9533a" stroke-width="3"/>`,
  'bio-anatomie': `<g transform="rotate(-42 32 32)" fill="#fff3e4"><path d="M12 25h40v14H12z"/><circle cx="10" cy="24" r="9"/><circle cx="10" cy="40" r="9"/><circle cx="54" cy="24" r="9"/><circle cx="54" cy="40" r="9"/><path d="M18 34h28" stroke="#ecd7bd" stroke-width="4" stroke-linecap="round"/></g>`,
  loisirs: `<path d="M34 3l20 20-24 22L14 20z" fill="#ff8f6b"/><path d="M34 3l20 20-22-1zM32 22l-2 23-16-25z" fill="#ffcf70"/><path d="M30 45q-12 4-6 9t-8 8" fill="none" stroke="#fff3e4" stroke-width="3.500" stroke-linecap="round"/><path d="M18 48l10 8M26 48l-8 8" stroke="#2fa79b" stroke-width="4" stroke-linecap="round"/>`,
  residence: `<path d="M14 30q0-20 18-20t18 20v16H14z" fill="#2fa79b"/><path d="M6 32q0-7 6-7t6 7v10h28V32q0-7 6-7t6 7v22H6z" fill="#8fd9d0"/><path d="M18 40h28v10H18z" fill="#fff3e4"/><path d="M12 54h5v6h-5zM47 54h5v6h-5z" fill="#ffcf70"/>`,
  projets: `<path d="M4 8h56v40H4z" fill="#fff3e4"/><path d="M10 14h14v13H10z" fill="#ff8f6b"/><path d="M28 14h14v13H28z" fill="#ffcf70"/><path d="M28 31h14v12H28z" fill="#2fa79b"/><path d="M46 14h8v13h-8z" fill="#8fd9d0"/><path d="M10 34h12M10 40h8" stroke="#c9533a" stroke-width="3" stroke-linecap="round"/><path d="M18 48h5l-5 13h-5zM41 48h5l5 13h-5z" fill="#ffb987"/>`,
  parc: `<path d="M28 34h8v26h-8z" fill="#b3603a"/><circle cx="32" cy="22" r="18" fill="#2fa79b"/><circle cx="18" cy="32" r="12" fill="#2fa79b"/><circle cx="46" cy="32" r="12" fill="#1f8a7f"/><circle cx="26" cy="20" r="3.500" fill="#ffcf70"/><circle cx="40" cy="28" r="3.500" fill="#ffcf70"/><path d="M6 58h52v4H6z" fill="#8fd9d0"/>`,
  mediatheque: `<path d="M32 16Q18 6 3 10v42q15-4 29 6 14-10 29-6V10q-15-4-29 6z" fill="#ff8f6b"/><path d="M32 18Q20 10 8 13v34q12-2 24 6 12-8 24-6V13q-12-3-24 5z" fill="#fff3e4"/><path d="M32 18v35" stroke="#ecd7bd" stroke-width="3"/><path d="M14 22q6 0 11 3M14 30q6 0 11 3M50 22q-6 0-11 3M50 30q-6 0-11 3" fill="none" stroke="#2d7f86" stroke-width="3" stroke-linecap="round"/>`,
};
export const iconeLieu = id => svg(LIEUX[id] || LIEUX.projets, '0 0 64 64', 'class="icone-lieu"');
export const lieuxDessines = Object.keys(LIEUX);

// ------------------------------------------------------------------ portraits (200 × 200)

const CARNATIONS = [['#f6d3b3', '#e0b08c'], ['#f1bf9b', '#d99f78'], ['#dca377', '#bf8258'], ['#a86f4b', '#885337'], ['#7d4e33', '#5f3822']];
const BOUCLES = [[62, 72, 17], [72, 52, 18], [94, 42, 20], [118, 44, 19], [136, 60, 17], [142, 78, 13]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('');
// Chaque coiffure : [derrière la tête, devant]
const COIFFURES = {
  court: ['', '<path d="M54 96q-8-64 46-64t46 64q-5-24-16-34-30 10-60 0-11 10-16 34z"/>'],
  meche: ['', '<path d="M54 96q-8-64 46-64 52 0 46 64-4-20-12-28-40 4-62-14-12 16-18 42z"/>'],
  boucles: ['', BOUCLES],
  afro: ['<circle cx="100" cy="74" r="62"/>', '<path d="M54 92q-2-56 46-56t46 56q-12-32-46-32t-46 32z"/>'],
  long: ['<path d="M46 96q-4-68 54-68t54 68v50q-16 12-30 8H76q-14 4-30-8z"/>', '<path d="M56 98q-2-60 44-60t44 60q-8-30-30-40-30 22-58 40z"/>'],
  carre: ['<path d="M46 94q-4-64 54-64t54 64v30q-12 8-24 6H70q-12 2-24-6z"/>', '<path d="M54 92q0-54 46-54t46 54q-14-24-46-24t-46 24z"/>'],
  chignon: ['<circle cx="100" cy="24" r="19"/>', '<path d="M54 94q-6-62 46-62t46 62q-12-34-46-34t-46 34z"/>'],
  tresses: ['<ellipse cx="46" cy="112" rx="11" ry="15"/><ellipse cx="44" cy="136" rx="10" ry="14"/><ellipse cx="154" cy="112" rx="11" ry="15"/><ellipse cx="156" cy="136" rx="10" ry="14"/>', '<path d="M54 94q-6-62 46-62t46 62q-8-30-46-36-38 6-46 36z"/>'],
  ras: ['', '<path d="M56 82q0-46 44-46t44 46q-12-18-44-18t-44 18z"/>'],
  degarni: ['', '<path d="M55 98q-12-20 2-40 4 18 5 34zM145 98q12-20-2-40-4 18-5 34z"/>'],
  duvet: ['', '<path d="M92 42q-2-16 12-20-6 8 2 12 8-6 12 0-10 0-10 10z"/>'],
  voile: ['<path d="M42 106q-6-80 58-80t58 80q2 42 18 66-38 26-76 24-38 2-76-24 16-24 18-66z"/>', '<path d="M54 100q-4-64 46-64t46 64q-10-42-46-42t-46 42z"/>'],
};
const HUMEURS = {
  neutre:  ['M72 80q9-6 18-2M110 78q9-4 18 2', 'M88 126q12 5 24 0'],
  content: ['M72 78q9-7 18-3M110 75q9-4 18 3', 'M82 121q18 20 36 0'],
  triste:  ['M72 82q8-10 18-9M110 73q10-1 18 9', 'M87 130q13-10 26 0'],
  colere:  ['M72 74q10 0 18 8M110 82q8-8 18-8', 'M86 131q14-11 28 0'],
  soucieux: ['M72 80q8-8 18-7M110 73q10-1 18 7', 'M90 127q10-3 20 0'],
};
/** Buste dessiné. age : bebe | enfant | adulte | age. Pas de cadre : le fond appartient à l'écran. */
export function portrait({ peau = 1, coiffure = 'court', cheveux = '#2b2024', habit = '#2d7f86', age = 'adulte', humeur = 'neutre', lunettes = false, blouse = false } = {}) {
  const [clair, ombre] = CARNATIONS[peau];
  const [derriere, devant] = COIFFURES[coiffure];
  const [sourcils, bouche] = HUMEURS[humeur];
  const petit = age === 'bebe' || age === 'enfant', yeux = petit ? 98 : 94, rayon = petit ? 6 : 5;
  const corps = age === 'bebe' ? `<path d="M42 200q2-42 58-46 56 4 58 46z" fill="${habit}"/><path d="M74 156q26 34 52 0l-6-6H80z" fill="#fff3e4"/>`
    : `<path d="M22 200q2-44 78-52 76 8 78 52z" fill="${blouse ? '#fff3e4' : habit}"/><path d="M100 148q76 8 78 52h-50q-2-34-28-52z" fill="#000" opacity=".1"/>`
    + (blouse ? `<path d="M80 148l20 34 20-34-8-6H88z" fill="${habit}"/>` : `<path d="M76 149q24 26 48 0l-8-7H84z" fill="#000" opacity=".16"/>`);
  return `<g fill="${cheveux}">${derriere}</g>${corps}
  <path d="M84 130h32v22q-16 16-32 0z" fill="${ombre}"/>
  <circle cx="56" cy="98" r="9" fill="${ombre}"/><circle cx="144" cy="98" r="9" fill="${ombre}"/>
  <path d="${petit ? 'M55 92q0-50 45-50t45 50q0 54-45 54T55 92z' : 'M56 88q0-46 44-46t44 46q0 60-44 60T56 88z'}" fill="${clair}"/>
  <path d="M100 148q44 0 44-58 0-26-14-38 8 70-46 92 8 4 16 4z" fill="${ombre}" opacity=".5"/>
  <g fill="${cheveux}">${devant}</g>
  ${petit ? '<circle cx="70" cy="113" r="8" fill="#ee7f66" opacity=".4"/><circle cx="130" cy="113" r="8" fill="#ee7f66" opacity=".4"/>' : ''}
  <path d="${sourcils}" fill="none" stroke="${age === 'age' ? '#a9afb9' : cheveux}" stroke-width="4" stroke-linecap="round" ${petit ? 'transform="translate(0 4)"' : ''}/>
  <g class="oeil" fill="#221a1e"><ellipse cx="81" cy="${yeux}" rx="${rayon - 1}" ry="${rayon}"/><ellipse cx="119" cy="${yeux}" rx="${rayon - 1}" ry="${rayon}"/></g>
  ${lunettes ? `<g fill="#ffffff22" stroke="#7a2f20" stroke-width="3.500"><circle cx="81" cy="${yeux}" r="15"/><circle cx="119" cy="${yeux}" r="15"/><path d="M96 ${yeux - 1}q4-3 8 0" fill="none"/></g>` : ''}
  <path d="M100 ${yeux + 4}q-5 11 2 13" fill="none" stroke="${ombre}" stroke-width="3.500" stroke-linecap="round"/>
  ${age === 'age' ? `<path d="M73 118q2 8 7 11M127 118q-2 8-7 11M84 62q16-4 32 0" fill="none" stroke="${ombre}" stroke-width="2.500" stroke-linecap="round"/>` : ''}
  <path d="${bouche}" fill="none" stroke="${peau >= 3 ? '#42180f' : '#8f3d33'}" stroke-width="4.500" stroke-linecap="round"/>`;
}

const NOIR = '#23181b', BRUN = '#5a3524', CHATAIN = '#8a5a34', BLOND = '#d9a44e', ROUX = '#b9532c', GRIS = '#dfe2e7';
const HABITS = ['#2d7f86', '#ff8f6b', '#6f5a9c', '#ffcf70', '#2fa79b', '#c9533a'];
/** Portraits proposés comme personnage de l'élève. L'identifiant (r01…) est enregistré dans le profil : ne pas le changer. */
export const AVATARS = {
  r01: { peau: 3, coiffure: 'boucles', cheveux: NOIR, habit: '#ffcf70' },
  r02: { peau: 1, coiffure: 'long', cheveux: BRUN, habit: '#2fa79b' },
  r03: { peau: 2, coiffure: 'voile', cheveux: '#6f5a9c', habit: '#54447b' },
  r04: { peau: 0, coiffure: 'meche', cheveux: ROUX, habit: '#2d7f86' },
  r05: { peau: 4, coiffure: 'tresses', cheveux: NOIR, habit: '#ff8f6b' },
  r06: { peau: 2, coiffure: 'court', cheveux: NOIR, habit: '#c9533a' },
  r07: { peau: 0, coiffure: 'carre', cheveux: BLOND, habit: '#6f5a9c', lunettes: true },
  r08: { peau: 4, coiffure: 'ras', cheveux: NOIR, habit: '#2fa79b' },
  r09: { peau: 3, coiffure: 'afro', cheveux: NOIR, habit: '#ffb987' },
  r10: { peau: 1, coiffure: 'court', cheveux: CHATAIN, habit: '#ffcf70', lunettes: true },
  r11: { peau: 2, coiffure: 'chignon', cheveux: BRUN, habit: '#2d7f86' },
  r12: { peau: 1, coiffure: 'carre', cheveux: '#2fa79b', habit: '#c9533a' },
};
/** Dessin d'un personnage d'élève, ou null pour un ancien profil dont l'avatar est un emoji. */
export const avatar = id => (Object.hasOwn(AVATARS, id) ? svg(portrait({ ...AVATARS[id], humeur: 'content' }), '14 14 172 172', 'class="avatar-dessin"') : null);

const AGES = { '👶': 'bebe', '🧒': 'enfant', '👧': 'enfant', '👦': 'enfant', '🧑': 'adulte', '👩': 'adulte', '👨': 'adulte', '👵': 'age', '👴': 'age', '🧓': 'age' };
/** Personne citée dans une question : stable d'une fois sur l'autre (la graine est l'identifiant de la question). null si personne. */
export function personneDe({ emoji = '', texte = '', graine = 0 }) {
  const base = [...emoji][0];
  const ans = texte.match(/(\d+)\s*(ans|mois)/), n = ans && Number(ans[1]);
  const age = ans ? (ans[2] === 'mois' && n < 24 || n < 2 ? 'bebe' : ans[2] === 'mois' || n < 13 ? 'enfant' : n < 62 ? 'adulte' : 'age')
    : AGES[base] || (/\bM(me|\.)\s/.test(texte) ? 'age' : null);
  if (!age) return null;
  const elle = /[👧👩👵]/u.test(base || '') || /\bMme\b|\b[Ee]lle\b|\b[Uu]ne (femme|fille|résidente|adolescente|dame|élève enceinte)\b/.test(texte);
  const il = /[👦👨👴]/u.test(base || '') || /\bM\.\s|\b[Ii]l\b|\b[Uu]n (homme|garçon|résident|adolescent|monsieur)\b/.test(texte);
  const ton = emoji.match(/[\u{1F3FB}-\u{1F3FF}]/u);
  const peau = ton ? ton[0].codePointAt(0) - 0x1F3FB : graine % 5;
  const pris = (liste, d) => liste[Math.floor(graine / d) % liste.length];
  const coiffures = age === 'bebe' ? ['duvet']
    : age === 'enfant' ? (elle && !il ? ['tresses', 'carre', 'long', 'afro'] : il && !elle ? ['court', 'boucles', 'ras', 'meche'] : ['boucles', 'meche', 'carre'])
    : age === 'age' ? (elle && !il ? ['chignon', 'carre', 'boucles'] : ['degarni', 'court', 'ras'])
    : elle && !il ? ['long', 'chignon', 'carre', 'afro'] : il && !elle ? ['court', 'meche', 'ras', 'boucles'] : ['boucles', 'carre', 'meche'];
  return { age, peau, coiffure: pris(coiffures, 5), habit: pris(HABITS, 7), lunettes: age === 'age' && graine % 2 === 0,
    cheveux: age === 'age' ? GRIS : peau >= 3 ? NOIR : pris([NOIR, BRUN, CHATAIN, BLOND], 11) };
}

// ------------------------------------------------------------------ épisode « Mme Bernard » (ASSP)

const VISAGES = {
  perdue:   { s: 'M346 300q20-14 40-4M414 296q22-10 40 4', b: 'M378 386q22-12 44 0', y: 2 },
  inquiete: { s: 'M346 304q20-18 40-12M414 292q22-6 40 12', b: 'M380 388q20-14 40 0', y: 0 },
  rassuree: { s: 'M346 302q20-14 40-5M414 297q22-9 40 5', b: 'M380 384q20 4 40 0', y: 0 },
};
function chambre(id) {
  return `<defs><linearGradient id="c${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#2d7f86"/><stop offset=".55" stop-color="#ffb987"/><stop offset="1" stop-color="#ffe0b8"/></linearGradient>
  <linearGradient id="r${id}" x1="1" y1="0" x2="0" y2="1"><stop stop-color="#ffd9ab" stop-opacity=".75"/><stop offset="1" stop-color="#ffd9ab" stop-opacity="0"/></linearGradient></defs>
  <rect x="-700" width="2200" height="900" fill="#1b6068"/>
  <rect x="-700" y="560" width="2200" height="340" fill="#134a51"/><rect x="-700" y="548" width="2200" height="14" fill="#0e3e44"/>
  <path d="M-40 60H230V430H-40z" fill="#0e3e44"/><path d="M-26 74H216V416H-26z" fill="url(#c${id})"/>
  <circle cx="132" cy="292" r="44" fill="#fff0cf"/>
  <path d="M-26 340h34v-34h38v22h30v-52h34v66h28v-30h40v22h38v82H-26z" fill="#1d6a72"/>
  <path d="M-26 372h60v-20h44v26h50v-18h56v16h32v40H-26z" fill="#134a51"/>
  <path d="M90 74h10V416H90zM-26 236H216v10H-26z" fill="#0e3e44"/>
  <path d="M-70 40h66q14 190-18 400h-48zM194 40h74v400h-44q-34-180-30-400z" fill="#ff8f6b"/><path d="M222 40h20q-12 200 8 400h-26q-24-200-2-400z" fill="#e8734f"/>
  <path d="M216 74L980 620H560L216 416z" fill="url(#r${id})"/>
  <g transform="translate(560 96)"><path d="M0 0h92v112H0z" fill="#ffe7cb"/><path d="M10 10h72v92H10z" fill="#2d7f86"/><circle cx="34" cy="52" r="15" fill="#f1bf9b"/><circle cx="60" cy="50" r="15" fill="#c98b62"/><path d="M12 102q4-34 24-34t24 34zM40 102q2-36 20-36t22 36z" fill="#ffb987"/></g>
  <g transform="translate(676 150)"><path d="M0 0h62v78H0z" fill="#ffe7cb"/><path d="M8 8h46v62H8z" fill="#ff8f6b"/><path d="M8 70l18-30 12 16 8-10 8 24z" fill="#1b6068"/></g>`;
}
function bernard(humeur, rythme) {
  const v = VISAGES[humeur], peau = '#f1bf9b';
  return `<path d="M218 330q0-100 100-100h164q100 0 100 100v500H218z" fill="#c9533a"/><path d="M246 340q0-80 80-80h148q80 0 80 80v460H246z" fill="#e26c4e"/><g class="souffle" style="--r:${rythme}">
  <path d="M262 900q-14-300 24-400 20-44 114-50 94 6 114 50 38 100 24 400z" fill="#6f5a9c"/>
  <path d="M350 452l50 130 50-130z" fill="#fff3e4"/><path d="M350 452q10 92 46 190l-10 258h-18q-8-240-58-436zM450 452q-10 92-46 190l10 258h18q8-240 58-436z" fill="#5a4785"/>
  <circle cx="400" cy="672" r="7" fill="#ffd9ab"/><circle cx="400" cy="742" r="7" fill="#ffd9ab"/>
  <path d="M364 400h72v58q-36 38-72 0z" fill="#dba27c"/>
  <circle cx="400" cy="196" r="40" fill="#e4e6ea"/><path d="M372 178q28-22 56 0M368 198q32-20 64 0" stroke="#c3c8d0" stroke-width="5" fill="none"/>
  <path d="M304 330q-8-118 96-118t96 118q0 40-16 62H320q-16-22-16-62z" fill="#e4e6ea"/>
  <circle cx="318" cy="342" r="15" fill="#dba27c"/><circle cx="482" cy="342" r="15" fill="#dba27c"/><circle cx="318" cy="362" r="5" fill="#ffd9ab"/><circle cx="482" cy="362" r="5" fill="#ffd9ab"/>
  <path d="M322 322q0-82 78-82t78 82q0 106-78 106t-78-106z" fill="${peau}"/>
  <path d="M400 428q78 0 78-106 0-50-30-70 14 130-82 168 14 8 34 8z" fill="#dba27c" opacity=".55"/>
  <path d="M318 322q2-92 82-92t82 92q-18-52-62-62-60 34-102 62z" fill="#f4f5f7"/>
  <circle cx="352" cy="364" r="14" fill="#ee9a80" opacity=".6"/><circle cx="448" cy="364" r="14" fill="#ee9a80" opacity=".6"/>
  <path d="${v.s}" stroke="#b9bec8" stroke-width="7" stroke-linecap="round" fill="none"/>
  <g class="oeil"><ellipse cx="${366 + v.y * 3}" cy="${332 - v.y}" rx="6" ry="8" fill="#2b2430"/><ellipse cx="${434 + v.y * 3}" cy="${332 - v.y}" rx="6" ry="8" fill="#2b2430"/></g>
  <g fill="#ffffff22" stroke="#7a2f20" stroke-width="5"><circle cx="366" cy="332" r="27"/><circle cx="434" cy="332" r="27"/><path d="M393 330q7-6 14 0M339 328l-18-6M461 328l18-6" fill="none"/></g>
  <path d="M400 340q-10 22 2 26" stroke="#c98b62" stroke-width="5" stroke-linecap="round" fill="none"/>
  <path d="${v.b}" stroke="#8f3d33" stroke-width="7" stroke-linecap="round" fill="none"/>
  <path d="M340 392q6 10 14 14M460 392q-6 10-14 14" stroke="#c98b62" stroke-width="3" stroke-linecap="round" fill="none"/></g>
  <path d="M160 560q0-46 48-46t48 46v340h-96zM544 560q0-46 48-46t48 46v340h-96z" fill="#b34630"/><path d="M160 560q0-46 48-46t48 46q-48-24-96 0zM544 560q0-46 48-46t48 46q-48-24-96 0z" fill="#e98364"/>
  <path d="M196 548q60-30 120 24 16 22-8 34-60 8-112-12z" fill="#6f5a9c"/><path d="M296 566q44-4 58 18 4 18-16 22-36 2-50-10z" fill="${peau}"/>
  <path d="M604 548q-60-30-120 24-16 22 8 34 60 8 112-12z" fill="#5a4785"/><path d="M504 566q-44-4-58 18-4 18 16 22 36 2 50-10z" fill="#e8b38d"/>`;
}
function infirmiere(telephone) {
  const peau = '#8d5a3b';
  return `<g class="${telephone ? 'arrive' : ''}"><path d="M520 900q-6-330 30-420 26-44 100-48 74 4 100 48 36 90 30 420z" fill="#fff3e4"/><path d="M650 432q74 4 100 48 36 90 30 420H690q30-260-40-468z" fill="#ecd7bd"/>
  <path d="M606 436l44 70 44-70-12-14h-64z" fill="#2d7f86"/><path d="M560 600h60v50q-30 22-60 0z" fill="#ecd7bd"/><path d="M574 586h8v34h-8zM592 586h8v34h-8z" fill="#ff5a43"/>
  <path d="M622 380h56v54q-28 30-56 0z" fill="#744628"/>
  <circle cx="650" cy="214" r="46" fill="#23181b"/><path d="M566 300q0-84 84-84t84 84q0 40-14 66H580q-14-26-14-66z" fill="#23181b"/>
  <path d="M582 304q0-66 68-66t68 66q0 96-68 96t-68-96z" fill="${peau}"/><path d="M650 400q68 0 68-96 0-36-20-52 10 110-76 140 12 8 28 8z" fill="#744628" opacity=".55"/>
  <path d="M580 306q0-74 70-74t70 74q-24-46-70-46t-70 46z" fill="#23181b"/>
  <path d="M606 286q12-8 26-2M668 284q14-6 26 2" stroke="#23181b" stroke-width="6" stroke-linecap="round" fill="none"/>
  <g class="oeil" fill="#1b1214"><ellipse cx="620" cy="308" rx="5.500" ry="7"/><ellipse cx="680" cy="308" rx="5.500" ry="7"/></g>
  <path d="M630 364q20 ${telephone ? 4 : 12} 40 0" stroke="#4d2417" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M650 314q-8 18 2 22" stroke="#744628" stroke-width="4" fill="none" stroke-linecap="round"/>
  ${telephone ? `<path d="M760 560q40-100-30-200l-26 18q34 70 8 150z" fill="#fff3e4"/><path d="M700 328q26-14 40 8l-4 52q-26 12-38-10z" fill="${peau}"/><rect x="700" y="296" width="24" height="76" rx="8" fill="#0c2629" transform="rotate(10 712 334)"/>` : ''}</g>`;
}
function sceneBernard(fait, id) {
  fait = Math.min(3, fait);
  const humeur = ['perdue', 'inquiete', 'inquiete', 'rassuree'][fait], rythme = ['1.1s', '1.4s', '1.6s', '2s'][fait];
  return chambre(id) + (fait
    ? `<g transform="translate(-136 40)">${bernard(humeur, rythme)}</g><g transform="translate(-58 70) scale(.94)">${infirmiere(fait < 3)}</g>`
    : `<g transform="translate(0 30)">${bernard(humeur, rythme)}</g>`);
}

// ------------------------------------------------------------------ épisode « Le feutre disputé » (AEPA)

function salleAtelier(id) {
  const fanions = ['#ff8f6b', '#ffcf70', '#2fa79b', '#fff3e4', '#c9533a'];
  return `<defs><linearGradient id="c${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#8fd9d0"/><stop offset="1" stop-color="#ffe7b0"/></linearGradient></defs>
  <rect x="-700" width="2200" height="900" fill="#f0a04b"/><rect x="-700" y="430" width="2200" height="470" fill="#c9533a"/><rect x="-700" y="420" width="2200" height="12" fill="#a94029"/>
  <path d="M262 96h276v230H262z" fill="#fff3e4"/><path d="M276 110h248v202H276z" fill="url(#c${id})"/><circle cx="476" cy="158" r="24" fill="#fff3e4"/>
  <path d="M276 270q40-30 84-12t76-8 88 14v48H276z" fill="#2fa79b"/><path d="M328 214h10v62h-10z" fill="#8a5a34"/><circle cx="333" cy="206" r="32" fill="#1f8a7f"/><path d="M395 110h10v202h-10z" fill="#fff3e4"/>
  <path d="M-700 34Q-300 110 60 40T760 40t740 0" fill="none" stroke="#7d2b1b" stroke-width="5"/>
  ${Array.from({ length: 19 }, (_, i) => { const x = -300 + i * 78; return `<path d="M${x} ${62 + Math.sin(i * 1.1) * 12}h44l-22 46z" fill="${fanions[i % 5]}"/>`; }).join('')}
  <g transform="translate(60 150)"><path d="M0 0h118v96H0z" fill="#fff3e4"/><circle cx="36" cy="36" r="16" fill="#ffcf70"/><path d="M8 88l34-36 24 22 18-14 26 28z" fill="#2fa79b"/></g>
  <g transform="translate(628 138)"><path d="M0 0h104v120H0z" fill="#fff3e4"/><path d="M22 96V56l30-26 30 26v40z" fill="#ff8f6b"/><path d="M44 68h16v28H44z" fill="#7d2b1b"/></g>`;
}
function sceneFeutre(fait, id) {
  fait = Math.min(3, fait);
  const calme = fait > 0;
  const lina = portrait({ peau: 2, coiffure: 'tresses', cheveux: '#3a211a', habit: '#ffcf70', age: 'enfant', humeur: ['colere', 'triste', 'neutre', 'content'][fait] });
  const yanis = portrait({ peau: 3, coiffure: 'boucles', cheveux: NOIR, habit: '#2d7f86', age: 'enfant', humeur: ['colere', 'soucieux', 'neutre', 'content'][fait] });
  const feutre = (x, y, angle, c = '#ff5a43') => `<g transform="translate(${x} ${y}) rotate(${angle})"><rect x="-9" y="-58" width="18" height="84" rx="7" fill="${c}"/><path d="M-9-40H9V-34H-9z" fill="#fff3e4"/><path d="M-5-72h10l4 16h-18z" fill="${E}"/></g>`;
  const fond = [[86, 1, 'court', '#8a5a34', '#ff8f6b'], [716, 4, 'carre', '#23181b', '#ffcf70']].map(([x, peau, coiffure, cheveux, habit]) =>
    `<g transform="translate(${x - 80} 236) scale(.8)">${portrait({ peau, coiffure, cheveux, habit, age: 'enfant', humeur: calme ? 'neutre' : 'soucieux' })}</g>`).join('');
  return `${salleAtelier(id)}${fond}
  <g class="souffle" style="--r:${calme ? '3s' : '1.3s'}"><g transform="translate(96 132) scale(1.72)">${lina}</g></g>
  <g class="souffle" style="--r:${calme ? '3.2s' : '1.2s'}"><g transform="translate(360 124) scale(1.72)">${yanis}</g></g>
  ${calme ? '' : `${feutre(424, 372, 24)}<path d="M560 470q-40-24-118-74l-18 24q60 64 118 92z" fill="#256c72"/><circle cx="428" cy="404" r="25" fill="#a86f4b"/>
  <path d="M236 478q40-16 96-50l14 24q-48 56-96 72z" fill="#e8b548"/><circle cx="344" cy="436" r="23" fill="#dca377"/>`}
  <path d="M-700 474h2200v430H-700z" fill="#7d2b1b"/><path d="M-700 474h2200v26H-700z" fill="#ffe0b8"/>
  <path d="M170 520h460l44 250H126z" fill="#fff3e4"/>
  <path d="M232 640h72v-48l38-30 38 30v48h44v-66h64v66h66l8 48H222z" fill="#8fd9d0"/><path d="M304 592l38-30 38 30z" fill="#ff8f6b"/>
  ${fait >= 2 ? '<circle cx="574" cy="576" r="22" fill="#ffcf70"/><path d="M222 688l10-48h62l-4 48z" fill="#2fa79b"/>' : ''}
  ${fait >= 3 ? '<text x="400" y="556" text-anchor="middle" font-family="Archivo, Arial, sans-serif" font-weight="900" font-size="34" fill="#c9533a">NOTRE QUARTIER</text>' : ''}
  ${feutre(96, 566, 72, '#2fa79b')}${feutre(700, 560, -68, '#6f5a9c')}${calme ? feutre(fait >= 3 ? 560 : 400, fait >= 3 ? 596 : 530, fait >= 3 ? 64 : 84) : ''}`;
}

// ------------------------------------------------------------------ outils communs aux décors des épisodes
// Repères : image 800 × 760, recadrée selon l'écran. Le sujet reste entre x = 110 et 690, et au-dessus de y = 520.

/** Buste centré sur la tête (cx, cy). r : rythme de respiration en secondes (0 = immobile). */
const bu = (o, cx, cy, s = 1.7, r = 0) => {
  const g = `<g transform="translate(${cx - 100 * s} ${cy - 95 * s}) scale(${s})">${portrait(o)}</g>`;
  return r ? `<g class="souffle" style="--r:${r}s">${g}</g>` : g;
};
const murSol = (mur, sol, y = 474, plinthe = '#0000') => `<rect x="-700" width="2200" height="900" fill="${mur}"/><rect x="-700" y="${y}" width="2200" height="${900 - y}" fill="${sol}"/><rect x="-700" y="${y - 10}" width="2200" height="12" fill="${plinthe}"/>`;
const degrade = (id, haut, bas) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${haut}"/><stop offset="1" stop-color="${bas}"/></linearGradient></defs>`;
/** Fenêtre avec un ciel (haut, bas) et un montant central. */
const fenetre = (id, x, y, l, h, haut, bas, cadre = '#fff3e4') => `${degrade(id, haut, bas)}<path d="M${x} ${y}h${l}v${h}h${-l}z" fill="${cadre}"/><path d="M${x + 12} ${y + 12}h${l - 24}v${h - 24}h${24 - l}z" fill="url(#${id})"/><path d="M${x + l / 2 - 5} ${y + 12}h10v${h - 24}h-10z" fill="${cadre}"/>`;
const cadreMur = (x, y, l, h, fond, dedans = '') => `<g transform="translate(${x} ${y})"><path d="M0 0h${l}v${h}H0z" fill="#fff3e4"/><path d="M8 8h${l - 16}v${h - 16}H8z" fill="${fond}"/>${dedans}</g>`;
const plante = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-26 0h52l-8 52h-36z" fill="#c9533a"/><path d="M0 0q-40-30-30-80 22 30 30 80zM0 0q36-34 30-86-26 34-30 86zM0 0q-6-50 4-96 12 50-4 96z" fill="#2fa79b"/></g>`;
const horloge = (x, y, h = 10) => `<g transform="translate(${x} ${y})"><circle r="34" fill="#fff3e4"/><circle r="27" fill="none" stroke="${E}" stroke-width="3" opacity=".25"/><path d="M0 0V-20" stroke="${E}" stroke-width="5" stroke-linecap="round" transform="rotate(${h * 30})"/><path d="M0 0V-14" stroke="${E}" stroke-width="5" stroke-linecap="round" transform="rotate(${h * 30 + 140})"/></g>`;
const telephone = (x, y, a = 12) => `<rect x="${x}" y="${y}" width="26" height="46" rx="7" fill="${E}" transform="rotate(${a} ${x + 13} ${y + 23})"/><rect x="${x + 4}" y="${y + 6}" width="18" height="30" rx="3" fill="#8fd9d0" transform="rotate(${a} ${x + 13} ${y + 23})"/>`;
const carnet = (x, y, a = -8, c = '#ffcf70') => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 0h96v72H0z" fill="${c}"/><path d="M8 6h80v60H8z" fill="#fff3e4"/><path d="M18 22h56M18 36h56M18 50h36" stroke="#c3b8a8" stroke-width="5" stroke-linecap="round"/></g>`;
const note = (x, y, s = 1, c = '#fff3e4') => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><ellipse cx="0" cy="40" rx="14" ry="10" transform="rotate(-20 0 40)"/><path d="M10 36V-6l26 8v10L16 6v30z"/></g>`;
const bulles = (x, y) => `<g fill="none" stroke="#fff3e4" stroke-width="5" stroke-linecap="round" opacity=".85"><path d="M${x} ${y}q16-16 32 0t32 0"/><path d="M${x + 10} ${y + 22}q14-12 28 0t28 0"/></g>`;
const vu = (x, y, c = '#2fa79b') => `<g transform="translate(${x} ${y})"><circle r="17" fill="${c}"/><path d="M-8 0l5 6 10-12" fill="none" stroke="#fff3e4" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`;

// ------------------------------------------------------------------ « Qui a mordu Jade ? » (ASSP, crèche)

function sceneCreche(fait, id) {
  const soir = fait >= 2;
  const jade = { peau: 4, coiffure: 'boucles', cheveux: NOIR, habit: '#ff8f6b', age: 'bebe' };
  const tom = { peau: 0, coiffure: 'meche', cheveux: BLOND, habit: '#6f5a9c', age: 'bebe' };
  const nadia = { peau: 2, coiffure: 'chignon', cheveux: BRUN, habit: '#2fa79b', blouse: true };
  const mere = { peau: 4, coiffure: 'long', cheveux: NOIR, habit: '#c9533a' };
  const cubes = [['#ff8f6b', 0], ['#ffcf70', 1], ['#2fa79b', 2], ['#6f5a9c', 3]].map(([c, i]) => `<path d="M${70 + i * 44} 230h36v36h-36z" fill="${c}"/>`).join('');
  const poupee = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M-22 4q22-12 44 0l8 52h-60z" fill="#ffb987"/><circle cy="-14" r="20" fill="#f1bf9b"/><path d="M-20-18q20-24 40 0-20-8-40 0z" fill="#b9532c"/><circle cx="-7" cy="-14" r="2.500" fill="${E}"/><circle cx="7" cy="-14" r="2.500" fill="${E}"/></g>`;
  const compresse = '<path d="M268 470l46-12 8 26-46 12z" fill="#fff" stroke="#d8e6ea" stroke-width="3"/>';
  const scenes = [
    bu({ ...jade, humeur: 'triste' }, 290, 300, 1.55, 1.1) + bu({ ...tom, humeur: 'soucieux' }, 548, 322, 1.4, 1.5),
    bu({ ...nadia, humeur: 'neutre' }, 420, 250, 1.5) + bu({ ...jade, humeur: 'soucieux' }, 270, 330, 1.45, 2) + compresse + bu({ ...tom, humeur: 'neutre' }, 580, 344, 1.3, 2.4),
    bu({ ...nadia, humeur: 'neutre' }, 300, 262, 1.55) + bu({ ...mere, humeur: 'content' }, 560, 250, 1.55, 3),
    bu({ ...mere, humeur: 'content' }, 470, 246, 1.55) + bu({ ...jade, humeur: 'content' }, 398, 380, 1.25, 2.6) + bu({ ...nadia, humeur: 'content' }, 228, 268, 1.45),
  ];
  return `${murSol('#ffe0b8', '#2fa79b', 470, '#e8b98c')}
  ${fenetre('f' + id, 470, 70, 280, 180, soir ? '#6f5a9c' : '#8fd9d0', soir ? '#ffb987' : '#fff3e4')}
  <path d="M40 160h240v14H40zM40 266h240v14H40z" fill="#e8b98c"/>${cubes}<circle cx="96" cy="136" r="22" fill="#2fa79b"/><path d="M150 160l26-46 26 46z" fill="#ffcf70"/><path d="M220 116h44v44h-44z" fill="#ff8f6b"/>
  <path d="M-700 40Q-200 92 400 40t1100 0" fill="none" stroke="#e8b98c" stroke-width="4"/>
  ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<circle cx="${-100 + i * 110}" cy="${58 + Math.sin(i) * 8}" r="13" fill="${['#ff8f6b', '#ffcf70', '#6f5a9c', '#2fa79b'][i % 4]}"/>`).join('')}
  ${soir ? carnet(80, 196, -6) : ''}
  ${scenes[Math.min(fait, 3)]}
  ${fait === 0 ? poupee(420, 440, -30) : ''}
  <path d="M-700 500h2200v400H-700z" fill="#1f8a7f"/>
  <rect x="40" y="486" width="230" height="300" rx="34" fill="#ff8f6b"/><rect x="290" y="512" width="220" height="300" rx="34" fill="#ffcf70"/><rect x="530" y="490" width="240" height="300" rx="34" fill="#6f5a9c"/>
  <circle cx="400" cy="600" r="34" fill="#fff3e4" opacity=".5"/><path d="M130 560l40 60h-80z" fill="#fff3e4" opacity=".45"/><path d="M620 560h70v70h-70z" fill="#fff3e4" opacity=".35"/>`;
}

// ------------------------------------------------------------------ « Promets-moi de ne rien dire » (ASSP, hôpital)

function sceneHopital(fait, id) {
  const karim = { peau: 2, coiffure: 'degarni', cheveux: '#3b3236', habit: '#9cc7d8' };
  const awa = { peau: 4, coiffure: 'carre', cheveux: NOIR, habit: '#2d7f86', blouse: true };
  const fille = { peau: 2, coiffure: 'long', cheveux: '#3b2a22', habit: '#ffcf70' };
  const tiroir = fait === 0
    ? `<path d="M100 300h200v60H100z" fill="#e8dccb"/><path d="M110 310h180v44H110z" fill="#8f826f"/><path d="M122 314q50-16 110 0l-6 22H128z" fill="#fff"/>${[150, 186, 222, 258].map(x => `<ellipse cx="${x}" cy="346" rx="13" ry="8" fill="#fff" stroke="#c9d3da" stroke-width="2.500"/>`).join('')}`
    : '<path d="M100 300h200v60H100z" fill="#e8dccb"/><path d="M175 330h50" stroke="#9d8f7a" stroke-width="6" stroke-linecap="round"/>';
  const vertige = '<g fill="none" stroke="#fff3e4" stroke-width="5" stroke-linecap="round" opacity=".8"><path d="M300 150q40-26 80 0M318 128q22-14 44 0"/><circle cx="470" cy="140" r="10"/></g>';
  const lit = (s = 0) => `<path d="M150 ${470 + s}h520v400H150z" fill="#fff3e4"/><path d="M150 ${470 + s}q260 30 520 0v30q-260 30-520 0z" fill="#dfe8ec"/><path d="M130 ${490 + s}h40v380h-40zM650 ${490 + s}h40v380h-40z" fill="#8a9aa3"/>`;
  const etats = [
    bu({ ...karim, humeur: 'soucieux' }, 470, 290, 1.75, 2.4) + lit(),
    bu({ ...karim, humeur: 'neutre' }, 380, 300, 1.55, 2.8) + lit() + `<g class="arrive">${bu({ ...awa, humeur: 'neutre' }, 590, 262, 1.7)}<path d="M500 560h220v14H500zM520 574h10v200h-10zM690 574h10v200h-10z" fill="#c3ccd3"/><path d="M510 520h200v40H510z" fill="#2d7f86"/><path d="M540 506h30v16h-30zM600 500h24v22h-24z" fill="#fff3e4"/></g>`,
    vertige.replace(/M300 150/, 'M380 150').replace('cx="470"', 'cx="560"') + bu({ ...karim, humeur: 'triste' }, 470, 300, 1.75, 1.2) + lit(),
    `<g transform="translate(40 150) scale(.62)">${bu({ ...karim, humeur: 'neutre' }, 400, 330, 1.6, 3)}${lit()}</g>` + bu({ ...fille, humeur: 'soucieux' }, 560, 270, 1.75, 1.6)
      + '<path d="M-700 474h2200v430H-700z" fill="#7fb8b2"/><path d="M-700 452h2200v14H-700z" fill="#a9d4cf"/><path d="M-700 446h2200v6H-700z" fill="#fff3e4"/>',
    bu({ ...karim, humeur: 'content' }, 400, 290, 1.65, 3) + lit() + bu({ ...awa, humeur: 'content' }, 590, 262, 1.6),
  ];
  return `${murSol('#cfe9e6', '#7fb8b2', 474, '#a9d4cf')}
  ${fenetre('f' + id, 470, 60, 260, 230, '#4db8c4', '#fff3e4')}
  ${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M482 ${80 + i * 26}h236v10H482z" fill="#e6f4f2" opacity=".75"/>`).join('')}
  <path d="M140 90h150v100H140z" fill="#fff3e4"/><path d="M152 102h126v76H152z" fill="#2fa79b"/><circle cx="186" cy="132" r="14" fill="#ffcf70"/><path d="M152 178l44-38 26 22 20-14 36 30z" fill="#1f8a7f"/>
  <path d="M60 60h18v130H60z" fill="#a9d4cf"/><circle cx="69" cy="60" r="16" fill="#ff8f6b"/>
  ${fait === 3 ? '' : `<path d="M90 240h220v240H90z" fill="#f4ece0"/><path d="M90 240h220v16H90z" fill="#e8dccb"/>${tiroir}<path d="M130 210h26v30h-26z" fill="#8fd9d0"/>`}
  ${etats[Math.min(fait, 4)]}`;
}

// ------------------------------------------------------------------ « Vos jeux de bébé, gardez-les » (Animation, résidence autonomie)

function sceneResidence(fait, id) {
  const roche = { peau: 1, coiffure: 'degarni', cheveux: GRIS, habit: '#2d7f86', age: 'age' };
  const petit = { peau: 3, coiffure: 'chignon', cheveux: GRIS, habit: '#ff8f6b', age: 'age', lunettes: true };
  const autre = { peau: 0, coiffure: 'court', cheveux: GRIS, habit: '#6f5a9c', age: 'age' };
  const ines = { peau: 3, coiffure: 'afro', cheveux: NOIR, habit: '#6f5a9c' };
  const carton = (x, y, a, c = '#ffcf70') => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 0h120v78H0z" fill="#fff3e4"/>${[0, 1, 2].map(r => [0, 1, 2, 3].map(k => `<path d="M${8 + k * 28} ${8 + r * 23}h22v18h-22z" fill="${(r + k) % 3 ? '#f4e4cc' : c}"/>`).join('')).join('')}</g>`;
  const accordeon = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-60-40h30v80h-30z" fill="#c9533a"/><path d="M30-40h30v80H30z" fill="#c9533a"/>${[-30, -15, 0, 15].map(k => `<path d="M${k}-36l15 4v68l-15 4z" fill="${k % 30 ? '#fff3e4' : '#ecd7bd'}"/>`).join('')}<path d="M-56-34h22v68h-22z" fill="#fff3e4" opacity=".3"/>${[0, 1, 2, 3].map(k => `<circle cx="45" cy="${-26 + k * 17}" r="5" fill="#fff3e4"/>`).join('')}</g>`;
  const chansons = carnet(470, 520, 6, '#2d7f86');
  const etats = [
    bu({ ...autre, humeur: 'soucieux' }, 150, 300, 1.2) + bu({ ...petit, humeur: 'soucieux' }, 650, 300, 1.2) + bu({ ...roche, humeur: 'colere' }, 400, 280, 1.65, 1.6),
    bu({ ...roche, humeur: 'neutre' }, 290, 280, 1.6, 2.6) + bu({ ...ines, humeur: 'neutre' }, 560, 270, 1.6),
    bu({ ...petit, humeur: 'soucieux' }, 640, 300, 1.25) + bu({ ...roche, humeur: 'content' }, 330, 276, 1.6, 2.2) + note(160, 120, 1.2) + note(520, 90, .9),
    bu({ ...ines, humeur: 'neutre' }, 400, 270, 1.6, 3),
    bu({ ...petit, humeur: 'content' }, 150, 300, 1.2) + bu({ ...roche, humeur: 'content' }, 400, 276, 1.65, 2.4) + bu({ ...autre, humeur: 'content' }, 650, 300, 1.2) + note(250, 110) + note(560, 90, 1.2),
  ];
  const table = `<path d="M-700 474h2200v430H-700z" fill="#a9683f"/><path d="M60 500h680v40H60z" fill="#7d4a2b"/><path d="M20 470h760v40H20z" fill="#c98a55"/><path d="M20 470h760v10H20z" fill="#e0a771"/>`;
  const objets = [carton(560, 400, 18) + carton(130, 420, -4) + carton(330, 430, 2), carton(140, 420, -4) + chansons, accordeon(400, 450, 1.3) + chansons, carnet(250, 420, -4, '#6f5a9c') + chansons, accordeon(560, 440, 1) + chansons][Math.min(fait, 4)];
  return `${murSol('#e9c58f', '#a9683f', 474, '#c98a55')}
  ${fenetre('f' + id, 520, 70, 220, 200, fait >= 2 ? '#ffb987' : '#8fd9d0', '#fff3e4')}
  ${cadreMur(80, 90, 160, 120, '#6f5a9c', '<circle cx="62" cy="50" r="14" fill="#ffcf70"/><circle cx="98" cy="52" r="14" fill="#ffb987"/><path d="M44 112q18-48 36-48t36 48z" fill="#ffcf70"/><path d="M80 112q12-40 30-40t26 40z" fill="#ff8f6b"/>')}
  ${horloge(400, 120, fait >= 2 ? 3 : 2.5)}${plante(700, 420, .9)}
  ${etats[Math.min(fait, 4)]}${table}${objets}`;
}

// ------------------------------------------------------------------ « Onze. Ils étaient douze. » (Animation, sortie au parc)

function sceneParc(fait, id) {
  const enfants = [[1, 'tresses', BRUN, '#ff8f6b'], [3, 'court', NOIR, '#2fa79b'], [0, 'carre', BLOND, '#6f5a9c'], [4, 'ras', NOIR, '#ff5a43'], [2, 'boucles', NOIR, '#2d7f86']];
  const groupe = (humeur, n = 5) => enfants.slice(0, n).map(([peau, coiffure, cheveux, habit], i) => bu({ peau, coiffure, cheveux, habit, age: 'enfant', humeur }, 140 + i * 130, 330 + (i % 2) * 22, 1)).join('');
  const samira = { peau: 3, coiffure: 'voile', cheveux: '#2d7f86', habit: '#c9533a' };
  const hugo = { peau: 1, coiffure: 'meche', cheveux: CHATAIN, habit: '#2fa79b' };
  const sacha = { peau: 2, coiffure: 'court', cheveux: BRUN, habit: '#ffcf70', age: 'enfant' };
  const arbre = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-10 0h20v120h-20z" fill="#8a5a34"/><circle cy="-30" r="70" fill="#1f8a7f"/><circle cx="-50" cy="10" r="46" fill="#2fa79b"/><circle cx="52" cy="4" r="50" fill="#2fa79b"/></g>`;
  const canard = (x, y) => `<g transform="translate(${x} ${y})"><ellipse rx="18" ry="11" fill="#fff3e4"/><circle cx="14" cy="-10" r="8" fill="#fff3e4"/><path d="M21-10l9 3-9 3z" fill="#ffb987"/></g>`;
  const sac = '<path d="M560 480l40-120h24l-30 130z" fill="#2d7f86"/>';
  const etats = [
    groupe('soucieux', 4) + '<circle cx="660" cy="356" r="56" fill="none" stroke="#fff3e4" stroke-width="6" stroke-dasharray="14 12" opacity=".9"/>',
    bu({ ...samira, humeur: 'soucieux' }, 400, 250, 1.6, 1.4) + telephone(484, 236) + groupe('neutre'),
    bu({ ...hugo, humeur: 'neutre' }, 300, 250, 1.6) + bu({ ...sacha, humeur: 'triste' }, 520, 330, 1.35, 1.1) + sac,
    bu({ ...hugo, humeur: 'content' }, 230, 250, 1.5) + bu({ ...sacha, humeur: 'content' }, 470, 330, 1.35, 2.6) + sac.replace('560', '510') + bu({ ...samira, humeur: 'content' }, 650, 260, 1.4),
  ];
  return `${degrade('c' + id, '#4db8c4', '#fff3e4')}<rect x="-700" width="2200" height="900" fill="url(#c${id})"/>
  <circle cx="640" cy="110" r="46" fill="#fff0cf"/>
  <path d="M-700 300q300-60 700-20t1500 0v700H-700z" fill="#8fd9d0"/>
  <ellipse cx="560" cy="318" rx="200" ry="34" fill="#4db8c4"/><ellipse cx="560" cy="318" rx="160" ry="20" fill="#7fd0dc"/>${canard(500, 316)}${canard(600, 322)}
  <path d="M330 330h460" stroke="#8a5a34" stroke-width="6"/>${[340, 400, 460, 520, 580, 640, 700, 760].map(x => `<path d="M${x} 300v40" stroke="#8a5a34" stroke-width="7"/>`).join('')}<path d="M330 306h460" stroke="#8a5a34" stroke-width="6"/>
  ${arbre(90, 230)}${arbre(-120, 260, 1.2)}${arbre(860, 250, 1.1)}
  <path d="M-700 360q500 30 900 10t1300 0v600H-700z" fill="#2fa79b"/><path d="M120 900q120-300 260-540h60q-60 260 0 540z" fill="#ffe0b8" opacity=".7"/>
  ${etats[Math.min(fait, 3)]}
  <path d="M-700 520h2200v400H-700z" fill="#1f8a7f"/><path d="M60 520h680v20H60zM100 540h20v100h-20zM680 540h20v100h-20z" fill="#8a5a34"/>`;
}

// ------------------------------------------------------------------ « Elle n'ouvre pas la porte » (ASSP, domicile)

function sceneDomicile(fait, id) {
  const sophie = { peau: 1, coiffure: 'carre', cheveux: CHATAIN, habit: '#ff8f6b' };
  const lefevre = { peau: 0, coiffure: 'carre', cheveux: GRIS, habit: '#6f5a9c', age: 'age' };
  const dehors = fait <= 1 || fait >= 4;
  if (dehors) {
    const tele = fait < 4;
    return `${degrade('c' + id, '#8fd9d0', '#fff3e4')}<rect x="-700" width="2200" height="900" fill="url(#c${id})"/>
    <path d="M-700 40h2200v560H-700z" fill="#ecd7bd"/><path d="M-700 40h2200v26H-700z" fill="#c9533a"/>
    <path d="M300 120h200v360H300z" fill="#c9533a"/><path d="M316 136h168v344H316z" fill="#e26c4e"/><path d="M332 152h136v120H332zM332 290h136v170H332z" fill="#c9533a" opacity=".5"/><circle cx="452" cy="320" r="9" fill="#ffcf70"/>
    <path d="M370 96h60v22h-60z" fill="#fff3e4"/><text x="400" y="113" text-anchor="middle" font-family="Archivo, Arial, sans-serif" font-weight="900" font-size="18" fill="${E}">14</text>
    <path d="M520 220h22v30h-22z" fill="#fff3e4"/><circle cx="531" cy="235" r="6" fill="${E}"/>
    <path d="M200 270h52v60h-52z" fill="#5a6b72"/><path d="M208 280h36v24h-36z" fill="#8fa3ab"/>${[0, 1, 2].map(k => `<circle cx="${214 + k * 12}" cy="316" r="3.500" fill="#fff3e4"/>`).join('')}
    <path d="M570 140h170v150H570z" fill="#fff3e4"/><path d="M582 152h146v126H582z" fill="${tele ? '#3c5f9e' : '#2d7f86'}"/>${tele ? '<path d="M600 210q50-30 110 0v68H600z" fill="#7fa6e8" opacity=".55"/><path d="M582 152h146v126H582z" fill="#a8c7ff" opacity=".25" class="souffle" style="--r:.9s"/>' : ''}<path d="M650 152h10v126h-10z" fill="#fff3e4"/>
    <path d="M40 160h170v130H40z" fill="#fff3e4"/><path d="M52 172h146v106H52z" fill="#2d7f86"/>
    ${plante(250, 520, .9)}${plante(560, 520, .8)}
    ${fait === 1 ? `<g class="arrive">${bu({ ...sophie, humeur: 'soucieux' }, 160, 300, 1.6, 1.4)}${telephone(238, 330, -8)}</g>` : ''}
    ${fait >= 4 ? `${bu({ ...sophie, humeur: 'neutre' }, 600, 300, 1.6, 3)}${carnet(430, 470, -10, '#2d7f86')}` : ''}
    <path d="M-700 480h2200v60H-700z" fill="#b9ab96"/><path d="M-700 540h2200v400H-700z" fill="#5a6b72"/><path d="M-700 540h2200v10H-700z" fill="#ecd7bd"/>
    <path d="M280 480h240l20 60H260z" fill="#8a7c68"/>`;
  }
  // Salle de bain, vue d'en haut : Mme Lefèvre est au sol, on ne la relève pas
  const couverte = fait >= 3;
  return `${murSol('#cfe9e6', '#8fa3ab', 230, '#fff3e4')}
  ${Array.from({ length: 11 }, (_, i) => `<path d="M${i * 80 - 40} 0v230" stroke="#fff3e4" stroke-width="4" opacity=".7"/>`).join('')}<path d="M-700 110h2200" stroke="#fff3e4" stroke-width="4" opacity=".7"/>
  <path d="M560 70h200v170H560z" fill="#fff3e4"/><path d="M574 84h172v36H574z" fill="#e6f4f2"/><path d="M90 40h120v150H90z" fill="#bfe3df" stroke="#fff3e4" stroke-width="10"/>
  ${Array.from({ length: 11 }, (_, i) => `<path d="M${i * 100 - 100} 230l-140 600" stroke="#7a8d95" stroke-width="3"/>`).join('')}<path d="M-700 400h2200M-700 600h2200" stroke="#7a8d95" stroke-width="3"/>
  ${couverte ? bu({ ...sophie, humeur: 'neutre' }, 610, 170, 1.35, 2.4) + telephone(680, 150, 8) : bu({ ...sophie, humeur: 'soucieux' }, 610, 170, 1.35, 1.4)}
  <path d="M250 290q240-40 470 0q30 70 0 130q-240 34-470 0q-24-60 0-130z" fill="${couverte ? '#ff8f6b' : '#6f5a9c'}"/>${couverte ? '<path d="M262 306q230-34 446 0" fill="none" stroke="#fff3e4" stroke-width="8" stroke-dasharray="18 14"/>' : '<path d="M600 300q60 50 0 110" fill="none" stroke="#54447b" stroke-width="6"/>'}
  <ellipse cx="200" cy="360" rx="70" ry="40" fill="#fff3e4" opacity="${couverte ? 1 : 0}"/>
  <g transform="translate(108 448) rotate(-90) scale(1.05)">${portrait({ ...lefevre, humeur: couverte ? 'neutre' : 'triste' }).replace(/<path d="M22 200q[^>]*>/, '').replace(/<path d="M100 148q76 8[^>]*>/, '')}</g>
  <path d="M262 ${couverte ? 340 : 330}q34-4 44 22-26 20-48 4z" fill="#f6d3b3"/>`;
}

// ------------------------------------------------------------------ « Chambre 12, précautions contact » (ASSP, soins de longue durée)

function sceneBionettoyage(fait, id) {
  const kevin = { peau: 3, coiffure: 'ras', cheveux: NOIR, habit: '#6f5a9c' };
  const lea = { peau: 0, coiffure: 'long', cheveux: ROUX, habit: '#8fd9d0' };
  const diallo = { peau: 4, coiffure: 'chignon', cheveux: NOIR, habit: '#2d7f86' };
  const blouse = o => ({ ...o, habit: '#f6e27a' });
  const gants = (x, y) => `<path d="M${x - 6} ${y - 4}q40-14 82 0l14 74q-56 18-110 0z" fill="#2b2430"/><g fill="#7d6bd1"><ellipse cx="${x}" cy="${y}" rx="18" ry="22"/><ellipse cx="${x + 70}" cy="${y}" rx="18" ry="22"/></g>`;
  const porte = (x, n, faite, contact) => `<g transform="translate(${x} 120)"><path d="M0 0h150v354H0z" fill="#fff3e4"/><path d="M12 12h126v342H12z" fill="#8fd9d0"/><circle cx="118" cy="190" r="8" fill="#2d7f86"/>
    <path d="M45 30h60v34H45z" fill="#2d7f86"/><text x="75" y="56" text-anchor="middle" font-family="Archivo, Arial, sans-serif" font-weight="900" font-size="24" fill="#fff3e4">${n}</text>
    ${contact ? '<path d="M28 84h94v110H28z" fill="#ffd84a"/><path d="M75 100l30 52H45z" fill="none" stroke="#0c2629" stroke-width="7" stroke-linejoin="round"/><path d="M75 118v16M75 142v2" stroke="#0c2629" stroke-width="6" stroke-linecap="round"/><path d="M42 168h66M42 182h46" stroke="#0c2629" stroke-width="5" stroke-linecap="round"/>' : ''}
    ${faite ? vu(75, 250) : ''}</g>`;
  const sha = vide => `<g transform="translate(710 210)"><path d="M0 0h44v90H0z" fill="#fff3e4"/><path d="M8 30h28v52H8z" fill="#cfe9e6"/>${vide ? '' : '<path d="M8 50h28v32H8z" fill="#4db8c4"/>'}<path d="M14 0h16l-4-16h-8z" fill="#c3ccd3"/></g>`;
  const chariot = `<g transform="translate(40 430)"><path d="M0 0h220v170H0z" fill="#2d7f86"/><path d="M10 10h200v70H10z" fill="#1b6068"/><path d="M24-56h70v62H24z" fill="#4db8c4"/><path d="M110-46h70v52h-70z" fill="#ff5a43"/><path d="M-20-220h12v390h-12z" fill="#c3ccd3"/><path d="M-50-236h72l-8 24h-56z" fill="#ffcf70"/></g>`;
  const etats = [
    bu({ ...kevin, humeur: 'neutre' }, 470, 280, 1.6, 2.6) + bu({ ...lea, humeur: 'soucieux' }, 640, 300, 1.45, 1.8),
    bu({ ...lea, humeur: 'soucieux' }, 500, 290, 1.6, 1.4) + bu({ ...kevin, humeur: 'neutre' }, 300, 300, 1.35, 2.6),
    bu({ ...blouse(kevin), humeur: 'neutre' }, 560, 270, 1.65, 1.5) + gants(526, 430) + bu({ ...blouse(lea), humeur: 'soucieux' }, 330, 300, 1.4, 2),
    bu({ ...lea, humeur: 'content' }, 300, 300, 1.4, 2.6) + bu({ ...kevin, humeur: 'content' }, 520, 280, 1.55, 3),
    bu({ ...diallo, humeur: 'content' }, 470, 270, 1.65, 3) + carnet(540, 440, 8, '#2d7f86') + bu({ ...lea, humeur: 'content' }, 250, 310, 1.3, 2.4),
  ];
  return `${murSol('#e6f4f2', '#a9d4cf', 474, '#7fb8b2')}<path d="M-700 330h2200v14H-700z" fill="#bfe3df"/>
  <path d="M-700 474L400 520l1100-46v430H-700z" fill="#bfe3df"/>
  ${porte(30, 10, fait >= 1, false)}${porte(240, 11, fait >= 1, false)}${porte(560, 12, fait >= 3, true)}${sha(fait >= 3)}
  <path d="M-700 40h2200v20H-700z" fill="#fff3e4"/><path d="M380 46h120v8H380z" fill="#ffe7a0"/>
  ${etats[Math.min(fait, 4)]}${chariot}`;
}

// ------------------------------------------------------------------ « Toi, tu joues pas avec nous » (Animation, accueil de loisirs)

function sceneExclusion(fait, id) {
  const mael = { peau: 1, coiffure: 'meche', cheveux: CHATAIN, habit: '#6f5a9c', age: 'enfant' };
  const noa = { peau: 3, coiffure: 'court', cheveux: NOIR, habit: '#ff8f6b', age: 'enfant' };
  const ines = { peau: 4, coiffure: 'tresses', cheveux: NOIR, habit: '#2fa79b', age: 'enfant' };
  const bastien = { peau: 2, coiffure: 'boucles', cheveux: BRUN, habit: '#2fa79b' };
  const directrice = { peau: 0, coiffure: 'carre', cheveux: '#c3c8d0', habit: '#c9533a' };
  const chasuble = (cx, cy, s, c) => `<path d="M${cx - 44 * s} ${cy + 64 * s}h${88 * s}l${10 * s} ${50 * s}h${-108 * s}z" fill="${c}" opacity=".9"/>`;
  const soir = fait >= 3;
  const banc = '<path d="M500 440h260v22H500zM516 462h14v60h-14zM730 462h14v60h-14z" fill="#8a5a34"/>';
  const ballon = (x, y) => `<g transform="translate(${x} ${y})"><circle r="30" fill="#fff3e4"/><path d="M-30 0q30-16 60 0M0-30q-14 30 0 60" fill="none" stroke="#ff5a43" stroke-width="6"/></g>`;
  const gouter = '<path d="M100 470h600v24H100z" fill="#fff3e4"/><path d="M190 420h36l-4 50h-28zM560 420h36l-4 50h-28z" fill="#ff8f6b"/><ellipse cx="390" cy="460" rx="70" ry="14" fill="#ffcf70"/>';
  const etats = [
    bu({ ...noa, humeur: 'neutre' }, 200, 310, 1.35, 2) + chasuble(200, 310, 1.35, '#ffcf70') + bu({ ...ines, humeur: 'neutre' }, 380, 330, 1.25, 2.4) + chasuble(380, 330, 1.25, '#ffcf70') + banc + bu({ ...mael, humeur: 'triste' }, 630, 330, 1.15, 3.2) + '<path d="M500 432h260v22H500z" fill="#8a5a34"/>',
    gouter + bu({ ...mael, humeur: 'soucieux' }, 400, 300, 1.55, 2.6),
    bu({ ...noa, humeur: 'colere' }, 250, 300, 1.5, 1) + chasuble(250, 300, 1.5, '#ffcf70') + bu({ ...mael, humeur: 'colere' }, 550, 300, 1.5, 1) + chasuble(550, 300, 1.5, '#2fa79b'),
    bu({ ...directrice, humeur: 'neutre' }, 280, 280, 1.5, 3) + bu({ ...bastien, humeur: 'neutre' }, 530, 280, 1.55, 2.8) + '<path d="M60 470h680v40H60z" fill="#c98a55"/>' + carnet(330, 420, -6, '#6f5a9c'),
    bu({ ...mael, humeur: 'content' }, 300, 310, 1.4, 2) + chasuble(300, 310, 1.4, '#2fa79b') + bu({ ...ines, humeur: 'content' }, 520, 320, 1.35, 2.2) + chasuble(520, 320, 1.35, '#2fa79b') + ballon(660, 470),
  ];
  return `${murSol(soir ? '#d98f43' : '#ffcf70', '#c98a55', 474, '#a9683f')}
  ${fenetre('f' + id, 60, 60, 300, 170, soir ? '#6f5a9c' : '#8fd9d0', soir ? '#ffb987' : '#fff3e4')}${fenetre('g' + id, 440, 60, 300, 170, soir ? '#6f5a9c' : '#8fd9d0', soir ? '#ffb987' : '#fff3e4')}
  <path d="M-700 270h2200v10H-700z" fill="#fff3e4" opacity=".5"/>
  ${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${80 + i * 130}" cy="300" r="20" fill="${['#ff8f6b', '#2fa79b', '#6f5a9c'][i % 3]}"/>`).join('')}
  <path d="M-700 474h2200v430H-700z" fill="#c98a55"/><path d="M-700 600q1100-60 2200 0" fill="none" stroke="#fff3e4" stroke-width="6" opacity=".7"/><circle cx="400" cy="640" r="70" fill="none" stroke="#fff3e4" stroke-width="6" opacity=".7"/>
  ${etats[Math.min(fait, 4)]}`;
}

// ------------------------------------------------------------------ « Le goûter des deux âges » (Animation, projet intergénérationnel)

function sceneIntergeneration(fait, id) {
  const lopez = { peau: 3, coiffure: 'chignon', cheveux: NOIR, habit: '#ff8f6b' };
  const directeur = { peau: 1, coiffure: 'court', cheveux: BRUN, habit: '#2d7f86' };
  const duval = { peau: 2, coiffure: 'degarni', cheveux: GRIS, habit: '#6f5a9c', age: 'age' };
  const dame = { peau: 0, coiffure: 'boucles', cheveux: GRIS, habit: '#2fa79b', age: 'age', lunettes: true };
  const enfant1 = { peau: 4, coiffure: 'afro', cheveux: NOIR, habit: '#ffcf70', age: 'enfant' };
  const enfant2 = { peau: 1, coiffure: 'carre', cheveux: ROUX, habit: '#ff5a43', age: 'enfant' };
  const postits = n => Array.from({ length: n }, (_, i) => `<path d="M${120 + (i % 4) * 60} ${120 + Math.floor(i / 4) * 56}h46v42h-46z" fill="${['#ffcf70', '#ff8f6b', '#8fd9d0', '#ffb987'][i % 4]}" transform="rotate(${(i % 3 - 1) * 4} ${143 + (i % 4) * 60} ${141 + Math.floor(i / 4) * 56})"/>`).join('');
  const tableau = dedans => `<path d="M90 90h290v230H90z" fill="#fff3e4"/><path d="M90 320h290v10H90z" fill="#c3b8a8"/>${dedans}`;
  const gateau = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-50 0h100v-40q-50-16-100 0z" fill="#7d4a2b"/><path d="M-50-40q50-16 100 0-4 14-12 6-8 14-18 4-10 12-20 2-10 12-20 0-10 10-18 0-8 8-12-12z" fill="#fff3e4"/><path d="M-60 0h120v8H-60z" fill="#ecd7bd"/></g>`;
  const ascenseur = '<g transform="translate(110 110)"><path d="M0 0h120v190H0z" fill="#8fd9d0"/><path d="M60 0v190" stroke="#fff3e4" stroke-width="6"/><path d="M140 40l20-24 20 24zM140 70l20 24 20-24z" fill="#2d7f86"/></g><g transform="translate(270 200)"><circle r="34" fill="#2d7f86"/><circle cx="-4" cy="-16" r="7" fill="#fff3e4"/><path d="M-6-4v20h20l8 14M-18 2a20 20 0 1 0 28 22" fill="none" stroke="#fff3e4" stroke-width="6" stroke-linecap="round"/></g>';
  const farine = '<ellipse cx="300" cy="470" rx="64" ry="16" fill="#fff3e4"/><ellipse cx="300" cy="466" rx="48" ry="10" fill="#f4ece0"/><ellipse cx="520" cy="472" rx="56" ry="14" fill="#ff8f6b"/>';
  const table = '<path d="M-700 474h2200v430H-700z" fill="#a9683f"/><path d="M30 480h740v40H30z" fill="#c98a55"/><path d="M30 480h740v10H30z" fill="#e0a771"/>';
  const etats = [
    tableau(postits(8)) + bu({ ...lopez, humeur: 'neutre' }, 560, 270, 1.65, 3),
    tableau(ascenseur) + bu({ ...lopez, humeur: 'soucieux' }, 480, 270, 1.5, 2.6) + bu({ ...directeur, humeur: 'neutre' }, 660, 280, 1.4, 3),
    bu({ ...enfant1, humeur: 'content' }, 170, 330, 1.2, 1) + bu({ ...enfant2, humeur: 'content' }, 320, 340, 1.15, 1.1) + bu({ ...duval, humeur: 'soucieux' }, 560, 270, 1.6, 1.4) + bulles(110, 170) + bulles(280, 140),
    tableau(postits(12)) + bu({ ...lopez, humeur: 'content' }, 560, 270, 1.6, 3),
    bu({ ...dame, humeur: 'content' }, 150, 310, 1.2, 2.6) + bu({ ...enfant1, humeur: 'content' }, 320, 330, 1.15, 2) + bu({ ...duval, humeur: 'content' }, 490, 300, 1.3, 3) + bu({ ...enfant2, humeur: 'content' }, 660, 330, 1.15, 2.2),
  ];
  const surTable = ['', carnet(470, 430, 6, '#2d7f86'), farine, carnet(260, 440, -6, '#6f5a9c') + gateau(560, 476, 1.1), gateau(250, 478) + gateau(560, 478, 1.1)][Math.min(fait, 4)];
  return `${murSol('#ffe0b8', '#a9683f', 474, '#c98a55')}
  ${fenetre('f' + id, 470, 70, 260, 190, fait >= 2 ? '#ffcf70' : '#8fd9d0', '#fff3e4')}
  <path d="M-700 30h2200v12H-700z" fill="#ff8f6b"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${-20 + i * 120} 40h40l-20 34z" fill="${['#2fa79b', '#ffcf70', '#6f5a9c', '#ff8f6b'][i % 4]}"/>`).join('')}
  ${etats[Math.min(fait, 4)]}${table}${surTable}`;
}

// ------------------------------------------------------------------ « Pas la douche, pas aujourd'hui » (ASSP, EHPAD)

function sceneToilette(fait, id) {
  const garnier = { peau: 1, coiffure: 'degarni', cheveux: GRIS, habit: '#8fb9e8', age: 'age', lunettes: true };
  const yasmine = { peau: 2, coiffure: 'voile', cheveux: '#2fa79b', habit: '#2fa79b', blouse: true };
  const claire = { peau: 0, coiffure: 'carre', cheveux: BLOND, habit: '#2d7f86', blouse: true };
  const peignoir = { ...garnier, habit: '#fff3e4' };
  const deambulateur = '<g fill="none" stroke="#a9b4bb" stroke-width="10" stroke-linecap="round"><path d="M640 330v220M730 330v220M640 340h90M640 420h90"/></g><g fill="#5a6b72"><circle cx="640" cy="556" r="12"/><circle cx="730" cy="556" r="12"/></g>';
  const lavabo = '<path d="M80 150h150v110H80z" fill="#cfe9e6" stroke="#fff3e4" stroke-width="10"/><path d="M60 300h190q0 70-95 70t-95-70z" fill="#fff3e4"/><path d="M146 276h18v26h-18z" fill="#c3ccd3"/><path d="M262 260h20v130h-20z" fill="#c3ccd3"/><path d="M252 270h60v110q-30 10-60 0z" fill="#ff8f6b"/>';
  const radiateur = '<g transform="translate(300 300)">' + [0, 1, 2, 3, 4, 5].map(k => `<rect x="${k * 22}" width="16" height="90" rx="8" fill="#ffb987"/>`).join('') + '</g>';
  const lit = '<path d="M120 460h580v400H120z" fill="#fff3e4"/><path d="M100 420h40v460h-40z" fill="#8a5a34"/>';
  const couverture = h => `<path d="M140 ${h}q260-30 560 0v420H140z" fill="#6f5a9c"/><path d="M140 ${h}q260-30 560 0v24q-280-30-560 0z" fill="#8a76b8"/>`;
  if (fait === 3) {
    return `${murSol('#e6f4f2', '#a9d4cf', 474, '#7fb8b2')}${horloge(400, 110, 2)}
    ${cadreMur(90, 90, 180, 130, '#2d7f86', '<path d="M24 34h90M24 58h120M24 82h70" stroke="#fff3e4" stroke-width="8" stroke-linecap="round"/>')}${plante(690, 420, .9)}
    ${bu({ ...claire, humeur: 'neutre' }, 250, 290, 1.5, 3)}${bu({ ...yasmine, humeur: 'content' }, 540, 280, 1.6, 2.8)}
    <path d="M-700 474h2200v430H-700z" fill="#c98a55"/><path d="M40 470h720v40H40z" fill="#e0a771"/>${carnet(330, 420, -4, '#2d7f86')}${carnet(560, 430, 8, '#ffcf70')}`;
  }
  const etats = [
    bu({ ...garnier, humeur: 'soucieux' }, 400, 300, 1.55, 1.6) + lit + couverture(420),
    lavabo + radiateur + bu({ ...garnier, humeur: 'neutre' }, 470, 290, 1.6, 2.6) + lit + couverture(500),
    lavabo + radiateur + bu({ ...peignoir, humeur: 'neutre' }, 470, 280, 1.65, 2.8) + '<path d="M290 480h360v380H290z" fill="#2d7f86"/><path d="M280 466h380v30H280z" fill="#fff3e4"/><path d="M330 520h120v8H330zM490 520h120v8H490z" fill="#8fd9d0"/>',
    '',
    lavabo + radiateur + bu({ ...peignoir, humeur: 'content' }, 470, 280, 1.65, 3) + bu({ ...yasmine, humeur: 'content' }, 660, 300, 1.25) + '<path d="M290 480h360v380H290z" fill="#2d7f86"/><path d="M280 466h380v30H280z" fill="#fff3e4"/><path d="M330 520h120v8H330zM490 520h120v8H490z" fill="#8fd9d0"/>',
  ];
  return `${murSol('#f4e4cc', '#b9ab96', 474, '#a9998a')}
  ${fenetre('f' + id, 470, 60, 240, 190, fait >= 4 ? '#ffcf70' : '#8fd9d0', '#fff3e4')}
  <path d="M760 60h120v420H760z" fill="#c98a55"/><circle cx="774" cy="280" r="8" fill="#ffcf70"/>
  ${fait === 0 ? cadreMur(110, 100, 150, 120, '#ff8f6b', '<circle cx="50" cy="56" r="20" fill="#fff3e4"/><path d="M20 112q30-40 60-40t50 40z" fill="#fff3e4"/>') : ''}
  ${etats[Math.min(fait, 4)]}${fait === 0 ? deambulateur : ''}`;
}

// ------------------------------------------------------------------ « Une piscine dans la cour ? » (Animation, conseil d'enfants)

function sceneConseil(fait, id) {
  const enzo = { peau: 2, coiffure: 'boucles', cheveux: NOIR, habit: '#ff5a43', age: 'enfant' };
  const inaya = { peau: 4, coiffure: 'tresses', cheveux: NOIR, habit: '#ffcf70', age: 'enfant' };
  const jules = { peau: 0, coiffure: 'meche', cheveux: BLOND, habit: '#2fa79b', age: 'enfant' };
  const malik = { peau: 3, coiffure: 'court', cheveux: NOIR, habit: '#6f5a9c' };
  const dehors = fait === 3;
  const idees = (points) => `<path d="M90 80h320v250H90z" fill="#fff3e4"/><path d="M90 330h320v10H90z" fill="#c3b8a8"/>
    <g transform="translate(130 130)"><path d="M0 40q50-46 100 0z" fill="#4db8c4"/><path d="M0 40h100v12H0z" fill="#2d7f86"/></g>
    <g transform="translate(270 118)"><circle cx="30" cy="30" r="28" fill="#ffcf70"/><path d="M30 58v30M14 74h32" stroke="#2fa79b" stroke-width="6"/></g>
    <g transform="translate(130 230)"><circle r="24" fill="#ff8f6b"/><path d="M-24 0h48M0-24v48" stroke="#fff3e4" stroke-width="5"/></g>
    <g transform="translate(300 236)"><path d="M-30 20l30-50 30 50z" fill="#6f5a9c"/></g>
    ${points.map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="9" fill="${c}"/>`).join('')}`;
  const gommettes = [[110, 200, '#ff5a43'], [126, 204, '#2fa79b'], [142, 198, '#ffcf70'], [158, 202, '#ff5a43'], [174, 200, '#6f5a9c'], [262, 206, '#2fa79b'], [278, 202, '#ff5a43'], [294, 206, '#ffcf70'], [310, 200, '#2fa79b'], [160, 278, '#6f5a9c'], [330, 282, '#ffcf70']];
  const lettre = '<g transform="translate(470 110) rotate(4)"><path d="M0 0h170v210H0z" fill="#fff3e4"/><path d="M20 28h130M20 56h130M20 84h100M20 112h130M20 140h80" stroke="#c3b8a8" stroke-width="7" stroke-linecap="round"/><circle cx="130" cy="176" r="18" fill="#2fa79b"/><path d="M122 176l6 6 10-12" fill="none" stroke="#fff3e4" stroke-width="4" stroke-linecap="round"/></g>';
  const visages = '<g transform="translate(470 100)"><path d="M0 0h240v170H0z" fill="#fff3e4"/>' + [['#2fa79b', 'M-14 6q14 14 28 0'], ['#ffcf70', 'M-14 10h28'], ['#ff8f6b', 'M-14 14q14-12 28 0']].map(([c, b], k) => `<g transform="translate(${44 + k * 76} 60)"><circle r="30" fill="${c}"/><circle cx="-10" cy="-6" r="4" fill="${E}"/><circle cx="10" cy="-6" r="4" fill="${E}"/><path d="${b}" fill="none" stroke="${E}" stroke-width="4" stroke-linecap="round"/></g>`).join('') + [0, 1, 2, 3, 4, 5, 6].map(k => `<circle cx="${24 + k * 13}" cy="${124 + (k % 2) * 14}" r="6" fill="#6f5a9c"/>`).join('') + '<circle cx="124" cy="126" r="6" fill="#6f5a9c"/><circle cx="196" cy="128" r="6" fill="#6f5a9c"/></g>';
  if (dehors) {
    const goutte = (x, y) => `<path d="M${x} ${y}q-12 18 0 26 12-8 0-26z" fill="#4db8c4"/>`;
    return `${degrade('c' + id, '#4db8c4', '#fff3e4')}<rect x="-700" width="2200" height="900" fill="url(#c${id})"/><circle cx="640" cy="100" r="50" fill="#fff0cf"/>
    <path d="M-700 200h2200v300H-700z" fill="#ffb987"/><path d="M-700 200h2200v14H-700z" fill="#c9533a"/>${[60, 260, 460, 660].map(x => `<path d="M${x} 250h110v120H${x}z" fill="#8fd9d0" stroke="#fff3e4" stroke-width="8"/>`).join('')}
    <path d="M40 180h220l20 40H20z" fill="#2fa79b"/><path d="M140 220v260" stroke="#8a5a34" stroke-width="10"/>
    ${goutte(240, 260)}${goutte(320, 220)}${goutte(500, 240)}${goutte(580, 290)}${goutte(420, 200)}
    ${bu({ ...inaya, humeur: 'content' }, 240, 340, 1.3, 1.2)}${bu({ ...enzo, humeur: 'content' }, 450, 330, 1.35, 1)}${bu({ ...jules, humeur: 'content' }, 640, 350, 1.2, 1.3)}
    <path d="M-700 470h2200v430H-700z" fill="#bfa98d"/><path d="M180 520q220-40 440 0 20 40 0 70-220 30-440 0-20-30 0-70z" fill="#4db8c4" opacity=".55"/>
    <g transform="translate(110 480)"><path d="M0 0h40v70H0z" fill="#2d7f86"/><path d="M8-14h24v16H8z" fill="#2d7f86"/></g><g transform="translate(660 486)"><path d="M0 0h40v70H0z" fill="#ff8f6b"/><path d="M8-14h24v16H8z" fill="#ff8f6b"/></g>`;
  }
  const etats = [
    idees([]) + bu({ ...enzo, humeur: 'content' }, 480, 300, 1.45, .9) + bu({ ...inaya, humeur: 'soucieux' }, 250, 380, 1.1, 2.6) + bu({ ...jules, humeur: 'content' }, 690, 300, 1.2, 1.1),
    idees(gommettes) + bu({ ...enzo, humeur: 'content' }, 560, 290, 1.5, 1) + bu({ ...inaya, humeur: 'neutre' }, 700, 350, 1.1, 2.4),
    idees(gommettes) + lettre + bu({ ...malik, humeur: 'neutre' }, 640, 330, 1.35, 3),
    '',
    visages + bu({ ...inaya, humeur: 'content' }, 230, 330, 1.3, 2) + bu({ ...enzo, humeur: 'content' }, 420, 320, 1.3, 2.2) + bu({ ...malik, humeur: 'content' }, 640, 330, 1.3, 3),
  ];
  return `${murSol('#cfe9e6', '#2fa79b', 474, '#1f8a7f')}
  <path d="M-700 40h2200v14H-700z" fill="#ff8f6b"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<circle cx="${-30 + i * 120}" cy="62" r="12" fill="${['#ffcf70', '#6f5a9c', '#ff5a43', '#2fa79b'][i % 4]}"/>`).join('')}
  ${fait === 0 ? fenetre('f' + id, 470, 110, 220, 150, '#8fd9d0', '#fff3e4') : ''}
  ${etats[Math.min(fait, 4)]}
  <path d="M-700 474h2200v430H-700z" fill="#2fa79b"/><path d="M40 480q360-40 720 0v40q-360-40-720 0z" fill="#ffcf70"/>
  ${[120, 260, 400, 540, 680].map((x, k) => `<circle cx="${x}" cy="${560 + (k % 2) * 16}" r="40" fill="${['#ff8f6b', '#6f5a9c', '#ffcf70', '#ff5a43', '#8fd9d0'][k]}"/>`).join('')}`;
}

const DECORS = {
  'chambre-bernard': sceneBernard, 'atelier-feutre': sceneFeutre, 'creche-morsure': sceneCreche, 'hopital-secret': sceneHopital,
  'residence-accordeon': sceneResidence, 'parc-compte': sceneParc, 'domicile-chute': sceneDomicile, 'couloir-bionettoyage': sceneBionettoyage,
  'acm-exclusion': sceneExclusion, 'salle-intergeneration': sceneIntergeneration, 'chambre-toilette': sceneToilette, 'conseil-enfants': sceneConseil,
};
export const decorsConnus = Object.keys(DECORS);
/** Image d'un épisode après `fait` décisions (0 à 5 : chaque décor garde sa dernière image au-delà). `id` évite les doublons de dégradés dans la page. */
export const scene = (decor, fait = 0, id = 's') => svg(DECORS[decor](Math.max(0, Math.min(5, fait)), id));

// ------------------------------------------------------------------ affiches des autres façons de jouer (300 × 360)

const AFFICHES = {
  vraifaux: `<path d="M0 0h300v360H0z" fill="#2fa79b"/><path d="M300 0v360H0z" fill="#ff5a43"/>
    <circle cx="92" cy="96" r="58" fill="#fff3e4"/><path d="M62 98l22 22 40-48" fill="none" stroke="#1f8a7f" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="208" cy="196" r="58" fill="${E}"/><path d="M186 174l44 44M230 174l-44 44" stroke="#fff3e4" stroke-width="17" stroke-linecap="round"/>`,
  defi: `<path d="M0 0h300v360H0z" fill="#ffcf70"/><circle cx="150" cy="142" r="104" fill="#c9533a"/><circle cx="150" cy="142" r="84" fill="#fff3e4"/>
    <path d="M150 142V82M150 142l44 26" stroke="${E}" stroke-width="13" stroke-linecap="round"/><path d="M150 142L108 206" stroke="#ff5a43" stroke-width="6" stroke-linecap="round"/><circle cx="150" cy="142" r="11" fill="${E}"/>
    <g stroke="#c9533a" stroke-width="8" stroke-linecap="round"><path d="M150 68v8M150 208v8M76 142h8M216 142h8"/></g>
    <path d="M56 46q10-30 44-30M244 46q-10-30-44-30" fill="none" stroke="#c9533a" stroke-width="18" stroke-linecap="round"/>`,
  missions: `<path d="M0 0h300v360H0z" fill="#125057"/><path d="M0 0h300v200L0 290z" fill="#1b6068"/>
    <path d="M60 52h180v196H60z" fill="#fff3e4" transform="rotate(-6 150 150)"/><path d="M110 34h80v34h-80z" fill="#ffb987" transform="rotate(-6 150 150)"/>
    <g transform="rotate(-6 150 150)"><path d="M84 104l10 10 18-22M84 150l10 10 18-22" fill="none" stroke="#2fa79b" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><circle cx="97" cy="198" r="11" fill="none" stroke="#c9533a" stroke-width="7"/><path d="M130 106h84M130 152h66M130 198h76" stroke="${E}" stroke-width="9" stroke-linecap="round"/></g>`,
  ecrits: `<path d="M0 0h300v360H0z" fill="#6f5a9c"/><path d="M46 60q52-22 104 12 52-34 104-12v170q-52-22-104 12-52-34-104-12z" fill="#fff3e4"/><path d="M150 72v170" stroke="#ecd7bd" stroke-width="7"/>
    <path d="M70 100q30-8 58 4M70 130q30-8 58 4M70 160q22-6 40 0M172 104q28-12 58-4" fill="none" stroke="#6f5a9c" stroke-width="8" stroke-linecap="round"/>
    <g transform="rotate(38 220 160)"><path d="M204 60h32v122h-32z" fill="#ffcf70"/><path d="M204 182h32l-16 34z" fill="#f1bf9b"/><path d="M214 203h12l-6 13z" fill="${E}"/><path d="M204 44h32v18h-32z" fill="#ff8f6b"/></g>`,
};
export const affiche = id => svg(AFFICHES[id], '0 0 300 360');
