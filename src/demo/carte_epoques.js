// ─────────────────────────────────────────────────────────────
//  La carte des époques (carte_epoques.html) : l'île du film de démarrage, avec une petite ville par époque et les chemins qui les relient.
//  Tout y bouge : deux trains sur leur ligne, les convois de chaque époque sur les chemins, une flotte de la galère au cargo.
//  window.pret quand la scène est posée ; vues(nom) : y aller, au cadrage et à l'heure d'une des VUES (vues(nom, true) : d'un coup) ; suivre(nom) : un des SUIVIS.
// ─────────────────────────────────────────────────────────────
import * as THREE from 'three';
import { creerVille } from '../engine/Ville.js';
import { makeRng } from '../engine/noise.js';
import { Geo } from '../engine/models.js';
import { rueDe, vehicule, gens, taille } from '../engine/Quartiers.js';
import { catenaire, FILS } from '../engine/Buildings.js';
import { modeleUnite } from '../engine/ModelesMilitaires.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { KIT } from '../engine/Empire.js';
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
  moderne: [[0, 0, 'centre', 3], [0, -2, 'commerce', 3], [-1, -1, 'residentiel', 2], [1, -1, 'residentiel', 3], [1, -3, 'theatre', 2], [2, -2, 'residentiel', 1], [2, 0, 'parc', 2],
    [-3, 1, 'militaire', 1], [-1, 1, 'militaire', 2], [-2, 0, 'militaire', 3]], // (l'armée moderne : ses trois niveaux côte à côte)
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
// la voie ferrée : de la ville de 1816 au village gaulois, par un viaduc sur le fleuve, le bord de mer et la ville moderne
const RAIL = [[1, 13], [1, 11], [2, 10], [3, 9], [4, 8], [5, 7], [5, 5], [5, 3], [4, 2], [4, 0], [3, -1], [3, -3], [2, -4], [1, -5], [0, -6]].map(([r, k]) => at(r, k));
for (const c of RAIL) { c.reserve = true; c.rail = true; }
for (const c of ROUTE) { c.reserve = true; c.road = true; } // (dessinées ici ; road : les quartiers ouvrent leur accès de ce côté)

const PASSE = g.cells.filter(c => [at(-6, -4), at(7, 7), at(8, -8)].some(o => Math.hypot(c.x - o.x, c.z - o.z) < 2)); // (la route des navires : ni corail ni bouée)
for (const c of PASSE) c.reserve = true;

const e = window.hexa = creerVille(document.getElementById('app'), g, { quality: P.get('qualite') || (matchMedia('(pointer: coarse)').matches ? 'moyenne' : 'haute'), graine: 'epoques' });
raccorderEaux(e); e.ambiance.speed = 0;
e.systems.splice(e.systems.indexOf(e.ambient), 1); // (pas d'oiseaux devant la caméra)
e.roads.group.visible = e.roads.decor.visible = false;
for (const c of [...ROUTE, ...RAIL, ...PASSE]) e.vegetation.clearCell(c);
installerModeles(e, [ville], { graine: 'epoques' });
for (const [ep, Q] of Object.entries(VILLES)) for (const [r, k, q, n] of Q) {
  const c = at(r, k); e.ville.defricher(c);
  if (ep === 'moderne') e.ville.poser(c, q, { etat: 'niveau' + n, animer: false }); else e.buildings.add(c, `${ep}_q_${q}`, { force: true, variant: n - 1, animate: false });
}
e.vegetation.rebuild();

