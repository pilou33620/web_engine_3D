// ─────────────────────────────────────────────────────────────
//  Maquette des batailles et des sièges de web_conquete sur ce moteur (bataille.html), de 1700 à 1816 :
//  - bataille : deux armées de régiments sur une carte de bataille en hexagones (ligne, cavalerie, artillerie, général) ;
//    on choisit un régiment français, ses cases de marche s'allument en vert, ses cibles en rouge ; « Tour suivant » fait jouer le reste.
//    Feux de salve et fumée, boulets en cloche, charges, pertes (moins de figurines), déroute.
//  - siège : une ville de quartiers (Quartiers.js) dans ses remparts ; tranchées qui avancent, batteries qui battent le mur,
//    brèche (Anciens.remparts : breches), puis l'assaut sur la garnison.
//  Les règles sont celles de la maquette (à reprendre dans le moteur Rust de web_conquete).
// ─────────────────────────────────────────────────────────────
import * as THREE from 'three';
import { Engine } from '../engine/Engine.js';
import { rectGrid, hexDistance, CORNERS } from '../engine/hex.js';
import { makeNoise2D, fbm } from '../engine/noise.js';
import { Terrain } from '../engine/Terrain.js';
import { Vegetation } from '../engine/Vegetation.js';
import { Buildings, Roads } from '../engine/Buildings.js';
import { Ambiance } from '../engine/Ambiance.js';
import { Weather } from '../engine/Weather.js';
import { Particles } from '../engine/Particles.js';
import { Clouds } from '../engine/Clouds.js';
import { Rivers } from '../engine/Rivers.js';
import { Geo, STYLE } from '../engine/models.js';
import { EPOQUES } from '../engine/Epoques.js';
import { Anciens } from '../engine/Anciens.js';
import { KIT } from '../engine/Empire.js';
import { ETATS } from '../engine/Quartiers.js';

STYLE.roads = 'terre';
const $ = s => document.querySelector(s);
const P = new URLSearchParams(location.search);

// ── Les règles de la maquette ────────────
/** Par type : mouvement (cases), portée (cases), feu (pertes infligées, part de l'effectif plein de la cible), figurines au plein. */
export const TYPES = {
  ligne: { nom: 'Infanterie de ligne', mvt: 1, portee: 2, feu: 0.11, choc: 0.08, fig: 24, eff: 800 },
  cav: { nom: 'Cavalerie', mvt: 2, portee: 1, feu: 0.0, choc: 0.16, fig: 8, eff: 400 },
  art: { nom: 'Artillerie', mvt: 1, portee: 4, feu: 0.08, choc: 0, fig: 3, eff: 150 },
  gen: { nom: 'État-major', mvt: 2, portee: 0, feu: 0, choc: 0, fig: 3, eff: 40 },
};
const DEROUTE = 0.35, MUR = 3; // sous 35 % de l'effectif : la déroute ; le mur tient 3 salves de batterie avant la brèche
const CAMPS = { fr: { nom: 'France', couleur: 0x2f5fa8, css: '#2f5fa8' }, co: { nom: 'Coalition', couleur: 0xc0392b, css: '#c0392b' } };
/** Bonus de terrain pour qui est visé : bois, hauteur, murs. */
const abri = (c, tireur) => (c.biome === 'forest' ? 0.6 : 1) * (c.h > tireur.h + 0.15 ? 0.8 : 1) * (ville.has(c) ? (breche ? 0.7 : 0.45) : 1);

// ── La scène ────────────
const e = new Engine($('#app'), { quality: P.get('qualite') || 'haute' });
e.weather = e.add(new Weather(e));
e.ambiance = e.add(new Ambiance(e)); e.ambiance.setShadowSize?.(e.q.shadow);
e.terrain = e.add(new Terrain(e));
e.vegetation = new Vegetation(e);
e.buildings = e.add(new Buildings(e));
e.roads = new Roads(e, e.buildings.neonMat, e.buildings.winMat);
e.particles = e.add(new Particles(e));
e.clouds = e.add(new Clouds(e));
e.rivers = e.add(new Rivers(e));
e.anciens = e.add(new Anciens(e));

