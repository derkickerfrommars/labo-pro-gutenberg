/* Labo Pro Gutenberg : « La Relève », interface du mode jeu.
   Les règles sont dans moteur.js, les dessins dans dessins.js ; ce fichier affiche, anime et enregistre. */
import * as M from './moteur.js';
import * as D from './dessins.js';
import { sons, vibrer } from './sons.js';
import { dessinerCarte, partagerCarte } from './partage.js';

const { ic } = D;
// nuit, accent : mêmes valeurs que dans jeu.css (le canvas de la carte à partager et la barre du téléphone en ont besoin)
const FILIERES = {
  assp: { nom: 'Bac Pro ASSP', theme: 'Petite enfance', nuit: '#0a2f33', accent: '#ffb987', labo: '../laboassp/' },
  aepa: { nom: 'Bac Pro AEPA', theme: 'Animation', nuit: '#33152c', accent: '#ffcf70', labo: '../laboaepa/' },
};
const ICONES_BACS = [[/physique/i, 'bouclier'], [/affective/i, 'coeur'], [/morale/i, 'mains'], [/^fait/i, 'oeil'], [/hypoth/i, 'aide'], [/jugement/i, 'balance']];

const params = new URLSearchParams(location.search);
const filiere = FILIERES[params.get('f')] ? params.get('f') : null;
const $app = document.getElementById('app');
// Réglages de l'appareil (confort de lecture, voix, animations, mode arcade) : aucune donnée de santé, juste des préférences
const CLE_REGLAGES = 'lp-jeu-reglages';
const reglages = (() => { try { return { texte: 'standard', voix: false, animations: true, arcade: false, ...JSON.parse(localStorage.getItem(CLE_REGLAGES) || '{}') }; } catch (e) { return { texte: 'standard', voix: false, animations: true, arcade: false }; } })();
function appliquerReglages() {
  const html = document.documentElement;
  html.dataset.texte = reglages.texte;
  html.toggleAttribute('data-calme', !reglages.animations);
  try { localStorage.setItem(CLE_REGLAGES, JSON.stringify(reglages)); } catch (e) {}
}
appliquerReglages();
const mouvementReduit = () => !reglages.animations || matchMedia('(prefers-reduced-motion: reduce)').matches;

// Lecture à voix haute (synthèse vocale du navigateur, si une voix française est disponible)
const voixDispo = () => 'speechSynthesis' in window && typeof SpeechSynthesisUtterance === 'function';
const PRONONCER = [[/O₂/g, 'oxygène'], [/CO₂/g, 'dioxyde de carbone'], [/SpO₂/g, 'saturation en oxygène'], [/VIH/g, 'V I H'], [/\bIAS\b/g, 'I A S'], [/g\/L/g, 'grammes par litre'], [/n° ?/g, 'numéro '], [/≠/g, 'différent de'], [/→/g, ', puis '], [/\p{Extended_Pictographic}/gu, '']];
function lire(texte) {
  if (!voixDispo()) return toast('Lecture vocale indisponible sur cet appareil');
  speechSynthesis.cancel();
  let t = String(texte);
  for (const [re, v] of PRONONCER) t = t.replace(re, v);
  const u = new SpeechSynthesisUtterance(t);
  u.lang = 'fr-FR';
  u.rate = 0.95;
  const fr = speechSynthesis.getVoices().find(v => /^fr/i.test(v.lang));
  if (fr) u.voice = fr;
  speechSynthesis.speak(u);
}
function texteALire(q) {
  const it = q.item;
  const opts = (it.type === 'qcm' && !it.pave) || it.type === 'multi' ? q.presentation.ordre.filter(i => !q.masquees?.includes(i)).map((i, k) => `Réponse ${k + 1} : ${it.options[i]}.`) : [];
  return [personnage(it).texte, it.enonce, ...opts].filter(Boolean).join(' ');
}
const attendre = ms => new Promise(r => setTimeout(r, mouvementReduit() ? 0 : ms));

// ------------------------------------------------------------------ outils d'affichage

const echapper = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const h = (strings, ...vals) => strings.reduce((acc, s, i) => acc + s + (i < vals.length ? (vals[i]?.__brut ? vals[i].v : Array.isArray(vals[i]) ? vals[i].join('') : echapper(vals[i])) : ''), '');
const brut = v => ({ __brut: true, v });
const pct = x => Math.round(x * 100);

// Typographie française (espaces insécables) et icônes dessinées à la place des signes emoji de l'interface
const RE_SIGNE = new RegExp('(' + Object.keys(D.SIGNES).map(x => x.replace('\uFE0F', '')).join('|') + ')\uFE0F?', 'u');
const SIGNE_DE = Object.fromEntries(Object.entries(D.SIGNES).map(([k, v]) => [k.replace('\uFE0F', ''), v]));
function habiller(racine) {
  const marcheur = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT, n => (n.parentElement.closest('textarea, svg, .ecrit-texte') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT));
  const noeuds = [];
  while (marcheur.nextNode()) noeuds.push(marcheur.currentNode);
  for (const n of noeuds) {
    const t = n.data.replace(/« /g, '«\u00a0').replace(/ ([»?!:;⭐])/g, '\u00a0$1').replace(/-(?=(tu|t|je|on|il|elle|nous|vous|ce|toi|moi|le|la|les)\b)/g, '-\u2060');
    if (t !== n.data) n.data = t;
    if (!RE_SIGNE.test(t)) continue;
    const span = document.createElement('span');
    span.className = 'signes';
    span.innerHTML = t.split(RE_SIGNE).map((x, i) => (i % 2 ? (x === '⭐' ? '<span role="img" aria-label="étoiles" class="or">' + ic('etoile') + '</span>' : ic(SIGNE_DE[x])) : echapper(x))).join('');
    n.replaceWith(...span.childNodes);
  }
}

function afficher(html, { focus = true } = {}) {
  $app.innerHTML = html;
  habiller($app);
  window.scrollTo(0, 0);
  if (focus) ($app.querySelector('[data-focus]') || $app.querySelector('h1') || $app).focus({ preventScroll: true });
}
function annoncer(t) { const a = document.getElementById('annonces'); a.textContent = ''; setTimeout(() => (a.textContent = t), 50); }
function toast(texte) {
  document.querySelector('.toast')?.remove();
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = texte;
  habiller(t);
  t.setAttribute('role', 'status');
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2600);
}
function particules(el, nombre = 12) {
  if (mouvementReduit() || !el) return;
  const r = el.getBoundingClientRect();
  for (let i = 0; i < nombre; i++) {
    const p = document.createElement('span');
    p.className = 'particule';
    p.setAttribute('aria-hidden', 'true');
    p.style.left = r.left + r.width / 2 + 'px';
    p.style.top = r.top + r.height / 2 + 'px';
    const angle = Math.random() * Math.PI * 2, dist = 60 + Math.random() * 90;
    p.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
    p.style.setProperty('--dy', Math.sin(angle) * dist - 40 + 'px');
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 1000);
  }
}
function flotter(el, texte, classe = '') {
  if (!el || mouvementReduit()) return;
  const r = el.getBoundingClientRect();
  const f = document.createElement('div');
  f.className = 'flottant ' + classe;
  f.setAttribute('aria-hidden', 'true');
  f.textContent = texte;
  habiller(f);
  f.style.left = r.left + r.width / 2 + 'px';
  f.style.top = r.top + 'px';
  document.body.appendChild(f);
  setTimeout(() => f.remove(), 1300);
}
function secouer(el) {
  if (mouvementReduit() || !el) return;
  el.classList.remove('secousse'); void el.offsetWidth; el.classList.add('secousse');
}
function confettis() {
  if (mouvementReduit()) return;
  const couleurs = ['#ffb987', '#ff5a43', '#2fa79b', '#ffcf70', '#fff3e4', '#6f5a9c'];
  for (let i = 0; i < 60; i++) {
    const c = document.createElement('span');
    c.className = 'confetti';
    c.setAttribute('aria-hidden', 'true');
    c.style.left = Math.random() * 100 + 'vw';
    c.style.background = couleurs[i % couleurs.length];
    c.style.animationDelay = Math.random() * 0.6 + 's';
    c.style.animationDuration = 1.8 + Math.random() + 's';
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 3200);
  }
}

// ------------------------------------------------------------------ stockage

const CLE = 'lp-jeu';
let stock = (() => { try { const s = JSON.parse(localStorage.getItem(CLE)); if (s && s.profils) return s; } catch (e) {} return { profils: {}, actif: {} }; })();
let stockageOk = (() => { try { localStorage.setItem('lp-test', '1'); localStorage.removeItem('lp-test'); return true; } catch (e) { return false; } })();
function sauver() { try { localStorage.setItem(CLE, JSON.stringify(stock)); } catch (e) { stockageOk = false; } }
const profilsFiliere = () => Object.values(stock.profils).filter(p => p.filiere === filiere).sort((a, b) => b.xp - a.xp);
function profilActif() {
  const id = stock.actif[filiere];
  if (!id || !stock.profils[id]) return null;
  if (valides.has(stock.profils[id])) return stock.profils[id];
  try { const p = (stock.profils[id] = M.valider(stock.profils[id])); valides.add(p); return p; } catch (e) { return null; }
}
const valides = new WeakSet();

// ------------------------------------------------------------------ personnages

const EMOJI_DEBUT = /^(\p{Extended_Pictographic}(?:\p{Emoji_Modifier}|️|‍\p{Extended_Pictographic})*)\s*/u;
/** Personne de la situation : texte sans l'emoji de tête, nom éventuel, réglages du portrait (null si personne n'est cité). */
function personnage(item) {
  let texte = item.contexte || '', emoji = '';
  const e = texte.match(EMOJI_DEBUT);
  if (e) { emoji = e[1]; texte = texte.slice(e[0].length); }
  const nom = texte.match(/((?:Mme|M\.)\s?[A-ZÉ][\p{L}-]*\.?|[A-ZÉ][\p{Ll}-]{2,}),\s*(\d+)\s*(ans|mois)/u);
  return { nom: nom ? `${nom[1]}, ${nom[2]} ${nom[3]}` : null, texte, portrait: D.personneDe({ emoji, texte, graine: M.grainePour(item.id) }) };
}
const avatar = id => brut(D.avatar(id) || echapper(id));
const etoiles = n => [0, 1, 2].map(k => h`<span class="${k < n ? 'pleine' : ''}">${brut(ic('etoile'))}</span>`);
const iconeAtelier = id => brut(D.iconeLieu(lieuDe({ atelier: id })?.id));

// ------------------------------------------------------------------ démarrage et navigation

let banque = null;
async function demarrer() {
  if (!filiere) return ecranChoixFiliere();
  document.querySelector('meta[name="theme-color"]').setAttribute('content', FILIERES[filiere].nuit);
  try {
    const rep = await fetch(`../contenu/${filiere}.json`);
    if (!rep.ok) throw new Error(rep.status);
    banque = await rep.json();
  } catch (e) {
    return afficher(h`<main class="ecran-centre"><div class="panneau"><h1>Pas de connexion</h1><button class="btn btn-principal" onclick="location.reload()">Réessayer</button></div></main>`);
  }
  window.addEventListener('hashchange', router);
  router();
}
function aller(route) { if (location.hash === '#' + route) router(); else location.hash = route; }
function router() {
  const route = location.hash.slice(1) || '/';
  const profil = profilActif();
  fermerMenu();
  if (!profil && !['/profils', '/nouveau', '/sauvegarde'].includes(route)) return ecranProfils();
  if (partie && route !== '/partie') partie = null;
  if (casPartie && route !== '/cas-jeu') casPartie = null;
  if (ecritPartie && route !== '/ecrit-jeu') ecritPartie = null;
  switch (route) {
    case '/profils': return ecranProfils();
    case '/nouveau': return ecranNouveauProfil();
    case '/classe': return ecranClasse(profil);
    case '/partie': return partie ? ecranQuestion() : aller('/');
    case '/quetes': return ecranQuetes(profil);
    case '/cas-jeu': return ecranCas();
    case '/ecrits': return banque.ecrits?.length ? ecranListeEcrits(profil) : aller('/');
    case '/ecrit-jeu': return ecranEcrit();
    case '/album': return ecranAlbum(profil);
    case '/trophees': return ecranTrophees(profil);
    case '/sauvegarde': return ecranSauvegarde(profil);
    case '/aide': return ecranAide();
    case '/sante': return profil.classe ? ecranAccueil(profil, 'sante') : ecranClasse(profil);
    default: return profil.classe ? ecranAccueil(profil) : ecranClasse(profil);
  }
}

// ------------------------------------------------------------------ HUD, barre du bas, menu

