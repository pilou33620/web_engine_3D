// ─────────────────────────────────────────────────────────────
//  Maquette des quartiers (quartiers.html) : une ligne par époque, une colonne par quartier (Quartiers.js), sur une carte plate.
//  Les quartiers qui n'existent pas encore à une époque (aérodrome avant 1789, spatioport avant l'époque moderne…) laissent leur case vide.
// ─────────────────────────────────────────────────────────────
import * as THREE from 'three';
import { Engine } from '../engine/Engine.js';
import { rectGrid } from '../engine/hex.js';
import { Terrain } from '../engine/Terrain.js';
import { Buildings } from '../engine/Buildings.js';
import { MODELS, nouveauModele, trajet, vehicleGeo } from '../engine/models.js';
import { Ambiance } from '../engine/Ambiance.js';
import { Weather } from '../engine/Weather.js';
import { Particles } from '../engine/Particles.js';
import { LightPools } from '../engine/Lights.js';
import { EPOQUES_CHOIX as EPOQUES, setSaison } from '../engine/Epoques.js';
import { QUARTIERS, specDe, liaison, MOB } from '../engine/Quartiers.js';
import { CATALOG } from '../engine/Buildings.js';
import { STYLE } from '../engine/models.js';
import { Diagnostic } from '../engine/Diagnostic.js';
if (new URLSearchParams(location.search).has('dense')) STYLE.quartiers = 'dense'; // (quartiers.html?dense : les quartiers modernes en îlots serrés)

// les routes entre quartiers (inscrites avant la création de Buildings, qui prépare un modèle par type du catalogue)
const H3 = Math.sqrt(3) / 2, FORMES = { ew: [[[-H3, 0], [H3, 0]]], chevron: [[[-H3 / 2, -0.75], [-0.18, 0]], [[-0.18, 0], [-H3 / 2, 0.75]]] };
// la voie ferrée, à l'échelle des quartiers (les rails du moteur sont à celle de la démo) : double voie d'un bout à l'autre de sa rangée,
// deux trains qui vont sur l'une et reviennent sur l'autre ; un seul modèle, posé sur la première case de la rangée
const PAS = 2, MARGE = 1, L = QUARTIERS.length * PAS + MARGE * 2, H = EPOQUES.length * PAS + MARGE * 2 + 1, LONG = Math.sqrt(3) * (L - 1);
CATALOG.maquette_rail = { name: 'Voie ferrée', cat: 'liaisons', energy: 0, lien: null };
MODELS.maquette_rail = () => {
  const m = nouveauModele(), x0 = -0.9, x1 = LONG + 0.9, E = 0.07, y = 0.022; m.height = 0.2;
  for (const z of [-E, E]) {
    m.body.box(x1 - x0, 0.01, 0.1, 0x9a8f84, { x: (x0 + x1) / 2, y, z });
    for (let x = x0; x < x1; x += 0.035) m.body.box(0.012, 0.006, 0.08, 0x6a4a36, { x, y: y + 0.01, z });
    for (const d of [-0.022, 0.022]) m.body.box(x1 - x0, 0.008, 0.006, 0xd8dce4, { x: (x0 + x1) / 2, y: y + 0.014, z: z + d });
  }
  for (const x of [x0, x1]) m.body.box(0.04, 0.03, 0.3, 0x7a6a5a, { x: x + Math.sign(x - 1) * 0.02, y, z: 0 }); // heurtoirs
  const tour = [[x0 + 0.1, -E], [x1 - 0.1, -E], [x1 - 0.1, E], [x0 + 0.1, E]], v = 0.8, per = 2 * (x1 - x0) / v;
  for (const [t0, w] of [[0, 5], [per / 2, 4]]) ['loco', ...Array(w).fill('wagon')].forEach((kind, i) => {
    const f = trajet(tour, v, y + 0.016, { loop: true }), geo = vehicleGeo(kind).body.clone().scale(MOB, MOB, MOB), dt = t0 - i * 0.47 * MOB / v;
    m.parts.push({ id: `train${t0}_${i}`, geo, pivot: [0, 0, 0], axis: 'y', speed: 0, move: (t, o) => f(t + dt, o) });
  });
  return m;
};
for (const ep of EPOQUES) for (const forme in FORMES) { const id = `${ep.id}_lien_${forme}`; CATALOG[id] = { name: 'Route', cat: 'liaisons', epoque: ep.id, energy: 0, lien: null, traverse: true }; MODELS[id] = rng => liaison(ep.id, FORMES[forme], rng); }

const $ = s => document.querySelector(s);
const e = new Engine($('#app'), { quality: new URLSearchParams(location.search).get('qualite') || 'haute' });
new Diagnostic(e); // (touche I)
e.weather = e.add(new Weather(e));
e.ambiance = e.add(new Ambiance(e));
e.ambiance.setShadowSize?.(e.q.shadow);
e.terrain = e.add(new Terrain(e));
e.buildings = e.add(new Buildings(e));
e.particles = e.add(new Particles(e));
e.lights = e.add(new LightPools(e));
e.buildings.setPlotStyle('herbe');
e.post.dofEnabled = false; e.post.build(); // (une maquette : tout net)
window.hexa = e;

// la carte : deux cases par quartier et par époque (une case d'herbe entre deux), une mare devant chaque port
const grid = rectGrid(L, H, 'quartiers');
for (const c of grid.cells) c.h = 0.05;
const caseDe = (i, j) => grid.cells[(MARGE + j * PAS) * L + MARGE + i * PAS];
QUARTIERS.forEach((q, i) => { if (q.cote) EPOQUES.forEach((_, j) => { caseDe(i, j).coast = true; }); }); // (le port dessine son eau ; ici, pas de mer à côté)
e.grid = grid;
e.terrain.build(grid);