// ── La carte de bataille : 32 × 22 cases (une case ≈ 300 m) ; collines à l'est, bois, une rivière et son pont, la ville à l'est ────────────
const L = 32, H = 22, grid = rectGrid(L, H, 'bataille'), bruit = makeNoise2D('bataille');
for (const c of grid.cells) {
  const u = c.col / L, v = c.row / H, n = fbm(bruit, u * 3, v * 3, 3);
  c.h = 0.15 + (Math.abs(u - 0.6) < 0.08 + n * 0.05 ? 0.1 : 0); // (la plaine d'un seul tenant, une crête basse au milieu-est : une seule marche, que les cases en hexagones ne fassent pas d'escalier)
  c.biome = n > 0.25 && Math.abs(v - 0.5) > 0.12 ? 'forest' : n < -0.2 ? 'meadow' : 'grass'; c.temp = 0.5; c.moist = 0.5;
}
const riv = []; // la rivière : du nord au sud, vers la colonne 12, en méandres
for (let row = 0; row < H; row++) { const col = Math.round(12 + Math.sin(row * 0.45) * 1.6), c = grid.cells[row * L + col]; c.h = 0.1; c.biome = 'meadow'; riv.push(c.i); }
grid.chains = [riv];
const route = grid.path(grid.cells[10 * L + 1], grid.cells[11 * L + 25], (f, t) => 1 + Math.abs(t.h - f.h) * 3 + (t.river ? 0 : 0));
for (const c of route) { c.road = true; if (c.biome === 'forest') c.biome = 'grass'; }
const pont = route.find(c => riv.includes(c.i));

// la ville assiégée, au bout de la route : un centre et ses quartiers
const T = grid.cells[11 * L + 26], QV = [[T, 'centre', 2], [T.n[0], 'residentiel', 2], [T.n[1], 'commerce', 2], [T.n[2], 'culte', 2], [T.n[3], 'residentiel', 1], [T.n[4], 'fort', 2], [T.n[5], 'residentiel', 1]];
for (const [c] of QV) { c.h = T.h; c.biome = 'grass'; c.road = false; }
const ville = new Set(QV.map(q => q[0]));
e.grid = grid; e.terrain.build(grid); e.rivers.build(grid.chains); e.roads.rebuild();

