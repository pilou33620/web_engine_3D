// ─────────────────────────────────────────────────────────────
//  Géométries de la flore (low-poly, facettes franches).
//  Chaque espèce : { crown, trunk?, … } — crown est teintée par instance (sommets clairs),
//  trunk garde ses couleurs propres (troncs, tiges, cœurs de fleurs, feuillage des buissons fleuris).
//  pal / s / d : palette, échelle [min, max] et écartement par défaut, lus par Vegetation.
// ─────────────────────────────────────────────────────────────
import * as THREE from 'three';
import { Geo, fromTris } from './models.js';
import { makeRng, clamp } from './noise.js';

const _c = new THREE.Color();
const hash = (x, y, z) => { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); };

/** Dégradé vertical bas sombre → haut clair, avec un grain par facette : ombrage « peint » qui survit à la teinte d'instance. */
const shade = (y0, y1, lo = 0.6, hex = 0xffffff) => (x, y, z) =>
  _c.set(hex).multiplyScalar((lo + (1 - lo) * clamp((y - y0) / (y1 - y0), 0, 1)) * (0.9 + 0.1 * hash(x, y, z)));

/** Sphère facettée bosselée (les sommets confondus bougent ensemble : pas de fissure). */
function lump(r, detail, seed, amt = 0.13) {
  const g = new THREE.IcosahedronGeometry(r, detail), p = g.attributes.position, q = 40 / r;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const k = 1 + (hash(Math.round(x * q) + seed, Math.round(y * q), Math.round(z * q)) - 0.5) * 2 * amt;
    p.setXYZ(i, x * k, y * k, z * k);
  }
  return g;
}

/** Houppier : amas de sphères facettées [x, y, z, r, sy] sous un même dégradé. */
function blobs(list, seed, lo = 0.58, hex) {
  const g = new Geo();
  const y0 = Math.min(...list.map(([, y, , r, sy = 1]) => y - r * sy)), y1 = Math.max(...list.map(([, y, , r, sy = 1]) => y + r * sy));
  list.forEach(([x, y, z, r, sy = 1], i) => g.add(lump(r, r > 0.15 ? 1 : 0, seed + i * 7), shade(y0, y1, lo, hex), { x, y, z, sy, ry: i * 1.3 }));
  return g;
}

const BARK = 0x7a5236;
const trunk = (h, r = 0.03, c = BARK) => new Geo().cyl(r * 0.65, r * 1.25, h, 5, c);

/**
 * Conifère étagé : jupes concaves dont le bord alterne branches longues tombantes / courtes.
 * tiers : [y, rayon, hauteur]. snowy : neige cuite sur le haut des étages (teinte d'instance quasi blanche).
 */
function conifer(tiers, seg, seed, snowy) {
  const g = new Geo();
  tiers.forEach(([y, r, h], t) => {
    const pts = [[r, 0], [r * 0.5, h * 0.42], [0.002, h]];
    if (!t) pts.unshift([0.01, 0.03]); // dessous fermé pour l'étage du bas seulement (seul visible de côté)
    const lg = new THREE.LatheGeometry(pts.map(([x, yy]) => new THREE.Vector2(x, yy)), seg), p = lg.attributes.position, n = pts.length, rim = t ? 0 : 1;
    for (let i = 0; i <= seg; i++) {
      const long = (i % seg) % 2 === 0, k = long ? 1 : 0.74 + 0.1 * hash(seed, t, i % seg), v = i * n + rim;
      p.setXYZ(v, p.getX(v) * k, long ? -h * 0.1 : 0.0, p.getZ(v) * k);
      p.setXYZ(v + 1, p.getX(v + 1) * (long ? 1.08 : 0.9), p.getY(v + 1), p.getZ(v + 1) * (long ? 1.08 : 0.9));
    }
    g.add(lg, (x, yy, z) => {
      const rr = Math.hypot(x, z) / r, k = (0.62 + 0.38 * clamp(rr * 1.4, 0, 1)) * (0.9 + 0.1 * hash(x, yy, z));
      if (snowy) return yy - y > h * 0.2 ? _c.setScalar(0.93 + 0.07 * k) : _c.set(0x34634a).multiplyScalar(k);
      return _c.setScalar(k);
    }, { y, ry: t * 0.9 + seed });
  });
  return g;
}