// ── Les chemins : un ruban qui serpente de case en case, bordé d'arbres, porté par un pont sur le fleuve
const geo = new Geo(), LARGE = 0.034, VERTS = [0x5f9a3a, 0x76ad45, 0x4f8a34], N = 26;
const arbre = (x, z, s, y) => { geo.cyl(0.006 * s, 0.009 * s, 0.05 * s, 5, 0x7a5236, { x, y, z }); geo.ball(0.042 * s, rng.pick(VERTS), { x, y: y + 0.082 * s, z, ry: rng() * 6 }, 1); };
/** Une voie le long des points pts : n + 1 places régulières L, leurs directions T, leurs hauteurs Y (au-dessus des cases de fleuve eau, un pont haut de h). */
function tracer(pts, n, eau, h) {
  const C = new THREE.CatmullRomCurve3(pts, false, 'centripetal'), L = C.getSpacedPoints(n), T = L.map((_, i) => C.getTangentAt(i / n));
  return { n, L, T, Y: L.map(p => O.h + 0.0145 + h * eau.reduce((m, c) => { const d = Math.max(0, 1 - Math.hypot(p.x - c.x, p.z - c.z) / 0.95); return Math.max(m, d * d * (3 - 2 * d)); }, 0)) };
}
const bande = ({ n, L, T, Y }, a, b, y, col) => { const t = []; for (let i = 1; i <= n; i++) { const S = (j, o) => [L[j].x - T[j].z * o, Y[j] + y, L[j].z + T[j].x * o], [A, B, D, E] = [S(i - 1, a), S(i - 1, b), S(i, b), S(i, a)]; t.push(...A, ...B, ...D, ...A, ...D, ...E); } geo.tris(new Float32Array(t), col, {}); };
for (const ch of CHEMINS) {
  const { ep, l } = ch, R = rueDe(ep), milieu = (a, b) => new THREE.Vector3((a.x + b.x) / 2, 0, (a.z + b.z) / 2), pts = [milieu(l[0], l[1]), ...l.slice(1, -1).map(c => new THREE.Vector3(c.x, 0, c.z)), milieu(l.at(-2), l.at(-1))];
  const eau = l.slice(1, -1).filter(c => fleuve.has(c)), V = ch.voie = tracer(pts, N * (pts.length - 1), eau, 0.085), { n, L, T, Y } = V;
  bande(V, -LARGE - 0.008, LARGE + 0.008, 0, R.b ?? R.c); bande(V, -LARGE, LARGE, 0.0015, R.c); if (R.l) bande(V, -0.002, 0.002, 0.003, R.l);
  for (let i = 2; i < n; i += 3) for (const s of [-1, 1]) {
    const x = L[i].x - T[i].z * s * (LARGE + 0.05), z = L[i].z + T[i].x * s * (LARGE + 0.05), haut = Y[i] - O.h > 0.03, ry = Math.atan2(-T[i].z, T[i].x);
    if (!haut) { if (i % 2 && !eau.some(c => Math.hypot(x - c.x, z - c.z) < 0.7)) arbre(x, z, 0.7 + rng() * 0.3, O.h); continue; }
    geo.box(0.135, 0.022, 0.01, 0xd5cbb8, { x: L[i].x - T[i].z * s * (LARGE + 0.012), y: Y[i], z: L[i].z + T[i].x * s * (LARGE + 0.012), ry }); // (le parapet, la pile)
    if (s > 0 && i % 2) geo.box(0.03, 0.3, 0.07, 0xc4b8a2, { x: L[i].x, y: Y[i] - 0.302, z: L[i].z, ry });
  }
  // la campagne le long du chemin : bosquets épars
  for (const c of l.slice(1, -1)) if (!fleuve.has(c)) for (let i = 0; i < 24; i++) { const a = rng() * 6.283, d = Math.sqrt(rng()) * 0.84, x = c.x + Math.cos(a) * d, z = c.z + Math.sin(a) * d; if (L.every(p => Math.hypot(p.x - x, p.z - z) > 0.2)) arbre(x, z, 0.8 + rng() * 0.6, c.h); }
}
// ── La voie ferrée : deux voies sur leur ballast, un viaduc sur le fleuve, une halte à chaque bout
const ENTRE = 0.058, ligne = (() => {
  const P = RAIL.map(c => new THREE.Vector3(c.x, 0, c.z)), doux = P.map((p, i) => (i && i < P.length - 1 ? p.clone().multiplyScalar(2).add(P[i - 1]).add(P[i + 1]).divideScalar(4) : p)); // (la ligne droite entre les cases, sans zigzag)
  const V = tracer(doux, 40 * (P.length - 1), RAIL.filter(c => fleuve.has(c)), 0.11), { n, L, T, Y } = V, libre = (x, z) => { const c = g.at(x, z); return c && c.biome !== 'beach' && RAIL.includes(c) && !fleuve.has(c); };
  bande(V, -0.13, 0.13, 0, 0x8a7f74); bande(V, -0.118, 0.118, 0.004, 0xa0958a);
  for (const s of [-1, 1]) for (const q of [-1, 1]) bande(V, s * ENTRE + q * 0.03 - 0.004, s * ENTRE + q * 0.03 + 0.004, 0.0115, 0xd8dce4);
  for (let i = 0; i <= n; i++) {
    const ry = Math.atan2(-T[i].z, T[i].x), haut = Y[i] - O.h > 0.03; for (const s of [-1, 1]) geo.box(0.012, 0.003, 0.088, 0x6a4a36, { x: L[i].x - T[i].z * s * ENTRE, y: Y[i] + 0.0045, z: L[i].z + T[i].x * s * ENTRE, ry });
    if (haut) { for (const s of [-1, 1]) geo.box(0.047, 0.03, 0.012, 0xb5674c, { x: L[i].x - T[i].z * s * 0.135, y: Y[i] - 0.012, z: L[i].z + T[i].x * s * 0.135, ry }); if (i % 5 === 0) geo.box(0.04, 0.4, 0.25, 0xa85c44, { x: L[i].x, y: Y[i] - 0.405, z: L[i].z, ry }); continue; } // (le parapet, les piles de brique)
    if (i % 9 === 4) for (const s of [-1, 1]) { const d = 0.27 + rng() * 0.4, x = L[i].x - T[i].z * s * d, z = L[i].z + T[i].x * s * d; if (rng() < 0.75 && libre(x, z) && L.every(p => Math.hypot(p.x - x, p.z - z) > 0.22)) arbre(x, z, 0.8 + rng() * 0.6, O.h); }
  }
  for (const [i, mur, toit] of [[13, 0xb4553f, 0x4a5262], [Math.round(n * 0.7), 0xf2efe6, 0x2f8fd0], [n - 13, 0xc9a06a, 0xd8b45a]]) { // (1816, la ville moderne, le village gaulois)
    const ry = Math.atan2(-T[i].z, T[i].x), en = (a, b, y) => ({ x: L[i].x + T[i].x * a - T[i].z * b, y: O.h + y, z: L[i].z + T[i].z * a + T[i].x * b, ry });
    for (const s of [-1, 1]) { geo.box(0.95, 0.03, 0.09, 0xd9d0c0, en(0, s * 0.185, 0)); geo.box(0.7, 0.007, 0.1, toit, en(0, s * 0.19, 0.125)); for (const a of [-0.3, 0, 0.3]) geo.box(0.008, 0.1, 0.008, 0x3a3f46, en(a, s * 0.2, 0.028)); }
    geo.box(0.3, 0.12, 0.1, mur, en(0, 0.3, 0)); geo.roof(0.32, 0.13, 0.07, toit, en(0, 0.3, 0.12));
  }
  return V;
})();
const voieDe = (s) => { const { L, T, Y } = ligne; return { curve: new THREE.CatmullRomCurve3(L.map((p, i) => new THREE.Vector3(p.x - T[i].z * s * ENTRE, Y[i] + 0.012, p.z + T[i].x * s * ENTRE))) }; };
const VOIES = [voieDe(1), voieDe(-1)]; // (la vapeur, l'électrique)
{ // la caténaire du train électrique : ses poteaux au bord du ballast, ou sur le parapet du viaduc
  const { curve } = VOIES[1], L = curve.getLength(), lieu = (d) => { const u = d / L, p = curve.getPointAt(u), t = curve.getTangentAt(u), l = Math.hypot(t.x, t.z); return { d, p, nx: -t.z / l, nz: t.x / l, f: 0 }; };
  const f = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(catenaire(geo, { L, lieu, poteau: (o) => ({ ...o, x: o.p.x - o.nx * 0.078, z: o.p.z - o.nz * 0.078, sol: o.p.y - 0.012 }) }).v, 3)), fils = new THREE.LineSegments(f, FILS); fils.frustumCulled = false; e.scene.add(fils);
}
const chemins = new THREE.Mesh(geo.build(), e.buildings.bodyMat); chemins.castShadow = chemins.receiveShadow = true; chemins.frustumCulled = false; e.scene.add(chemins);

