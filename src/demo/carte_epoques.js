// ─────────────────────────────────────────────────────────────
//  La carte des époques (carte_epoques.html) : l'île du film de démarrage, avec une petite ville par époque et les chemins qui les relient.
//  window.pret quand la scène est posée ; vues(nom) : le cadrage et l'heure d'une des VUES.
// ─────────────────────────────────────────────────────────────
import * as THREE from 'three';
import { creerVille } from '../engine/Ville.js';
import { makeRng } from '../engine/noise.js';
import { Geo } from '../engine/models.js';
import { rueDe } from '../engine/Quartiers.js';
import { carteArchipel, ILES } from '../archipel/carte.js';
import { tracerEaux, raccorderEaux } from '../archipel/fleuves.js';
import { installerModeles } from '../modeles/index.js';

const P = new URLSearchParams(location.search), rng = makeRng('epoques'), R3 = Math.sqrt(3) / 2;
// ── L'île : Bordeaux seule, la mer autour, le pays presque plat (les rues ne montent pas les marches)
const g = carteArchipel({ terrasses: true }); tracerEaux(g);
const ville = ILES.find(v => v.nom === 'Bordeaux'), O = ville.cell, fleuve = new Set(g.chains.flat().map(i => g.cells[i]));
for (const c of g.cells) {
  const d = Math.hypot(c.x - O.x, c.z - O.z);
  if (d > 17.5 && (c.h >= 0 || c.biome !== 'deep')) { c.h = -1.8; c.biome = 'deep'; c.mont = c.coast = false; c.owner = null; } else if (c.h >= 0 && !fleuve.has(c)) c.h = O.h;
}
g.volcans = []; g.volcano = null;
/** La case à r rangées au sud du centre et k demi-cases à l'est. */
const at = (r, k) => g.at(O.x + k * R3, O.z + r * 1.5);

// ── Le plan : [rangée, demi-case, quartier, niveau], le centre-ville d'abord
const VILLES = {
  moderne: [[0, 0, 'centre', 3], [0, -2, 'commerce', 3], [-1, -1, 'residentiel', 2], [1, -1, 'residentiel', 3], [1, -3, 'theatre', 2], [2, -2, 'residentiel', 1], [2, 0, 'parc', 2]],
  gaulois: [[-2, -6, 'centre', 3], [-2, -4, 'residentiel', 2], [-3, -5, 'culte', 3], [-1, -5, 'agricole', 3], [-1, -7, 'commerce', 2]],
  romain: [[-8, 2, 'centre', 3], [-7, 1, 'residentiel', 3], [-7, 3, 'commerce', 3], [-8, 4, 'divertissement', 3], [-9, 1, 'agricole', 3], [-9, 3, 'culte', 3], [-8, 0, 'aqueduc', 3]],
  lumieres: [[-3, 5, 'centre', 3], [-4, 4, 'culte', 3], [-4, 6, 'residentiel', 3], [-3, 7, 'gouvernement', 3], [-2, 6, 'commerce', 3], [-2, 4, 'residentiel', 2], [-3, 3, 'agricole', 3]],
  empire: [[3, 5, 'centre', 3], [2, 4, 'commerce', 3], [2, 6, 'residentiel', 3], [3, 3, 'gouvernement', 3], [3, 7, 'camp', 3], [4, 4, 'agricole', 3], [4, 6, 'hopital', 3]],
  industrie: [[-1, 11, 'centre', 3], [0, 10, 'gare', 3], [-1, 9, 'residentiel', 3], [-2, 10, 'commerce', 3], [0, 12, 'industrie', 3], [-1, 13, 'theatre', 3], [-2, 12, 'residentiel', 2]],
};
// les chemins, d'une ville à l'autre : l'époque qui les a tracés, puis leurs cases (la première et la dernière sont des quartiers)
const CHEMINS = [['gaulois', [-2, -4], [-1, -3], [-1, -1]], ['moderne', [0, 0], [0, 2], [-1, 3], [-2, 4]], ['moderne', [2, 0], [2, 2], [2, 4]], ['empire', [2, 6], [2, 8], [1, 9], [0, 10]],
  ['lumieres', [-3, 7], [-3, 9], [-2, 10]], ['romain', [-4, 6], [-5, 5], [-6, 4], [-7, 3]]].map(([ep, ...l]) => ({ ep, l: l.map(([r, k]) => at(r, k)) }));
const ROUTE = new Set(CHEMINS.flatMap(c => c.l.slice(1, -1)));
for (const c of ROUTE) { c.reserve = true; c.road = true; } // (dessinées ici ; road : les quartiers ouvrent leur accès de ce côté)

const e = window.hexa = creerVille(document.getElementById('app'), g, { quality: P.get('qualite') || (matchMedia('(pointer: coarse)').matches ? 'moyenne' : 'haute'), graine: 'epoques' });
raccorderEaux(e); e.ambiance.speed = 0;
e.systems.splice(e.systems.indexOf(e.ambient), 1); // (pas d'oiseaux devant la caméra)
e.roads.group.visible = e.roads.decor.visible = false;
for (const c of ROUTE) e.vegetation.clearCell(c);
installerModeles(e, [ville], { graine: 'epoques' });
for (const [ep, Q] of Object.entries(VILLES)) for (const [r, k, q, n] of Q) {
  const c = at(r, k); e.ville.defricher(c);
  if (ep === 'moderne') e.ville.poser(c, q, { etat: 'niveau' + n, animer: false }); else e.buildings.add(c, `${ep}_q_${q}`, { force: true, variant: n - 1, animate: false });
}
e.vegetation.rebuild();

