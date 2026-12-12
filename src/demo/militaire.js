// ─────────────────────────────────────────────────────────────
//  Maquette du mode militaire de « Cités de l'archipel » (militaire.html) : une scène qui se déroule seule, en boucle.
//  Le monde et les règles sont ceux du jeu (src/ville/simulation.js et militaire.js, carte de l'archipel) ; le rendu, celui du jeu :
//  S.vueMilitaire(m, COULEURS) passée à e.militaire du moteur. La mise en scène prépare l'état (îles développées par l'IA, trésor et
//  technologies donnés), puis chaque étape appelle les fonctions de la simulation (recruter, poserDefense, declarerGuerre, lancerMission…)
//  et fait passer les mois (S.avancer) ; les îles sont alors pilotées par le script (ia = false) pour que l'histoire reste la même.
//  ?qualite=basse|moyenne|haute, ?mois=secondes par mois (4 par défaut).
// ─────────────────────────────────────────────────────────────
import * as THREE from 'three';
import { creerVille } from '../engine/Ville.js';
import { carteArchipel, ILES } from '../archipel/carte.js';
import * as S from '../ville/simulation.js';
import { ETAPES, preparer, charger, m, ile } from './militaire_scenario.js';

const $ = (s) => document.querySelector(s);
const P = new URLSearchParams(location.search);
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const DUREE_MOIS = Number(P.get('mois')) || 4; // secondes réelles par mois de simulation
/** Les couleurs des îles : celles du jeu (web_cites/js/jeu.js). */
const COULEURS = [0x3a6ea5, 0xc0392b, 0x27ae60, 0xd68910, 0x8e44ad, 0x16a085, 0xd35400, 0x34495e, 0xc71585, 0x7f8c8d, 0x2e86c1, 0xb7950b];
const css = (n) => '#' + n.toString(16).padStart(6, '0');

// ── Le moteur et la carte (comme le jeu) ─────────────────────
const grid = carteArchipel({ terrasses: true });
const e = creerVille($('#app'), grid, { quality: P.get('qualite') || 'haute', graine: 'archipel' });
window.hexa = e;
const carte = S.carteDepuisGrille(grid, ILES), C = carte.cases;
e.ambiance.setHour(10.5); e.ambiance.speed = 0;

// ── Le moteur suit la simulation (comme synchroniser du jeu) ─
let militairePose = '', anticipe = 0;
function synchroniser(animer = true) {
  const Vi = e.ville, vus = new Set();
  for (const i of m.iles) {
    for (const q of i.quartiers) { vus.add(q.c); Vi.poser(grid.cells[q.c], q.type, { specialites: q.specs.slice(0, S.slots(q)), etat: q.etat === 'actif' ? 'niveau' + Math.min(3, q.niveau) : q.etat, animer }); }
    for (const r of i.routes) { vus.add(r); Vi.route(grid.cells[r]); }
  }
  for (const it of [...e.buildings.items.values()]) if (!vus.has(it.cell.i)) Vi.retirer(it.cell);
  for (const c of grid.cells) if (c.road && !vus.has(c.i)) Vi.route(c, false);
  Vi.refaire();
  const vue = S.vueMilitaire(m, COULEURS), k = JSON.stringify(vue);
  if (k !== militairePose) {
    militairePose = k; e.militaire.set(vue); anticipe = 0.6;
    let arbres = false; // (une défense défriche sa case)
    for (const d of vue.defenses) { const c = grid.cells[d.cell]; if (e.vegetation.items.some(it => it.cell === c)) { e.vegetation.clearCell(c); arbres = true; } }
    if (arbres) e.vegetation.rebuild();
  }
  majNoms();
}

/** Les mois de la maquette durent quelques secondes (une minute dans le jeu) : peu après chaque mois, les missions en route reçoivent
 *  l'avancée qu'elles auront au mois suivant, et le moteur les y mène pendant le mois (sinon elles sauteraient d'une phase à l'autre). */
e.on('frame', (dt) => {
  if (anticipe <= 0 || (anticipe -= dt) > 0 || !militairePose) return;
  const vue = JSON.parse(militairePose);
  for (const x of vue.missions) { const mi = m.missions.find(y => y.id === x.id); if (mi && x.phase !== 'combat') x.t = Math.min(1, (mi.ecoule + 1) / (mi.duree[mi.phase] || 1)); }
  e.militaire.set(vue);
});