// les quartiers, et leurs étiquettes
const calque = $('#noms'), noms = [], poses = [];
EPOQUES.forEach((ep, j) => QUARTIERS.forEach((q, i) => {
  const c = caseDe(i, j), id = `${ep.id}_q_${q.id}`;
  if (!specDe(q, ep.id)) return;
  if (e.buildings.add(c, id, { animate: false, variant: 0, rot: q.cote && ep.id !== 'moderne' ? Math.PI / 6 : 0 })) poses.push(id); // (un port passé est dessiné pour avoir la mer sur un côté de la case)
  const el = document.createElement('div'); el.className = 'nom'; el.textContent = CATALOG[id].name; el.style.borderColor = '#' + q.couleur.toString(16).padStart(6, '0');
  el.onclick = () => e.rig.focus(c.x, c.z, 6); calque.appendChild(el); noms.push({ el, c });
}));
// les routes entre les quartiers : d'est en ouest dans chaque époque (la case entre deux quartiers), et d'une époque à la suivante
// toutes les trois colonnes (par la case en quinconce de la rangée intermédiaire, en chevron) ; puis une voie ferrée et son train
// entre la révolution industrielle et l'époque moderne (posée après les routes : elle les croise à niveau)
const route = (c, ep, forme) => { if (c && !c.building) e.buildings.add(c, `${ep}_lien_${forme}`, { animate: false, variant: 0, rot: 0 }); };
EPOQUES.forEach((ep, j) => {
  const ici = QUARTIERS.map((q, i) => !!specDe(q, ep.id)), r = MARGE + j * PAS;
  QUARTIERS.forEach((q, i) => {
    if (i < QUARTIERS.length - 1) route(grid.cells[r * L + MARGE + i * PAS + 1], ep.id, 'ew');
    if (i % 3 === 0 && j < EPOQUES.length - 1 && ici[i] && specDe(q, EPOQUES[j + 1].id)) route(grid.cells[(r + 1) * L + MARGE + i * PAS + 1], ep.id, 'chevron');
  });
});
e.buildings.add(grid.cells[(MARGE + (EPOQUES.length - 2) * PAS + 1) * L], 'maquette_rail', { animate: false, variant: 0, rot: 0 });

EPOQUES.forEach((ep, j) => { const c = caseDe(0, j), el = document.createElement('div'); el.className = 'nom ere'; el.textContent = `${ep.an} · ${ep.nom}`; calque.appendChild(el); noms.push({ el, c, dx: -2.2 }); });
QUARTIERS.forEach((q, i) => { const c = caseDe(i, 0), el = document.createElement('div'); el.className = 'nom titre'; el.textContent = q.nom; calque.appendChild(el); noms.push({ el, c, dz: -1.6 }); });
window.voir = (i, j, d = 6) => { const c = caseDe(i, j); e.rig.focus(c.x, c.z, d); };
window.quartiers = { poses: poses.length, attendus: EPOQUES.reduce((n, ep) => n + QUARTIERS.filter(q => specDe(q, ep.id)).length, 0) };

const v = new THREE.Vector3();
e.on('frame', () => {
  const w = calque.clientWidth, h = calque.clientHeight, proche = e.rig.dist < 45;
  for (const { el, c, dx = 0, dz = 0.75 } of noms) {
    v.set(c.x + dx, c.h, c.z + dz).project(e.camera);
    const vu = v.z < 1 && Math.abs(v.x) < 1.1 && Math.abs(v.y) < 1.1 && (proche || el.classList.contains('ere') || el.classList.contains('titre'));
    el.style.display = vu ? '' : 'none';
    if (vu) el.style.transform = `translate(${(v.x * 0.5 + 0.5) * w}px, ${(-v.y * 0.5 + 0.5) * h}px) translate(-50%, 0)`;
  }
});

// réglages : aller à une époque, jour / nuit
const barre = $('#epoques');
const viser = j => { const a = caseDe(0, j), b = caseDe(QUARTIERS.length - 1, j); e.rig.focus((a.x + b.x) / 2, a.z, 40); };
EPOQUES.forEach((ep, j) => { const b = document.createElement('button'); b.textContent = ep.an; b.title = ep.nom; b.onclick = () => viser(j); barre.appendChild(b); });
const tout = document.createElement('button'); tout.textContent = 'Tout'; tout.onclick = () => e.rig.focus(grid.cx, grid.cz, 95); barre.prepend(tout);
let nuit = false; $('#nuit').onclick = () => { nuit = !nuit; e.ambiance.setHour?.(nuit ? 22 : 11); $('#nuit').textContent = nuit ? 'Jour' : 'Nuit'; };
e.ambiance.setHour?.(11);
// météo et saison : un bouton chacun, qui passe à la suivante
const tourne = (id, noms, f) => { let k = 0; $(id).onclick = () => { k = (k + 1) % noms.length; $(id).textContent = noms[k][1]; f(noms[k][0]); }; };
tourne('#meteo', [['clair', 'Clair'], ['pluie', 'Pluie'], ['orage', 'Orage'], ['neige', 'Neige'], ['brume', 'Brume'], ['tempete', 'Tempête']], id => e.weather.set(id));
tourne('#saison', [[2, 'Été'], [3, 'Automne'], [0, 'Hiver'], [1, 'Printemps']], s => setSaison(e, s));
e.rig.bulle(); // bulle d'orientation : tourner / incliner, toucher pour la vue de haut
e.rig.maxDist = 140; e.rig.bounds = grid.extent;
const ere = Number(new URLSearchParams(location.search).get('ere'));
if (Number.isInteger(ere) && ere >= 0 && ere < EPOQUES.length && new URLSearchParams(location.search).has('ere')) viser(ere); else e.rig.focus(grid.cx, grid.cz, 95);
e.start();