// ── Les chemins : un ruban qui serpente de case en case, bordé d'arbres, porté par un pont sur le fleuve
const geo = new Geo(), LARGE = 0.034, VERTS = [0x5f9a3a, 0x76ad45, 0x4f8a34], N = 26;
const arbre = (x, z, s, y) => { geo.cyl(0.006 * s, 0.009 * s, 0.05 * s, 5, 0x7a5236, { x, y, z }); geo.ball(0.042 * s, rng.pick(VERTS), { x, y: y + 0.082 * s, z, ry: rng() * 6 }, 1); };
for (const { ep, l } of CHEMINS) {
  const R = rueDe(ep), milieu = (a, b) => new THREE.Vector3((a.x + b.x) / 2, 0, (a.z + b.z) / 2), pts = [milieu(l[0], l[1]), ...l.slice(1, -1).map(c => new THREE.Vector3(c.x, 0, c.z)), milieu(l.at(-2), l.at(-1))];
  const C = new THREE.CatmullRomCurve3(pts, false, 'centripetal'), n = N * (pts.length - 1), L = C.getSpacedPoints(n), T = L.map((_, i) => C.getTangentAt(i / n)), eau = l.slice(1, -1).filter(c => fleuve.has(c));
  const Y = L.map(p => O.h + 0.0145 + 0.085 * eau.reduce((m, c) => { const d = Math.max(0, 1 - Math.hypot(p.x - c.x, p.z - c.z) / 0.95); return Math.max(m, d * d * (3 - 2 * d)); }, 0));
  const bande = (a, b, y, col) => { const t = []; for (let i = 1; i <= n; i++) { const S = (j, o) => [L[j].x - T[j].z * o, Y[j] + y, L[j].z + T[j].x * o], [A, B, D, E] = [S(i - 1, a), S(i - 1, b), S(i, b), S(i, a)]; t.push(...A, ...B, ...D, ...A, ...D, ...E); } geo.tris(new Float32Array(t), col, {}); };
  bande(-LARGE - 0.008, LARGE + 0.008, 0, R.b ?? R.c); bande(-LARGE, LARGE, 0.0015, R.c); if (R.l) bande(-0.002, 0.002, 0.003, R.l);
  for (let i = 2; i < n; i += 3) for (const s of [-1, 1]) {
    const x = L[i].x - T[i].z * s * (LARGE + 0.05), z = L[i].z + T[i].x * s * (LARGE + 0.05), haut = Y[i] - O.h > 0.03, ry = Math.atan2(-T[i].z, T[i].x);
    if (!haut) { if (!eau.some(c => Math.hypot(x - c.x, z - c.z) < 0.7)) arbre(x, z, 0.7 + rng() * 0.3, O.h); continue; }
    geo.box(0.135, 0.022, 0.01, 0xd5cbb8, { x: L[i].x - T[i].z * s * (LARGE + 0.012), y: Y[i], z: L[i].z + T[i].x * s * (LARGE + 0.012), ry }); // (le parapet, la pile)
    if (s > 0 && i % 2) geo.box(0.03, 0.3, 0.07, 0xc4b8a2, { x: L[i].x, y: Y[i] - 0.302, z: L[i].z, ry });
  }
  // la campagne le long du chemin : bosquets épars
  for (const c of l.slice(1, -1)) if (!fleuve.has(c)) for (let i = 0; i < 40; i++) { const a = rng() * 6.283, d = Math.sqrt(rng()) * 0.84, x = c.x + Math.cos(a) * d, z = c.z + Math.sin(a) * d; if (L.every(p => Math.hypot(p.x - x, p.z - z) > 0.13)) arbre(x, z, 0.8 + rng() * 0.6, c.h); }
}
const chemins = new THREE.Mesh(geo.build(), e.buildings.bodyMat); chemins.castShadow = chemins.receiveShadow = true; chemins.frustumCulled = false; e.scene.add(chemins);

// ── Les vues : [heure, x, z (demi-cases et rangées), hauteur visée, distance, inclinaison, angle]
const VUES = {
  ile: [9.5, 2.5, -2, 0.1, 22.5, 0.06, -0.5], aube: [7.3, 3, -1, 0.1, 20, -0.12, 0.3], centre: [10, 3, -1, 0.1, 9.5, 0.4, 0.35],
  gaulois: [10, -5, -2, 0.1, 4.6, 0.5, 0.4], romain: [10.5, 2, -7.9, 0.1, 5.2, 0.5, 0.25], lumieres: [10, 5, -3, 0.1, 5.2, 0.5, -0.2], empire: [10.5, 5, 3, 0.1, 5.2, 0.5, 0.3], industrie: [11, 11, -1, 0.1, 5.2, 0.5, -0.35], moderne: [10, -1, 0.6, 0.15, 5.2, 0.48, 0.3],
  soir: [18.2, 4, -1, 0.15, 12, 0.12, -0.35], nuit: [20.6, 3, -1.5, 0.15, 15, 0.2, 0.25],
};
const R = e.rig; R.maxDist = 60;
window.vues = (nom) => { const [h, k, r, y, d, t, a] = VUES[nom]; e.ambiance.setHour(h); R.goalYaw = R.yaw = a; R.tilt = R.goalTilt = t; R.focus(O.x + k * R3, O.z + r * 1.5, d, O.h + y); };
vues(P.get('vue') || 'ile');
for (const b of document.querySelectorAll('[data-vue]')) b.onclick = () => { vues(b.dataset.vue); for (const x of document.querySelectorAll('[data-vue]')) x.setAttribute('aria-pressed', x === b); };
document.getElementById('attente')?.remove(); window.pret = true;