// ── La caméra : vers les cases de l'étape ; suit les missions qu'elle lance (en route : leurs unités ; au combat : la case visée) ─
let cible = { x: 0, z: 0 }, suivies = [];
function viser() {
  const v = ETAPES[etape].vue(), pts = v.c.map(c => C[c]);
  cible = { x: pts.reduce((s, c) => s + c.x, 0) / pts.length, z: pts.reduce((s, c) => s + c.z, 0) / pts.length };
  e.rig.goalDist = v.d; e.rig.goalTilt = v.tilt;
}
const milieu = (P) => (P.length ? { x: P.reduce((s, p) => s + p.x, 0) / P.length, z: P.reduce((s, p) => s + p.z, 0) / P.length } : null);
const unitesDe = (mi) => milieu(mi.unites.map(u => e.militaire.etats?.get(u + ':0')).filter(s => s?.init).map(s => s.p));
const suiviesEn = (phase) => suivies.map(id => m.missions.find(x => x.id === id)).filter(mi => mi?.phase === phase);
function centreSuivi() { return milieu([...suiviesEn('combat').map(mi => C[mi.vers]), ...suiviesEn('aller').map(unitesDe).filter(Boolean)]); }
/** Des unités suivies sont encore loin de leur objectif : le mois attend qu'elles arrivent (au plus quatre mois de la maquette). */
const enRoute = () => suiviesEn('aller').some(mi => { const p = unitesDe(mi); return p && Math.hypot(p.x - C[mi.vers].x, p.z - C[mi.vers].z) > 4; });
/** Les missions nouvelles (absentes d'avant) du camp que l'étape suit (nom d'île, ou −1 : les menaces). */
const aSuivre = (E, avant) => E.suivre == null ? [] : m.missions.filter(x => !avant.has(x.id) && x.camp === (E.suivre === -1 ? -1 : ile(E.suivre).id)).map(x => x.id);
e.on('frame', (dt) => {
  const c = (ETAPES[etape]?.suivre != null && centreSuivi()) || cible, T = e.rig.target, k = 1 - Math.exp(-Math.min(dt, 0.25) * 2);
  T.x += (c.x - T.x) * k; T.z += (c.z - T.z) * k; e.rig.goalYaw += dt * 0.03; e.rig.apply(); // (un lent tour sur soi)
});

// ── Le déroulé : une étape, ses mois, la suivante ; à la fin, on recommence ─
let instantane = null, etape = 0, k = 0, acc = 0, lecture = true, nouvelles = [];
const MILITAIRE = /^(⚔️|⚓|⚡|🚩|🏴|🛡️|🕊️|🏳️|💣|🛟)/u;
/** Les nouvelles militaires du mois qui parlent de l'histoire (pas des menaces au hasard ailleurs, ni des messages au joueur : « vous »). */
const duMois = () => m.journal.filter(x => x.mois === m.mois && MILITAIRE.test(x.texte) && /Lyon|Marseille|Nice/.test(x.texte) && !/\bvous\b/.test(x.texte)).map(x => x.texte);
function commencer(n) {
  etape = n; k = 0; acc = 0;
  const avant = new Set(m.missions.map(x => x.id)), E = ETAPES[n];
  E.faire(); S.changer(m);
  suivies = aSuivre(E, avant);
  e.militaire.portees(false); militairePose = ''; synchroniser(); if (E.portees) e.militaire.portees(true);
  nouvelles = duMois();
  viser(); legende();
}
function moisSuivant() {
  const E = ETAPES[etape];
  E.chaqueMois?.(k);
  const avant = new Set(m.missions.map(x => x.id));
  S.avancer(m); k++;
  suivies.push(...aSuivre(E, avant)); // (les renforts partis ce mois)
  synchroniser(); if (E.portees) e.militaire.portees(true);
  const n = duMois();
  if (n.length) nouvelles = n;
  legende();
}
/** L'étape suivante : les mois qui restent passent d'un coup ; après la dernière, le monde d'avant la première étape revient. */
function suivante() {
  while (k < ETAPES[etape].mois) moisSuivant();
  if (etape + 1 < ETAPES.length) commencer(etape + 1); else recommencer();
}
function recommencer() {
  charger(instantane);
  militairePose = ''; synchroniser(false); commencer(0); window.militaire.boucles++;
}
e.on('frame', (dt) => {
  if (!m || !lecture) return;
  acc += Math.min(dt, 0.25);
  const E = ETAPES[etape], fin = k >= E.mois && acc >= (E.garde || DUREE_MOIS);
  if (fin) suivante();
  else if (k < E.mois && acc >= DUREE_MOIS && (acc >= 4 * DUREE_MOIS || !enRoute())) { acc = 0; moisSuivant(); }
});