function hud(profil) {
  const n = M.niveauDe(profil.xp), jours = M.joursActifs(profil);
  return h`<header class="hud">
    <button class="hud-joueur" type="button" data-menu aria-label="Menu : ${profil.pseudo}, ${n.nom}">
      <span class="anneau" style="--p:${pct(n.progression)}"><span class="avatar">${avatar(profil.avatar)}</span></span>
      <span class="hud-niveau">${n.rang + 1}</span>
    </button>
    <div class="hud-pilule" title="Points d’expérience"><span class="or">${brut(ic('etoile'))}</span> ${profil.xp}</div>
    <div class="hud-pilule ${jours >= M.OBJECTIF_SEMAINE ? 'objectif-ok' : ''}" role="img" title="Jours joués cette semaine (objectif : ${M.OBJECTIF_SEMAINE})" aria-label="${jours} jour${jours > 1 ? 's' : ''} joué${jours > 1 ? 's' : ''} sur les 7 derniers, objectif ${M.OBJECTIF_SEMAINE}">${brut(ic('jours'))} ${Math.min(jours, M.OBJECTIF_SEMAINE)}/${M.OBJECTIF_SEMAINE}</div>
    <span class="hud-espace"></span>
    <button class="rond" type="button" data-son aria-pressed="${sons.actif}" aria-label="Son">${brut(ic(sons.actif ? 'son' : 'muet'))}</button>
    <button class="rond" type="button" data-menu aria-label="Menu">${brut(ic('menu'))}</button>
  </header>`;
}
function dock(actif) {
  const p = profilActif();
  const fiches = p ? M.collection(p, banque).filter(f => f.rarete).length : 0;
  const lien = (route, icone, label, extra = '') => h`<a href="#${route}" class="${actif === route ? 'actif' : ''}" ${actif === route ? brut('aria-current="page"') : ''}>${brut(ic(icone))}<span>${label}</span>${brut(extra)}</a>`;
  return h`<nav class="dock" aria-label="Navigation du jeu">
    ${brut(lien('/', 'accueil', 'Accueil'))}
    ${brut(lien('/quetes', 'mission', 'Missions'))}
    ${brut(lien('/album', 'album', 'Album', fiches ? h`<span class="pastille">${fiches}</span>` : ''))}
    ${brut(lien('/trophees', 'trophee', 'Trophées'))}
  </nav>`;
}
function ouvrirMenu() {
  const p = profilActif();
  if (!p) return;
  fermerMenu();
  const n = M.niveauDe(p.xp), dys = document.documentElement.hasAttribute('data-dys');
  const bouton = (attr, icone, label, etat) => h`<button type="button" class="tuile-menu" ${brut(attr)} ${etat == null ? '' : brut(`aria-pressed="${etat}"`)}>${brut(ic(icone))}<span>${label}</span></button>`;
  const lien = (url, icone, label) => h`<a class="tuile-menu" href="${url}">${brut(ic(icone))}<span>${label}</span></a>`;
  const m = document.createElement('div');
  m.className = 'voile';
  m.innerHTML = h`<div class="feuille" role="dialog" aria-modal="true" aria-labelledby="menu-titre">
    <div class="menu-joueur"><span class="avatar grand">${avatar(p.avatar)}</span><div><h2 id="menu-titre">${p.pseudo}</h2><p>Niveau ${n.rang + 1} : ${n.nom}</p></div>
      <button type="button" class="rond" data-fermer aria-label="Fermer">${brut(ic('fermer'))}</button></div>
    <div class="menu-grille">
      ${brut(bouton('data-son', sons.actif ? 'son' : 'muet', 'Son', sons.actif))}
      ${brut(bouton('data-dys', 'lettres', 'Lecture espacée', dys))}
      ${brut(bouton('data-reglage="texte"', 'lettres', `Texte ${reglages.texte}`))}
      ${brut(bouton('data-reglage="voix"', 'son', 'Lecture audio', reglages.voix))}
      ${brut(bouton('data-reglage="animations"', 'mouvement', 'Animations', reglages.animations))}
      ${brut(bouton('data-reglage="arcade"', 'coeur', 'Mode cœurs', reglages.arcade))}
      ${brut(lien('#/sauvegarde', 'sauver', 'Sauvegarde'))}
      ${brut(lien('#/profils', 'joueurs', 'Joueurs'))}
      ${brut(lien('#/classe', 'epingle', `Ma classe : ${M.classeDe(p.classe)?.court || '?'}`))}
      ${brut(lien('#/aide', 'aide', 'Comment jouer'))}
      ${brut(lien(FILIERES[filiere].labo, 'labo', 'Le labo'))}
    </div>
  </div>`;
  m.addEventListener('click', e => { if (e.target === m || e.target.closest('[data-fermer]') || e.target.closest('a')) fermerMenu(); });
  document.body.appendChild(m);
  m.querySelector('[data-fermer]').focus();
}
function fermerMenu() { document.querySelector('.voile')?.remove(); }
document.addEventListener('click', e => {
  if (e.target.closest('[data-son]')) {
    const actif = sons.basculer();
    document.querySelectorAll('[data-son]').forEach(b => { b.setAttribute('aria-pressed', String(actif)); b.querySelector('svg').outerHTML = ic(actif ? 'son' : 'muet'); });
    return;
  }
  if (e.target.closest('[data-dys]')) {
    window.LaboPro.basculerDys();
    document.querySelectorAll('[data-dys]').forEach(b => b.setAttribute('aria-pressed', String(document.documentElement.hasAttribute('data-dys'))));
    return;
  }
  const r = e.target.closest('[data-reglage]');
  if (r) {
    const k = r.dataset.reglage;
    if (k === 'texte') reglages.texte = { standard: 'confort', confort: 'grand', grand: 'standard' }[reglages.texte];
    else reglages[k] = !reglages[k];
    appliquerReglages();
    sons.clic();
    toast({ texte: `Texte ${reglages.texte}`, voix: reglages.voix ? 'Un bouton « Écouter » apparaît sur chaque question' : 'Lecture audio désactivée', animations: reglages.animations ? 'Animations activées' : 'Animations réduites', arcade: reglages.arcade ? 'Mode cœurs : 3 cœurs par partie, une erreur coûte un cœur' : 'Mode normal : tu vas toujours au bout de la partie' }[k]);
    ouvrirMenu();
    document.querySelector(`[data-reglage="${k}"]`)?.focus();
    return;
  }
  if (e.target.closest('[data-menu]')) { sons.clic(); ouvrirMenu(); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') fermerMenu(); });

// ------------------------------------------------------------------ choix de filière, profils

function ecranChoixFiliere() {
  afficher(h`<main class="ecran-centre"><div class="panneau">
    <p class="marque-jeu">La Relève</p><h1 tabindex="-1" data-focus>Choisis ta filière</h1>
    <div class="pile">${Object.entries(FILIERES).map(([id, f]) => h`<a class="btn btn-large" style="background:${f.accent}" href="?f=${id}">${f.nom}</a>`)}</div>
  </div></main>`);
}

function ecranProfils() {
  const liste = profilsFiliere();
  afficher(h`<main class="ecran-centre ecran-scene">
    ${brut(D.scene(M.episodeSuivant(null, banque).scene.decor, 0, 'p'))}
    <div class="panneau">
      <p class="marque-jeu">La Relève</p>
      <h1 tabindex="-1" data-focus>${liste.length ? 'Qui prend la relève ?' : 'Ton stage commence ici'}</h1>
      ${brut(!stockageOk ? h`<p class="alerte">Progression non enregistrée sur ce navigateur : utilise le code de sauvegarde.</p>` : '')}
      ${brut(liste.length ? h`<div class="grille-profils">
        ${liste.map(p => h`<button class="carte-profil" type="button" data-profil="${p.id}"><span class="avatar geant">${avatar(p.avatar)}</span><strong>${p.pseudo}</strong><span class="mini">${p.xp} ⭐</span></button>`)}
      </div>` : h`<p class="sous-titre">Des situations de terrain, tes décisions, et une équipe qui compte sur toi.</p>`)}
      <a class="btn ${liste.length ? '' : 'btn-principal'} btn-large" href="#/nouveau">${liste.length ? 'Nouveau joueur' : 'Créer mon personnage'}</a>
      <p class="lien-discret"><a href="#/sauvegarde">J’ai un code</a><a href="../">Portail Labo Pro</a></p>
    </div>
  </main>`);
  $app.querySelectorAll('[data-profil]').forEach(b => b.addEventListener('click', () => { sons.clic(); stock.actif[filiere] = b.dataset.profil; sauver(); aller('/'); }));
}

function ecranNouveauProfil() {
  const ids = Object.keys(D.AVATARS);
  let choisi = ids[Math.floor(Math.random() * ids.length)];
  afficher(h`<main class="ecran-centre">
    <form class="panneau" id="form-profil" novalidate>
      <h1 tabindex="-1">Ton personnage</h1>
      <div class="apercu-avatar avatar" id="apercu" aria-hidden="true">${avatar(choisi)}</div>
      <label class="champ"><span>Ton pseudo (pas ton vrai nom)</span>
        <input id="pseudo" maxlength="24" autocomplete="off" required>
      </label>
      <p class="erreur" id="erreur" role="alert" hidden>Écris un pseudo pour commencer.</p>
      <div class="grille-avatars" role="group" aria-label="Choisis ton portrait">
        ${ids.map((a, i) => h`<button type="button" class="avatar-choix" aria-pressed="${a === choisi}" aria-label="Portrait ${i + 1}" data-avatar="${a}">${avatar(a)}</button>`)}
      </div>
      <button class="btn btn-principal btn-large" type="submit">Commencer</button>
      <p class="lien-discret"><a href="#/profils">Annuler</a></p>
    </form>
  </main>`, { focus: false });
  const input = $app.querySelector('#pseudo');
  input.focus({ preventScroll: true });
  $app.querySelectorAll('[data-avatar]').forEach(b => b.addEventListener('click', () => {
    sons.clic();
    choisi = b.dataset.avatar;
    $app.querySelector('#apercu').innerHTML = D.avatar(choisi);
    $app.querySelectorAll('[data-avatar]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  }));
  $app.querySelector('#form-profil').addEventListener('submit', e => {
    e.preventDefault();
    const pseudo = input.value.trim();
    if (!pseudo) { $app.querySelector('#erreur').hidden = false; secouer(input); input.focus(); return; }
    const p = M.nouveauProfil({ pseudo, avatar: choisi, filiere });
    stock.profils[p.id] = p; stock.actif[filiere] = p.id; sauver();
    sons.victoire();
    aller('/');
  });
}

// ------------------------------------------------------------------ accueil

const quartiers = () => (banque.quartiers || [{ id: 'ville', nom: FILIERES[filiere].theme }]).filter(q => banque.lieux.some(l => M.quartierDe(l) === q.id));

/** Classe du joueur : elle ouvre sa saison d'épisodes en premier. Demandée une fois, modifiable depuis le menu. */
function ecranClasse(profil) {
  const premiere = !profil.classe;
  afficher(h`<main class="ecran-centre"><div class="panneau choix-classe">
    <p class="marque-jeu">La Relève</p>
    <h1 tabindex="-1" data-focus>${premiere ? 'Tu es en quelle classe ?' : 'Changer de classe'}</h1>
    <p>Chaque classe a sa saison d’épisodes. La tienne passe en premier, les autres restent ouvertes.</p>
    <div class="liste-classes">${M.CLASSES.map(c => h`<button type="button" class="classe-choix" data-classe="${c.id}" aria-pressed="${profil.classe === c.id}">
      <b>${c.nom}</b><span>Saison ${c.saison} : ${c.titre}</span></button>`)}</div>
    ${brut(premiere ? '' : '<p class="lien-discret"><a href="#/">Annuler</a></p>')}
  </div></main>`);
  $app.querySelectorAll('[data-classe]').forEach(b => b.addEventListener('click', () => {
    sons.clic();
    profil.classe = b.dataset.classe; sauver();
    if (!premiere) toast(`Classe : ${M.classeDe(profil.classe).nom}. Ta saison passe en premier.`);
    aller('/');
  }));
}

function ecranAccueil(profil, ancre) {
  const jour = M.jourDe();
  const cas = M.episodeSuivant(profil, banque), etat = M.etatCas(profil, cas.id), fins = M.finsDuCas(cas).length;
  const saisonDe = c => M.classeDe(c.niveau)?.saison;
  const etatEp = c => {
    const e = M.etatCas(profil, c.id), t = M.finsDuCas(c).length;
    if (c.id === cas.id) return `À suivre · ${e.fois ? `${e.fins.length} fin${e.fins.length > 1 ? 's' : ''} sur ${t}` : `${M.decisionsDuCas(c)} décisions`}`;
    return !e.fois ? `Nouveau · ${M.decisionsDuCas(c)} décisions` : e.fins.length < t ? `${e.fins.length} fin sur ${t} : une autre t’attend` : `Terminé · ${t} fins sur ${t}`;
  };
  const revisions = M.aRevoirAujourdhui(profil, banque, jour);
  const defiFait = profil.defis[jour] != null;
  const faites = banque.missions.filter(m => profil.missions[m.id]).length;
  const relus = banque.ecrits.filter(x => M.etatEcrit(profil, x.id).versions.length).length;
  const attendent = revisions.map(it => personnage(it).portrait).filter(Boolean).slice(0, 3);
  const texteAffiche = (titre, texte, info) => h`<span><b>${titre}</b>${texte}<i>${info}</i></span>`;

  afficher(h`${brut(hud(profil))}
  <main class="accueil">
    <section class="hero" aria-labelledby="t-hero">
      ${brut(D.scene(cas.scene.decor, 0, 'h'))}
      <div><p class="marque-jeu">La Relève · saison ${saisonDe(cas)}</p>
        <h1 id="t-hero" tabindex="-1" data-focus>${cas.titre}</h1>
        <p>${cas.scene.accroche}</p>
        <button type="button" class="btn btn-principal" data-cas="${cas.id}">${!etat.fois ? `Jouer l’épisode ${cas.scene.numero}` : etat.fins.length < fins ? 'Découvrir l’autre fin' : 'Rejouer l’épisode'}</button>
        <p class="hero-info">${etat.fois ? `${etat.fins.length} fin${etat.fins.length > 1 ? 's' : ''} découverte${etat.fins.length > 1 ? 's' : ''} sur ${fins}` : `${M.decisionsDuCas(cas)} décisions, ${fins} fins possibles`}</p></div>
    </section>

    <section class="saisons" aria-labelledby="t-saisons"><h2 id="t-saisons">Les saisons</h2>
      ${M.saisons(banque, profil.classe).map(s => h`<div class="saison ${s.id === profil.classe ? 'la-mienne' : ''}">
        <h3>Saison ${s.saison} : ${s.titre} <small>${s.nom}${s.id === profil.classe ? ' · ta classe' : ''}</small></h3>
        ${brut(s.cas.length
          ? h`<div class="affiches">${s.cas.map(c => h`<button type="button" class="affiche affiche-episode ${c.id === cas.id ? 'a-suivre' : ''}" data-cas="${c.id}">${brut(D.scene(c.scene.decor, 0, 'ep-' + c.id))}${brut(texteAffiche(`${c.scene.numero}. ${c.titre}`, c.lieu, etatEp(c)))}</button>`)}</div>`
          : h`<p class="saison-vide">${s.promesse} Épisodes en préparation.</p>`)}
      </div>`)}
    </section>

    <section class="tournee" aria-labelledby="t-tournee">
      ${brut(attendent.length ? h`<div class="attendent" aria-hidden="true">${attendent.map(p => h`<span class="avatar">${brut(D.svg(D.portrait({ ...p, humeur: 'soucieux' }), '14 14 172 172'))}</span>`)}</div>` : '')}
      <div><h2 id="t-tournee">Ma tournée</h2>
        <p>${revisions.length ? `${revisions.length} question${revisions.length > 1 ? 's' : ''} à revoir aujourd’hui, et du nouveau.` : `${M.TAILLE_LIEU} questions choisies pour toi : ce qui est fragile et du nouveau.`}</p></div>
      <div class="rangee"><button type="button" class="btn btn-principal" id="ma-tournee">Lancer ma tournée</button>
        ${brut(revisions.length ? '<button type="button" class="btn" data-mode="erreurs">Revoir mes erreurs</button>' : '')}
        <button type="button" class="btn" data-mode="surprise">Au hasard</button></div>
    </section>

    <section aria-labelledby="t-modes"><h2 id="t-modes">Autres façons de jouer</h2>
      <div class="affiches">
        <button type="button" class="affiche" data-mode="vraifaux">${brut(D.affiche('vraifaux'))}${brut(texteAffiche('Vrai ou faux', `${M.TAILLE_VRAI_FAUX} idées reçues à démasquer.`, 'Une minute'))}</button>
        <button type="button" class="affiche ${defiFait ? 'fait' : ''}" data-mode="defi">${brut(D.affiche('defi'))}${brut(texteAffiche('Journée chargée', 'Les mêmes questions pour toute la classe.', defiFait ? `Fait aujourd’hui : ${profil.defis[jour]}/${M.TAILLE_DEFI_DU_JOUR}` : 'Une fois par jour'))}</button>
        <a class="affiche" href="#/quetes">${brut(D.affiche('missions'))}${brut(texteAffiche('Missions', 'Une histoire en plusieurs étapes.', `${faites} sur ${banque.missions.length} terminée${faites > 1 ? 's' : ''}`))}</a>
        <a class="affiche" href="#/ecrits">${brut(D.affiche('ecrits'))}${brut(texteAffiche('Mes écrits', 'Écris, relis-toi, améliore.', `${relus} sur ${banque.ecrits.length} relu${relus > 1 ? 's' : ''}`))}</a>
      </div>
    </section>

    ${quartiers().map(q => h`<section aria-labelledby="q-${q.id}">
      <div class="titre-ligne"><h2 id="q-${q.id}" tabindex="-1">${q.nom}</h2>${brut(quartiers().length > 1 ? h`<button type="button" class="btn btn-petit" data-mode="tournee" data-quartier="${q.id}" aria-label="Réviser tout le thème ${q.nom}">Tout réviser</button>` : '')}</div>
      <div class="themes">${banque.lieux.filter(l => M.quartierDe(l) === q.id).map(l => {
        const m = M.maitriseLieu(profil, banque, l.id);
        return h`<button type="button" class="theme" data-lieu="${l.id}" aria-label="${l.nom}, ${m.etoiles} étoile${m.etoiles > 1 ? 's' : ''} sur 3${m.aRevoir ? `, ${m.aRevoir} à revoir` : ''}">
          ${brut(D.iconeLieu(l.id))}
          <span class="theme-corps"><strong>${l.nom}</strong><span class="barre-mini"><span style="width:${pct(m.maitrise)}%"></span></span>
            <span class="theme-pied"><small>${m.aRevoir ? `${m.aRevoir} à revoir` : m.vus ? `${m.vus} question${m.vus > 1 ? 's' : ''} vue${m.vus > 1 ? 's' : ''} sur ${m.total}` : `${m.total} questions à découvrir`}</small><span class="etoiles">${etoiles(m.etoiles)}</span></span></span>
        </button>`;
      })}</div></section>`)}
  </main>
  ${brut(dock('/'))}`, { focus: !ancre });

  $app.querySelectorAll('[data-cas]').forEach(b => b.addEventListener('click', e => { sons.clic(); lancerCas(e.currentTarget.dataset.cas); }));
  $app.querySelectorAll('[data-lieu]').forEach(b => b.addEventListener('click', () => { sons.clic(); lancer({ mode: 'lieu', lieu: b.dataset.lieu }); }));
  $app.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => {
    sons.clic();
    if (b.dataset.mode === 'defi' && defiFait) return toast('Journée bouclée. Rendez-vous demain.');
    lancer({ mode: b.dataset.mode, quartier: b.dataset.quartier });
  }));
  document.getElementById('ma-tournee').addEventListener('click', () => { sons.clic(); lancer({ mode: 'tournee' }); });
  const cible = ancre && document.getElementById('q-' + ancre);
  if (cible) { cible.focus({ preventScroll: true }); cible.scrollIntoView({ block: 'start' }); }
}

// ------------------------------------------------------------------ missions

const quartierMission = m => M.quartierDe(lieuDe({ atelier: m.etapes[0].atelier }));

function ecranQuetes(profil) {
  const jour = M.jourDe();
  afficher(h`${brut(hud(profil))}<main class="ecran-liste">
    <h1 tabindex="-1" data-focus>Missions</h1>
    ${quartiers().map(q => {
      const liste = banque.missions.filter(m => quartierMission(m) === q.id);
      if (!liste.length) return '';
      return h`${brut(quartiers().length > 1 ? h`<h2>${q.nom}</h2>` : '')}
    <div class="pile">${liste.map(m => {
      const faite = profil.missions[m.id] === jour;
      const nb = m.etapes.reduce((s, e) => s + e.nombre, 0);
      return h`<button type="button" class="carte-quete ${faite ? 'faite' : ''}" data-mission="${m.id}">
        ${iconeAtelier(m.etapes[0].atelier)}
        <span class="quete-corps"><strong>${m.titre}</strong><small>${m.etapes.length} étapes, ${nb} questions</small></span>
        <span class="quete-recompense">${faite ? 'Faite' : `+${M.POINTS.missionTerminee} ⭐`}</span>
      </button>`;
    })}</div>`;
    })}
    <h2>Écrire comme un pro</h2>
    <a class="carte-quete" href="#/ecrits"><span class="pastille-ic">${brut(ic('ecrire'))}</span><span class="quete-corps"><strong>Mes écrits</strong><small>${banque.ecrits.filter(x => M.etatEcrit(profil, x.id).versions.length).length} sur ${banque.ecrits.length} relus avec la grille</small></span></a>
  </main>${brut(dock('/quetes'))}`);
  $app.querySelectorAll('[data-mission]').forEach(b => b.addEventListener('click', () => { sons.clic(); lancer({ mode: 'mission', mission: b.dataset.mission }); }));
}

// ------------------------------------------------------------------ épisodes (cas professionnels à décisions)
// Règles dans moteur.js (demarrerCas, choisirCas, enregistrerCas). Ici : mise en scène seulement.

let casPartie = null; // { cas, etat, retour, ordre, bilan }
const TONS_CAS = { juste: ['ok', 'Bon réflexe'], partiel: ['moyen', 'C’est un début'], 'a-revoir': ['aide', 'L’équipe t’aide'] };

function lancerCas(id) {
  const cas = banque.cas.find(c => c.id === id);
  if (!cas) return aller('/');
  const ordre = {};
  for (const [nid, n] of Object.entries(cas.noeuds)) if (n.type === 'decision') ordre[nid] = M.melanger(n.choix.map(c => c.id));
  casPartie = { cas, etat: M.demarrerCas(cas), retour: null, ordre, bilan: null };
  aller('/cas-jeu');
}

function ecranCas() {
  if (!casPartie) return aller('/');
  const { cas, etat, retour } = casPartie;
  const n = cas.noeuds[etat.noeud], fait = etat.decisions.length;
  if (n.type === 'fin' && !retour) return ecranFinCas();
  afficher(h`<main class="episode">
    <div class="decor">${brut(D.scene(cas.scene.decor, fait))}</div>
    <div class="barre"><button class="rond" type="button" id="quitter" aria-label="Quitter l’épisode">${brut(ic('fermer'))}</button>
      <span class="heure">${M.heureCas(cas, etat)}</span>
      <span class="etapes" role="img" aria-label="${fait} décision${fait > 1 ? 's' : ''} prise${fait > 1 ? 's' : ''} sur ${M.decisionsDuCas(cas)}">${Array.from({ length: M.decisionsDuCas(cas) }, (_, i) => h`<i class="${i < fait ? 'f' : ''}"></i>`)}</span></div>
    <section class="recit">${brut(retour ? rendreRetourCas() : n.type === 'decision' ? rendreDecisionCas(n) : rendreSceneCas(n))}</section>
  </main>`);
  brancherCas();
}

function rendreSceneCas(n) {
  const { cas, etat } = casPartie, debut = etat.noeud === cas.depart;
  return h`<p class="qui">${debut ? cas.lieu : n.quand || 'Quelques instants plus tard'}</p>
    <h1 tabindex="-1" data-focus>${n.titre}</h1>
    <p>${n.texte}</p>
    ${brut(debut ? h`<p>${cas.role}</p>` : '')}
    <button type="button" class="btn btn-principal" id="cas-suite">${debut ? 'J’y vais' : 'Continuer'}</button>
    ${brut(debut ? h`<p class="cas-avert"><strong>Objectif :</strong> ${cas.objectif}</p>${brut(cas.avertissement ? h`<p class="cas-avert">${cas.avertissement}</p>` : '')}` : '')}`;
}

function rendreDecisionCas(n) {
  const { etat, ordre } = casPartie, aide = etat.indices.includes(etat.noeud);
  return h`<p>${n.texte}</p>
    <h1 tabindex="-1" data-focus>${n.question}</h1>
    ${brut(reglages.voix ? h`<button type="button" class="ecouter" id="ecouter" aria-label="Écouter la situation et les choix">${brut(ic('son'))} Écouter</button>` : '')}
    ${brut(aide ? h`<p class="encart" role="status">${n.indice}</p>` : '')}
    ${ordre[etat.noeud].map(id => h`<button type="button" class="choix" data-cas-choix="${id}">${n.choix.find(x => x.id === id).texte}</button>`)}
    ${brut(aide ? '' : h`<button type="button" class="lien-plus" id="indice">Demander un indice (${M.CAS_PLAFOND_INDICE} ⭐ au plus pour cette décision)</button>`)}`;
}

function rendreRetourCas() {
  const { cas, retour } = casPartie;
  const c = cas.noeuds[retour.noeud].choix.find(x => x.id === retour.choix);
  // Le retour pédagogique parle de lui-même : pas de croix ni de rouge, seulement un ton
  const [ton, titre] = TONS_CAS[c.qualite];
  return h`<p class="qui">Tu as choisi</p>
    <p class="mon-choix">${c.texte}</p>
    <h1 tabindex="-1" data-focus class="ton-${ton}">${titre}</h1>
    <p>${c.retour}</p>
    <p class="encart">${c.consequence}</p>
    <button type="button" class="btn btn-principal" id="cas-suite">Continuer</button>`;
}

function brancherCas() {
  const { cas } = casPartie;
  document.getElementById('quitter').addEventListener('click', () => { sons.clic(); aller('/'); });
  document.getElementById('cas-suite')?.addEventListener('click', () => {
    sons.clic();
    if (casPartie.retour) casPartie.retour = null;
    else casPartie.etat = M.avancerCas(cas, casPartie.etat);
    ecranCas();
  });
  document.getElementById('indice')?.addEventListener('click', () => { sons.clic(); casPartie.etat = M.indiceCas(casPartie.etat); ecranCas(); });
  document.getElementById('ecouter')?.addEventListener('click', () => {
    const n = cas.noeuds[casPartie.etat.noeud];
    lire([n.texte, n.question, ...casPartie.ordre[casPartie.etat.noeud].map((id, k) => `Choix ${k + 1} : ${n.choix.find(x => x.id === id).texte}`)].join(' '));
  });
  $app.querySelectorAll('[data-cas-choix]').forEach(b => b.addEventListener('click', () => {
    const { etat, decision } = M.choisirCas(cas, casPartie.etat, b.dataset.casChoix);
    casPartie.etat = etat;
    casPartie.retour = decision;
    if (voixDispo()) speechSynthesis.cancel();
    if (decision.qualite === 'juste') { sons.juste(); vibrer(30); } else sons.pose();
    ecranCas();
  }));
}

async function ecranFinCas() {
  const profil = profilActif();
  const { cas, etat } = casPartie;
  if (!casPartie.bilan) { casPartie.bilan = M.enregistrerCas(profil, cas, etat); sauver(); }
  const b = casPartie.bilan, fin = cas.noeuds[b.fin], reste = b.finsVues < b.finsTotal, f = FILIERES[filiere];
  const suivant = M.episodeSuivant(profil, banque), apres = suivant && suivant.id !== cas.id && !M.etatCas(profil, suivant.id).fois ? suivant : null;
  afficher(h`<main class="fin-episode">
    <div class="fin-haut">
      <img class="carte-partage" id="carte" width="1080" height="1350" alt="Carte à partager : ${cas.partage.gros} ${cas.partage.bas}">
      <div class="fin-texte">
        <h1 tabindex="-1" data-focus>${fin.titre}</h1>
        <p>${fin.texte}</p>
        <p class="fin-score"><strong>+${b.xp} ⭐</strong><span>${b.finsVues} fin${b.finsVues > 1 ? 's' : ''} sur ${b.finsTotal}${b.record ? ', meilleur score battu' : !b.premiereFois && !b.xp ? '. Pour gagner des étoiles, fais mieux que ton meilleur score' : ''}</span></p>
        ${brut(b.niveauMonte ? h`<p class="annonce">Niveau ${b.niveauMonte.rang + 1} : <strong>${b.niveauMonte.nom}</strong></p>` : '')}
        <ul class="indicateurs">${b.indicateurs.map(i => h`<li class="${i.ok ? 'ok' : ''}">${brut(ic(i.ok ? 'oui' : 'refaire'))}<span>${i.label}${i.ok ? '' : ' : à retravailler'}</span></li>`)}</ul>
        <p class="encart"><strong>À retenir.</strong> ${cas.aRetenir}</p>
        <div class="rangee">
          <button type="button" class="btn btn-principal" id="partager">${brut(ic('partager'))} Partager la question</button>
          <button type="button" class="btn" id="cas-rejouer">${reste ? 'Découvrir l’autre fin' : 'Rejouer'}</button>
          <a class="btn" href="#/">Accueil</a>
        </div>
        <p id="avis" role="status"></p>
        ${brut(apres ? h`<button type="button" class="a-suivre-fin" data-suivant="${apres.id}">${brut(D.scene(apres.scene.decor, 0, 'suite'))}
          <span><small>À suivre · saison ${M.classeDe(apres.niveau)?.saison}, épisode ${apres.scene.numero}</small><b>${apres.titre}</b>${apres.scene.accroche}</span></button>` : '')}
      </div>
    </div>
    <section class="pile" aria-labelledby="t-dec">
      <h2 id="t-dec">Tes décisions</h2>
      ${etat.decisions.map(d => {
        const n = cas.noeuds[d.noeud], c = n.choix.find(x => x.id === d.choix), juste = n.choix.find(x => x.qualite === 'juste');
        return h`<article class="panneau-clair pile">
          <h3>${n.question}</h3>
          <p><strong class="ton-${TONS_CAS[d.qualite][0]}">${TONS_CAS[d.qualite][1]} :</strong> ${c.texte}</p>
          ${brut(d.qualite !== 'juste' ? h`<p>${c.retour}</p><p><strong>Le meilleur réflexe :</strong> ${juste.texte}</p>` : '')}
          <p class="encart">${n.aRetenir}</p>
          <p class="cas-refs">${(c.refs || []).map(r => h`<span title="${cas.refs[r]}">${r}</span>`)}</p>
        </article>`;
      })}
      ${brut(cas.avertissement ? h`<p class="cas-avert">${cas.avertissement}</p>` : '')}
    </section>
  </main>`);
  sons.victoire();
  let toile = null;
  dessinerCarte({ dessin: D.scene(cas.scene.decor, 0, 'c'), haut: `La Relève · saison ${M.classeDe(cas.niveau)?.saison}, épisode ${cas.scene.numero}`, gros: cas.partage.gros, bas: cas.partage.bas, couleurs: { nuit: f.nuit, accent: f.accent, creme: '#fff3e4' } })
    .then(t => { toile = t; const i = document.getElementById('carte'); if (i) i.src = t.toDataURL('image/jpeg', 0.9); })
    .catch(() => document.getElementById('carte')?.remove()); // sans image, le message reste partageable
  document.getElementById('partager').addEventListener('click', async () => {
    sons.clic();
    const texte = await partagerCarte(toile, `${cas.partage.message} ${location.origin}${location.pathname}?f=${filiere}`);
    const avis = document.getElementById('avis');
    if (avis) avis.textContent = texte;
  });
  document.getElementById('cas-rejouer').addEventListener('click', () => { sons.clic(); lancerCas(cas.id); });
  $app.querySelector('[data-suivant]')?.addEventListener('click', e => { sons.clic(); lancerCas(e.currentTarget.dataset.suivant); });
  if (b.parfait || b.niveauMonte) { await attendre(500); confettis(); if (b.niveauMonte) sons.niveau(); }
}

// ------------------------------------------------------------------ mes écrits (rédaction et grille d'auto-évaluation)
// Règles dans moteur.js (motsARelire, enregistrerEcrit, comparerEcrit). Ici : affichage et brouillon.

let ecritPartie = null; // { ecrit, etape: 'redaction' | 'grille' | 'exemple' | 'bilan', texte, grille, retour }
const ETAPES_ECRIT = ['Écrire', 'Me relire', 'Améliorer'];
const reponseGrille = id => M.REPONSES_GRILLE.find(r => r.id === id) || { icone: '·', label: 'Sans réponse' };

function ecranListeEcrits(profil) {
  afficher(h`${brut(hud(profil))}<main class="ecran-liste etroit">
    <h1 tabindex="-1" data-focus>Mes écrits</h1>
    <p class="astuce">Écris un court texte professionnel, relis-le avec une grille, puis améliore-le.</p>
    <p class="note-privee"><span aria-hidden="true">🔒</span> <span>Tes textes restent sur cet appareil. Ton prof peut les lire seulement si tu lui donnes ton code de sauvegarde.</span></p>
    <div class="pile">${banque.ecrits.map(x => {
      const e = M.etatEcrit(profil, x.id), n = e.versions.length, b = M.comparerEcrit(profil, x);
      const etat = e.brouillon?.trim() ? 'Brouillon à finir' : n > 1 ? `Amélioré · ${b.oui}/${x.criteres.length} critères atteints` : n ? `Relu · ${b.oui}/${x.criteres.length} critères atteints` : 'À écrire';
      const reste = ['grille', 'amelioration'].filter(k => !e.payes.includes(k)).reduce((t, k) => t + M.POINTS_ECRIT[k], 0);
      return h`<button type="button" class="carte-quete" data-ecrit="${x.id}">
        ${iconeAtelier(x.atelier)}
        <span class="quete-corps"><strong>${x.titre}</strong><small>${etat}</small></span>
        <span class="quete-recompense">${reste ? `+${reste} ⭐` : 'Fini'}</span>
      </button>`;
    })}</div>
  </main>${brut(dock('/quetes'))}`);
  $app.querySelectorAll('[data-ecrit]').forEach(b => b.addEventListener('click', () => { sons.clic(); ouvrirEcrit(b.dataset.ecrit); }));
}

function ouvrirEcrit(id) {
  const ecrit = banque.ecrits.find(x => x.id === id);
  const e = M.etatEcrit(profilActif(), id);
  const derniere = e.versions[e.versions.length - 1];
  const enCours = !!e.brouillon?.trim();
  ecritPartie = { ecrit, etape: derniere && !enCours ? 'bilan' : 'redaction', texte: enCours ? e.brouillon : derniere?.texte || '', grille: {}, retour: null };
  aller('/ecrit-jeu');
}

function ecranEcrit() {
  if (!ecritPartie) return aller('/ecrits');
  const { ecrit, etape } = ecritPartie;
  const reprise = M.etatEcrit(profilActif(), ecrit.id).versions.length > 0;
  const rang = etape === 'bilan' ? 3 : etape === 'exemple' || reprise ? 2 : etape === 'grille' ? 1 : 0;
  afficher(h`<header class="hud hud-partie">
    <button class="rond" type="button" id="quitter" aria-label="Quitter (ton texte est gardé)">${brut(ic('fermer'))}</button>
    <span class="hud-vf" aria-hidden="true">Mes écrits</span>
    <div class="pips" role="img" aria-label="${rang < 3 ? `Étape ${rang + 1} sur 3 : ${ETAPES_ECRIT[rang]}` : 'Bilan'}">${ETAPES_ECRIT.map((_, i) => h`<span class="${i < rang ? 'ok' : i === rang ? 'courant' : ''}"></span>`)}</div>
  </header>
  <main class="ecran-liste etroit ecrit">${brut({ redaction: rendreRedaction, grille: rendreGrille, exemple: rendreExemple, bilan: rendreBilanEcrit }[etape](ecrit, reprise))}</main>`);
  window.scrollTo(0, 0);
  document.getElementById('quitter').addEventListener('click', () => { sons.clic(); aller('/ecrits'); });
  ({ redaction: brancherRedaction, grille: brancherGrille, exemple: brancherExemple, bilan: brancherBilanEcrit })[etape](ecrit);
}
function etapeEcrit(etape) { ecritPartie.etape = etape; ecranEcrit(); }

/** Texte de l'élève avec les mots à relire surlignés. Chaque morceau est échappé par le gabarit h. */
function surligner(texte, alertes) {
  let i = 0, html = '';
  for (const r of M.motsARelire(texte, alertes)) {
    html += h`${texte.slice(i, r.debut)}<mark>${r.mot}</mark>`;
    i = r.fin;
  }
  return html + h`${texte.slice(i)}`;
}

function rendreRedaction(ecrit, reprise) {
  const c = reprise ? M.comparerEcrit(profilActif(), ecrit) : null;
  const pistes = c ? c.criteres.filter(x => x.reponse !== 'oui') : [];
  return h`<h1 tabindex="-1" data-focus>${ecrit.titre}</h1>
    <section class="panneau-clair pile" aria-label="Situation">
      <p class="ecrit-situation">${ecrit.situation}</p>
      <p class="ecrit-consigne"><span aria-hidden="true">🎯</span> ${ecrit.consigne}</p>
      ${brut(reglages.voix ? h`<button type="button" class="ecouter" id="ecouter" aria-label="Écouter la situation et la consigne"><span aria-hidden="true">🔊</span> Écouter</button>` : '')}
    </section>
    ${brut(pistes.length ? h`<section class="panneau-clair ecrit-pistes" aria-labelledby="t-pistes"><h2 id="t-pistes">À renforcer</h2><ul>${pistes.map(x => h`<li><strong>${x.question}</strong> ${x.aide}</li>`)}</ul></section>` : '')}
    <section class="panneau-clair pile" aria-labelledby="t-texte">
      <h2 id="t-texte"><label for="texte">${reprise ? 'Ma nouvelle version' : 'Mon texte'}</label></h2>
      <p class="note-privee" id="note-nom"><span aria-hidden="true">🔒</span> <span>Situation inventée : n’écris rien sur une vraie personne de ton stage (ni nom, ni initiales, ni détail qui la ferait reconnaître). Ton prof peut lire tes écrits si tu lui donnes ton code.</span></p>
      <div class="amorces" role="group" aria-label="Débuts de phrase à ajouter">${ecrit.amorces.map((a, i) => h`<button type="button" class="amorce" data-amorce="${i}"><span aria-hidden="true">＋</span> ${a.replace(/[\s,:«]+$/, '')}…</button>`)}</div>
      <textarea id="texte" class="ecrit-zone" rows="8" maxlength="${M.ECRIT_MAX}" aria-describedby="note-nom compteur" placeholder="Écris avec tes mots…"></textarea>
      <p class="ecrit-compteur" id="compteur"></p>
      <button type="button" class="btn btn-principal btn-large" id="relire">Me relire avec la grille</button>
      <p class="erreur" id="erreur-ecrit" role="alert" hidden></p>
    </section>`;
}

function brancherRedaction(ecrit) {
  const zone = document.getElementById('texte'), compteur = document.getElementById('compteur');
  const erreur = document.getElementById('erreur-ecrit');
  zone.value = ecritPartie.texte;
  const compter = () => {
    const m = M.mesurerEcrit(zone.value), libres = M.ECRIT_MAX - zone.value.length;
    compteur.textContent = `${m.assezLong ? '✅ ' : ''}${m.mots} mot${m.mots > 1 ? 's' : ''}${m.assezLong ? '' : ` · ${M.ECRIT_MOTS_MIN} au minimum`}${libres <= 150 ? ` · encore ${libres} caractères` : ''}`;
    habiller(compteur);
  };
  const garder = () => {
    ecritPartie.texte = zone.value;
    M.garderBrouillon(profilActif(), ecrit.id, zone.value);
    sauver(); compter();
    if (!erreur.hidden && M.mesurerEcrit(zone.value).assezLong) erreur.hidden = true;
  };
  compter();
  zone.addEventListener('input', garder);
  $app.querySelectorAll('[data-amorce]').forEach(b => b.addEventListener('click', () => {
    const a = ecrit.amorces[Number(b.dataset.amorce)];
    const i = zone.selectionStart, avant = zone.value.slice(0, i), apres = zone.value.slice(zone.selectionEnd);
    const ajout = (avant && !/\s$/.test(avant) ? ' ' : '') + a;
    if (avant.length + ajout.length + apres.length > M.ECRIT_MAX) return toast('Ton texte est déjà assez long');
    sons.pose();
    zone.value = avant + ajout + apres;
    zone.focus();
    zone.setSelectionRange(i + ajout.length, i + ajout.length);
    garder();
  }));
  document.getElementById('ecouter')?.addEventListener('click', () => lire(`${ecrit.situation} ${ecrit.consigne}`));
  document.getElementById('relire').addEventListener('click', () => {
    if (!M.mesurerEcrit(zone.value).assezLong) {
      erreur.hidden = false; erreur.textContent = `Écris encore un peu : il faut au moins ${M.ECRIT_MOTS_MIN} mots pour pouvoir te relire.`;
      secouer(zone); zone.focus(); return;
    }
    sons.clic(); ecritPartie.grille = {}; etapeEcrit('grille');
  });
}

function rendreGrille(ecrit) {
  const texte = M.nettoyerTexte(ecritPartie.texte), n = M.motsARelire(texte, ecrit.alertes).length;
  return h`<h1 tabindex="-1" data-focus>Je me relis</h1>
    <section class="panneau-clair pile" aria-labelledby="t-mien"><h2 id="t-mien">Mon texte</h2>
      <p class="ecrit-texte">${brut(surligner(texte, ecrit.alertes))}</p>
      ${brut(n ? h`<p class="ecrit-alerte"><span aria-hidden="true">🖍️</span> <span>${n} passage${n > 1 ? 's' : ''} surligné${n > 1 ? 's' : ''} : est-ce un fait, ou plutôt un jugement ou une certitude ? Ce n’est pas forcément une erreur : relis ta phrase et décide.</span></p>` : '')}
      <button type="button" class="btn" id="corriger">✏️ Corriger avant la grille</button>
    </section>
    <form id="grille" class="pile" novalidate>
      <p class="astuce">Réponds sincèrement : « Pas encore » t’aide à progresser et ne te fait rien perdre.</p>
      ${ecrit.criteres.map((c, k) => h`<fieldset class="panneau-clair critere" data-critere="${c.id}" aria-describedby="aide-${c.id}">
        <legend>${k + 1}. ${c.question}</legend>
        <p class="critere-aide" id="aide-${c.id}">${c.aide}</p>
        <div class="critere-choix">${M.REPONSES_GRILLE.map(r => h`<label class="reponse-grille rg-${r.id}"><input type="radio" name="${c.id}" value="${r.id}" ${ecritPartie.grille[c.id] === r.id ? brut('checked') : ''}><span><span aria-hidden="true">${r.icone}</span> ${r.label}</span></label>`)}</div>
      </fieldset>`)}
      <p class="erreur" id="erreur-grille" role="alert" hidden></p>
      <button type="submit" class="btn btn-principal btn-large">Valider ma grille</button>
    </form>`;
}

function brancherGrille(ecrit) {
  const form = document.getElementById('grille'), erreur = document.getElementById('erreur-grille');
  const direManque = () => {
    const n = M.bilanGrille(ecrit, ecritPartie.grille).criteres.filter(c => !c.reponse).length;
    erreur.hidden = !n;
    erreur.textContent = n ? `Il reste ${n} question${n > 1 ? 's' : ''} sans réponse.` : '';
  };
  form.addEventListener('change', e => {
    ecritPartie.grille[e.target.name] = e.target.value;
    e.target.closest('fieldset').classList.remove('manque');
    if (!erreur.hidden) direManque();
    sons.clic();
  });
  document.getElementById('corriger').addEventListener('click', () => { sons.clic(); etapeEcrit('redaction'); });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const manquants = M.bilanGrille(ecrit, ecritPartie.grille).criteres.filter(c => !c.reponse);
    form.querySelectorAll('fieldset').forEach(f => f.classList.toggle('manque', manquants.some(c => c.id === f.dataset.critere)));
    if (manquants.length) {
      direManque();
      const f = form.querySelector('.manque');
      f.scrollIntoView({ block: 'center' }); f.querySelector('input').focus({ preventScroll: true });
      return;
    }
    const r = ecritPartie.retour = M.enregistrerEcrit(profilActif(), ecrit, ecritPartie);
    sauver();
    if (r.niveauMonte) sons.niveau(); else if (r.xp) sons.victoire(); else sons.clic();
    etapeEcrit(r.premiereFois ? 'exemple' : 'bilan');
    if (r.niveauMonte || (r.xp && !r.premiereFois)) confettis();
  });
}

/** Gain et message après une grille. La raison est dite quand une étape ne rapporte rien. */
function messageEcrit(r) {
  if (!r) return '';
  const texte = r.premiereFois ? 'Grille terminée : tu sais te relire.'
    : r.copie ? 'Ton texte ressemble beaucoup à l’exemple. Essaie avec tes propres mots.'
    : !r.nouvelle ? 'Ton texte a très peu changé : ta grille est mise à jour.'
    : 'Ta nouvelle version est enregistrée.';
  return h`<div class="panneau-clair ecrit-gain" role="status"><strong>${r.xp ? `+${r.xp} ⭐` : 'ℹ️'}</strong><span>${texte}</span></div>
    ${brut(r.niveauMonte ? h`<p class="annonce niveau">Niveau ${r.niveauMonte.rang + 1} : <strong>${r.niveauMonte.nom}</strong> !</p>` : '')}`;
}
const blocExemple = ecrit => h`<section class="panneau-clair pile ecrit-exemple" aria-labelledby="t-ex"><h2 id="t-ex">Un exemple possible</h2>
    <p class="ecrit-texte">${ecrit.exemple}</p><p class="astuce">Ce n’est pas la seule bonne réponse.</p></section>
  <p class="encart"><strong>À retenir.</strong> ${ecrit.aRetenir}</p>`;

function rendreExemple(ecrit) {
  return h`<h1 tabindex="-1" data-focus>Compare et choisis</h1>
    ${brut(messageEcrit(ecritPartie.retour))}
    <section class="panneau-clair pile" aria-labelledby="t-mien"><h2 id="t-mien">Mon texte</h2><p class="ecrit-texte">${brut(surligner(ecritPartie.texte, ecrit.alertes))}</p></section>
    ${brut(blocExemple(ecrit))}
    <p class="ecrit-defi"><strong>Que peux-tu améliorer dans ton texte ?</strong> Choisis une ou deux idées et réécris avec tes mots.</p>
    <div class="actions-fin">
      <button type="button" class="btn btn-principal btn-large" id="ameliorer">Améliorer mon texte ✏️ +${M.POINTS_ECRIT.amelioration} ⭐</button>
      <button type="button" class="btn btn-large" id="voir-bilan">Voir mon bilan</button>
    </div>`;
}
function ameliorerEcrit(ecrit) {
  const v = M.etatEcrit(profilActif(), ecrit.id).versions;
  sons.clic(); ecritPartie.texte = v[v.length - 1].texte; ecritPartie.retour = null; etapeEcrit('redaction');
}
function brancherExemple(ecrit) {
  document.getElementById('ameliorer').addEventListener('click', () => ameliorerEcrit(ecrit));
  document.getElementById('voir-bilan').addEventListener('click', () => { sons.clic(); ecritPartie.retour = null; etapeEcrit('bilan'); });
}

function rendreBilanEcrit(ecrit) {
  const profil = profilActif(), c = M.comparerEcrit(profil, ecrit);
  const payee = M.etatEcrit(profil, ecrit.id).payes.includes('amelioration');
  const rep = id => { const r = reponseGrille(id); return h`<span class="rep-bilan"><span aria-hidden="true">${r.icone}</span> ${r.label}</span>`; };
  return h`<h1 tabindex="-1" data-focus>Mon bilan</h1>
    <p class="ecrit-impression">${ecrit.titre} · ${profil.pseudo}</p>
    ${brut(messageEcrit(ecritPartie.retour))}
    <section class="panneau-clair pile" aria-labelledby="t-grille"><h2 id="t-grille">Mon auto-évaluation : ${c.oui}/${c.criteres.length}</h2>
      <ul class="bilan-criteres">${c.criteres.map(x => h`<li><span>${x.question}</span><span class="bilan-reponses">${brut(c.reprise && x.avant !== x.reponse ? h`${brut(rep(x.avant))}<span aria-hidden="true">→</span><span class="sr-only">puis</span>` : '')}${brut(rep(x.reponse))}</span></li>`)}</ul>
      ${brut(c.reprise ? h`<p class="astuce">${c.motsChanges} mots changés depuis ta première version${c.alertesAvant !== c.alertesApres ? ` · mots à relire : ${c.alertesAvant} → ${c.alertesApres}` : ''}</p>` : '')}
    </section>
    <section class="panneau-clair pile" aria-labelledby="t-v2"><h2 id="t-v2">${c.reprise ? 'Ma dernière version' : 'Mon texte'}</h2><p class="ecrit-texte">${brut(surligner(c.derniere.texte, ecrit.alertes))}</p></section>
    ${brut(c.reprise ? h`<details class="panneau-clair"><summary>Ma première version</summary><p class="ecrit-texte">${brut(surligner(c.premiere.texte, ecrit.alertes))}</p></details>` : '')}
    ${brut(blocExemple(ecrit))}
    <div class="actions-fin">
      <button type="button" class="btn btn-principal btn-large" id="ameliorer">Améliorer mon texte ✏️${payee ? '' : ` +${M.POINTS_ECRIT.amelioration} ⭐`}</button>
      <button type="button" class="btn btn-large" id="imprimer">🖨️ Imprimer</button>
      <a class="btn btn-large" href="#/ecrits">Autres écrits</a>
    </div>`;
}
function brancherBilanEcrit(ecrit) {
  document.getElementById('ameliorer').addEventListener('click', () => ameliorerEcrit(ecrit));
  document.getElementById('imprimer').addEventListener('click', () => window.print());
}

// ------------------------------------------------------------------ partie

let partie = null;

function lancer(options) {
  const profil = profilActif();
  const vraiFaux = options.mode === 'vraifaux';
  const { questions, mission, lieu } = vraiFaux
    ? { questions: M.composerVraiFaux(profil, banque).map(v => ({ item: M.itemVraiFaux(v), vf: v })) }
    : M.composerPartie(profil, banque, options);
  if (!questions.length) {
    sons.clic();
    toast('Rien à revoir pour l’instant. Bien joué.');
    return aller('/');
  }
  partie = {
    ...options, mission, lieu,
    file: questions.map(q => ({ ...q, deuxiemeChance: false })),
    index: 0, arcade: reglages.arcade && !vraiFaux, vies: M.VIES, serie: 0, bonnes: 0, total: questions.length, xp: 0,
    fiches: [], badges: [], niveau: null, rejouees: new Set(), pari: false, jetons: M.JETONS_AUDACE, serieBonus: false, revanches: 0,
  };
  preparerQuestion();
  if (options.mode === 'mission' || options.mode === 'defi') return ecranIntro();
  aller('/partie');
}

function ecranIntro() {
  const boss = partie.mode === 'defi', m = partie.mission, n = partie.file.length;
  afficher(h`<main class="ecran-centre"><div class="panneau intro-partie">
    <div class="intro-image">${brut(D.affiche(boss ? 'defi' : 'missions'))}</div>
    <p class="marque-jeu">${boss ? 'Journée chargée' : 'Mission'}</p>
    <h1 tabindex="-1" data-focus>${boss ? 'La même journée pour toute la classe' : m.titre}</h1>
    <p class="sous-titre">${boss ? 'Vous avez tous les mêmes questions aujourd’hui. Compare ton score avec tes camarades.' : m.intro}</p>
    <p class="astuce">${n} questions${partie.arcade ? ', 3 cœurs' : ''}. À la clé : +${boss ? M.POINTS.defiDuJour : M.POINTS.missionTerminee} ⭐</p>
    <button class="btn btn-principal btn-large" type="button" id="go">C’est parti</button>
    <p class="lien-discret"><a href="#/">Plus tard</a></p>
  </div></main>`);
  $app.querySelector('#go').addEventListener('click', () => { sons.clic(); aller('/partie'); });
}

function preparerQuestion() {
  const q = partie.file[partie.index];
  q.presentation = M.presenter(q.item);
  q.choix = q.item.type === 'multi' ? [] : null;
  q.places = [];        // ordre : index placés
  q.tries = {};         // tri : index d'élément -> catégorie posée
  q.erreurs = 0;
  q.resultat = null;
  q.aide = false;
  q.masquees = [];
}

const lieuDe = it => banque.lieux.find(l => l.ateliers.includes(it.atelier));

const iconesPleines = (n, total, plein, vide) => Array.from({ length: total }, (_, i) => h`<span class="${i < n ? '' : 'vide'}">${brut(ic(i < n ? plein : vide))}</span>`).join('');
const jaugeCoeurs = () => h`<div class="jauge coeurs" role="img" aria-label="${partie.vies} cœur${partie.vies > 1 ? 's' : ''}">${brut(iconesPleines(partie.vies, M.VIES, 'coeurplein', 'coeur'))}</div>`;
const jaugeJetons = () => h`<div class="jauge jetons" role="img" aria-label="${partie.jetons} jeton${partie.jetons > 1 ? 's' : ''} d’audace">${brut(iconesPleines(partie.jetons, M.JETONS_AUDACE, 'eclair', 'eclair'))}</div>`;
/** Personne de la question (elle réagit à la réponse), ou l'objet du lieu quand personne n'est cité. */
function dessinQuestion(q) {
  const p = personnage(q.item).portrait;
  const humeur = !q.resultat ? 'neutre' : q.resultat.correct ? 'content' : 'soucieux';
  return p ? D.svg(D.portrait({ ...p, humeur }), '0 0 200 200', 'class="portrait-q"') : D.iconeLieu(lieuDe(q.item)?.id);
}

function ecranQuestion() {
  const q = partie.file[partie.index];
  const it = q.item;
  const lieu = lieuDe(it);
  const atelier = banque.ateliers.find(a => a.id === it.atelier);
  const { nom, texte } = personnage(it);
  afficher(h`<header class="hud hud-partie">
    <button class="rond" type="button" id="quitter" aria-label="Quitter la partie">${brut(ic('fermer'))}</button>
    ${brut(partie.mode === 'vraifaux' ? '<span class="hud-vf" aria-hidden="true">Vrai ou faux</span>' : partie.arcade ? jaugeCoeurs() : jaugeJetons())}
    <div class="pips" role="img" aria-label="Question ${Math.min(partie.index + 1, partie.file.length)} sur ${partie.file.length}">${partie.file.map((x, i) => h`<span class="${i < partie.index ? (x.resultat?.correct ? 'ok' : 'ko') : i === partie.index ? 'courant' : ''}"></span>`)}</div>
    <div class="combo ${partie.serie >= 2 ? 'visible' : ''}">${partie.serie} d’affilée</div>
  </header>
  <main class="partie" style="--c:${lieu?.couleur || 'var(--accent)'}">
    <div class="decor-q" id="pnj"><span class="pnj-dessin">${brut(dessinQuestion(q))}</span>${brut(nom ? h`<span class="pnj-nom">${nom}</span>` : '')}</div>
    <div class="corps-q">
      <section class="dialogue" aria-label="Situation">
        ${brut(q.etape ? h`<p class="encart">${q.etape}</p>` : '')}
        <p class="qui">${atelier.titre}${q.deuxiemeChance ? ', deuxième chance' : ''}</p>
        ${brut(texte ? h`<p>${texte}</p>` : '')}
        <h1 class="question" tabindex="-1" data-focus>${it.enonce}</h1>
        ${brut(reglages.voix ? h`<button type="button" class="ecouter" id="ecouter" aria-label="Écouter la question et les réponses">${brut(ic('son'))} Écouter</button>` : '')}
      </section>
      ${brut(it.image ? h`<figure class="schema-q"><button type="button" class="schema-zoom" data-zoom aria-label="Agrandir le schéma"><img src="../contenu/${it.image.src}" alt="${it.image.alt}" loading="eager" decoding="async"></button><figcaption>Touche le schéma pour l’agrandir</figcaption></figure>` : '')}
      <section class="zone-jeu" id="zone-jeu" aria-label="Réponse">${brut(rendreJeu(q))}</section>
      <div id="resultat"></div>
    </div>
  </main>`);
  if (q.resultat) afficherResultat(q, false);
  brancherQuestion(q);
}

// --- rendu des mini-jeux

function libellePari() { return partie.pari ? '⚡ Audace engagée : +5 si c’est juste' : '⚡ Je suis sûr·e'; }
function boutonPari() {
  const q = partie.file[partie.index];
  if (partie.mode === 'vraifaux') return ''; // le hasard donne déjà une chance sur deux : ni audace ni indice
  const audace = (partie.jetons > 0 || partie.pari) && !q?.aide ? h`<button type="button" class="pari ${partie.pari ? 'arme' : ''}" id="pari" aria-pressed="${partie.pari}" title="Jeton d’audace : +5 ⭐ si c’est juste, rien de perdu si c’est faux">${libellePari()}</button>` : '';
  const indice = q && q.item.type === 'qcm' && q.item.options.length >= 3 && !q.aide && !q.resultat ? h`<button type="button" class="indice-btn" id="indice" title="Retire des mauvaises réponses (la question rapporte alors 7 ⭐ au lieu de 10)">💡 Indice</button>` : '';
  return audace || indice ? h`<div class="outils-question">${brut(indice)}${brut(audace)}</div>` : '';
}

function rendreJeu(q) {
  const it = q.item;
  if (it.vf) return h`<div class="vf-choix" role="group" aria-label="Vrai ou faux ?">
    <button type="button" class="vf-bouton vf-vrai" data-choix="0">${brut(ic('oui'))} Vrai</button>
    <button type="button" class="vf-bouton vf-faux" data-choix="1">${brut(ic('fermer'))} Faux</button></div>`;
  if (it.type === 'qcm') {
    const tampons = it.ordreFixe && it.options.length <= 4 && it.options.every(o => o.length < 40);
    if (it.pave) return h`${brut(boutonPari())}<div class="pave" role="group" aria-label="Touche le numéro">${q.presentation.ordre.map((i, k) =>
      h`<button type="button" class="tampon touche-pave ${q.masquees.includes(i) ? 'masquee' : ''}" data-choix="${i}" style="--k:${Math.min(k, 4) / 2}" aria-label="Numéro ${it.options[i]}" ${q.masquees.includes(i) ? brut('disabled') : ''}>${it.options[i]}</button>`)}</div>`;
    return h`${brut(boutonPari())}<div class="${tampons ? 'tampons' : 'repliques'}" role="group" aria-label="Choisis ta réponse">${q.presentation.ordre.map((i, k) =>
      h`<button type="button" class="${tampons ? 'tampon' : 'replique'} ${q.masquees.includes(i) ? 'masquee' : ''}" data-choix="${i}" style="--k:${k}" ${q.masquees.includes(i) ? brut('disabled aria-hidden="true"') : ''}><span class="touche" aria-hidden="true">${k + 1}</span><span>${it.options[i]}</span></button>`)}</div>`;
  }
  if (it.type === 'multi') {
    const n = it.bonnes.length;
    return h`${brut(boutonPari())}
    <div class="objets" role="group" aria-label="Mets dans le panier">${q.presentation.ordre.map((i, k) => {
      const dedans = q.choix.includes(i);
      const e = it.options[i].match(EMOJI_DEBUT);
      return h`<button type="button" class="objet ${dedans ? 'dedans' : ''}" data-objet="${i}" aria-pressed="${dedans}" style="--k:${k}">
        <span class="case" aria-hidden="true">${brut(dedans ? ic('oui') : '')}</span><span>${e ? it.options[i].slice(e[0].length) : it.options[i]}</span></button>`;
    })}</div>
    <div class="panier">
      <span class="emplacements" aria-label="${q.choix.length} choisi${q.choix.length > 1 ? 's' : ''} sur ${n} attendu${n > 1 ? 's' : ''}">${Array.from({ length: Math.max(n, q.choix.length) }, (_, k) => h`<span class="${k < q.choix.length ? 'plein' : ''}"></span>`)}</span>
      <button type="button" class="btn btn-principal" id="valider" ${q.choix.length ? '' : 'disabled'}>Valider</button>
    </div>`;
  }
  if (it.type === 'tri') {
    const restants = q.presentation.ordre.filter(i => !(i in q.tries));
    const courant = restants[0];
    return h`${brut(Object.keys(q.tries).length === 0 ? boutonPari() : '')}
    <div class="table-tri">
      <div class="pile-cartes" aria-live="polite">
        ${restants.slice(1, 3).reverse().map((_, k) => h`<span class="carte-dos" style="--k:${k}" aria-hidden="true"></span>`)}
        ${brut(courant != null ? h`<div class="carte-tri" id="carte-tri" data-element="${courant}" tabindex="0" aria-label="Carte : ${it.elements[courant].texte}. Choisis un bac ci-dessous."><span>${it.elements[courant].texte}</span></div>` : '')}
      </div>
      <p class="compteur-tri">${Object.keys(q.tries).length}/${it.elements.length} carte${Object.keys(q.tries).length > 1 ? 's' : ''} classée${Object.keys(q.tries).length > 1 ? 's' : ''}</p>
      <div class="bacs ${it.categories.length >= 4 ? 'nombreux' : ''}" style="--n:${it.categories.length}">${it.categories.map((c, ci) => {
        const icone = ICONES_BACS.find(([re]) => re.test(c))?.[1];
        const nb = Object.values(q.tries).filter(x => x === ci).length;
        return h`<button type="button" class="bac" data-bac="${ci}"><span class="bac-icone" aria-hidden="true">${icone ? brut(ic(icone)) : String.fromCharCode(65 + ci)}</span><span class="bac-nom">${c}</span>${brut(nb ? h`<span class="pastille">${nb}</span>` : '')}</button>`;
      })}</div>
    </div>`;
  }
  if (it.type === 'ordre') {
    const reste = q.presentation.ordre.filter(i => !q.places.includes(i));
    return h`${brut(q.places.length === 0 ? boutonPari() : '')}
    <ol class="chemin" aria-label="Chemin : ${q.places.length} sur ${it.elements.length}">
      ${q.places.map((i, pos) => h`<li class="dalle posee"><span class="dalle-num">${pos + 1}</span><span class="dalle-texte">${it.elements[i].texte}${brut(it.elements[i].info ? h`<small>${it.elements[i].info}</small>` : '')}</span></li>`)}
      ${brut(reste.length ? h`<li class="dalle suivante"><span class="dalle-num">${q.places.length + 1}</span><span class="consigne-courte">Quelle étape ?</span><span class="dalles-restantes" aria-hidden="true">${reste.slice(1).map(() => h`<span></span>`)}</span></li>` : '')}
    </ol>
    <div class="tuiles" role="group" aria-label="Étapes à placer">${reste.map((i, k) => h`<button type="button" class="tuile" data-tuile="${i}" style="--k:${k}">${it.elements[i].texte}</button>`)}</div>`;
  }
  return '';
}

function rafraichirJeu(q) {
  const zone = document.getElementById('zone-jeu');
  zone.innerHTML = rendreJeu(q);
  habiller(zone);
  brancherQuestion(q, true);
}

function brancherQuestion(q, partiel = false) {
  const it = q.item;
  if (!partiel) {
    document.getElementById('quitter').addEventListener('click', quitter);
    document.getElementById('ecouter')?.addEventListener('click', () => lire(texteALire(q)));
  }
  if (q.resultat) return;
  document.getElementById('pari')?.addEventListener('click', () => {
    partie.pari = !partie.pari;
    partie.pari ? sons.pari() : sons.clic();
    const b = document.getElementById('pari');
    b.classList.toggle('arme', partie.pari);
    b.setAttribute('aria-pressed', String(partie.pari));
    b.textContent = libellePari();
    habiller(b);
    if (partie.pari) particules(b, 6);
  });
  document.getElementById('indice')?.addEventListener('click', () => {
    // retire 2 mauvaises réponses (1 s'il n'y a que 3 options) : elles sont toutes vérifiées fausses
    const fausses = M.melanger(q.presentation.ordre.filter(i => !it.bonnes.includes(i)));
    q.masquees = fausses.slice(0, it.pave ? Math.floor(fausses.length / 2) : Math.min(2, fausses.length - 1));
    q.aide = true;
    // Pas d’audace sur une question aidée : un jeton déjà engagé est rendu
    const rendu = partie.pari;
    partie.pari = false;
    if (rendu) annoncer('Jeton d’audace rendu : il ne s’utilise pas avec un indice.');
    sons.carte();
    annoncer(`${q.masquees.length} mauvaise${q.masquees.length > 1 ? 's' : ''} réponse${q.masquees.length > 1 ? 's' : ''} retirée${q.masquees.length > 1 ? 's' : ''}`);
    rafraichirJeu(q);
    $app.querySelector('[data-choix]:not([disabled])')?.focus({ preventScroll: true });
  });
  // QCM : un appui = une réponse
  $app.querySelectorAll('[data-choix]').forEach(b => b.addEventListener('click', () => {
    const i = Number(b.dataset.choix);
    $app.querySelectorAll('[data-choix]').forEach(x => (x.disabled = true));
    b.classList.add('choisi');
    terminer(q, M.corriger(it, i).correct, { choisi: i, bouton: b });
  }));
  // Panier
  $app.querySelectorAll('[data-objet]').forEach(b => b.addEventListener('click', () => {
    const i = Number(b.dataset.objet);
    q.choix = q.choix.includes(i) ? q.choix.filter(x => x !== i) : [...q.choix, i];
    sons.carte();
    rafraichirJeu(q);
    $app.querySelector(`[data-objet="${i}"]`)?.focus({ preventScroll: true });
  }));
  document.getElementById('valider')?.addEventListener('click', () => {
    const res = M.corriger(it, q.choix);
    terminer(q, res.correct, { detail: res.detail });
  });
  // Tri
  const carte = document.getElementById('carte-tri');
  if (carte) {
    $app.querySelectorAll('[data-bac]').forEach(b => b.addEventListener('click', () => trier(q, Number(carte.dataset.element), Number(b.dataset.bac), b)));
    glisserCarte(carte, (bac) => trier(q, Number(carte.dataset.element), Number(bac.dataset.bac), bac));
  }
  // Chemin
  $app.querySelectorAll('[data-tuile]').forEach(b => b.addEventListener('click', () => placer(q, Number(b.dataset.tuile), b)));
}

function glisserCarte(carte, surDepot) {
  let depart = null;
  carte.addEventListener('pointerdown', e => {
    depart = { x: e.clientX, y: e.clientY, id: e.pointerId };
    carte.setPointerCapture(e.pointerId);
    carte.classList.add('tenue');
  });
  carte.addEventListener('pointermove', e => {
    if (!depart || e.pointerId !== depart.id) return;
    const dx = e.clientX - depart.x, dy = e.clientY - depart.y;
    carte.style.transform = `translate(${dx}px, ${dy}px) rotate(${dx / 12}deg)`;
    $app.querySelectorAll('[data-bac]').forEach(b => { const r = b.getBoundingClientRect(); b.classList.toggle('survol', e.clientX > r.left && e.clientX < r.right && e.clientY > r.top - 30 && e.clientY < r.bottom); });
  });
  const lacher = e => {
    if (!depart) return;
    const bac = [...$app.querySelectorAll('[data-bac]')].find(b => b.classList.contains('survol'));
    $app.querySelectorAll('[data-bac]').forEach(b => b.classList.remove('survol'));
    carte.classList.remove('tenue');
    const bouge = Math.hypot(e.clientX - depart.x, e.clientY - depart.y) > 12;
    depart = null;
    if (bac && bouge) surDepot(bac);
    else carte.style.transform = '';
  };
  carte.addEventListener('pointerup', lacher);
  carte.addEventListener('pointercancel', lacher);
}

async function trier(q, element, categorie, bac) {
  const it = q.item;
  const carte = document.getElementById('carte-tri');
  if (!carte || carte.dataset.verrou) return;
  carte.dataset.verrou = '1';
  const bonne = it.elements[element].categorie;
  if (categorie === bonne) {
    sons.pose();
    bac.classList.add('ok');
    particules(bac, 6);
  } else {
    q.erreurs++;
    sons.faux();
    vibrer(60);
    bac.classList.add('ko');
    secouer(carte);
    const bonBac = $app.querySelector(`[data-bac="${bonne}"]`);
    bonBac.classList.add('indice');
    annoncer(`Non : ${it.categories[bonne]}`);
    flotter(bonBac, `C’était ici`, 'indice');
    await attendre(900);
  }
  carte.classList.add('envolee');
  await attendre(220);
  q.tries[element] = bonne;
  if (Object.keys(q.tries).length === it.elements.length) {
    rafraichirJeu(q);
    return terminer(q, q.erreurs === 0, {});
  }
  rafraichirJeu(q);
  document.getElementById('carte-tri')?.focus({ preventScroll: true });
}

async function placer(q, i, tuile) {
  const it = q.item;
  if (tuile.disabled) return;
  if (i === q.places.length) {
    sons.pose();
    q.places.push(i);
    rafraichirJeu(q);
    const posee = $app.querySelectorAll('.dalle.posee');
    particules(posee[posee.length - 1], 5);
    if (q.places.length === it.elements.length) return terminer(q, q.erreurs === 0, {});
    $app.querySelector('[data-tuile]')?.focus({ preventScroll: true });
  } else {
    q.erreurs++;
    sons.faux();
    vibrer(60);
    secouer(tuile);
    tuile.classList.add('ko');
    $app.querySelector('.dalle.suivante')?.classList.add('indice');
    annoncer('Pas encore celle-ci');
    setTimeout(() => tuile.classList.remove('ko'), 600);
  }
}

// --- fin d'un défi

function terminer(q, correct, extra) {
  const profil = profilActif();
  const it = q.item;
  const pari = partie.pari;
  if (pari) partie.jetons = Math.max(0, partie.jetons - 1);
  const revanche = q.deuxiemeChance;
  const bilan = it.vf
    ? M.enregistrerVraiFaux(profil, q.vf, correct, { serie: partie.serie, serieDejaPayee: partie.serieBonus })
    : M.enregistrerReponse(profil, banque, it, { correct, confiance: pari ? 'sur' : 'hesite', serie: partie.serie, aide: q.aide, revanche, serieDejaPayee: partie.serieBonus });
  if (bilan.bonusSerie) partie.serieBonus = true;
  if (revanche && correct && !q.aide) partie.revanches++;
  const pertes = partie.arcade ? M.viesPerdues(correct) : 0;
  partie.vies = Math.max(0, partie.vies - pertes);
  sauver();
  q.resultat = { correct, pari, pertes, ...bilan, ...extra };
  partie.serie = bilan.serie;
  partie.xp += bilan.xp;
  partie.pari = false;
  if (correct && !q.deuxiemeChance) partie.bonnes++;
  if (bilan.fiche) partie.fiches.push({ item: it, ...bilan.fiche });
  partie.badges.push(...bilan.badgesNouveaux);
  if (bilan.niveauMonte) partie.niveau = bilan.niveauMonte;
  // Revanche : la question revient après au moins 2 autres ; sinon, à la prochaine tournée (boîte 1)
  q.revancheAPlus = false;
  if (!correct && !q.deuxiemeChance && !['defi', 'vraifaux'].includes(partie.mode) && !partie.rejouees.has(it.id)) {
    partie.rejouees.add(it.id);
    if (partie.file.length - partie.index - 1 >= 2) partie.file.push({ item: it, deuxiemeChance: true });
    else q.revancheAPlus = true;
  }
  // réactions
  const pnj = document.getElementById('pnj');
  if (pnj) { pnj.classList.add(correct ? 'content' : 'triste'); pnj.querySelector('.pnj-dessin').innerHTML = dessinQuestion(q); }
  if (correct) {
    pari ? sons.pari() : sons.juste();
    if (partie.serie >= 2) setTimeout(() => sons.combo(partie.serie), 250);
    particules(extra.bouton || pnj);
    if (bilan.xp) flotter(pnj, `+${bilan.xp} ⭐`);
  } else {
    sons.faux();
    if (pertes) setTimeout(() => sons.coeur(), 200);
    vibrer([80, 40, 80]);
    secouer(document.querySelector('.partie'));
    if (pertes) flotter(document.querySelector('.coeurs'), `−${pertes} cœur`, 'perte');
  }
  // marquer les réponses du QCM
  if (it.type === 'qcm') $app.querySelectorAll('[data-choix]').forEach(b => {
    const i = Number(b.dataset.choix);
    if (it.bonnes.includes(i)) b.classList.add('juste');
    else if (i === extra.choisi) b.classList.add('faux');
    else b.classList.add('eteint');
  });
  if (it.type === 'multi') $app.querySelectorAll('[data-objet]').forEach(b => {
    const i = Number(b.dataset.objet);
    b.disabled = true;
    b.classList.add(it.bonnes.includes(i) ? 'juste' : q.choix.includes(i) ? 'faux' : 'eteint');
  });
  document.querySelector('.outils-question')?.remove();
  if (voixDispo()) speechSynthesis.cancel();
  document.querySelector('.panier')?.remove();
  majHudPartie();
  setTimeout(() => afficherResultat(q, true), correct ? 450 : 650);
}

function majHudPartie() {
  const j = document.querySelector('.jauge');
  if (j) j.outerHTML = partie.arcade ? jaugeCoeurs() : jaugeJetons();
  const k = document.querySelector('.combo');
  k.textContent = `${partie.serie} d’affilée`;
  k.classList.toggle('visible', partie.serie >= 2);
}

function premierePhrase(t) {
  const m = t.match(/^.{20,}?[.!?](\s|$)/);
  return m && m[0].length < t.length - 10 ? m[0].trim() : t;
}

function afficherResultat(q, anime) {
  const r = q.resultat, it = q.item;
  const zone = document.getElementById('resultat');
  const titres = r.correct ? ['Bien vu', 'C’est ça', 'Exact', 'Bien joué'] : ['Pas encore', 'Pas cette fois', 'On reprend'];
  const titre = titres[(partie.index + partie.xp) % titres.length];
  const court = premierePhrase(it.pourquoi);
  let solution = '';
  if (it.vf) solution = h`<p class="solution vf-rappel">« ${it.enonce} » <strong>${it.options[it.bonnes[0]].toUpperCase()}</strong></p>`;
  else if (!r.correct && it.type === 'qcm') solution = h`<p class="solution">✔ ${it.options[it.bonnes[0]]}</p>`;
  if (!r.correct && it.type === 'multi') solution = h`<p class="solution">✔ ${it.bonnes.map(b => it.options[b].replace(EMOJI_DEBUT, '')).join(' ; ')}</p>`;
  if (!r.correct && (it.type === 'tri' || it.type === 'ordre')) solution = h`<p class="solution">${q.erreurs} erreur${q.erreurs > 1 ? 's' : ''} : tu feras mieux la prochaine fois !</p>`;
  const ko = partie.arcade && partie.vies <= 0;
  const fin = ko || partie.index + 1 >= partie.file.length;
  zone.innerHTML = h`<div class="carte-resultat ${r.correct ? 'gagne' : 'perdu'} ${anime ? 'monte' : ''}" role="region" aria-labelledby="res-titre">
    <div class="res-tete">
      <span class="res-icone">${brut(ic(r.correct ? (r.pari ? 'eclair' : 'oui') : 'ampoule'))}</span>
      <h2 id="res-titre" tabindex="-1">${titre}</h2>
      ${brut(r.xp ? h`<span class="gain">+${r.xp} ⭐</span>` : '')}
    </div>
    ${brut(r.pari ? h`<p class="res-pari">${r.correct ? 'Audace payante : +5 ⭐' : 'Jeton utilisé. Rien de perdu : lis bien la bonne réponse.'}</p>` : '')}
    ${brut(q.deuxiemeChance && r.correct && !q.aide ? h`<p class="res-pari">Revanche réussie : tu as corrigé ton erreur.</p>` : '')}
    ${brut(!r.correct && !q.deuxiemeChance && !['defi', 'vraifaux'].includes(partie.mode) ? h`<p class="res-revanche">${q.revancheAPlus ? 'Tu pourras réessayer à ta prochaine tournée.' : 'Tu vas pouvoir réessayer plus loin.'}</p>` : '')}
    ${brut(solution)}
    <p class="res-pourquoi"><span id="pourquoi">${court}</span>${brut(court !== it.pourquoi ? h` <button type="button" class="lien-plus" id="plus">${r.correct ? 'Lire plus' : 'Comprendre pourquoi'}</button>` : '')}</p>
    ${brut(r.fiche ? h`<div class="res-fiche rarete-${r.fiche.rarete}">${brut(ic('album'))} <span>${r.fiche.nouvelle ? 'Nouvelle carte' : 'Carte améliorée'} : <strong>${it.fiche.titre}</strong></span></div>` : '')}
    <button type="button" class="btn btn-principal btn-large" id="suivant">${ko ? 'Voir le score' : fin ? 'Résultats' : 'Continuer'}</button>
  </div>`;
  habiller(zone);
  document.getElementById('plus')?.addEventListener('click', e => { document.getElementById('pourquoi').textContent = it.pourquoi; habiller(zone); e.target.remove(); });
  document.getElementById('suivant').addEventListener('click', () => { sons.clic(); suivant(); });
  const t = document.getElementById('res-titre');
  t.focus({ preventScroll: true });
  zone.querySelector('.carte-resultat').scrollIntoView({ block: 'end', behavior: mouvementReduit() ? 'auto' : 'smooth' });
  if (r.fiche && anime) setTimeout(() => { sons.piece(); particules(zone.querySelector('.res-fiche'), 8); }, 300);
}

function suivant() {
  if (voixDispo()) speechSynthesis.cancel();
  if (partie.arcade && partie.vies <= 0) return ecranFin(true);
  partie.index++;
  if (partie.index >= partie.file.length) return ecranFin(false);
  preparerQuestion();
  ecranQuestion();
}

function quitter() {
  const b = document.getElementById('quitter');
  const engage = partie.index > 0 || partie.file[partie.index].resultat;
  if (!engage || b.dataset.armer) { partie = null; return aller('/'); }
  b.dataset.armer = '1';
  b.textContent = 'Quitter ?';
  b.classList.add('armer');
  annoncer('Appuie encore pour quitter. Ta progression est enregistrée.');
  setTimeout(() => { if (b.isConnected) { delete b.dataset.armer; b.innerHTML = ic('fermer'); b.classList.remove('armer'); } }, 3000);
}

// Raccourcis clavier pendant une partie (ordinateur)
document.addEventListener('keydown', e => {
  if (casPartie && /^[1-3]$/.test(e.key) && !document.querySelector('.voile')) return $app.querySelectorAll('[data-cas-choix]')[Number(e.key) - 1]?.click();
  if (!partie || (location.hash.slice(1) || '/') !== '/partie' || e.target.matches('input, textarea')) return;
  const q = partie.file[partie.index];
  if (q?.resultat && (e.key === 'Enter' || e.key === ' ') && !e.target.closest('button')) { e.preventDefault(); document.getElementById('suivant')?.click(); return; }
  if (/^[1-9]$/.test(e.key)) {
    const k = Number(e.key) - 1;
    const b = $app.querySelectorAll('[data-choix]:not(.masquee), [data-bac], [data-tuile], [data-objet]')[k];
    if (b && !b.disabled) { e.preventDefault(); b.click(); }
  }
  if (q?.item.vf && !q.resultat && ['v', 'f'].includes(e.key.toLowerCase())) $app.querySelector(`.vf-${e.key.toLowerCase() === 'v' ? 'vrai' : 'faux'}`)?.click();
  if (e.key.toLowerCase() === 'p') document.getElementById('pari')?.click();
  if (e.key.toLowerCase() === 'i') document.getElementById('indice')?.click();
});

// ------------------------------------------------------------------ fin de partie

async function ecranFin(ko) {
  const profil = profilActif();
  const p = partie;
  let bonus = { xp: 0 };
  if (!ko) {
    bonus = M.terminerPartie(profil, { mode: p.mode, mission: p.mission?.id, score: p.bonnes });
    sauver();
    p.xp += bonus.xp;
    if (bonus.niveauMonte) p.niveau = bonus.niveauMonte;
  }
  const etoiles = ko ? 0 : M.etoilesPartie(p.bonnes, p.total);
  const rejouer = { mode: p.mode, lieu: p.lieu?.id, mission: p.mission?.id, quartier: p.quartier, atelier: p.atelier };
  partie = null;
  const titre = ko ? 'Plus de cœurs' : { defi: 'Journée bouclée', mission: 'Mission accomplie', vraifaux: 'Idées reçues démasquées' }[p.mode] || 'Tournée terminée';
  afficher(h`<main class="ecran-centre"><div class="panneau fin">
    <div class="avatar geant">${avatar(profil.avatar)}</div>
    <h1 tabindex="-1" data-focus>${titre}</h1>
    ${brut(ko ? h`<p class="sous-titre">Tes erreurs t’attendent dans ta tournée. Tu peux couper le mode cœurs dans le menu.</p>` : h`<div class="etoiles-fin" role="img" aria-label="${etoiles} étoile${etoiles > 1 ? 's' : ''} sur 3">${[0, 1, 2].map(k => h`<span class="${k < etoiles ? 'pleine' : ''}" style="--k:${k}">${brut(ic('etoile'))}</span>`)}</div>`)}
    <div class="score-fin"><span><strong>${p.bonnes}<small>/${p.total}</small></strong><small>réussies</small></span><span><strong id="compteur-xp">0</strong><small>étoiles gagnées</small></span></div>
    ${brut(p.mode === 'vraifaux' ? h`<ul class="bilan-vf">${p.file.map(x => h`<li class="${x.resultat?.correct ? 'ok' : 'revoir'}">${brut(ic(x.resultat?.correct ? 'oui' : 'refaire'))}<span><span class="sr-only">${x.resultat?.correct ? 'Compris :' : 'À revoir :'}</span> ${x.vf.affirmation} <strong>${x.vf.vrai ? 'Vrai' : 'Faux'}</strong></span></li>`)}</ul>` : '')}
    ${brut(p.revanches ? h`<p class="annonce">${p.revanches} erreur${p.revanches > 1 ? 's' : ''} corrigée${p.revanches > 1 ? 's' : ''} pendant la partie : c’est comme ça qu’on progresse.</p>` : '')}
    ${brut(p.niveau ? h`<p class="annonce">Niveau ${p.niveau.rang + 1} : <strong>${p.niveau.nom}</strong></p>` : '')}
    ${brut(p.badges.map(b => h`<p class="annonce">Badge ${b.badge.nom} : <strong>${b.atelier.titre}</strong></p>`).join(''))}
    ${brut(p.fiches.length ? h`<div class="fiches-gagnees" role="img" aria-label="${p.fiches.length} carte${p.fiches.length > 1 ? 's' : ''} gagnée${p.fiches.length > 1 ? 's' : ''}">${p.fiches.slice(0, 8).map((f, k) => h`<span class="mini-carte rarete-${f.rarete}" style="--k:${k}" title="${f.item.fiche.titre}">${iconeAtelier(f.item.atelier)}</span>`)}${brut(p.fiches.length > 8 ? h`<span class="mini-carte">+${p.fiches.length - 8}</span>` : '')}</div>` : '')}
    <div class="actions-fin">
      <button type="button" class="btn btn-principal btn-large" id="rejouer">${ko ? 'Réessayer' : p.mode === 'defi' ? 'Continuer au hasard' : p.mode === 'vraifaux' ? 'Une autre manche' : 'Rejouer'}</button>
      <a class="btn btn-large" href="#/">Accueil</a>
    </div>
  </div></main>`);
  ko ? sons.defaite() : sons.victoire();
  // compteur de points animé
  const c = document.getElementById('compteur-xp');
  const total = p.xp, debut = performance.now(), duree = mouvementReduit() ? 0 : 900;
  const anim = t => { const k = duree ? Math.min(1, (t - debut) / duree) : 1; c.textContent = Math.round(total * k); if (k < 1) requestAnimationFrame(anim); };
  requestAnimationFrame(anim);
  if (!ko && (etoiles === 3 || p.niveau)) { await attendre(500); confettis(); if (p.niveau) sons.niveau(); }
  document.getElementById('rejouer').addEventListener('click', () => { sons.clic(); lancer(p.mode === 'defi' && !ko ? { mode: 'surprise' } : rejouer); });
}

// ------------------------------------------------------------------ album

function carte(item, rarete, aRevoir) {
  const at = banque.ateliers.find(a => a.id === item.atelier);
  if (!rarete) return h`<div class="carte-album verrou" aria-label="Carte à découvrir">${iconeAtelier(at.id)}</div>`;
  return h`<button type="button" class="carte-album rarete-${rarete}" aria-expanded="false" aria-label="${item.fiche.titre}">
    <span class="face avant">${iconeAtelier(at.id)}<strong>${item.fiche.titre}</strong><span class="carte-rarete">${{ bronze: 'Bronze', argent: 'Argent', or: 'Or' }[rarete]}</span>${brut(aRevoir ? h`<span class="carte-revoir" title="À revoir">${brut(ic('refaire'))}</span>` : '')}</span>
    <span class="face arriere">${item.fiche.texte}</span>
  </button>`;
}

function ecranAlbum(profil, filtre = 'tout') {
  const toutes = M.collection(profil, banque);
  const lieu = banque.lieux.find(l => l.id === filtre);
  const liste = toutes.filter(f => !lieu || lieu.ateliers.includes(f.item.atelier));
  const debloquees = liste.filter(f => f.rarete);
  // Prochaines cartes : d'abord celles ratées, puis celles des ateliers déjà commencés, puis des découvertes
  const commences = new Set(liste.filter(f => M.etatItem(profil, f.item.id).b > 0).map(f => f.item.atelier));
  const sans = liste.filter(f => !f.rarete).map(f => ({ ...f, rate: M.etatItem(profil, f.item.id).b === 1 }));
  const vusAteliers = new Set();
  const prochaines = [...sans.filter(f => f.rate), ...sans.filter(f => !f.rate && commences.has(f.item.atelier)), ...sans.filter(f => !f.rate && !commences.has(f.item.atelier))]
    .filter(f => !vusAteliers.has(f.item.atelier) && vusAteliers.add(f.item.atelier)).slice(0, 6);
  afficher(h`${brut(hud(profil))}<main class="ecran-liste">
    <div class="titre-ligne"><h1 tabindex="-1" data-focus>Album</h1><span class="compte">${toutes.filter(f => f.rarete).length}/${toutes.length}</span>
      <button type="button" class="rond" id="imprimer" aria-label="Imprimer mes cartes" ${debloquees.length ? '' : 'disabled'}>${brut(ic('imprimer'))}</button></div>
    <div class="onglets" role="group" aria-label="Filtrer par lieu">
      <button type="button" class="onglet ${filtre === 'tout' ? 'actif' : ''}" data-filtre="tout" aria-pressed="${filtre === 'tout'}">Tout</button>
      ${banque.lieux.map(l => h`<button type="button" class="onglet ${filtre === l.id ? 'actif' : ''}" data-filtre="${l.id}" aria-pressed="${filtre === l.id}" aria-label="${l.nom}" title="${l.nom}">${brut(D.iconeLieu(l.id))}</button>`)}
    </div>
    ${brut(debloquees.length ? h`<p class="astuce">Touche une carte pour la retourner</p>` : '')}
    ${brut(debloquees.length ? h`<div class="album">${debloquees.map(f => carte(f.item, f.rarete, f.aRevoir))}</div>` : h`<p class="astuce">Réussis des défis pour gagner tes premières cartes.</p>`)}
    ${brut(prochaines.length ? h`<h2>Prochaines cartes</h2><p class="astuce">Touche une carte pour aller la gagner.</p><div class="prochaines">${prochaines.map(f => { const at = banque.ateliers.find(a => a.id === f.item.atelier); const l = lieuDe(f.item); return h`<button type="button" class="carte-prochaine ${f.rate ? 'reconquerir' : ''}" data-atelier="${at.id}">${iconeAtelier(at.id)}<strong>${at.titre}</strong><small>${f.rate ? 'Ratée : à reconquérir' : 'Presque à toi'}. ${l?.nom || ''}</small></button>`; })}</div>` : '')}
    ${brut(liste.length > debloquees.length ? h`<h2>Encore ${liste.length - debloquees.length} à découvrir</h2><ul class="verrous-lieux">${banque.lieux.filter(l => !lieu || l === lieu).map(l => { const n = liste.filter(f => !f.rarete && l.ateliers.includes(f.item.atelier)).length; return n ? h`<li>${l.nom} : ${n}</li>` : ''; })}</ul>` : '')}
  </main>${brut(dock('/album'))}`, { focus: filtre === 'tout' });
  $app.querySelectorAll('[data-filtre]').forEach(b => b.addEventListener('click', () => { sons.clic(); ecranAlbum(profil, b.dataset.filtre); $app.querySelector(`[data-filtre="${b.dataset.filtre}"]`)?.focus(); }));
  $app.querySelectorAll('.carte-album:not(.verrou)').forEach(b => b.addEventListener('click', () => {
    sons.carte();
    const ouvert = b.classList.toggle('retournee');
    b.setAttribute('aria-expanded', String(ouvert));
  }));
  document.getElementById('imprimer').addEventListener('click', () => window.print());
  $app.querySelectorAll('[data-atelier]').forEach(b => b.addEventListener('click', () => { sons.clic(); lancer({ mode: 'entrainement', atelier: b.dataset.atelier }); }));
}

// ------------------------------------------------------------------ trophées

function ecranTrophees(profil) {
  const n = M.niveauDe(profil.xp);
  afficher(h`${brut(hud(profil))}<main class="ecran-liste">
    <h1 tabindex="-1" data-focus>Trophées</h1>
    <section class="route-niveaux" aria-label="Niveaux">${M.NIVEAUX.map((x, i) => h`<div class="etape-niveau ${i < n.rang ? 'passe' : i === n.rang ? 'actuel' : ''}"><span class="niveau-num">${i + 1}</span><span>${x.nom}</span>${brut(i === n.rang && n.suivant ? h`<span class="barre-mini"><span style="width:${pct(n.progression)}%"></span></span>` : '')}</div>`)}</section>
    <h2>Ateliers</h2>
    <div class="grille-trophees">${banque.lieux.map(l => h`<section class="bloc-lieu" style="--c:${l.couleur}"><h3>${brut(D.iconeLieu(l.id))} ${l.nom}</h3>
      ${l.ateliers.map(id => { const a = banque.ateliers.find(x => x.id === id); const m = M.maitriseAtelier(profil, banque, id); const b = M.badgeDe(m.maitrise); const nb = b ? M.BADGES.indexOf(b) + 1 : 0;
        return h`<div class="ligne-atelier"><span class="nom">${a.titre}</span><span class="etoiles" role="img" aria-label="${nb} étoile${nb > 1 ? 's' : ''} sur 3">${etoiles(nb)}</span></div>`; })}
    </section>`)}</div>
  </main>${brut(dock('/trophees'))}`);
}

// ------------------------------------------------------------------ sauvegarde

async function ecranSauvegarde(profil) {
  const code = profil ? await M.exporterCode(profil) : '';
  afficher(h`${brut(profil ? hud(profil) : '')}<main class="ecran-liste etroit">
    <h1 tabindex="-1" data-focus>Sauvegarde</h1>
    ${brut(profil ? h`<section class="panneau-clair pile">
      <h2>Mon code</h2>
      <p class="astuce">Garde-le pour jouer sur un autre appareil, ou donne-le à ton prof.</p>
      <textarea class="code" readonly rows="3" id="code" aria-label="Code de sauvegarde">${code}</textarea>
      <div class="rangee"><button class="btn btn-principal" type="button" id="copier">📋 Copier</button><button class="btn" type="button" id="telecharger">⬇️ Fichier</button></div>
    </section>` : '')}
    <section class="panneau-clair pile">
      <h2>Charger un code</h2>
      <textarea class="code" rows="3" id="code-import" aria-label="Coller un code de sauvegarde" placeholder="LPG1z.…"></textarea>
      <p class="erreur" id="erreur-import" role="alert" hidden></p>
      <button class="btn btn-principal" type="button" id="importer">Charger</button>
    </section>
    <a class="lien-discret" href="#${profil ? '/' : '/profils'}">Retour</a>
  </main>`);
  document.getElementById('copier')?.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(code); } catch (e) { const z = document.getElementById('code'); z.select(); document.execCommand('copy'); }
    sons.piece(); toast('Code copié');
  });
  document.getElementById('telecharger')?.addEventListener('click', () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([code], { type: 'text/plain' }));
    a.download = `labo-pro-${filiere}-${profil.pseudo.replace(/[^\p{L}\p{N}_-]+/gu, '_')}.txt`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
  document.getElementById('importer').addEventListener('click', async () => {
    const err = document.getElementById('erreur-import');
    try {
      const p = await M.importerCode(document.getElementById('code-import').value);
      if (p.filiere !== filiere) throw new Error(`Ce code est pour ${FILIERES[p.filiere]?.nom || p.filiere}.`);
      const existant = stock.profils[p.id];
      if (!existant || p.xp >= existant.xp) stock.profils[p.id] = p;
      stock.actif[filiere] = p.id; sauver();
      sons.victoire(); toast(`Te revoilà, ${p.pseudo} !`);
      aller('/');
    } catch (e) { err.hidden = false; err.textContent = e.message || 'Code illisible.'; sons.faux(); }
  });
}