// ── Ce qui roule : les trains (Vehicles), une voie chacun, et les convois de chaque époque, à droite de leur chemin
const vapeur = e.vehicles.addTrain(VOIES[0], 4, 'vapeur'), rapide = e.vehicles.addTrain(VOIES[1], 4, 'voyageurs'); vapeur.u = 0.12; rapide.u = 0.75; rapide.dir = -1; for (const w of vapeur.parts) w.scale.setScalar(0.62);
const mobiles = [], _p = new THREE.Vector3(), _q = new THREE.Vector3();
/** Une figurine qui va et vient sur un chemin : d, sa place de départ (en part du trajet aller-retour) ; v : sa vitesse ; o : son écart au milieu de sa file. */
function mobile(k, geom, d, v, o = 0) { const V = CHEMINS[k].voie, m = new THREE.Mesh(geom, e.buildings.bodyMat); m.castShadow = true; e.scene.add(m); mobiles.push({ V, m, d, v, o, l: V.L.reduce((s, p, i) => (i ? s + p.distanceTo(V.L[i - 1]) : 0), 0) }); return m; }
const troupe = (k, geom, n, d, v, o) => { for (let i = 0; i < n; i++) mobile(k, geom(i), d + i * 0.028, v, o); }, petit = (f) => () => taille(f(), 0.6), grand = (f) => (i) => taille(f(i), 1.5); // (une fois et demie la taille de la ville : on les voit de loin)
KIT.style('gaulois'); troupe(0, grand(i => vehicule('gaulois', i)), 3, 0.05, 0.05); troupe(0, grand(i => gens('gaulois', i)), 6, 0.55, 0.03, 0.006); troupe(0, petit(() => KIT.cavalier(0x5a7a3a)), 4, 0.3, 0.09);
KIT.style('romain'); troupe(5, petit(() => KIT.centurie(9)), 7, 0.1, 0.035); troupe(5, grand(i => vehicule('romain', i)), 3, 0.42, 0.05); troupe(5, grand(i => gens('romain', i)), 5, 0.75, 0.03, 0.006);
KIT.style('lumieres'); troupe(4, grand(i => vehicule('lumieres', 1)), 4, 0.1, 0.08); troupe(4, petit(() => KIT.cavalier(0x7a3a3a)), 4, 0.5, 0.1); troupe(4, grand(i => gens('lumieres', i)), 5, 0.72, 0.03, 0.006);
KIT.style('empire'); troupe(3, petit(() => KIT.peloton(6)), 8, 0.08, 0.035); troupe(3, petit(() => KIT.cavalier()), 6, 0.42, 0.1); troupe(3, petit(() => KIT.canon()), 3, 0.62, 0.04); troupe(3, grand(i => vehicule('empire', i)), 4, 0.78, 0.06);
for (let i = 0; i < 9; i++) mobile(2, grand(() => vehicule('moderne', i))(i), i / 9 + rng() * 0.05, 0.2);
// l'armée moderne en marche, vers la ville du XVIIIe siècle : blindés, sections, camions ; ses chasseurs passent au-dessus de l'île
const unite = (id, s, ...ou) => { const G = mergeGeometries(modeleUnite(id, 0x5f7046).parts.map(q => q.geo.clone().translate(...q.pivot))).scale(s, s, s); return ou.length ? mergeGeometries(ou.map(([x, z]) => G.clone().translate(x, 0, z))) : G; };
const blinde = unite('blinde_moderne', 0.4), section = unite('fantassin_moderne', 0.42, ...[-1, 0, 1].flatMap(z => [[-0.02, z * 0.05], [0.02, z * 0.05]]));
troupe(1, () => blinde, 5, 0.06, 0.06); troupe(1, () => section, 6, 0.32, 0.04); troupe(1, grand(() => vehicule('moderne', 1)), 3, 0.6, 0.08); troupe(1, () => blinde, 4, 0.8, 0.06);
const chasseurs = [[0, 0], [-0.32, -0.3], [0.32, -0.3]].map(([x, z]) => { const m = new THREE.Mesh(unite('chasseur_moderne', 0.75), e.buildings.bodyMat); m.castShadow = true; e.scene.add(m); return { m, x, z }; });
// ── La flotte : la galère et la frégate, le vaisseau, le vapeur et le cargo font le tour de l'eau
const navire = (genre, s) => { KIT.style(genre === 'galere' ? 'romain' : 'empire'); return new THREE.Mesh(taille(KIT.navire(genre), s), e.buildings.bodyMat); }, MERS = [
  { c: at(-6, -4), r: 1.35, n: ['galere', 'galere', 'galere'] },                       // la baie, devant Rome
  { c: at(8, -8), r: 1.4, n: ['destroyer', 'fregate'], u: true },                      // la marine moderne, au sud
  { c: at(7, 7), r: 1.62, n: ['fregate', 'vaisseau', 'vapeur', 'corvette', 'flute'] }, // autour de l'îlot, au large de la voie ferrée
], flotte = MERS.flatMap(M => M.n.map((genre, i) => { const m = M.u ? new THREE.Mesh(unite(genre, 0.62), e.buildings.bodyMat) : navire(genre, 1.7); m.castShadow = true; e.scene.add(m); return { M, m, ph: i / M.n.length * 6.283 }; }));
e.vehicles.addBalloon(at(-3, 5).x, at(-3, 5).z, 2.6);
e.systems.push({ update(dt, t) {
  for (const b of mobiles) {
    const { V, m } = b, u = ((b.d + b.v * t / (2 * b.l)) % 1) * 2, s = u < 1 ? 1 : -1, x = (u < 1 ? u : 2 - u) * V.n, i = Math.min(V.n - 1, Math.floor(x)), f = x - i, o = s * (LARGE / 2 + b.o), T = V.T[i];
    m.position.lerpVectors(V.L[i], V.L[i + 1], f); m.position.x -= T.z * o; m.position.z += T.x * o; m.position.y = V.Y[i] + (V.Y[i + 1] - V.Y[i]) * f + 0.003; m.rotation.y = Math.atan2(T.x * s, T.z * s);
  }
  for (const { m, x, z } of chasseurs) { const a = 0.16 * t + z / 6, r = 6 + x; m.position.set(O.x + 2 + Math.cos(a) * r, O.h + 2.1, O.z - 3 + Math.sin(a) * r); m.rotation.set(0, -a, 0.35, 'YXZ'); } // (en formation, inclinés dans le virage)
  for (const { M, m, ph } of flotte) {
    const a = ph + t * 0.05, dx = -Math.sin(a), dz = Math.cos(a);
    m.position.set(M.c.x + Math.cos(a) * M.r, (e.waterLevel || 0) + 0.012 + Math.sin(t * 1.1 + ph) * 0.008, M.c.z + Math.sin(a) * M.r); m.rotation.set(Math.sin(t * 0.9 + ph) * 0.03, Math.atan2(dx, dz), Math.sin(t * 0.7 + ph) * 0.04);
    if (Math.random() < dt * 5) for (const s of [-1, 1]) e.particles?.emit('foam', m.position.x - dx * 0.24, (e.waterLevel || 0) + 0.02, m.position.z - dz * 0.24, -dz * 0.05 * s, 0, dx * 0.05 * s);
  }
} });

