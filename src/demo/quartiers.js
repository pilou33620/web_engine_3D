// ─────────────────────────────────────────────────────────────
//  Maquette des quartiers (quartiers.html) : une ligne par époque, une colonne par quartier (Quartiers.js), sur une carte plate.
//  Les quartiers qui n'existent pas encore à une époque (aérodrome avant 1789, spatioport avant l'époque moderne…) laissent leur case vide.
// ─────────────────────────────────────────────────────────────
import * as THREE from 'three';
import { Engine } from '../engine/Engine.js';
import { rectGrid } from '../engine/hex.js';
import { Terrain } from '../engine/Terrain.js';
import { Buildings } from '../engine/Buildings.js';
import { Ambiance } from '../engine/Ambiance.js';
import { Weather } from '../engine/Weather.js';
import { Particles } from '../engine/Particles.js';
import { LightPools } from '../engine/Lights.js';
import { EPOQUES } from '../engine/Epoques.js';
import { QUARTIERS, specDe } from '../engine/Quartiers.js';
import { CATALOG } from '../engine/Buildings.js';

const $ = s => document.querySelector(s);
const e = new Engine($('#app'), { quality: new URLSearchParams(location.search).get('qualite') || 'haute' });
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
const PAS = 2, MARGE = 1, L = QUARTIERS.length * PAS + MARGE * 2, H = EPOQUES.length * PAS + MARGE * 2 + 1;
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
  if (e.buildings.add(c, id, { animate: false, variant: 0, rot: 0 })) poses.push(id);
  const el = document.createElement('div'); el.className = 'nom'; el.textContent = CATALOG[id].name; el.style.borderColor = '#' + q.couleur.toString(16).padStart(6, '0');
  el.onclick = () => e.rig.focus(c.x, c.z, 6); calque.appendChild(el); noms.push({ el, c });
}));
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
e.rig.bulle(); // bulle d'orientation : tourner / incliner, toucher pour la vue de haut
e.rig.maxDist = 140; e.rig.bounds = grid.extent;
const ere = Number(new URLSearchParams(location.search).get('ere'));
if (Number.isInteger(ere) && ere >= 0 && ere < EPOQUES.length && new URLSearchParams(location.search).has('ere')) viser(ere); else e.rig.focus(grid.cx, grid.cz, 95);
e.start();