// ── Les régiments : une géométrie de figurines par (type, camp, époque, nombre) ────────────
let ep = EPOQUES.find(x => x.an === P.get('an'))?.id || 'lumieres';
const MAT = new THREE.MeshLambertMaterial({ vertexColors: true }), FLAMME = new THREE.MeshBasicMaterial({ color: 0xffd080, toneMapped: false });
const geos = new Map(), BOULET = new THREE.SphereGeometry(0.025, 6, 4), BOULET_MAT = new THREE.MeshLambertMaterial({ color: 0x2a2630 });
const tenueDe = camp => { KIT.style(ep); const t = KIT.tenue(); return camp === 'fr' ? t : { ...t, habit: 0xc8402f, revers: 0xf2efe6, bas: 0xf2efe6 }; };
function geoRegiment(type, camp, n) {
  const cle = `${type}|${camp}|${ep}|${n}`; if (geos.has(cle)) return geos.get(cle);
  const g = new Geo(), t = tenueDe(camp), C = CAMPS[camp].couleur, k = 2.6;
  const drapeau = (x, z, h = 0.34) => { g.box(0.006, h, 0.006, 0x5b3a1e, { x, y: h / 2, z }); g.box(0.004, 0.08, 0.11, C, { x, y: h - 0.05, z: z - 0.056 }); };
  if (type === 'ligne') { const files = Math.ceil(n / 3); for (let i = 0; i < n; i++) KIT.figurine(g, ((i % files) - (files - 1) / 2) * 0.072, 0.12 - Math.floor(i / files) * 0.08, t, k); KIT.figurine(g, 0.36, 0.0, { ...t, arme: 'epee', plumet: 0xf2efe6 }, 2.9); drapeau(-0.02, -0.14); }
  else if (type === 'cav') { for (let i = 0; i < n; i++) KIT.cavalierF(g, ((i % 4) - 1.5) * 0.15, 0.1 - Math.floor(i / 4) * 0.16, { ...t, arme: 'epee', coiffe: ep === 'industrie' ? 'casque' : t.coiffe, robe: [0x5b3a1e, 0x3a2a1e, 0x8a5a3a][i % 3], selle: C }, k); drapeau(-0.36, -0.2, 0.42); }
  else if (type === 'art') { for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * 0.26; KIT.piece(g, x, 0.12, 3.2); KIT.figurine(g, x - 0.06, 0.0, { ...t, arme: null }, k); KIT.figurine(g, x + 0.06, -0.02, { ...t, arme: null }, k); } drapeau(0.0, -0.22, 0.3); for (let j = 0; j < 6; j++) g.ball(0.014, 0x2a2630, { x: -0.3 + (j % 3) * 0.03, y: 0.014 + (j > 2 ? 0.024 : 0), z: -0.14 }, 0); }
  else { KIT.cavalierF(g, 0, 0.06, { ...t, coiffe: 'bicorne', arme: 'epee', habit: camp === 'fr' ? 0x1f2a5a : 0x8a1f1f, plumet: 0xf2efe6, robe: 0xd8d2c8, selle: C }, 3.2); for (let i = 0; i < Math.min(n, 3) - 1; i++) KIT.cavalierF(g, (i ? 1 : -1) * 0.18, -0.08, { ...t, arme: 'epee', selle: C }, k); drapeau(0.0, -0.24, 0.5); }
  const b = g.build(); geos.set(cle, b); return b;
}
let unites = [], sel = null, tour = 1, fin = null, phase = 0, murPV = MUR, breche = false, mode = P.get('mode') === 'siege' ? 'siege' : 'bataille';
const ECH = 2.2; // (les régiments à l'échelle de la case : une ligne de huit files tient la largeur de l'hexagone)
const groupe = new THREE.Group(); e.scene.add(groupe);
const figures = u => u.eff <= 0 ? 0 : Math.max(u.type === 'art' ? 1 : 2, Math.round(TYPES[u.type].fig * u.eff / u.max));
function habiller(u) {
  const n = figures(u); if (u.n === n && u.ep === ep) return; u.n = n; u.ep = ep;
  u.mesh.geometry = geoRegiment(u.type, u.camp, n); u.mesh.visible = n > 0;
}
function regiment(camp, type, nom, cell, o = {}) {
  const T = TYPES[type], u = { camp, type, nom, cell, max: T.eff, eff: T.eff, moral: 100, fait: false, deroute: false, ...o };
  u.mesh = new THREE.Mesh(new THREE.BufferGeometry(), MAT); u.mesh.castShadow = true; u.mesh.scale.setScalar(ECH); groupe.add(u.mesh);
  u.mesh.position.set(cell.x, cell.h, cell.z); habiller(u); unites.push(u); return u;
}
const vivants = (camp) => unites.filter(u => u.eff > 0 && (!camp || u.camp === camp));
const occupe = c => vivants().find(u => u.cell === c);
const ennemi = camp => camp === 'fr' ? 'co' : 'fr';
const regarder = (u, c) => { u.yaw = Math.atan2(c.x - u.cell.x, c.z - u.cell.z); };