// ── Les vues : [heure, x, z (demi-cases et rangées), hauteur visée, distance, inclinaison, angle]
const VUES = {
  ile: [9.5, 2.5, -2, 0.1, 22.5, 0.06, -0.5], aube: [7.3, 3, -1, 0.1, 20, -0.12, 0.3], centre: [10, 3, -1, 0.1, 9.5, 0.4, 0.35],
  gaulois: [10, -5, -2, 0.1, 4.6, 0.5, 0.4], romain: [10.5, 2, -7.9, 0.1, 5.2, 0.5, 0.25], lumieres: [10, 5, -3, 0.1, 5.2, 0.5, -0.2], empire: [10.5, 5, 3, 0.1, 5.2, 0.5, 0.3], industrie: [11, 11, -1, 0.1, 5.2, 0.5, -0.35], moderne: [10, -1, 0.6, 0.15, 5.2, 0.48, 0.3], base: [10, 0.8, -1.75, 0.1, 6, 0.62, 0],
  soir: [18.2, 4, -1, 0.15, 12, 0.12, -0.35], nuit: [20.6, 3, -1.5, 0.15, 15, 0.2, 0.25],
};
// ── La caméra : elle glisse vers un lieu, ou suit ce qui bouge ; un déplacement à la main la libère
const SUIVIS = { vapeur: [() => vapeur.parts[1], 3], rapide: [() => rapide.parts[1], 3], galere: [() => flotte[1].m, 4], fregate: [() => flotte.find(f => f.M === MERS[2]).m, 4.5], marine: [() => flotte[3].m, 4], blindes: [() => mobiles.find(b => b.V === CHEMINS[1].voie).m, 1.3], chasseurs: [() => chasseurs[0].m, 2.6], legion: [() => mobiles.find(b => b.V === CHEMINS[5].voie).m, 1.15], armee: [() => mobiles.find(b => b.V === CHEMINS[3].voie).m, 1.3] };
const pres = (o) => _p.copy(o.position).setY(Math.max(o.position.y, O.h + 0.16)); // (au-dessus du sol : sinon la caméra se relève, croyant sa cible cachée)
const R = e.rig; R.maxDist = 60; R.minDist = 1.4;
let but = null, reste = 0; const choisi = (nom) => { for (const x of document.querySelectorAll('[data-vue], [data-suivre]')) x.setAttribute('aria-pressed', (x.dataset.vue || x.dataset.suivre) === nom); };
e.systems.push({ update(_s, _t, dt) {
  if (!but) return;
  if (R.pointers.size && _q.distanceTo(R.target) > 0.004 || R.keys.size) { but = null; choisi(null); return; }
  const p = but(); R.vel.set(0, 0, 0); R.target.lerp(p, 1 - Math.exp(-dt * (reste > 0 ? 3 : 12))); reste -= dt; R.apply(); _q.copy(R.target);
  if (but.lieu && R.target.distanceTo(p) < 0.005) but = null;
} });
const viser = (f, d, tilt, yaw, net) => { but = f; reste = 1.6; _q.copy(R.target); R.goalDist = d; R.goalTilt = tilt; if (yaw != null) R.goalYaw = yaw; if (net) { const p = f(); R.yaw = R.goalYaw; R.tilt = tilt; R.focus(p.x, p.z, d, p.y); but = null; } };
window.vues = (nom, net) => { const [h, k, r, y, d, t, a] = VUES[nom], p = new THREE.Vector3(O.x + k * R3, O.h + y, O.z + r * 1.5); heure(h); viser(Object.assign(() => p, { lieu: true }), d, t, a, net); choisi(nom); };
window.suivre = (nom, net) => { const [f, d] = SUIVIS[nom]; viser(() => pres(f()), d, 0.16, null, net); choisi(nom); };

// ── L'heure : la réglette, et le temps qui passe (une journée en deux minutes)
const jour = document.getElementById('heure'), passe = document.getElementById('passe');
const heure = (h) => { e.ambiance.setHour(h); if (jour) jour.value = h; };
if (jour) { jour.oninput = () => heure(+jour.value); passe.onclick = () => { const oui = passe.getAttribute('aria-pressed') !== 'true'; passe.setAttribute('aria-pressed', oui); e.ambiance.speed = oui ? 0.2 : 0; }; e.on('frame', () => { if (e.ambiance.speed) jour.value = e.ambiance.hour; }); }
R.bulle(); R.minDist = 1; vues(P.get('vue') || 'ile', true);
for (const b of document.querySelectorAll('[data-vue]')) b.onclick = () => vues(b.dataset.vue);
for (const b of document.querySelectorAll('[data-suivre]')) b.onclick = () => suivre(b.dataset.suivre);
document.getElementById('attente')?.remove(); window.pret = true;