// ------------------------------------------------------------------ aide

function ecranAide() {
  const ligne = (icone, titre, texte) => h`<div class="ligne-aide"><span class="pastille-ic">${brut(ic(icone))}</span><div><strong>${titre}</strong><span>${texte}</span></div></div>`;
  afficher(h`<main class="ecran-liste etroit">
    <h1 tabindex="-1" data-focus>Comment jouer</h1>
    <div class="panneau-clair pile">
      ${brut(ligne('lire', 'Les épisodes', 'Tu es en stage. Trois décisions, et l’histoire change selon tes choix. Rejoue pour découvrir l’autre fin.'))}
      ${brut(ligne('cible', 'Ma tournée', '6 questions choisies pour toi : ce que tu dois revoir, ce que tu as raté, et une découverte.'))}
      ${brut(ligne('accueil', 'Les thèmes', 'Chaque lieu de stage a ses questions. La barre montre ce que tu maîtrises.'))}
      ${brut(ligne('refaire', 'Le droit à l’erreur', 'Une partie va toujours jusqu’au bout. Une question ratée revient plus loin : réussis ta revanche (+6 ⭐).'))}
      ${brut(ligne('ampoule', 'L’indice', 'Il retire des mauvaises réponses. La question rapporte alors 7 ⭐ au lieu de 10.'))}
      ${brut(ligne('eclair', 'Les jetons d’audace', 'Deux par partie. Sûr·e de toi ? Engage un jeton : +5 ⭐ si c’est juste, rien de perdu sinon.'))}
      ${brut(ligne('oui', 'Vrai ou faux', '4 affirmations à juger, sans chrono. Une erreur ? L’affirmation reviendra.'))}
      ${brut(ligne('jours', 'Journée chargée', 'Les mêmes questions pour toute la classe, une fois par jour.'))}
      ${brut(ligne('ecrire', 'Mes écrits', 'Tu rédiges un court texte professionnel, tu le relis avec une grille, puis tu l’améliores. Les ⭐ récompensent ta relecture, pas le nombre de « oui » : sois sincère.'))}
      ${brut(ligne('album', 'L’album', 'Chaque réussite te donne une carte mémo en bronze. Elle passe en argent puis en or si tu réussis encore les jours suivants.'))}
      ${brut(ligne('trophee', '3 jours par semaine', 'Ton objectif : jouer au moins 3 jours sur 7. Une absence ne remet rien à zéro.'))}
      ${brut(ligne('lettres', 'Ton confort', 'Dans le menu : taille du texte, lecture espacée, lecture audio, animations, mode cœurs.'))}
    </div>
    <a class="btn btn-principal btn-large" href="#/">J’ai compris</a>
  </main>`);
}

demarrer();
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('../sw.js').catch(() => {});