// ── Les deux scénarios ────────────
let tranchees = [];
function scenario(m) {
  mode = m; modes(); for (const u of unites) groupe.remove(u.mesh); unites = []; sel = null; tour = 1; fin = null; phase = 0; murPV = MUR; breche = false; tranchees = [];
  const cel = (col, row) => grid.cells[row * L + col];
  if (mode === 'bataille') { // les Français à l'ouest, la Coalition sur la crête, à l'est de la rivière
    [['ligne', 'Régiment de Picardie', 9, 8], ['ligne', 'Régiment de Navarre', 9, 10], ['ligne', 'Régiment de Champagne', 9, 12], ['cav', 'Royal-Cravates', 8, 14], ['cav', 'Dragons de la Reine', 8, 6], ['art', 'Batterie de Vallière', 8, 10], ['gen', 'Maréchal de Saxe', 7, 11]]
      .forEach(([t, n, col, row]) => regiment('fr', t, n, cel(col, row)));
    [['ligne', 'Foot Guards', 16, 9], ['ligne', 'Hanovriens', 16, 11], ['ligne', 'Régiment autrichien', 16, 13], ['cav', 'Hussards hongrois', 17, 15], ['art', 'Batterie anglaise', 18, 11], ['gen', 'Duc de Cumberland', 19, 10]]
      .forEach(([t, n, col, row]) => regiment('co', t, n, cel(col, row)));
  } else { // la garnison (Coalition) dans la ville, les assiégeants (France) à l'ouest, derrière leurs tranchées
    regiment('co', 'ligne', 'Garnison', T.n[3]); regiment('co', 'ligne', 'Bourgeois en armes', T.n[2], { eff: 500 }); regiment('co', 'art', 'Canons du bastion', T.n[4]); regiment('co', 'gen', 'Gouverneur', T);
    [['ligne', 'Régiment de Picardie', 20, 10], ['ligne', 'Régiment de Navarre', 20, 12], ['ligne', 'Grenadiers de France', 19, 11], ['art', 'Batterie de brèche', 21, 11], ['art', 'Batterie de Vauban', 21, 13], ['cav', 'Dragons de la Reine', 18, 14], ['gen', 'Maréchal de Vauban', 18, 11]]
      .forEach(([t, n, col, row]) => regiment('fr', t, n, cel(col, row)));
  }
  for (const u of unites) { const ad = vivants(ennemi(u.camp)).sort((a, b) => hexDistance(a.cell, u.cell) - hexDistance(b.cell, u.cell))[0]; if (ad) regarder(u, ad.cell); u.mesh.rotation.y = u.yaw || 0; }
  poserVille(); dessinerTranchees(); surligner(); panneau(); journal(mode === 'bataille' ? 'La bataille commence : prenez la crête.' : 'Le siège commence : ouvrez la tranchée, battez le mur, donnez l’assaut.');
  const c = mode === 'bataille' ? cel(12, 11) : cel(23, 11); e.rig.focus(c.x, c.z, mode === 'bataille' ? 22 : 13);
}

// ── La ville (quartiers, remparts, brèche) et les tranchées ────────────
function poserVille() {
  for (const it of [...e.buildings.items.values()]) e.buildings.remove(it.cell);
  for (const [c, id, niv] of QV) { const etat = breche && mode === 'siege' && c === T.n[3] ? 'ruine' : 'niveau' + niv; e.buildings.add(c, `${ep}_q_${id}`, { force: true, animate: false, variant: ETATS.indexOf(etat) }); e.vegetation.clearCell(c); }
  const A = e.anciens; A.clear(); KIT.style(ep);
  // (la brèche : le pan de la case ouest qui fait face aux batteries)
  const cote = T.n[3].n.findIndex(n => n && !ville.has(n) && n.col < T.n[3].col);
  A.remparts(T, 3, [...ville], breche ? new Set([T.n[3].i * 6 + cote]) : null);
}
const tranG = new THREE.Group(); e.scene.add(tranG);
/** Les parallèles : des fossés en zigzag, gabions en tête, de plus en plus près du mur (une par tour de siège). */
function dessinerTranchees() {
  tranG.clear(); if (mode !== 'siege') return;
  const g = new Geo();
  tranchees.forEach(d => {
    for (const c of grid.cells.filter(c => hexDistance(c, T) === d && c.col < T.col - 1 && Math.abs(c.row - T.row) <= 2 && !occupe(c))) {
      for (let k = 0; k < 4; k++) { const z = -0.6 + k * 0.4, x = (k % 2 ? 0.1 : -0.1); g.box(0.12, 0.02, 0.44, 0x4a3a28, { x: c.x + x, y: c.h + 0.01, z: c.z + z, ry: k % 2 ? 0.45 : -0.45 }); g.box(0.05, 0.05, 0.44, 0x8a7050, { x: c.x + x + 0.09, y: c.h + 0.02, z: c.z + z, ry: k % 2 ? 0.45 : -0.45 }); } // le fossé, son parapet de terre côté ville
      for (let k = 0; k < 5; k++) g.cyl(0.04, 0.045, 0.08, 7, 0xb89a6a, { x: c.x + 0.3, y: c.h + 0.04, z: c.z - 0.4 + k * 0.2 }); // les gabions
    }
  });
  if (!g.pos.length) return; const m = new THREE.Mesh(g.build(), MAT); m.receiveShadow = true; tranG.add(m);
}