// ── L'interface : frise, légende, boutons, noms des îles et drapeaux ─
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
$('#frise').innerHTML = ETAPES.map((E, n) => `<li data-n="${n}" title="${E.frise[1]}"><i>${E.frise[0]}</i><span>${E.frise[1]}</span></li>`).join('');
for (const li of document.querySelectorAll('#frise li')) li.onclick = () => { if (!m) return; const n = Number(li.dataset.n); if (n < etape) recommencer(); while (etape < n) suivante(); }; // (l'histoire se joue jusque-là)
function legende() {
  $('#titre').textContent = ETAPES[etape].titre();
  $('#date').textContent = `${MOIS[m.mois % 12]} ${2030 + Math.floor(m.mois / 12)}`;
  $('#nouvelles').innerHTML = nouvelles.slice(0, 3).map(t => `<li>${esc(t)}</li>`).join('');
  for (const li of document.querySelectorAll('#frise li')) { const n = Number(li.dataset.n); li.classList.toggle('on', n === etape); li.classList.toggle('fait', n < etape); }
}
const majLecture = () => { $('#lecture').textContent = lecture ? '⏸' : '▶'; $('#lecture').title = $('#lecture').ariaLabel = lecture ? 'Pause' : 'Lecture'; };
$('#lecture').onclick = () => { lecture = !lecture; majLecture(); };
$('#suivante').onclick = () => m && suivante();
$('#recommencer').onclick = () => m && recommencer();

const noms = [], drapeaux = new Map(), P3 = new THREE.Vector3();
function majNoms() {
  if (!noms.length) for (const nom of ['Lyon', 'Marseille', 'Nice']) {
    const i = ile(nom), el = document.createElement('div'); el.className = 'ile'; el.style.borderColor = css(COULEURS[i.id]); $('#noms').appendChild(el); noms.push({ el, id: i.id });
  }
  for (const n of noms) { const i = m.iles[n.id]; n.el.innerHTML = `<b>${esc(i.nom)}</b> ⚔️ ${Math.round(i.armee.puissance)}${S.guerresDe(m, i.id).length ? ' · en guerre' : ''}${i.vassal ? ' · 🏳️ tribut' : ''}`; }
  const occ = new Set(m.iles.flatMap(i => i.quartiers.filter(q => q.occupe).map(q => q.c)));
  for (const [c, el] of drapeaux) if (!occ.has(c)) { el.remove(); drapeaux.delete(c); }
  for (const c of occ) if (!drapeaux.has(c)) { const el = document.createElement('div'); el.className = 'drapeau'; el.textContent = '🚩'; el.title = 'Quartier occupé'; $('#noms').appendChild(el); drapeaux.set(c, el); }
}
const placer = (el, x, y, z) => {
  P3.set(x, y, z).project(e.camera); const vu = P3.z < 1 && Math.abs(P3.x) < 1.05 && Math.abs(P3.y) < 1.05;
  el.style.display = vu ? '' : 'none'; if (vu) el.style.transform = `translate(-50%,-100%) translate(${(P3.x * 0.5 + 0.5) * innerWidth}px,${(-P3.y * 0.5 + 0.5) * innerHeight}px)`;
};
e.on('frame', () => {
  for (const n of noms) { const c = C[carte.iles[n.id].centre]; placer(n.el, c.x, 1.2, c.z); }
  for (const [c, el] of drapeaux) placer(el, C[c].x, 1.4, C[c].z);
});

// ── Le départ ────────────────────────────────────────────────
setTimeout(() => { // (laisse la page afficher « Préparation… »)
  instantane = preparer(carte);
  window.militaire = { etapes: ETAPES.map(E => E.frise[1]), get etape() { return etape; }, get mois() { return k; }, get moisEtape() { return ETAPES[etape].mois; }, get monde() { return m; }, moisSuivant, suivante, recommencer, boucles: 0, get nouvelles() { return nouvelles; }, get fps() { return e.fps; }, get ecartCamera() { const c = (ETAPES[etape].suivre != null && centreSuivi()) || cible; return Math.hypot(c.x - e.rig.target.x, c.z - e.rig.target.z) + Math.abs(e.rig.dist - e.rig.goalDist); } }; // (pour les tests)
  $('#prepa').remove(); majLecture();
  charger(instantane); synchroniser(false); commencer(0);
  e.rig.focus(cible.x, cible.z, 40);
}, 50);