/** Palme arquée : nervure courbe bordée de folioles en dents de scie. Ajoute ses triangles à tris. */
function frond(tris, a, L, rise, droop, w, o = [0, 0, 0], n = 5) {
  const dx = Math.cos(a), dz = Math.sin(a);
  const P = (t) => [o[0] + dx * L * t, o[1] + rise * t - droop * t * t, o[2] + dz * L * t];
  for (let i = 0; i < n; i++) {
    const A = P(i / n), B = P((i + 1) / n), T = P((i + 1.45) / n), ww = w * Math.sin(Math.PI * Math.pow((i + 0.6) / n, 0.75));
    if (i === n - 1) { tris.push(A, [B[0] - dz * ww * 0.5, B[1], B[2] + dx * ww * 0.5], T, A, T, [B[0] + dz * ww * 0.5, B[1], B[2] - dx * ww * 0.5]); break; }
    tris.push(B, A, [T[0] - dz * ww, T[1] - ww * 0.3, T[2] + dx * ww], A, B, [T[0] + dz * ww, T[1] - ww * 0.3, T[2] - dx * ww]); // faces vers le haut : éclairées vues du dessus
  }
}
function fronds(count, L, rise, droop, w, o, seed, n) {
  const rng = makeRng('palme' + seed), tris = [];
  for (let k = 0; k < count; k++) frond(tris, k / count * Math.PI * 2 + rng() * 0.5, L * (0.8 + rng() * 0.35), rise * (0.5 + rng()), droop * (0.8 + rng() * 0.4), w, o, n);
  const R = L * 0.9;
  return new Geo().add(fromTris(tris), (x, y, z) => _c.setScalar((0.72 + 0.28 * clamp(Math.hypot(x - o[0], z - o[2]) / R, 0, 1)) * (0.9 + 0.1 * hash(x, y, z))));
}

/** Palmier : stipe courbe annelé, bouquet de palmes au sommet, noix. */
function palm(H, lean, count, L, seed) {
  const T = (t) => [lean * t * t, H * t, lean * 0.3 * t], tr = new Geo(), top = T(1);
  for (let k = 0; k < 5; k++) tr.seg(T(k / 5), T((k + 1) / 5 + 0.02), 0.03 - k * 0.0025, k % 2 ? 0x94724a : 0x7d5d3c, 5);
  for (let k = 0; k < 3; k++) tr.ball(0.03, 0x6a4a2c, { x: top[0] + Math.cos(k * 2.1) * 0.035, y: top[1] - 0.035, z: top[2] + Math.sin(k * 2.1) * 0.035 });
  return { crown: fronds(count, L, 0.2, 0.36, 0.085, top, seed).build(), trunk: tr.build() };
}