// ── Les effets : salves, boulets, charges ────────────
const effets = [];
const _v = new THREE.Vector3();
/** La salve : un éclair et une bouffée de fumée devant chaque figurine du premier rang. */
function salve(u, cible) {
  const n = Math.min(10, Math.ceil(u.n / 3)), s = Math.sin(u.yaw), co = Math.cos(u.yaw);
  for (let i = 0; i < n; i++) { const lx = (i - (n - 1) / 2) * 0.072, x = u.cell.x + lx * co + 0.2 * s, z = u.cell.z - lx * s + 0.2 * co; e.particles.emit('smoke_q', x, u.cell.h + 0.08, z); }
  const f = new THREE.Mesh(new THREE.BoxGeometry(0.06 * n, 0.03, 0.03), FLAMME); f.position.set(u.cell.x + 0.22 * s, u.cell.h + 0.09, u.cell.z + 0.22 * co); f.rotation.y = u.yaw; e.scene.add(f);
  const x0 = {}; effets.push({ t: 0, f: (t) => { f.visible = t < 0.12; if (t > 0.6) { e.scene.remove(f); return false; } if (t > 0.3 && !x0.touche) { x0.touche = true; for (let k = 0; k < 3; k++) e.particles.emit('dust', cible.x + (Math.random() - 0.5) * 0.6, cible.h + 0.05, cible.z + (Math.random() - 0.5) * 0.6); } return true; } });
}
/** Le boulet : en cloche, de la pièce à la cible ; fumée à la bouche, gerbe de terre à l'arrivée. */
function boulet(u, cible, ph = 0) {
  const b = new THREE.Mesh(BOULET, BOULET_MAT); b.visible = false; e.scene.add(b);
  const a = new THREE.Vector3(u.cell.x, u.cell.h + 0.1, u.cell.z), z = new THREE.Vector3(cible.x + (Math.random() - 0.5) * 0.5, cible.h + 0.05, cible.z + (Math.random() - 0.5) * 0.5), d = a.distanceTo(z);
  effets.push({ t: -ph, f: (t) => {
    if (t < 0) return true;
    if (!b.visible) { b.visible = true; for (let k = 0; k < 3; k++) e.particles.emit('smoke', a.x + (z.x - a.x) * 0.03, a.y, a.z + (z.z - a.z) * 0.03); }
    const k = Math.min(1, t / (0.4 + d * 0.06)); b.position.lerpVectors(a, z, k); b.position.y += Math.sin(k * Math.PI) * d * 0.18;
    if (k >= 1) { e.scene.remove(b); e.particles.emit('dark_q', z.x, z.y, z.z); e.particles.emit('dust', z.x, z.y, z.z); if (ville.has(cible)) e.particles.emit('smoke', z.x, z.y + 0.1, z.z); return false; }
    return true; } });
}
/** Le déplacement : glisse d'une case à l'autre en 1,2 s, tourné vers où il va ; une charge va jusqu'au contact et revient. */
function aller(u, vers, charge = false) {
  const a = new THREE.Vector3(u.cell.x, u.cell.h, u.cell.z), b = new THREE.Vector3(vers.x, vers.h, vers.z); regarder(u, vers);
  if (!charge) u.cell = vers;
  u.anim = { t: 0, f: (t) => { const k = charge ? Math.sin(Math.min(1, t / 1.4) * Math.PI) * 0.55 : Math.min(1, t / 1.2); u.mesh.position.lerpVectors(a, b, k); u.mesh.position.y += Math.abs(Math.sin(t * 9)) * 0.01; if (charge && t < 0.7 && Math.random() < 0.4) e.particles.emit('dust', u.mesh.position.x, u.mesh.position.y, u.mesh.position.z); return t < (charge ? 1.4 : 1.2); } };
}
e.add({ update(dt) {
  for (let i = effets.length - 1; i >= 0; i--) { const x = effets[i]; x.t += dt; if (!x.f(x.t)) effets.splice(i, 1); }
  for (const u of unites) {
    if (u.anim) { u.anim.t += dt; if (!u.anim.f(u.anim.t)) { u.anim = null; u.mesh.position.set(u.cell.x, u.cell.h, u.cell.z); } }
    const ry = u.mesh.rotation.y, d = ((((u.yaw ?? ry) - ry) % 6.283) + 9.425) % 6.283 - 3.1416; u.mesh.rotation.y = ry + d * Math.min(1, dt * 5);
    if (u.mesh.visible && u.eff <= 0) { u.mesh.scale.multiplyScalar(1 - dt * 2); if (u.mesh.scale.x < 0.1) u.mesh.visible = false; }
  }
} });

// ── Les ordres et le combat ────────────
/** Les cases où u peut marcher ce tour (mouvement ; un gué arrête la marche, pas le pont ; on n'entre en ville que par la brèche). */
function marches(u) {
  const T_ = TYPES[u.type], vu = new Set([u.cell]); let front = [u.cell];
  const ok = c => c && !occupe(c) && (!ville.has(c) || (u.camp === 'co') || (breche && c === T.n[3]));
  for (let s = 0; s < T_.mvt; s++) { const n = []; for (const c of front) if (c === u.cell || !c.river || c.road) for (const x of c.n) if (ok(x) && !vu.has(x)) { vu.add(x); n.push(x); } front = n; }
  vu.delete(u.cell); return [...vu];
}
/** Les ennemis que u peut frapper : à portée de feu (ou au contact pour la cavalerie) ; l'artillerie assiégeante bat aussi le mur. */
function cibles(u) {
  const T_ = TYPES[u.type]; if (!T_.portee || u.deroute) return [];
  const l = vivants(ennemi(u.camp)).filter(v => hexDistance(v.cell, u.cell) <= T_.portee).map(v => v.cell);
  if (mode === 'siege' && u.type === 'art' && u.camp === 'fr' && !breche && hexDistance(T.n[3], u.cell) <= T_.portee) l.push(T.n[3]);
  return l;
}
function frapper(u, c) {
  const v = occupe(c), T_ = TYPES[u.type], d = hexDistance(u.cell, c); regarder(u, c); u.fait = true;
  if (u.type === 'art') { for (let k = 0; k < figures(u); k++) boulet(u, c, k * 0.25); }
  else if (u.type === 'cav') aller(u, c, true);
  else salve(u, c);
  if (!v || (u.type === 'art' && mode === 'siege' && u.camp === 'fr' && !breche && c === T.n[3])) { murPV--; journal(`${u.nom} bat le mur (${Math.max(0, murPV)} / ${MUR}).`); if (murPV <= 0 && !breche) { breche = true; setTimeout(() => { poserVille(); journal('La brèche est ouverte : à l’assaut !'); panneau(); }, 900); } return; }
  const choc = d <= 1 ? T_.choc : 0, perte = Math.round(v.max * (T_.feu + choc) * (u.eff / u.max) * abri(c, u.cell) * (0.8 + Math.random() * 0.4));
  v.eff = Math.max(0, v.eff - perte); v.moral -= Math.round(perte / v.max * 120);
  if (choc && v.type !== 'art') { const r = Math.round(u.max * TYPES[v.type].choc * 0.5 * (v.eff / v.max)); u.eff = Math.max(0, u.eff - r); } // (le choc se paie)
  journal(`${u.nom} → ${v.nom} : −${perte} hommes.`);
  setTimeout(() => { habiller(v); habiller(u); if (v.eff > 0 && !v.deroute && (v.eff < v.max * DEROUTE || v.moral < 25)) { v.deroute = true; journal(`${v.nom} se débande !`); } majFin(); panneau(); }, 700);
}
/** L'IA d'un régiment : frapper si une cible est à portée, sinon avancer vers l'ennemi le plus proche ; la déroute recule ; la garnison tient ses murs. */
function jouer(u) {
  if (u.fait || u.eff <= 0) return;
  if (u.deroute) { const l = marches(u).sort((a, b) => (u.camp === 'fr' ? a.col - b.col : b.col - a.col)); if (l[0]) aller(u, l[0]); u.fait = true; return; }
  const cs = cibles(u); if (cs.includes(T.n[3]) && u.type === 'art' && mode === 'siege' && !breche) return frapper(u, T.n[3]); if (cs.length) return frapper(u, cs.sort((a, b) => (occupe(a) ? occupe(a).eff : 1e9) - (occupe(b) ? occupe(b).eff : 1e9))[0]);
  if (u.type === 'gen' || (mode === 'siege' && (u.camp === 'co' || !breche))) { u.fait = true; return; } // (au siège : on ne sort pas avant la brèche)
  const but = mode === 'siege' ? T.n[3] : vivants(ennemi(u.camp)).sort((a, b) => hexDistance(a.cell, u.cell) - hexDistance(b.cell, u.cell))[0]?.cell;
  const l = but && marches(u).sort((a, b) => hexDistance(a, but) - hexDistance(b, but))[0];
  if (l && hexDistance(l, but) < hexDistance(u.cell, but)) aller(u, l); u.fait = true;
}
const attendre = ms => new Promise(r => setTimeout(r, ms));
let enCours = false;
async function tourSuivant() {
  if (enCours || fin) return; enCours = true; sel = null; surligner();
  for (const u of vivants('fr')) { if (!u.fait) { jouer(u); await attendre(450); } }
  await attendre(600);
  for (const u of vivants('co')) { jouer(u); await attendre(450); }
  await attendre(900);
  if (mode === 'siege' && !breche && tranchees.length < 3) { tranchees.push(5 - tranchees.length); dessinerTranchees(); journal(`Tour ${tour} : une nouvelle parallèle est ouverte.`); }
  for (const u of unites) { u.fait = false; if (u.deroute && u.eff > 0 && !occupe(u.cell)?.anim) u.moral = Math.min(100, u.moral + 5); }
  tour++; majFin(); panneau(); enCours = false;
}
function majFin() {
  if (fin) return;
  const tient = camp => vivants(camp).some(u => !u.deroute && u.type !== 'gen');
  if (!tient('co')) fin = mode === 'siege' ? 'La ville est prise !' : 'Victoire française !';
  else if (!tient('fr')) fin = 'Défaite : l’armée française se replie.';
  if (fin) journal(fin);
}