/** Touffe de brins courbes : pied sombre, pointes claires (couleurs par sommet, normales vers le haut pour un éclairage doux). */
function grassClump(blades, h, bend, w, seed = 1) {
  const rng = makeRng('touffe' + seed);
  const pos = [], nor = [], colr = [];
  const ts = [0, 0.4, 0.75, 1], ws = [1, 0.85, 0.55, 0];
  for (let b = 0; b < blades; b++) {
    const a = b / blades * Math.PI * 2 + rng() * 0.6, hh = h * (0.7 + rng() * 0.5), bb = bend * (0.6 + rng() * 0.8);
    const dx = Math.cos(a), dz = Math.sin(a), px = -dz, pz = dx;
    const P = ts.map((t) => [dx * (0.015 + bb * t * t), hh * t, dz * (0.015 + bb * t * t)]);
    const vtx = (i, side) => [P[i][0] + px * w * ws[i] * side * 0.5, P[i][1], P[i][2] + pz * w * ws[i] * side * 0.5];
    const n = [dx * 0.35, 0.94, dz * 0.35];
    const push = (v, i) => { pos.push(...v); nor.push(...n); const k = 0.72 + ts[i] * 0.5; colr.push(k, k, k * 0.92); };
    for (let i = 0; i < 3; i++) {
      const a0 = vtx(i, -1), a1 = vtx(i, 1), b0 = vtx(i + 1, -1), b1 = vtx(i + 1, 1);
      if (i < 2) { push(a0, i); push(a1, i); push(b1, i + 1); push(a0, i); push(b1, i + 1); push(b0, i + 1); }
      else { push(a0, i); push(a1, i); push(b0, i + 1); }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(colr, 3));
  return g;
}

/** Feuille de nénuphar : disque entaillé, face vers le haut. */
function pad(tris, x, z, r, a0, y = 0) {
  for (let k = 0; k < 8; k++) {
    const a = a0 + k * 0.7, b = a + 0.7;
    tris.push([x, y, z], [x + Math.cos(b) * r, y, z + Math.sin(b) * r], [x + Math.cos(a) * r, y, z + Math.sin(a) * r]);
  }
}

/** Tige fine à 3 pans, sans bouchons. */
const stem = (g, x, z, h, c, r = 0.004, t = {}) => g.add(new THREE.CylinderGeometry(r * 0.7, r, h, 3, 1, true).translate(0, h / 2, 0), c, { x, z, ...t });

export function kinds() {
  const K = {};
  const tree = { sway: 0.05, shadow: true, tilt: 0.06, stretch: 0.12, d: 0.3, tree: true };

  // ── Feuillus : houppiers en amas de sphères facettées
  K.oak = { ...tree, pal: 'leaf', s: [0.9, 1.35],
    crown: blobs([[0, 0.44, 0, 0.2], [0.15, 0.38, 0.05, 0.14], [-0.14, 0.36, 0.07, 0.15], [0.02, 0.36, -0.16, 0.14], [0.05, 0.56, 0.03, 0.13], [-0.06, 0.5, -0.08, 0.12]], 3).build(),
    trunk: trunk(0.3, 0.036).seg([0, 0.16, 0], [0.11, 0.32, 0.03], 0.014, BARK).seg([0, 0.14, 0], [-0.1, 0.3, 0.05], 0.014, BARK).build() };
  K.round = { ...tree, pal: 'leaf', s: [0.8, 1.25],
    crown: blobs([[0, 0.4, 0, 0.19, 1.08], [0.09, 0.3, 0.06, 0.12], [-0.08, 0.5, -0.04, 0.11]], 11).build(), trunk: trunk(0.26).build() };
  K.birch = { ...tree, pal: 'birch', s: [0.85, 1.25], sway: 0.07, d: 0.26,
    crown: blobs([[0, 0.5, 0, 0.13, 1.2], [0.07, 0.38, 0.04, 0.1], [-0.07, 0.42, -0.05, 0.1], [0.02, 0.66, 0.01, 0.09, 1.2]], 23, 0.66).build(),
    trunk: new Geo().add(new THREE.CylinderGeometry(0.014, 0.026, 0.46, 5, 4).translate(0, 0.23, 0), (x, y, z, i) => (hash(i, 3, 1) < 0.22 ? 0x4a4a4a : 0xece8dc)).build() };

  // ── Conifères : trois silhouettes + variantes enneigées
  const pine = [[0.12, 0.2, 0.3], [0.3, 0.165, 0.28], [0.47, 0.125, 0.26], [0.63, 0.085, 0.24]];
  const spruce = [[0.1, 0.13, 0.26], [0.26, 0.115, 0.26], [0.43, 0.1, 0.25], [0.6, 0.08, 0.24], [0.76, 0.055, 0.24]];
  const fir = [[0.1, 0.25, 0.3], [0.28, 0.19, 0.28], [0.46, 0.12, 0.3]];
  const con = { ...tree, sway: 0.03, pal: 'pine', s: [0.8, 1.3], d: 0.27, stretch: 0.18 };
  K.pine = { ...con, crown: conifer(pine, 8, 1).build(), trunk: trunk(0.2).build() };
  K.spruce = { ...con, crown: conifer(spruce, 6, 2).build(), trunk: trunk(0.18, 0.026).build(), d: 0.22 };
  K.fir = { ...con, crown: conifer(fir, 8, 3).build(), trunk: trunk(0.18, 0.034).build(), s: [0.75, 1.15] };
  K.pineS = { ...K.pine, pal: 'frost', crown: conifer(pine, 8, 1, true).build() };
  K.spruceS = { ...K.spruce, pal: 'frost', crown: conifer(spruce, 6, 2, true).build() };
  K.firS = { ...K.fir, pal: 'frost', crown: conifer(fir, 8, 3, true).build() };

  // ── Cyprès : colonne à pans, légèrement bosselée
  const cy = new THREE.LatheGeometry([[0.03, 0.06], [0.085, 0.16], [0.08, 0.42], [0.05, 0.66], [0.002, 0.84]].map(([x, y]) => new THREE.Vector2(x, y)), 6);
  for (let i = 0, p = cy.attributes.position; i < p.count; i++) { const k = 0.88 + 0.24 * hash(i % 5, Math.floor(i / 5) % 6, 5); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); }
  K.cypress = { ...tree, pal: 'cypress', s: [0.8, 1.4], d: 0.2, stretch: 0.2, crown: new Geo().add(cy, shade(0.06, 0.84, 0.55)).build(), trunk: trunk(0.1, 0.024).build() };

  // ── Palmiers : grand élancé, petit penché ; acacia en parasol ; cactus
  K.palm = { ...tree, ...palm(0.72, 0.16, 9, 0.36, 1), pal: 'palm', s: [0.85, 1.3], sway: 0.09, double: true, tilt: 0.1 };
  K.palm2 = { ...tree, ...palm(0.46, 0.26, 7, 0.3, 2), pal: 'palm', s: [0.8, 1.2], sway: 0.09, double: true, tilt: 0.1 };
  K.acacia = { ...tree, pal: 'acacia', s: [0.9, 1.4], d: 0.4,
    crown: blobs([[-0.12, 0.47, 0.04, 0.2, 0.36], [0.15, 0.52, -0.05, 0.22, 0.34], [0.02, 0.57, 0.1, 0.16, 0.36]], 31, 0.5).build(),
    trunk: new Geo().seg([0, 0, 0], [0.03, 0.24, 0], 0.028, 0x6e4c32, 5).seg([0.03, 0.22, 0], [-0.12, 0.45, 0.04], 0.018, 0x6e4c32, 5).seg([0.03, 0.22, 0], [0.15, 0.5, -0.05], 0.018, 0x6e4c32, 5).build() };
  const ca = new Geo(), cg = shade(0, 0.42, 0.6, 0x7a9e72);
  ca.cyl(0.04, 0.046, 0.36, 6, cg).ball(0.04, cg, { y: 0.36, sy: 0.8 });
  for (const [sx, y, h] of [[1, 0.14, 0.16], [-1, 0.2, 0.12]]) ca.seg([0, y, 0], [sx * 0.1, y + 0.02, 0], 0.024, cg, 6).cyl(0.024, 0.026, h, 6, cg, { x: sx * 0.1, y: y + 0.01 }).ball(0.024, cg, { x: sx * 0.1, y: y + 0.01 + h, sy: 0.8 });
  ca.ball(0.016, 0xf07aa8, { y: 0.4 });
  K.cactus = { pal: 'pale', s: [0.7, 1.4], d: 0.3, shadow: true, crown: ca.build(), tree: true };

  // ── Buissons, fougères
  const bush = [[0, 0.07, 0, 0.11, 0.85], [0.1, 0.05, 0.03, 0.08, 0.85], [-0.07, 0.05, 0.08, 0.075, 0.85], [-0.03, 0.05, -0.09, 0.07, 0.85]];
  K.bush = { pal: 'bush', s: [0.8, 1.4], d: 0.2, sway: 0.03, shadow: true, stretch: 0.15, crown: blobs(bush, 41, 0.55).build() };
  const fl = new Geo();
  for (let k = 0; k < 12; k++) { const a = k * 2.4, y = 0.07 + (k % 4) * 0.027, r = 0.125 - (k % 4) * 0.026; fl.add(new THREE.OctahedronGeometry(0.024), 0xffffff, { x: Math.cos(a) * r, y, z: Math.sin(a) * r + 0.01, ry: a }); }
  K.fbush = { pal: 'bloom', s: [0.8, 1.3], d: 0.2, sway: 0.03, shadow: true, crown: fl.build(), trunk: blobs(bush, 41, 0.55, 0x5c9a3a).build() };
  K.fern = { pal: 'fern', s: [0.8, 1.5], d: 0.14, sway: 0.08, swayBase: 0.02, double: true, ground: true, crown: fronds(7, 0.21, 0.24, 0.22, 0.06, [0, 0.01, 0], 5, 4).build() };

  // ── Herbes, roseaux, massettes
  const herb = { sway: 0.22, swayBase: 0, double: true, ground: true, d: 0.11 };
  K.tuft = { ...herb, pal: 'tuft', s: [0.8, 1.4], crown: grassClump(7, 0.15, 0.07, 0.05) };
  K.tall = { ...herb, pal: 'tuft', s: [0.8, 1.25], d: 0.13, crown: grassClump(11, 0.27, 0.1, 0.04, 2) };
  K.reed = { ...herb, pal: 'reed', s: [0.8, 1.35], d: 0.1, sway: 0.13, emerge: true, crown: grassClump(8, 0.56, 0.06, 0.032, 3) };
  const ct = new Geo().add(grassClump(4, 0.36, 0.07, 0.03, 4), shade(0, 0.36, 0.6, 0x7fa648));
  for (let k = 0; k < 4; k++) {
    const x = Math.cos(k * 1.9) * 0.035, z = Math.sin(k * 1.9) * 0.035, h = 0.36 + k * 0.05;
    stem(ct, x, z, h + 0.05, 0x8a9a4a);
    ct.cyl(0.015, 0.015, 0.075, 5, 0x6e4426, { x, y: h - 0.06, z });
  }
  K.cattail = { ...herb, pal: 'pale', s: [0.85, 1.3], d: 0.12, sway: 0.1, emerge: true, crown: ct.build() };

  // ── Nénuphars (posés sur l'eau) : feuilles seules, ou feuille + fleur
  const pads = [];
  pad(pads, 0, 0, 0.085, 0.3); pad(pads, 0.14, 0.05, 0.06, 2.1, 0.002); pad(pads, -0.05, 0.13, 0.05, 4.0, 0.001);
  K.lily = { pal: 'lily', s: [0.7, 1.4], d: 0.22, float: true, snow: false, crown: new Geo().add(fromTris(pads), (x, y, z, i) => _c.setScalar(0.8 + 0.2 * hash(Math.floor(i / 8), 1, 2))).build() };
  const pd = [], lf = new Geo(), lc = new Geo();
  pad(pd, 0, 0, 0.1, 1.2);
  lc.add(fromTris(pd), 0x5f9e3a).ball(0.016, 0xffd84a, { y: 0.03 });
  for (let k = 0; k < 11; k++) {
    const inner = k >= 6, a = k * (inner ? 1.257 : 1.047) + (inner ? 0.5 : 0), r = inner ? 0.014 : 0.026, tl = inner ? 0.45 : 1.0;
    lf.cone(inner ? 0.014 : 0.018, inner ? 0.055 : 0.062, 4, inner ? 0xffffff : 0xe2e2e2, { x: Math.cos(a) * r, y: 0.006, z: Math.sin(a) * r, rz: -Math.cos(a) * tl, rx: Math.sin(a) * tl });
  }
  K.lilyf = { pal: 'lotus', s: [0.8, 1.25], d: 0.24, float: true, snow: false, crown: lf.build(), trunk: lc.build() };

  // ── Céréales : touffe d'épis serrés ; cultures en rangs : rosette de feuilles
  const wh = new Geo();
  for (let q = 0; q < 10; q++) {
    const a = q * 2.4, r = q ? 0.03 + (q % 3) * 0.022 : 0, x = Math.cos(a) * r, z = Math.sin(a) * r, h = 0.15 + (q % 4) * 0.022;
    stem(wh, x, z, h, 0xc9a044, 0.004, { rz: -x * 1.6, rx: z * 1.6 });
    wh.add(new THREE.OctahedronGeometry(0.024), q % 2 ? 0xffffff : 0xf2e2b0, { x: x * 1.3, y: h + 0.03, z: z * 1.3, sy: 2.6, rz: -x * 4, rx: z * 4 });
  }
  wh.cone(0.07, 0.07, 5, 0xb8923c); // chaume sombre au pied : masque la terre entre les touffes sans noyer les épis
  K.wheat = { pal: 'wheat', s: [0.95, 1.35], sway: 0.1, swayBase: 0.05, crown: wh.build() };
  const cr = [];
  for (let k = 0; k < 6; k++) { const a = k * 1.047, b = a + 0.5, r = 0.085; cr.push([0, 0.01, 0], [Math.cos(b) * r * 0.6, 0.075, Math.sin(b) * r * 0.6], [Math.cos(a) * r, 0.05 + (k % 2) * 0.02, Math.sin(a) * r]); }
  K.crop = { pal: 'crop', s: [0.85, 1.2], sway: 0.05, swayBase: 0.02, double: true, crown: new Geo().add(fromTris(cr), shade(0, 0.08, 0.7)).ball(0.035, 0xd8e6a0, { y: 0.04 }).build() };

  // ── Fleurs sauvages : pétales teintés, tiges et cœurs en couleurs propres
  const fw = { sway: 0.1, swayBase: 0.02, double: true, ground: true, drift: true, d: 0.1, pal: 'flower', s: [0.9, 1.5] };
  const dp = new Geo(), ds = new Geo(), bp = new Geo(), bs = new Geo(), sp = new Geo(), ss = new Geo();
  for (let k = 0; k < 4; k++) {
    const x = Math.cos(k * 1.9) * 0.045, z = Math.sin(k * 1.9) * 0.045, h = 0.09 + k * 0.022, t = { rz: -x * 4, rx: z * 4 };
    stem(ds, x, z, h, 0x5f9a3a);
    ds.add(new THREE.OctahedronGeometry(0.011), 0xffd84a, { x, y: h + 0.004, z });
    dp.add(new THREE.CircleGeometry(0.03, 6).rotateX(-Math.PI / 2), 0xffffff, { x, y: h, z, ...t });
  }
  K.flower = { ...fw, crown: dp.build(), trunk: ds.build() };
  for (let k = 0; k < 3; k++) {
    const x = Math.cos(k * 2.1) * 0.035, z = Math.sin(k * 2.1) * 0.035, h = 0.11 + k * 0.025;
    stem(bs, x, z, h, 0x5f9a3a, 0.005);
    bs.add(fromTris([[x, 0.01, z], [x + 0.05, 0.07, z + 0.012], [x + 0.012, 0.09, z]]), 0x6aa040);
    bp.lathe([[0.004, 0], [0.024, 0.012], [0.03, 0.045], [0.022, 0.075]], 5, shade(h, h + 0.075, 0.75), { x, y: h, z });
  }
  K.bell = { ...fw, pal: 'bell', crown: bp.build(), trunk: bs.build() };
  ss.add(grassClump(5, 0.1, 0.05, 0.04, 6), shade(0, 0.1, 0.6, 0x6f9a4a));
  for (let k = 0; k < 6; k++) { const a = k * 1.05, r = k ? 0.035 : 0; sp.cone(0.014, 0.13 + (k % 3) * 0.03, 4, shade(0.06, 0.24, 0.7), { x: Math.cos(a) * r, y: 0.06, z: Math.sin(a) * r, rz: -Math.cos(a) * r * 6, rx: Math.sin(a) * r * 6 }); stem(ss, Math.cos(a) * r, Math.sin(a) * r, 0.07, 0x6f9a4a); }
  K.spike = { ...fw, pal: 'violet', d: 0.12, crown: sp.build(), trunk: ss.build() };

  // ── Rochers : bloc seul, éboulis
  const stone = (seed) => (x, y, z, i) => _c.setScalar(0.72 + 0.28 * hash(i, seed, 1));
  K.rock = { pal: 'rock', s: [0.6, 1.6], d: 0.26, shadow: true, tilt: 0.25, stretch: 0.25, crown: new Geo().add(lump(0.13, 0, 51, 0.22), stone(1), { y: 0.04, sy: 0.72 }).build() };
  K.rocks = { pal: 'rock', s: [0.7, 1.5], d: 0.3, shadow: true,
    crown: new Geo().add(lump(0.11, 0, 52, 0.22), stone(2), { y: 0.03, sy: 0.75 }).add(lump(0.07, 0, 53, 0.25), stone(3), { x: 0.13, y: 0.02, z: 0.04, sy: 0.7 }).add(lump(0.05, 0, 54, 0.25), stone(4), { x: -0.05, y: 0.015, z: 0.13, sy: 0.7 }).build() };

  // ── Corail ramifié et algues (sous l'eau)
  const co = new Geo();
  for (let k = 0; k < 5; k++) { const a = k * 1.3; co.cyl(0.012, 0.022, 0.16 + (k % 2) * 0.06, 5, 0xffffff, { x: Math.cos(a) * 0.04, z: Math.sin(a) * 0.04, rz: Math.cos(a) * 0.5, rx: -Math.sin(a) * 0.5 }); co.ball(0.03, 0xffffff, { x: Math.cos(a) * 0.1, y: 0.17 + (k % 2) * 0.05, z: Math.sin(a) * 0.1 }); }
  co.ball(0.06, 0xffffff, { y: 0.03, sy: 0.6 });
  K.weed = { ...K.reed, pal: 'weed', emerge: false, snow: false };
  K.coral = { pal: 'coral', s: [1, 1.7], d: 0.2, sway: 0.04, swayBase: 0.05, snow: false, crown: co.build() };
  return K;
}