// ── Sélection, surbrillance, panneau, étiquettes ────────────
const surb = new THREE.Group(); e.scene.add(surb);
const hexGeo = (() => { const s = new THREE.Shape(); CORNERS.forEach(([x, z], i) => (i ? s.lineTo : s.moveTo).call(s, x * 0.9, -z * 0.9)); const g = new THREE.ShapeGeometry(s); g.rotateX(-Math.PI / 2); return g; })();
const hexMat = col => new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.35, depthWrite: false });
const VERT = hexMat(0x3ac060), ROUGE = hexMat(0xe04030), JAUNE = hexMat(0xffd040);
function surligner() {
  surb.clear(); if (!sel) return;
  const pose = (c, m) => { const o = new THREE.Mesh(hexGeo, m); o.position.set(c.x, c.h + 0.03, c.z); o.renderOrder = 20; surb.add(o); };
  pose(sel.cell, JAUNE); if (sel.fait || sel.camp !== 'fr') return;
  for (const c of marches(sel)) pose(c, VERT); for (const c of cibles(sel)) pose(c, ROUGE);
}
e.on('tap', ({ x, y }) => {
  if (enCours || fin) return; const c = e.pickCell(x, y); if (!c) return;
  const u = occupe(c);
  if (sel && sel.camp === 'fr' && !sel.fait && !sel.deroute) {
    if (cibles(sel).includes(c)) { frapper(sel, c); sel = null; surligner(); panneau(); return; }
    if (marches(sel).includes(c)) { aller(sel, c); sel.fait = true; sel = null; surligner(); panneau(); return; }
  }
  sel = u || null; surligner(); panneau();
});
const lignes = [];
function journal(t) { lignes.unshift(t); lignes.length = Math.min(lignes.length, 6); $('#journal').innerHTML = lignes.map((l, i) => `<div style="opacity:${1 - i * 0.14}">${l}</div>`).join(''); }
function panneau() {
  $('#tour').textContent = `Tour ${tour}`;
  $('#siege').hidden = mode !== 'siege';
  $('#siege').innerHTML = ['Tranchées', 'Batteries', 'Brèche', 'Assaut'].map((n, i) => `<span class="${(i === 0 && tranchees.length) || (i === 1 && murPV < MUR) || (i === 2 && breche) || (i === 3 && breche && vivants('fr').some(u => ville.has(u.cell))) ? 'on' : ''}">${n}</span>`).join(' › ') + ` <small>mur ${'■'.repeat(Math.max(0, murPV))}${'□'.repeat(MUR - Math.max(0, murPV))}</small>`;
  const p = $('#regiment');
  if (!sel) { p.hidden = true; } else {
    p.hidden = false; const T_ = TYPES[sel.type];
    p.innerHTML = `<b style="border-left:5px solid ${CAMPS[sel.camp].css};padding-left:6px">${sel.nom}</b><div>${T_.nom} · ${CAMPS[sel.camp].nom}</div>
      <div class="barre"><i style="width:${sel.eff / sel.max * 100}%"></i></div><div>${sel.eff} / ${sel.max} hommes · moral ${Math.max(0, sel.moral)}${sel.deroute ? ' · <b>en déroute</b>' : ''}</div>
      <div><small>marche ${T_.mvt} · portée ${T_.portee}${sel.camp === 'fr' ? (sel.fait ? ' · a déjà agi' : ' · vert : marcher, rouge : attaquer') : ''}</small></div>`;
  }
  $('#fin').hidden = !fin; $('#fin').textContent = fin || '';
}
const noms = $('#noms'), etiq = new Map();
e.on('frame', () => {
  const W = innerWidth, Hh = innerHeight;
  for (const u of unites) {
    let el = etiq.get(u); if (!el) { el = document.createElement('div'); el.className = 'reg'; noms.appendChild(el); etiq.set(u, el); }
    if (u.eff <= 0 || e.rig.dist > 40) { el.hidden = true; continue; }
    _v.set(u.mesh.position.x, u.mesh.position.y + 0.5, u.mesh.position.z).project(e.camera);
    el.hidden = _v.z > 1; el.style.transform = `translate(${(_v.x + 1) / 2 * W - 30}px, ${(1 - _v.y) / 2 * Hh}px)`;
    const h = `<i style="background:${CAMPS[u.camp].css}"></i><b style="width:${Math.round(u.eff / u.max * 40)}px;background:${u.deroute ? '#e0a030' : '#5ac070'}"></b>`;
    if (el._h !== h) { el.innerHTML = h; el._h = h; }
  }
  for (const [u, el] of etiq) if (!unites.includes(u)) { el.remove(); etiq.delete(u); }
});

// ── La barre du haut ────────────
const barre = $('#epoques');
for (const x of EPOQUES.filter(x => ['ancien', 'lumieres', 'empire', 'industrie'].includes(x.id))) {
  const b = document.createElement('button'); b.textContent = x.an; b.title = x.nom; b.dataset.ep = x.id;
  b.onclick = () => { ep = x.id; for (const k of barre.children) k.classList.toggle('on', k.dataset.ep === ep); for (const u of unites) habiller(u); poserVille(); };
  b.classList.toggle('on', x.id === ep); barre.appendChild(b);
}
function modes() { $('#b-bataille').classList.toggle('on', mode === 'bataille'); $('#b-siege').classList.toggle('on', mode === 'siege'); }
$('#b-bataille').onclick = () => { scenario('bataille'); modes(); };
$('#b-siege').onclick = () => { scenario('siege'); modes(); };
$('#suivant').onclick = tourSuivant;
let auto = null; $('#auto').onclick = () => { if (auto) { clearInterval(auto); auto = null; } else auto = setInterval(() => { if (fin) { clearInterval(auto); auto = null; $('#auto').classList.remove('on'); } else tourSuivant(); }, 600); $('#auto').classList.toggle('on', !!auto); };

e.ambiance.setHour?.(15);
e.vegetation.populate(grid, 'bataille');
for (const c of grid.cells) if (c.biome !== 'forest' || ville.has(c) || c.road) e.vegetation.clearCell(c); // (des bois, et la plaine dégagée où l'on voit les lignes)
e.vegetation.rebuild?.();
e.clouds.layout?.(grid, 'bataille');
e.rig.bulle?.(); e.rig.maxDist = 60; e.rig.tilt = e.rig.goalTilt = 0.62; e.rig.yaw = e.rig.goalYaw = 0;
scenario(mode); modes();
window.bataille = { get unites() { return unites; }, get breche() { return breche; }, get fin() { return fin; }, get tour() { return tour; }, tourSuivant, scenario, marches, cibles, frapper, pont, T };
e.start();
