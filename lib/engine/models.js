// ─────────────────────────────────────────────────────────────
//  Fabrique de modèles low-poly procéduraux (aucun fichier 3D externe).
//  Chaque modèle renvoie { body, win, neon, parts, emitters, height } :
//   - body : géométrie éclairée à couleurs de sommets
//   - win  : fenêtres/lampes (ternes le jour, allumées la nuit)
//   - neon : liserés lumineux (orange le jour, très lumineux la nuit)
//   - parts : pièces animées { id, geo, pivot:[x,y,z], axis:'x'|'y'|'z', speed }
//   - emitters : fumées/vapeurs { x, y, z, type, rate }
//  Unités : un hexagone a un rayon de 1 ; le modèle est posé sur y = 0, face vers +z.
// ─────────────────────────────────────────────────────────────
import * as THREE from '../three/three.module.js';
import { makeRng } from './noise.js';
import { feuillage } from './shared.js'; // les arbres suivent la saison

const _UP = new THREE.Vector3(0, 1, 0);
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3(), _p = new THREE.Vector3(), _c = new THREE.Color();

export const PAL = {
  white: 0xf5f2ed, offw: 0xe7e2d9, grey: 0x9d99a3, steel: 0xb9bcc4, dark: 0x4a4654, asph: 0x4a4556,
  orange: 0xff8a3d, red: 0xe0503a, roofR: 0xd9534a, roofP: 0xe8717a, roofV: 0x7f5d9e, roofB: 0x5b6f9a,
  blue: 0x3a6fd8, panel: 0x2a4cb0, glass: 0x9fdcea, yellow: 0xffc83d, green: 0x6bbf59, wood: 0x8a5a3a,
  pink: 0xe2607e, lilac: 0xb48ce0, teal: 0x3fb7a8,
};

/** Constructeur de géométrie fusionnée à couleurs par facette. */
export class Geo {
  constructor() { this.pos = []; this.nor = []; this.col = []; }
  get empty() { return this.pos.length === 0; }
  add(geo, color, t = {}) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    const s = t.s ?? 1;
    _m.compose(_p.set(t.x || 0, t.y || 0, t.z || 0), t.q ? _q.copy(t.q) : _q.setFromEuler(_e.set(t.rx || 0, t.ry || 0, t.rz || 0)),
      _s.set((t.sx ?? 1) * s, (t.sy ?? 1) * s, (t.sz ?? 1) * s));
    g.applyMatrix4(_m);
    g.computeVertexNormals();
    const p = g.attributes.position.array, n = g.attributes.normal.array;
    for (let i = 0; i < p.length; i += 9) {
      if (typeof color === 'function') _c.set(color((p[i] + p[i + 3] + p[i + 6]) / 3, (p[i + 1] + p[i + 4] + p[i + 7]) / 3, (p[i + 2] + p[i + 5] + p[i + 8]) / 3, i / 9));
      else _c.set(color);
      for (let k = 0; k < 9; k++) { this.pos.push(p[i + k]); this.nor.push(n[i + k]); }
      for (let k = 0; k < 3; k++) this.col.push(_c.r, _c.g, _c.b);
    }
    g.dispose(); geo.dispose?.();
    return this;
  }
  box(w, h, d, c, t = {}) { const g = new THREE.BoxGeometry(w, h, d); g.translate(0, h / 2, 0); return this.add(g, c, t); }
  cyl(rt, rb, h, seg, c, t = {}) { const g = new THREE.CylinderGeometry(rt, rb, h, seg); g.translate(0, h / 2, 0); return this.add(g, c, t); }
  cone(r, h, seg, c, t = {}) { const g = new THREE.ConeGeometry(r, h, seg); g.translate(0, h / 2, 0); return this.add(g, c, t); }
  ball(r, c, t = {}, detail = 0) { return this.add(new THREE.IcosahedronGeometry(r, detail), c, t); }
  hexp(r, h, c, t = {}) { return this.cyl(r, r, h, 6, c, t); }
  lathe(pts, seg, c, t = {}) { return this.add(new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg), c, t); }
  /** Toit à deux pans, faîtage le long de x. */
  roof(w, d, h, c, t = {}) {
    const a = [-w / 2, 0, -d / 2], b = [w / 2, 0, -d / 2], cc = [w / 2, 0, d / 2], dd = [-w / 2, 0, d / 2];
    const r1 = [-w / 2, h, 0], r2 = [w / 2, h, 0];
    return this.add(fromTris([a, r1, r2, a, r2, b, dd, cc, r2, dd, r2, r1, a, dd, r1, b, r2, cc]), c, t);
  }
  /** Anneau hexagonal plat (liseré). */
  hexRing(ro, ri, y, c, t = {}) {
    const tris = [];
    for (let i = 0; i < 6; i++) {
      const a0 = Math.PI / 3 * i - Math.PI / 6, a1 = a0 + Math.PI / 3;
      const o0 = [Math.cos(a0) * ro, y, Math.sin(a0) * ro], o1 = [Math.cos(a1) * ro, y, Math.sin(a1) * ro];
      const i0 = [Math.cos(a0) * ri, y, Math.sin(a0) * ri], i1 = [Math.cos(a1) * ri, y, Math.sin(a1) * ri];
      tris.push(o0, i1, o1, o0, i0, i1);
    }
    return this.add(fromTris(tris), c, t);
  }
  /** Tige / poutre entre deux points a et b ([x,y,z]). sides = 4 → section carrée. */
  seg(a, b, r, c, sides = 4) {
    const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]); const L = d.length();
    if (L < 1e-5) return this;
    const g = sides === 4 ? new THREE.BoxGeometry(r * 2, L, r * 2) : new THREE.CylinderGeometry(r, r, L, sides);
    g.translate(0, L / 2, 0);
    return this.add(g, c, { x: a[0], y: a[1], z: a[2], q: new THREE.Quaternion().setFromUnitVectors(_UP, d.normalize()) });
  }
  /** Tuyauterie : segments ronds + coudes. */
  pipe(pts, r, c) {
    for (let i = 0; i < pts.length - 1; i++) this.seg(pts[i], pts[i + 1], r, c, 6);
    for (let i = 1; i < pts.length - 1; i++) this.ball(r * 1.35, c, { x: pts[i][0], y: pts[i][1], z: pts[i][2] });
    return this;
  }
  /** Poutre en treillis (4 membrures + croisillons) de a à b, largeur w. */
  truss(a, b, w, c, r = 0.006) {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A); const L = d.length(); d.normalize();
    const u = new THREE.Vector3().crossVectors(d, Math.abs(d.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : _UP).normalize().multiplyScalar(w / 2);
    const v = new THREE.Vector3().crossVectors(d, u).normalize().multiplyScalar(w / 2);
    const corners = [u.clone().add(v), u.clone().sub(v), u.clone().negate().sub(v), u.clone().negate().add(v)];
    const n = Math.max(1, Math.round(L / (w * 1.3)));
    const P = (k, i) => A.clone().addScaledVector(d, L * i / n).add(corners[k]).toArray();
    for (let k = 0; k < 4; k++) this.seg(P(k, 0), P(k, n), r * 1.3, c);
    for (let i = 0; i <= n; i++) for (let k = 0; k < 4; k++) this.seg(P(k, i), P((k + 1) % 4, i), r, c);
    for (let i = 0; i < n; i++) for (let k = 0; k < 4; k++) this.seg(P(k, i + (k + i) % 2), P((k + 1) % 4, i + 1 - (k + i) % 2), r, c);
    return this;
  }
  merge(other) { this.pos.push(...other.pos); this.nor.push(...other.nor); this.col.push(...other.col); return this; }
  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    g.computeBoundingSphere();
    return g;
  }
}

export function fromTris(list) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(list.flat(), 3));
  return g;
}

// ── Aides ────────────────────────────────────────────────────
const M = () => ({ body: new Geo(), win: new Geo(), neon: new Geo(), parts: [], emitters: [], height: 0.5, roofs: [] });

/** Style global : 'goudron' (parcelles d'asphalte à liseré orange) ou 'herbe' (bâtiments posés sur le terrain). */
export const STYLE = { plots: 'herbe', roads: 'goudron', houses: 'moderne', ruelles: 'hexagone' }; // ruelles : une clé de RUELLES (Liaisons.js) // houses : 'moderne' (par défaut : cinq variantes mêlées), une seule variante ('villa', 'cube', 'patio', 'duplex', 'pente') ou 'classique' (toit à deux pans) // roads : 'terre' pour les chemins des époques passées

/** Socle de parcelle : hexagone d'asphalte + liseré orange lumineux (rien en style « herbe »). */
function plot(m, r = 0.84) {
  m.usesPlot = true;
  if (STYLE.plots === 'herbe') return 0.035;
  m.body.hexp(r, 0.035, PAL.asph);
  m.neon.hexRing(r - 0.005, r - 0.055, 0.037, PAL.orange);
  m.body.hexRing(r - 0.09, r - 0.11, 0.036, 0xd8d2e0);
  return 0.035;
}

/** Rangée de fenêtres sur une face (z = +d/2) d'un bloc. */
function windows(m, w, h, d, y0, cols, rows, t = {}, both = true) {
  const ww = w / cols * 0.5, wh = h / rows * 0.45;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const x = -w / 2 + (c + 0.5) * w / cols, y = y0 + (r + 0.3) * h / rows;
    m.win.box(ww, wh, 0.012, 0xffe2a8, { ...t, x: (t.x || 0) + rot(x, d / 2, t.ry).x, y: (t.y || 0) + y, z: (t.z || 0) + rot(x, d / 2, t.ry).z, ry: t.ry || 0 });
    if (both) m.win.box(ww, wh, 0.012, 0xffe2a8, { ...t, x: (t.x || 0) + rot(x, -d / 2, t.ry).x, y: (t.y || 0) + y, z: (t.z || 0) + rot(x, -d / 2, t.ry).z, ry: t.ry || 0 });
  }
}
function rot(x, z, a = 0) { const c = Math.cos(a), s = Math.sin(a); return { x: x * c + z * s, z: -x * s + z * c }; }

// ── Ville ─────────────────────────────────────────────────────
/** Maison moderne, dans l'esprit des immeubles (volumes blancs, toits plats, bandeau de couleur, grandes baies) :
 *  'villa' la fusion du cube et du patio · 'duplex' maison de ville sur trois niveaux · 'cube' deux volumes décalés à toit-terrasse · 'pente' toit monopente sombre et bardage bois · 'patio' plain-pied en L, toit végétalisé, terrasse et bassin. */
const VARIANTES_MAISON = ['villa', 'villa', 'cube', 'patio', 'duplex', 'pente']; // tirées maison par maison (style « moderne »)
function houseModerne(m, x, z, ry, rng, y0, style) {
  const accent = rng.pick([PAL.orange, PAL.teal, PAL.roofP, PAL.yellow, PAL.blue]), wall = rng.pick([PAL.white, 0xeef0f4, 0xf2e8de]);
  const w = 0.2 + rng() * 0.07, d = 0.17 + rng() * 0.05, BOIS = 0xb07a4a, ACRO = 0xd4d0da, VITRE = 0xffe2a8;
  const B = (g, bw, bh, bd, c, lx, lz, yy) => { const r = rot(lx, lz, ry); g.box(bw, bh, bd, c, { x: x + r.x, y: y0 + yy, z: z + r.z, ry }); };
  const NOIR = 0x3d3a44;
  const Wn = (bw, bh, bd, c, lx, lz, yy) => { // une baie et son encadrement sombre (pas pour les verrières de toit)
    B(m.win, bw, bh, bd, c, lx, lz, yy); if (bh < 0.01) return;
    if (bd < bw) B(m.body, bw + 0.01, bh + 0.01, 0.006, NOIR, lx, lz - Math.sign(lz) * 0.003, yy - 0.005); else B(m.body, 0.006, bh + 0.01, bd + 0.01, NOIR, lx - Math.sign(lx) * 0.003, lz, yy - 0.005);
  };
  if (style === 'cube') {
    B(m.body, w, 0.11, d, wall, 0, 0, 0); B(m.body, w + 0.012, 0.012, d + 0.012, ACRO, 0, 0, 0.11);
    B(m.body, w * 0.68, 0.1, d * 0.92, wall, w * 0.2, 0.02, 0.122); B(m.body, w * 0.68 + 0.014, 0.012, d * 0.92 + 0.014, ACRO, w * 0.2, 0.02, 0.222); B(m.body, w * 0.68 + 0.008, 0.016, d * 0.92 + 0.008, accent, w * 0.2, 0.02, 0.2); // étage en porte-à-faux, bandeau de couleur
    Wn(w * 0.48, 0.07, 0.008, VITRE, w * 0.16, d / 2 + 0.002, 0.02); Wn(w * 0.5, 0.04, 0.008, VITRE, w * 0.2, d * 0.46 + 0.022, 0.16);
    Wn(w * 0.4, 0.04, 0.008, VITRE, w * 0.2, -d * 0.46 + 0.018, 0.16); Wn(0.008, 0.05, d * 0.4, VITRE, -w / 2 - 0.002, 0, 0.035);
    B(m.body, 0.036, 0.085, 0.008, accent, -w * 0.32, d / 2 + 0.003, 0);
    B(m.body, 0.06, 0.005, 0.03, ACRO, -w * 0.32, d / 2 + 0.016, 0.09); B(m.body, w * 0.3, 0.014, 0.014, 0x7a5a3a, w * 0.16, d / 2 + 0.01, 0.006); B(m.body, w * 0.28, 0.012, 0.01, 0xe2504a, w * 0.16, d / 2 + 0.01, 0.02); // auvent, jardinière fleurie
    for (const lz of [-0.2, 0.15]) B(m.body, 0.014, 0.006, 0.035, PAL.white, -w * 0.33, d * lz, 0.124);              // transats sur la terrasse
    B(m.body, 0.025, 0.02, 0.02, 0xc8ccd4, w / 2 + 0.012, -d * 0.3, 0.02);
    B(m.body, w + 0.006, 0.012, d + 0.006, 0xb8b2ba, 0, 0, 0); B(m.body, w * 0.4, 0.004, d * 0.5, PAL.panel, w * 0.2, 0.02, 0.236); B(m.body, w * 0.34, 0.1, 0.006, BOIS, -w * 0.3, d / 2 + 0.001, 0.005); // soubassement, panneaux solaires, bardage
    B(m.body, w * 0.3, 0.022, 0.004, 0xbfe0ea, -w * 0.34, d / 2 - 0.004, 0.122); B(m.body, 0.004, 0.022, d * 0.9, 0xbfe0ea, -w / 2 + 0.004, 0, 0.122); // garde-corps vitré de la terrasse
  } else if (style === 'villa') { // fusion : rez-de-chaussée en L avec aile en bois, terrasse et bassin (patio) + étage blanc en porte-à-faux à bandeau de couleur (cube)
    B(m.body, w * 1.1, 0.1, d * 0.6, wall, 0, -d * 0.25, 0); B(m.body, w * 1.1 + 0.014, 0.012, d * 0.6 + 0.014, ACRO, 0, -d * 0.25, 0.1);
    B(m.body, w * 0.4, 0.006, d * 0.5, 0x8fb63c, -w * 0.32, -d * 0.25, 0.112); Wn(w * 0.16, 0.004, d * 0.18, 0xcfeaf2, -w * 0.32, -d * 0.25, 0.118);      // toit végétalisé, verrière
    B(m.body, w * 0.62, 0.1, d * 0.7, wall, w * 0.22, -d * 0.17, 0.112); B(m.body, w * 0.62 + 0.008, 0.016, d * 0.7 + 0.008, accent, w * 0.22, -d * 0.17, 0.19); // étage en porte-à-faux, bandeau
    B(m.body, w * 0.62 + 0.014, 0.012, d * 0.7 + 0.014, ACRO, w * 0.22, -d * 0.17, 0.212);
    B(m.body, w * 0.42, 0.11, d * 0.7, BOIS, -w * 0.34, d * 0.22, 0); B(m.body, w * 0.42 + 0.012, 0.01, d * 0.7 + 0.012, ACRO, -w * 0.34, d * 0.22, 0.11);         // aile en bois, toit-terrasse
    B(m.body, w * 0.42, 0.02, 0.004, 0xbfe0ea, -w * 0.34, d * 0.57 - 0.004, 0.12); B(m.body, 0.034, 0.08, 0.008, accent, -w * 0.34, d * 0.57 + 0.003, 0);        // garde-corps vitré, porte
    Wn(w * 0.56, 0.065, 0.008, VITRE, w * 0.22, d * 0.05 + 0.002, 0.02); Wn(w * 0.5, 0.04, 0.008, VITRE, w * 0.22, d * 0.18 + 0.002, 0.145);
    Wn(w * 0.5, 0.04, 0.008, VITRE, 0.0, -d * 0.55 - 0.002, 0.04); Wn(0.008, 0.05, d * 0.4, VITRE, w * 0.53 + 0.002, -d * 0.17, 0.14);
    B(m.body, w * 0.62, 0.006, d * 0.48, 0xc9a070, w * 0.22, d * 0.3, 0); B(m.body, w * 0.3, 0.004, d * 0.2, 0x5fc8e8, w * 0.3, d * 0.36, 0.006);                  // terrasse en bois, bassin
    // Finitions : soubassement, encadrements et meneaux sombres, lames de terrasse, margelle, pergola, auvent, bardage, toiture équipée, haie
    B(m.body, w * 1.1 + 0.006, 0.012, d * 0.6 + 0.006, 0xb8b2ba, 0, -d * 0.25, 0); B(m.body, w * 0.42 + 0.006, 0.012, d * 0.7 + 0.006, 0x8a5a36, -w * 0.34, d * 0.22, 0);
    B(m.body, w * 0.56 + 0.01, 0.075, 0.006, NOIR, w * 0.22, d * 0.05 - 0.001, 0.015); B(m.body, w * 0.5 + 0.01, 0.05, 0.006, NOIR, w * 0.22, d * 0.18 - 0.001, 0.14);
    for (const k of [-1, 0, 1]) { B(m.body, 0.004, 0.065, 0.012, NOIR, w * (0.22 + k * 0.14), d * 0.05 + 0.002, 0.02); B(m.body, 0.004, 0.04, 0.012, NOIR, w * (0.22 + k * 0.125), d * 0.18 + 0.002, 0.145); }
    for (let k = 0; k < 5; k++) B(m.body, w * 0.62, 0.001, 0.003, 0xa9805a, w * 0.22, d * (0.1 + k * 0.1), 0.006);
    B(m.body, w * 0.3 + 0.012, 0.005, d * 0.2 + 0.012, 0xf2f0ea, w * 0.3, d * 0.36, 0.004);
    for (const lx of [-0.04, 0.5]) B(m.body, 0.008, 0.085, 0.008, BOIS, w * lx, d * 0.52, 0);
    B(m.body, w * 0.56, 0.008, 0.008, BOIS, w * 0.23, d * 0.52, 0.085); for (let k = 0; k < 5; k++) B(m.body, 0.006, 0.006, d * 0.48, BOIS, w * (-0.02 + k * 0.125), d * 0.29, 0.09);
    B(m.body, 0.055, 0.005, 0.03, ACRO, -w * 0.34, d * 0.57 + 0.014, 0.088); B(m.body, 0.05, 0.008, 0.022, 0xcfc8bc, -w * 0.34, d * 0.57 + 0.012, 0);
    for (const k of [-1.5, -0.5, 0.5, 1.5]) B(m.body, 0.004, 0.1, 0.004, 0x8a5a36, -w * 0.34 + k * w * 0.1, d * 0.57 + 0.001, 0.01);
    for (const lx of [0.1, 0.32]) B(m.body, w * 0.18, 0.004, d * 0.3, PAL.panel, w * lx, -d * 0.2, 0.226);
    B(m.body, 0.03, 0.02, 0.025, 0xc8ccd4, w * 0.45, -d * 0.42, 0.224); B(m.body, 0.012, 0.04, 0.012, NOIR, -w * 0.1, -d * 0.45, 0.112);
    B(m.body, w * 1.0, 0.025, 0.018, 0x5e9a3a, 0, -d * 0.6, 0); for (const lx of [-0.5, -0.18]) { const r = rot(w * lx, d * 0.62, ry); m.body.ball(0.02, 0x7fb23c, { x: x + r.x, y: y0 + 0.015, z: z + r.z }, 1); }
  } else if (style === 'duplex') { // maison de ville sur trois niveaux : socle blanc, étage en bois, attique en retrait, garage accolé
    B(m.body, w * 0.7, 0.1, d * 0.9, wall, 0, 0, 0); B(m.body, w * 0.7 + 0.006, 0.012, d * 0.9 + 0.006, 0xb8b2ba, 0, 0, 0);
    B(m.body, w * 0.7 + 0.01, 0.085, d * 0.9 + 0.01, BOIS, 0, 0, 0.1);
    B(m.body, w * 0.6, 0.075, d * 0.65, wall, -w * 0.04, -d * 0.1, 0.185); B(m.body, w * 0.6 + 0.008, 0.014, d * 0.65 + 0.008, accent, -w * 0.04, -d * 0.1, 0.246); B(m.body, w * 0.6 + 0.014, 0.01, d * 0.65 + 0.014, ACRO, -w * 0.04, -d * 0.1, 0.26);
    B(m.body, w * 0.3, 0.004, d * 0.35, PAL.panel, -w * 0.04, -d * 0.1, 0.27);
    B(m.body, w * 0.7, 0.02, 0.004, 0xbfe0ea, 0, d * 0.45 - 0.004, 0.185);                         // garde-corps de l'attique
    B(m.body, w * 0.4, 0.075, d * 0.7, 0xe4e0e8, w * 0.53, -d * 0.08, 0); B(m.body, w * 0.4 + 0.01, 0.01, d * 0.7 + 0.01, ACRO, w * 0.53, -d * 0.08, 0.075); B(m.body, w * 0.3, 0.055, 0.006, accent, w * 0.53, d * 0.27 + 0.003, 0); // garage
    Wn(w * 0.2, 0.15, 0.008, VITRE, -w * 0.15, d * 0.45 + 0.007, 0.02); Wn(w * 0.26, 0.045, 0.008, VITRE, w * 0.16, d * 0.45 + 0.007, 0.12); Wn(w * 0.4, 0.04, 0.008, VITRE, -w * 0.04, d * 0.225 + 0.002, 0.2);
    Wn(0.008, 0.05, d * 0.4, VITRE, -w * 0.35 - 0.007, 0, 0.12); Wn(w * 0.4, 0.04, 0.008, VITRE, 0, -d * 0.45 - 0.007, 0.13);
    B(m.body, 0.034, 0.08, 0.008, NOIR, w * 0.18, d * 0.45 + 0.003, 0);
    B(m.body, 0.06, 0.005, 0.03, ACRO, w * 0.18, d * 0.45 + 0.018, 0.088); B(m.body, 0.05, 0.008, 0.022, 0xcfc8bc, w * 0.18, d * 0.45 + 0.014, 0);          // auvent, marche
    for (const k of [-2, -1, 0, 1, 2]) B(m.body, 0.004, 0.085, 0.004, 0x8a5a36, w * 0.13 * k, d * 0.45 + 0.006, 0.1);                                  // lattes du bardage
    B(m.body, w * 0.34, 0.006, d * 0.6, 0x8fb63c, w * 0.53, -d * 0.08, 0.085); for (const lx of [-0.25, 0.0, 0.25]) B(m.body, 0.02, 0.016, 0.014, 0x6c9c3a, w * lx, d * 0.4, 0.185); // toit du garage planté, bacs de l'attique
  } else if (style === 'pente') {
    const H = 0.12, r = d * 0.3, p = rot(0, 0, ry);
    B(m.body, w, H, d, wall, 0, 0, 0);
    m.body.add(fromTris([[-w / 2, 0, -d / 2], [-w / 2, r, d / 2], [w / 2, r, d / 2], [-w / 2, 0, -d / 2], [w / 2, r, d / 2], [w / 2, 0, -d / 2], [-w / 2, 0, d / 2], [w / 2, 0, d / 2], [w / 2, r, d / 2], [-w / 2, 0, d / 2], [w / 2, r, d / 2], [-w / 2, r, d / 2],
      [-w / 2, 0, -d / 2], [-w / 2, 0, d / 2], [-w / 2, r, d / 2], [w / 2, 0, -d / 2], [w / 2, r, d / 2], [w / 2, 0, d / 2]]), wall, { x: x + p.x, y: y0 + H, z: z + p.z, ry });
    m.body.add(new THREE.BoxGeometry(w + 0.03, 0.012, Math.hypot(d, r) + 0.035), 0x6e6a7a, { x: x + p.x, y: y0 + H + r / 2 + 0.009, z: z + p.z, q: new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.atan2(r, d), ry, 0, 'YXZ')) }); // toit monopente
    B(m.body, w + 0.044, 0.01, 0.012, accent, 0, d / 2 + 0.024, H + r - 0.002);                       // rive de couleur
    Wn(w * 0.8, r * 0.62, 0.008, VITRE, 0, d / 2 + 0.002, H + r * 0.18); Wn(w * 0.42, 0.065, 0.008, VITRE, w * 0.2, d / 2 + 0.002, 0.025);
    B(m.body, w * 0.34, H, 0.007, BOIS, -w * 0.3, d / 2 + 0.002, 0); B(m.body, 0.034, 0.08, 0.008, 0x3d3a44, -w * 0.3, d / 2 + 0.006, 0);     // bardage bois, porte
    Wn(0.008, 0.05, d * 0.4, VITRE, w / 2 + 0.002, 0, 0.04); Wn(w * 0.4, 0.04, 0.008, VITRE, 0, -d / 2 - 0.002, 0.05);
    B(m.body, w + 0.006, 0.012, d + 0.006, 0xb8b2ba, 0, 0, 0); B(m.body, 0.006, H, 0.006, 0xb8bcc6, w / 2 + 0.003, -d / 2 + 0.01, 0); B(m.body, 0.014, 0.05, 0.014, NOIR, w * 0.3, -d * 0.2, H + 0.02); // soubassement, descente d'eau, conduit
    B(m.body, w * 0.6, 0.006, d * 0.3, 0xc9a070, 0, d / 2 + d * 0.17, 0); for (const lx of [-0.12, 0.12]) B(m.body, 0.016, 0.014, 0.016, PAL.white, w * lx, d / 2 + d * 0.2, 0.006); // terrasse, fauteuils
  } else {
    B(m.body, w * 1.1, 0.1, d * 0.6, wall, 0, -d * 0.25, 0); B(m.body, w * 1.1 + 0.014, 0.012, d * 0.6 + 0.014, ACRO, 0, -d * 0.25, 0.1); B(m.body, w * 1.1 + 0.006, 0.012, d * 0.6 + 0.006, 0xb8b2ba, 0, -d * 0.25, 0);
    for (const lx of [0.0, 0.5]) B(m.body, 0.008, 0.08, 0.008, BOIS, w * lx, d * 0.52, 0); B(m.body, w * 0.56, 0.008, 0.008, BOIS, w * 0.25, d * 0.52, 0.08); // pergola
    for (let k = 0; k < 5; k++) { B(m.body, 0.006, 0.006, d * 0.48, BOIS, w * (0.0 + k * 0.125), d * 0.3, 0.086); B(m.body, w * 0.62, 0.001, 0.003, 0xa9805a, w * 0.22, d * (0.12 + k * 0.09), 0.006); }
    B(m.body, w * 0.3 + 0.012, 0.005, d * 0.22 + 0.012, 0xf2f0ea, w * 0.3, d * 0.36, 0.004); B(m.body, 0.014, 0.006, 0.035, PAL.white, w * 0.05, d * 0.36, 0.008); B(m.body, 0.012, 0.04, 0.012, NOIR, w * 0.4, -d * 0.45, 0.112); // margelle, transat, conduit
    B(m.body, w * 1.0, 0.006, d * 0.5, 0x8fb63c, 0, -d * 0.25, 0.112); Wn(w * 0.2, 0.004, d * 0.2, 0xcfeaf2, w * 0.25, -d * 0.25, 0.118);    // toit végétalisé, verrière
    B(m.body, w * 0.45, 0.115, d * 0.75, BOIS, -w * 0.33, d * 0.2, 0); B(m.body, w * 0.45 + 0.014, 0.012, d * 0.75 + 0.014, accent, -w * 0.33, d * 0.2, 0.115); // aile en bois
    Wn(w * 0.56, 0.065, 0.008, VITRE, w * 0.2, d * 0.05 + 0.002, 0.02); Wn(0.008, 0.06, d * 0.45, VITRE, -w * 0.105 + 0.002, d * 0.28, 0.025);
    Wn(w * 0.5, 0.04, 0.008, VITRE, 0, -d * 0.55 - 0.002, 0.04);
    B(m.body, w * 0.62, 0.006, d * 0.5, 0xc9a070, w * 0.22, d * 0.31, 0); B(m.body, w * 0.3, 0.004, d * 0.22, 0x5fc8e8, w * 0.3, d * 0.36, 0.006);  // terrasse en bois, bassin
  }
  // Abords : applique d'entrée allumée la nuit, haie basse sur un côté, parasol une fois sur deux
  B(m.win, 0.012, 0.012, 0.006, 0xffe2a8, -w * 0.5, d * 0.62, 0.07); B(m.body, 0.004, 0.07, 0.004, NOIR, -w * 0.5, d * 0.62, 0);
  B(m.body, 0.018, 0.022, d * 0.9, 0x5e9a3a, -w * 0.72, 0, 0);
  if (rng() < 0.5) { const r = rot(w * 0.62, d * 0.5, ry); m.body.cyl(0.003, 0.003, 0.06, 4, NOIR, { x: x + r.x, y: y0, z: z + r.z }); m.body.cone(0.035, 0.016, 6, accent, { x: x + r.x, y: y0 + 0.055, z: z + r.z }); }
}

function house(m, x, z, ry, rng, y0 = 0) {
  if (STYLE.houses !== 'classique') return houseModerne(m, x, z, ry, rng, y0, STYLE.houses === 'moderne' || STYLE.houses === 'mixte' ? rng.pick(VARIANTES_MAISON) : STYLE.houses);
  const w = 0.2 + rng() * 0.08, d = 0.18 + rng() * 0.06, h = 0.14 + rng() * 0.1;
  const roofC = rng.pick([PAL.roofR, PAL.roofR, PAL.roofP, PAL.roofV, PAL.roofB]);
  const wall = rng.pick([PAL.white, PAL.white, PAL.offw, 0xf3e3d0, 0xe8eef6]);
  const P = (lx, lz) => { const r = rot(lx, lz, ry); return { x: x + r.x, z: z + r.z }; };
  m.body.box(w, h, d, wall, { x, y: y0, z, ry });
  m.body.box(w + 0.012, 0.012, d + 0.012, 0xd8d0c4, { x, y: y0, z, ry });           // soubassement
  m.body.roof(w + 0.03, d + 0.04, 0.1, roofC, { x, y: y0 + h, z, ry });
  // Porte + perron
  const dp = P(-w * 0.22, d / 2 + 0.004); m.body.box(0.045, Math.min(0.1, h * 0.62), 0.01, 0x7a4a2e, { x: dp.x, y: y0, z: dp.z, ry });
  const st = P(-w * 0.22, d / 2 + 0.02); m.body.box(0.06, 0.012, 0.03, 0xcfc8bc, { x: st.x, y: y0, z: st.z, ry });
  // Fenêtres : façade, arrière et pignons (avec appuis)
  const wf = P(w * 0.18, d / 2 + 0.002); m.win.box(w * 0.3, h * 0.3, 0.01, 0xffd890, { x: wf.x, y: y0 + h * 0.38, z: wf.z, ry });
  m.body.box(w * 0.34, 0.01, 0.018, PAL.white, { x: wf.x, y: y0 + h * 0.36, z: wf.z, ry });
  const wb = P(0, -d / 2 - 0.002); m.win.box(w * 0.42, h * 0.3, 0.01, 0xffd890, { x: wb.x, y: y0 + h * 0.38, z: wb.z, ry });
  for (const sx of [-1, 1]) { const ws = P(sx * (w / 2 + 0.002), 0); m.win.box(0.01, h * 0.28, d * 0.3, 0xffd890, { x: ws.x, y: y0 + h * 0.4, z: ws.z, ry }); }
  // Cheminée
  if (rng() < 0.7) { const ch = P(w * 0.28, -d * 0.12); m.body.box(0.032, 0.11, 0.032, 0xa0583e, { x: ch.x, y: y0 + h + 0.03, z: ch.z, ry }); m.body.box(0.04, 0.012, 0.04, 0x6a3a2a, { x: ch.x, y: y0 + h + 0.14, z: ch.z, ry }); }
}

/** Un immeuble, parmi cinq variantes : 0 barre blanche à bandeaux et balcons · 1 gradins à terrasses plantées · 2 tour vitrée à dalles blanches ·
 *  3 terre cuite à loggias et pergola · 4 plots jumeaux sur socle, reliés par une passerelle. Chaque toit est noté dans m.roofs. */
function immeuble(m, x, z, ry, rng, y, kind, hk = 1) {
  const w = 0.28, d = 0.26, h = (0.45 + rng() * 0.45) * hk, floors = Math.round(h * 9), ACRO = 0xd4d0da, VERRE = 0xbfe0ea;
  const accent = rng.pick([PAL.orange, PAL.teal, PAL.roofP, PAL.yellow, PAL.blue]), blanc = rng.pick([PAL.white, 0xeef0f4, 0xf2e8de]);
  const B = (g, bw, bh, bd, c, lx, lz, yy) => { const r = rot(lx, lz, ry); g.box(bw, bh, bd, c, { x: x + r.x, y: y + yy, z: z + r.z, ry }); };
  const toit = (lx, lz, yy, tw, td, small) => { const r = rot(lx, lz, ry); m.roofs.push({ x: x + r.x, y: y + yy, z: z + r.z, w: tw, d: td, ry, small }); };
  const fen = (lx, lz, yy, fw, fh, fd, cols, rows) => { const r = rot(lx, lz, ry); windows(m, fw, fh, fd, y + yy, cols, rows, { x: x + r.x, z: z + r.z, ry }); };
  if (kind === 1) {                                                                           // gradins
    const hh = h / 3;
    for (let i = 0; i < 3; i++) {
      const di = d * (1 - i * 0.22), zo = -(d - di) / 2;
      B(m.body, w, hh, di, blanc, 0, zo, i * hh); B(m.body, w + 0.012, 0.012, di + 0.012, i === 2 ? accent : ACRO, 0, zo, (i + 1) * hh - 0.012);
      if (i) { const f = d * (0.5 - 0.22 * i); B(m.body, w * 0.9, 0.008, d * 0.16, 0x8fb63c, 0, f + d * 0.11, i * hh); B(m.body, w, 0.02, 0.004, VERRE, 0, f + d * 0.22 - 0.004, i * hh); } // terrasse plantée, garde-corps
      fen(0, zo, i * hh, w, hh, di, 3, Math.max(1, Math.round(floors / 3)));
    }
    for (let i = 1; i < 3; i++) for (const lx of [-0.3, 0, 0.3]) { const r = rot(w * lx, d * (0.61 - 0.22 * i), ry); m.body.ball(0.016, lx ? 0x6c9c3a : 0xe2504a, { x: x + r.x, y: y + i * hh + 0.014, z: z + r.z }, 1); } // arbustes des terrasses
    B(m.win, w * 0.3, 0.06, 0.008, 0xcfeaf2, 0, d / 2 + 0.003, 0); B(m.body, w * 0.4, 0.008, 0.05, accent, 0, d / 2 + 0.025, 0.07);
    toit(0, -d * 0.22, h, w, d * 0.56);
  } else if (kind === 2) {                                                                    // tour vitrée
    B(m.body, w, h, d, 0xbcd8ea, 0, 0, 0);
    for (let f = 1; f <= floors; f++) B(m.body, w + 0.016, 0.008, d + 0.016, PAL.white, 0, 0, f * h / floors - 0.008);
    for (const [cx, cz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) B(m.body, 0.014, h, 0.014, PAL.white, cx * w / 2, cz * d / 2, 0);
    for (let f = 0; f < floors; f++) B(m.win, w + 0.004, 0.028, d + 0.004, 0xfff0c8, 0, 0, (f + 0.35) * h / floors);
    B(m.body, w * 0.8, 0.006, d * 0.8, 0x8fb63c, 0, 0, h); B(m.body, w * 0.5, 0.008, 0.07, accent, 0, d / 2 + 0.035, 0.075);                 // toit végétalisé, auvent
    B(m.neon, w * 0.34, 0.022, 0.006, accent, 0, d / 2 + 0.011, h - 0.045); B(m.body, 0.012, h + 0.03, 0.03, accent, w / 2 + 0.006, d * 0.3, 0);            // enseigne lumineuse, lame de couleur
    B(m.win, w * 0.5, 0.06, 0.008, 0xcfeaf2, 0, d / 2 + 0.003, 0);
    toit(0, 0, h + 0.006, w * 0.7, d * 0.7, true);
  } else if (kind === 3) {                                                                    // terre cuite à loggias
    const brique = rng.pick([0xd9a27a, 0xcf9470, 0xe0b088]);
    B(m.body, w, h, d, brique, 0, 0, 0); B(m.body, w + 0.01, 0.07, d + 0.01, PAL.white, 0, 0, 0); B(m.body, w + 0.012, 0.02, d + 0.012, PAL.white, 0, 0, h);
    for (let f = 1; f < floors; f++) for (const sz of [-1, 1]) {                              // loggias : creux sombre, dalle blanche, garde-corps
      B(m.body, w * 0.34, h / floors * 0.8, 0.006, 0x3d3a44, -w * 0.22 * sz, sz * (d / 2 + 0.002), f * h / floors);
      B(m.body, w * 0.38, 0.008, 0.03, PAL.white, -w * 0.22 * sz, sz * (d / 2 + 0.015), f * h / floors); B(m.body, w * 0.38, 0.02, 0.004, accent, -w * 0.22 * sz, sz * (d / 2 + 0.03), f * h / floors + 0.008);
    }
    for (const lx of [-0.4, 0.4]) for (const lz of [-0.35, 0.35]) B(m.body, 0.008, 0.06, 0.008, 0xb07a4a, w * lx, d * lz, h + 0.02);      // pergola du toit
    for (let k = 0; k < 5; k++) B(m.body, 0.006, 0.006, d * 0.8, 0xb07a4a, w * (-0.4 + k * 0.2), 0, h + 0.08);
    fen(w * 0.2, 0, 0, w * 0.5, h, d, 2, floors);
    for (let f = 1; f < floors; f += 2) for (const sz of [-1, 1]) B(m.body, w * 0.3, 0.01, 0.008, f % 4 === 1 ? 0xe2504a : 0x6c9c3a, -w * 0.22 * sz, sz * (d / 2 + 0.034), f * h / floors + 0.028); // jardinières des loggias
    B(m.win, w * 0.24, 0.055, 0.008, 0xcfeaf2, w * 0.2, d / 2 + 0.008, 0); B(m.body, 0.006, h, 0.006, 0xb8bcc6, -w / 2 - 0.003, -d / 2 + 0.02, 0);
    toit(0, 0, h + 0.02, w, d);
  } else if (kind === 4) {                                                                    // plots jumeaux
    B(m.body, w * 1.06, 0.09, d * 1.06, ACRO, 0, 0, 0); B(m.body, w * 1.06 + 0.008, 0.014, d * 1.06 + 0.008, accent, 0, 0, 0.076);
    [[-0.29, h, blanc], [0.29, h * 0.72, 0xeef0f4]].forEach(([lx, th, c]) => {
      const tw = w * 0.42, fl = Math.round(th * 9);
      B(m.body, tw, th - 0.09, d * 0.9, c, w * lx, 0, 0.09); B(m.body, tw + 0.012, 0.02, d * 0.9 + 0.012, ACRO, w * lx, 0, th);
      for (let f = 2; f < fl; f += 2) B(m.body, tw + 0.016, 0.01, d * 0.9 + 0.016, accent, w * lx, 0, f * th / fl);
      fen(w * lx, 0, 0.09, tw, th - 0.09, d * 0.9, 2, Math.max(1, fl - 1)); toit(w * lx, 0, th + 0.02, tw, d * 0.9, true);
    });
    B(m.win, w * 0.9, 0.045, 0.008, 0xcfeaf2, 0, d * 0.53 + 0.003, 0.015); for (const k of [-1, 0, 1]) B(m.body, w * 0.22, 0.006, 0.03, k ? accent : PAL.white, w * 0.3 * k, d * 0.53 + 0.018, 0.066); // vitrines et stores du socle
    B(m.body, w * 0.2, 0.03, d * 0.4, VERRE, 0, 0, h * 0.45); B(m.win, w * 0.2 + 0.002, 0.014, d * 0.4 + 0.004, 0xfff0c8, 0, 0, h * 0.45 + 0.008); // passerelle vitrée
  } else {                                                                                    // barre blanche à bandeaux
    B(m.body, w, h, d, blanc, 0, 0, 0);
    for (let k = 1; k < 4; k++) B(m.body, w + 0.02, 0.018, d + 0.02, accent, 0, 0, h * k / 4);
    B(m.body, w + 0.012, 0.025, d + 0.012, ACRO, 0, 0, h);
    for (let f = 1; f < floors; f += 2) for (const sz of [-1, 1]) { B(m.body, w * 0.78, 0.01, 0.036, 0xe6e2ea, 0, sz * (d / 2 + 0.018), f * h / floors); B(m.body, w * 0.78, 0.022, 0.004, accent, 0, sz * (d / 2 + 0.035), f * h / floors + 0.01); } // balcons
    B(m.body, w * 0.4, 0.008, 0.06, accent, 0, d / 2 + 0.03, 0.07);                           // auvent
    toit(0, 0, h + 0.025, w, d); fen(0, 0, 0, w, h, d, 3, floors);
    B(m.body, w + 0.006, 0.02, d + 0.006, 0xb8b2ba, 0, 0, 0); B(m.body, 0.006, h, 0.006, 0xb8bcc6, -w / 2 - 0.003, -d / 2 + 0.02, 0);                        // soubassement, descente d'eau
    for (let f = 2; f < floors; f += 3) B(m.body, 0.02, 0.015, 0.03, 0xc8ccd4, w / 2 + 0.01, (f % 2 ? 1 : -1) * d * 0.25, f * h / floors);               // climatiseurs en façade
  }
}

/** Une tour de bureaux (MODELS.tours) en (x, z), posée à la hauteur y ; son toit est noté dans m.roofs. */
function tour(m, x, z, y, rng, w = 0.26 + rng() * 0.08, h = 1.1 + rng() * 1.0) {
  const glassy = rng() < 0.5;
  m.body.box(w, h, w, glassy ? 0xcfe3ee : PAL.white, { x, y, z });
  for (const [cx, cz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) m.body.box(0.014, h, 0.014, glassy ? 0xeef4f8 : 0xd6dae2, { x: x + cx * w / 2, y, z: z + cz * w / 2 });
  m.body.box(w + 0.02, 0.04, w + 0.02, 0xe4e8ee, { x, y: y + 0.06, z });
  m.body.box(w * 0.75, h * 0.18, w * 0.75, glassy ? 0xb7d3e2 : 0xe9e9ee, { x, y: y + h, z });
  m.body.box(w * 0.8, 0.02, w * 0.8, 0xd0d4dc, { x, y: y + h * 1.18, z });
  m.roofs.push({ x, y: y + h * 1.18 + 0.02, z, w: w * 0.8, d: w * 0.8, ry: 0, small: true });
  const k = Math.min(1, w / 0.3); // antenne et feu à l'échelle des tours réduites (quartiers)
  m.body.cyl(0.006 * k, 0.01 * k, 0.25 * k, 4, PAL.grey, { x, y: y + h * 1.18, z });
  m.neon.box(0.03 * k, 0.03 * k, 0.03 * k, 0xff3b3b, { x, y: y + h * 1.18 + 0.25 * k, z });
  for (let k = 0; k < Math.round(h * 7); k++) {
    m.win.box(w + 0.006, 0.035, w + 0.006, 0xfff0c8, { x, y: y + 0.08 + k * (h - 0.1) / Math.round(h * 7), z });
  }
}

/** Un gratte-ciel (MODELS.gratteciel) de côté w et de hauteur h0 (± 15 %) en (x, z). */
function gratte(m, x, z, y, w, h0, rng) {
  const h = h0 * (0.85 + rng() * 0.3), glass = rng() < 0.55;
  const base = glass ? rng.pick([0xbcd8ea, 0xcfe3ee, 0xa9c8e0]) : rng.pick([PAL.white, 0xeceef2]);
  m.body.box(w, h, w, base, { x, y, z });
  if (rng() < 0.6) { m.body.box(w * 0.7, h * 0.15, w * 0.7, base, { x, y: y + h, z }); m.roofs.push({ x, y: y + h * 1.15, z, w: w * 0.7, d: w * 0.7, ry: 0, small: true }); }
  else m.roofs.push({ x, y: y + h, z, w, d: w, ry: 0, small: true });
  for (const [cx, cz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) m.body.box(0.012, h, 0.012, 0xe8eef4, { x: x + cx * w / 2, y, z: z + cz * w / 2 });
  const nb = Math.round(h * 8);
  for (let k = 0; k < nb; k++) m.win.box(w + 0.006, 0.03, w + 0.006, 0xfff0c8, { x, y: y + 0.06 + k * (h - 0.08) / nb, z });
  if (h > 2) { m.body.cyl(0.006, 0.01, 0.35, 4, PAL.grey, { x, y: y + h * 1.15, z }); m.neon.box(0.03, 0.03, 0.03, 0xff3b3b, { x, y: y + h * 1.15 + 0.35, z }); }
}

/** Les modèles du catalogue : (rng, variante) → modèle. Le noyau n'y met que le pylône des lignes électriques ; chaque époque
 *  chargée y inscrit les siens (epoques/batiments_modernes.js, epoques/antiquite.js, epoques/revolution.js…). */
export const MODELS = {
  pylone() {
    const m = M();
    const h = 1.15, c = 0x3a3438;
    for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) m.body.box(0.018, h, 0.018, c, { x: x * 0.07, z: z * 0.07, rx: -z * 0.055, rz: x * 0.055 });
    for (let k = 1; k < 5; k++) m.body.box(0.12 - k * 0.018, 0.012, 0.12 - k * 0.018, c, { y: k * h / 5 });
    m.body.box(0.5, 0.02, 0.025, c, { y: h * 0.82 }); m.body.box(0.36, 0.02, 0.025, c, { y: h * 0.98 });
    m.body.cone(0.02, 0.1, 4, c, { y: h });
    m.height = h; return m;
  },
};
const DETAIL_PYLONE = { pylone(m, rng, wood) {
    // Pylône en treillis : 4 montants, ceintures, croisillons, consoles et isolateurs
    const H = 1.15, c = m.wood ? 0x7a5234 : 0x3a3438, b = 0.11, t = 0.035;
    m.body = new Geo();
    const leg = (k, f) => { const sx = k === 0 || k === 3 ? -1 : 1, sz = k < 2 ? -1 : 1; const w = b + (t - b) * f; return [sx * w, H * f, sz * w]; };
    const lv = [0, 0.22, 0.42, 0.6, 0.76, 0.9, 1];
    for (let k = 0; k < 4; k++) m.body.seg(leg(k, 0), leg(k, 1), 0.009, c);
    for (let i = 0; i < lv.length; i++) for (let k = 0; k < 4; k++) m.body.seg(leg(k, lv[i]), leg((k + 1) % 4, lv[i]), 0.004, c);
    for (let i = 0; i < lv.length - 1; i++) for (let k = 0; k < 4; k++) { m.body.seg(leg(k, lv[i]), leg((k + 1) % 4, lv[i + 1]), 0.003, c); m.body.seg(leg((k + 1) % 4, lv[i]), leg(k, lv[i + 1]), 0.003, c); }
    for (const [yy, L] of [[H * 0.82, 0.25], [H * 0.98, 0.18]]) {
      m.body.truss([-L, yy, 0], [L, yy, 0], 0.03, c, 0.003);
      for (const sx of [-1, 1]) { m.body.cyl(0.008, 0.008, 0.06, 6, 0xd8dce4, { x: sx * L * 0.92, y: yy - 0.06, z: 0 }); }
    }
    m.body.cone(0.02, 0.1, 4, c, { y: H });
    if (!m.wood) m.neon.box(0.03, 0.03, 0.03, 0xff3b3b, { y: H + 0.1 });
  } }.pylone;
{ const base = MODELS.pylone; MODELS.pylone = (rng = makeRng('pylone')) => { const m = base(rng); DETAIL_PYLONE(m, rng); return m; }; }

// ─────────────────────────────────────────────────────────────
//  Détails : équipements de toit, mobilier de parcelle, treillis, tuyaux, clôtures…
//  Ajoutés après chaque modèle (DETAILS[type]) sans toucher à sa silhouette.
// ─────────────────────────────────────────────────────────────
const METAL = 0x8e929c, DARKM = 0x3d3a44, WOOD = 0x9a6a42, LIGHT = 0xfff0c0;

/** Lampadaire : mât + tête lumineuse (s'allume la nuit). */
function lamp(m, x, z, y = 0, h = 0.22) {
  m.body.cyl(0.006, 0.009, h, 4, 0xe8e4ec, { x, y, z });
  m.body.box(0.05, 0.01, 0.016, 0xe8e4ec, { x: x + 0.02, y: y + h, z });
  m.win.box(0.03, 0.008, 0.014, LIGHT, { x: x + 0.035, y: y + h - 0.008, z });
}
function crate(m, x, z, y, s = 1, ry = 0) { m.body.box(0.05 * s, 0.045 * s, 0.05 * s, WOOD, { x, y, z, ry }); m.body.box(0.052 * s, 0.006, 0.052 * s, 0x7a5232, { x, y: y + 0.022 * s, z, ry }); }
function barrels(m, x, z, y, rng) { for (let k = 0; k < 3; k++) m.body.cyl(0.016, 0.016, 0.045, 6, rng.pick([0x3a6fd8, 0xd8433a, 0xf2b033, 0x6f9a4a]), { x: x + (k % 2) * 0.034, y, z: z + (k > 1 ? 0.03 : 0) }); }
function car(m, x, z, y, ry, rng) {
  const c = rng.pick([0xe0503a, 0x3a6fd8, 0xf2f0ea, 0xf2b033, 0x3fa86b, 0x2f2b36]);
  m.body.box(0.06, 0.022, 0.11, c, { x, y: y + 0.008, z, ry });
  m.body.box(0.054, 0.02, 0.055, 0x2f3446, { x, y: y + 0.03, z, ry });
}
function treeS(m, x, z, y, rng) { m.body.cyl(0.006, 0.009, 0.06, 4, 0x7a5236, { x, y, z }); const [c, f] = feuillage(rng.pick([0x7fb23c, 0xa4c23f, 0x6c9c3a, 0xc4cc48]), x, z); m.body.ball(0.045 * f, c, { x, y: y + 0.09, z }, 1); m.body.ball(0.03 * f, c, { x: x + 0.025, y: y + 0.075, z: z + 0.015 }, 1); } // arbre de parcelle : rond, aux teintes des arbres du décor
function hedge(m, x0, z0, x1, z1, y) { const L = Math.hypot(x1 - x0, z1 - z0); m.body.box(L, 0.04, 0.035, 0x5e9a3a, { x: (x0 + x1) / 2, y, z: (z0 + z1) / 2, ry: -Math.atan2(z1 - z0, x1 - x0) }); }
/** Équipements de toit : climatiseurs, ventilations, réservoir, antenne, panneaux. */
function roofProps(m, rf, rng) {
  const R = (lx, lz) => { const r = rot(lx, lz, rf.ry); return [rf.x + r.x, rf.z + r.z]; };
  const n = rf.small ? 2 : 3;
  for (let k = 0; k < n; k++) {
    const [x, z] = R((rng() - 0.5) * rf.w * 0.6, (rng() - 0.5) * rf.d * 0.6);
    const t = rng();
    if (t < 0.45) { m.body.box(0.05, 0.03, 0.04, 0xc8ccd4, { x, y: rf.y, z, ry: rf.ry }); m.body.cyl(0.014, 0.014, 0.004, 8, DARKM, { x, y: rf.y + 0.03, z }); }
    else if (t < 0.7) { m.body.cyl(0.008, 0.008, 0.05, 5, METAL, { x, y: rf.y, z }); m.body.cyl(0.014, 0.008, 0.012, 5, METAL, { x, y: rf.y + 0.05, z }); }
    else if (t < 0.85 && !rf.small) { for (const [lx, lz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) m.body.box(0.004, 0.04, 0.004, DARKM, { x: x + lx * 0.018, y: rf.y, z: z + lz * 0.018 }); m.body.cyl(0.026, 0.026, 0.05, 8, 0x9a7a5a, { x, y: rf.y + 0.04, z }); }
    else m.body.box(0.07, 0.006, 0.05, PAL.panel, { x, y: rf.y + 0.012, z, ry: rf.ry, rx: 0.3 });
  }
  if (rng() < 0.5) { const [x, z] = R(rf.w * 0.3, -rf.d * 0.3); m.body.cyl(0.003, 0.004, 0.12, 3, METAL, { x, y: rf.y, z }); }
}
/** Rambarde circulaire (poteaux + main courante). */
function railing(g, x, y, z, r, c, n = 14, h = 0.035) {
  const pts = [];
  for (let k = 0; k <= n; k++) { const a = k / n * Math.PI * 2; pts.push([x + Math.cos(a) * r, y + h, z + Math.sin(a) * r]); }
  for (let k = 0; k < n; k++) { g.seg(pts[k], pts[k + 1], 0.003, c); g.seg([pts[k][0], y, pts[k][2]], pts[k], 0.0025, c); }
}
/** Échelle verticale contre une paroi. */
function ladder(g, x, z, y0, y1, ry, c = METAL) {
  const o = rot(0.012, 0, ry);
  g.seg([x - o.x, y0, z - o.z], [x - o.x, y1, z - o.z], 0.0025, c); g.seg([x + o.x, y0, z + o.z], [x + o.x, y1, z + o.z], 0.0025, c);
  for (let y = y0 + 0.03; y < y1; y += 0.035) g.seg([x - o.x, y, z - o.z], [x + o.x, y, z + o.z], 0.0018, c);
}
/** Clôture le long des bords de l'hexagone (avec une ouverture). */
function fenceHex(g, r, y, c = 0xe8e2d6, gap = 0, h = 0.045) {
  for (let i = 0; i < 6; i++) {
    if (i === gap) continue;
    const a0 = Math.PI / 3 * i - Math.PI / 6, a1 = a0 + Math.PI / 3;
    const A = [Math.cos(a0) * r, y, Math.sin(a0) * r], B = [Math.cos(a1) * r, y, Math.sin(a1) * r];
    g.seg([A[0], y + h, A[2]], [B[0], y + h, B[2]], 0.003, c); g.seg([A[0], y + h * 0.5, A[2]], [B[0], y + h * 0.5, B[2]], 0.0025, c);
    for (let k = 0; k <= 4; k++) { const t = k / 4; g.seg([A[0] + (B[0] - A[0]) * t, y, A[2] + (B[2] - A[2]) * t], [A[0] + (B[0] - A[0]) * t, y + h + 0.006, A[2] + (B[2] - A[2]) * t], 0.004, c); }
  }
}
/** Marquage de parking : lignes blanches. */
function parking(m, x, z, y, ry, n = 3) { for (let k = 0; k <= n; k++) { const o = rot((k - n / 2) * 0.08, 0, ry); m.body.box(0.006, 0.002, 0.1, 0xf0ece4, { x: x + o.x, y: y + 0.001, z: z + o.z, ry }); } }


// ─────────────────────────────────────────────────────────────
//  Seconde couche de détails (PLUS[type]), après DETAILS : mobilier, éclairage, équipements, dans le style de chaque bâtiment.
// ─────────────────────────────────────────────────────────────
function bench(m, x, z, y, ry = 0) { m.body.box(0.07, 0.006, 0.022, WOOD, { x, y: y + 0.02, z, ry }); m.body.box(0.06, 0.02, 0.004, DARKM, { x, y, z, ry }); const o = rot(0, -0.011, ry); m.body.box(0.07, 0.02, 0.004, WOOD, { x: x + o.x, y: y + 0.026, z: z + o.z, ry }); }
function planter(m, x, z, y, rng) { m.body.box(0.075, 0.025, 0.04, 0xd8d2c8, { x, y, z }); m.body.ball(0.024, 0x7fb23c, { x: x - 0.018, y: y + 0.03, z }, 1); m.body.ball(0.02, rng.pick([0xe2504a, 0xf2c94c, 0xb57ae0]), { x: x + 0.018, y: y + 0.03, z }, 1); }
function floodlight(m, x, z, y, h = 0.5) { m.body.cyl(0.006, 0.009, h, 4, METAL, { x, y, z }); m.body.box(0.07, 0.008, 0.012, METAL, { x, y: y + h, z }); for (const s of [-1, 1]) m.win.box(0.022, 0.016, 0.014, LIGHT, { x: x + s * 0.024, y: y + h - 0.016, z }); }
function hazard(m, x, z, y, L, ry = 0) { const n = Math.round(L / 0.03); for (let k = 0; k < n; k++) { const o = rot((k - (n - 1) / 2) * 0.03, 0, ry); m.body.box(0.03, 0.003, 0.02, k % 2 ? 0x2a2730 : PAL.yellow, { x: x + o.x, y: y + 0.001, z: z + o.z, ry }); } }
function cabinet(m, x, z, y, c = 0xd4d8de) { m.body.box(0.05, 0.06, 0.035, c, { x, y, z }); m.neon.box(0.01, 0.01, 0.004, 0x5aff8a, { x, y: y + 0.04, z: z + 0.019 }); }
function bikes(m, x, z, y) { for (let k = 0; k < 4; k++) m.body.box(0.004, 0.022, 0.03, METAL, { x: x + k * 0.018, y, z }); m.body.box(0.07, 0.004, 0.004, METAL, { x: x + 0.027, y: y + 0.022, z }); }


// ─────────────────────────────────────────────────────────────
//  Animations (ANIM[type]) : pièces mobiles ajoutées à m.parts — passants, voitures, ascenseurs, ventilateurs, engins…
//  Une pièce = une géométrie rigide et son mouvement move(t, matrice) ou pivot/axis/speed ; chaque bâtiment a sa phase.
// ─────────────────────────────────────────────────────────────
const geoDe = (f) => { const g = new Geo(); f(g); return g.build(); };
const passant = (c = 0x3a6fd8) => geoDe(g => { g.box(0.012, 0.028, 0.009, c, { y: 0 }); g.box(0.012, 0.012, 0.009, 0x2f3446, { y: -0.0 }); g.ball(0.0075, 0xf0c8a0, { y: 0.036 }); });
const auto = (c = 0xe0503a) => geoDe(g => { g.box(0.06, 0.022, 0.11, c, { y: 0.008 }); g.box(0.054, 0.02, 0.055, 0x2f3446, { y: 0.03 }); });
const camion = (c = 0xf2f0ea) => geoDe(g => { g.box(0.07, 0.06, 0.13, c, { y: 0.014, z: -0.02 }); g.box(0.066, 0.045, 0.05, 0xd8433a, { y: 0.014, z: 0.075 }); });
const helice = (r = 0.03, c = DARKM) => geoDe(g => { g.box(r * 2, 0.004, r * 0.35, c); g.box(r * 0.35, 0.004, r * 2, c); });
const gyro = (c = 0xffa040) => geoDe(g => { g.box(0.05, 0.012, 0.012, c, { x: 0.025 }); });
/** Déplacement le long d'une polyligne [[x, z], …] : en boucle (loop) ou en va-et-vient ; flip : demi-tour au retour (sinon marche arrière). */
function trajet(pts, v, y, { loop = false, flip = true } = {}) {
  const P = loop ? [...pts, pts[0]] : pts, cum = [0];
  for (let i = 1; i < P.length; i++) cum.push(cum[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const L = cum[cum.length - 1];
  return (t, o) => {
    let s = (((t * v) % (loop ? L : 2 * L)) + 2 * L) % (loop ? L : 2 * L), back = false;
    if (!loop && s > L) { s = 2 * L - s; back = true; }
    let i = 1; while (i < P.length - 1 && cum[i] < s) i++;
    const a = P[i - 1], b = P[i], k = (s - cum[i - 1]) / (cum[i] - cum[i - 1] || 1);
    return o.makeRotationY(Math.atan2(b[0] - a[0], b[1] - a[1]) + (back && flip ? Math.PI : 0)).setPosition(a[0] + (b[0] - a[0]) * k, y, a[1] + (b[1] - a[1]) * k);
  };
}
const tour6 = (r, sens = 1) => [0, 1, 2, 3, 4, 5].map(i => [Math.cos(sens * i * Math.PI / 3) * r, Math.sin(sens * i * Math.PI / 3) * r]);
const monte = (x, z, y0, y1, w) => (t, o) => o.makeTranslation(x, y0 + (y1 - y0) * (0.5 - 0.5 * Math.cos(t * w)), z);            // ascenseur, ballon
const balance = (x, y, z, amp, w, axe = 'x') => (t, o) => (axe === 'x' ? o.makeRotationX(Math.sin(t * w) * amp) : o.makeRotationZ(Math.sin(t * w) * amp)).setPosition(x, y, z);
const A = (m, id, geo, extra) => m.parts.push({ id, geo, pivot: [0, 0, 0], axis: 'y', speed: 0, ...(typeof extra === 'function' ? { move: extra } : extra) });
/** Ascenseur éclairé sur la façade d'un toit noté dans m.roofs, et ventilateur sur ce toit. */
function ascenseur(m, rf, y, id) {
  if (!rf) return; const o = rot(rf.w / 2 + 0.01, rf.d * 0.25, rf.ry);
  m.body.box(0.006, rf.y - y, 0.006, 0xb8bcc6, { x: rf.x + o.x, y, z: rf.z + o.z });
  A(m, id, geoDe(g => g.box(0.022, 0.03, 0.022, 0xfff0c8)), { glow: true, move: monte(rf.x + o.x, rf.z + o.z, y + 0.02, rf.y - 0.05, 0.5) });
}
function ventilo(m, x, y, z, id, r = 0.03) { m.body.cyl(0.004, 0.004, 0.03, 4, METAL, { x, y, z }); A(m, id, helice(r), { pivot: [x, y + 0.032, z], speed: 6 }); }


// ── Véhicules (géométries simples, à instancier) ─────────────
export function vehicleGeo(kind, rng = makeRng(kind)) {
  const g = new Geo(), win = new Geo();
  const D = 0x2a2730, DK = 0x1e1c22, YEL = 0xf2c94c, GLASS = 0xcfe6f2, HEAD = 0xfff2c0, TAIL = 0xff3030, SILVER = 0xb8bcc6;
  const shade = (c, k) => new THREE.Color(c).multiplyScalar(k).getHex();
  /** Bogie : longerons latéraux, ressorts, 2 essieux à 4 roues avec moyeux. */
  const bogie = (z) => {
    g.box(0.12, 0.02, 0.11, D, { y: 0.018, z });
    for (const sx of [-1, 1]) {
      g.box(0.008, 0.026, 0.12, 0x3a3640, { x: sx * 0.074, y: 0.012, z });                   // longeron
      for (const dz of [-0.025, 0.025]) g.cyl(0.006, 0.006, 0.018, 5, 0x6a6670, { x: sx * 0.074, y: 0.018, z: z + dz }); // ressorts
      for (const dz of [-0.034, 0.034]) { g.cyl(0.022, 0.022, 0.01, 10, DK, { x: sx * 0.065, y: 0.022, z: z + dz, rz: Math.PI / 2 }); g.cyl(0.008, 0.008, 0.012, 6, SILVER, { x: sx * 0.07, y: 0.022, z: z + dz, rz: Math.PI / 2 }); }
    }
  };
  const coupler = (z) => { g.box(0.03, 0.02, 0.04, 0x3a3640, { y: 0.03, z }); g.box(0.04, 0.015, 0.012, 0x3a3640, { y: 0.032, z: z + Math.sign(z) * 0.02 }); };
  /** Main courante le long d'un passage latéral. */
  const handrail = (x, z0, z1, y0, c = YEL) => {
    g.seg([x, y0 + 0.05, z0], [x, y0 + 0.05, z1], 0.0025, c);
    for (let z = z0; z <= z1 + 1e-6; z += (z1 - z0) / 5) g.seg([x, y0, z], [x, y0 + 0.05, z], 0.002, c);
  };
  if (kind === 'loco') {
    const RED = 0xd8433a, RD = 0xb83a30;
    bogie(-0.14); bogie(0.14); coupler(-0.25); coupler(0.25);
    g.box(0.17, 0.022, 0.48, D, { y: 0.034 });                                               // châssis / passerelle
    g.box(0.1, 0.035, 0.14, 0x3a3640, { y: 0.004, z: 0 });                                   // réservoir de carburant
    g.box(0.102, 0.008, 0.142, YEL, { y: 0.02, z: 0 });
    // Capot moteur long, avec portes, grilles et ventilateurs
    g.box(0.11, 0.1, 0.27, RED, { y: 0.056, z: -0.075 });
    for (let k = 0; k < 7; k++) g.box(0.112, 0.06, 0.004, RD, { y: 0.07, z: -0.2 + k * 0.042 });     // portes de visite
    for (let k = 0; k < 4; k++) g.box(0.113, 0.03, 0.022, 0x8a2a24, { y: 0.11, z: -0.19 + k * 0.05 }); // grilles
    for (const z of [-0.17, -0.09]) { g.cyl(0.03, 0.03, 0.008, 12, 0x3a3640, { y: 0.156, z }); g.cyl(0.022, 0.022, 0.006, 8, 0x5a5664, { y: 0.162, z }); } // ventilateurs
    g.cyl(0.01, 0.012, 0.03, 6, D, { y: 0.156, z: 0.0 }); g.cyl(0.013, 0.01, 0.006, 6, D, { y: 0.186, z: 0.0 }); // échappement
    g.box(0.02, 0.012, 0.03, SILVER, { y: 0.158, z: 0.03 });                                  // klaxon
    // Cabine : toit noir, vitres, porte, phares
    g.box(0.15, 0.14, 0.11, RED, { y: 0.056, z: 0.135 });
    g.box(0.158, 0.018, 0.12, D, { y: 0.196, z: 0.135 });
    win.box(0.152, 0.04, 0.03, GLASS, { y: 0.14, z: 0.12 }); win.box(0.152, 0.04, 0.03, GLASS, { y: 0.14, z: 0.16 });
    win.box(0.12, 0.04, 0.005, GLASS, { y: 0.14, z: 0.191 }); win.box(0.12, 0.04, 0.005, GLASS, { y: 0.14, z: 0.0795 });
    g.box(0.005, 0.11, 0.04, RD, { x: 0.076, y: 0.06, z: 0.11 });                            // porte
    // Nez court avec plaque, phares, chasse-pierres et bandes de sécurité
    g.box(0.12, 0.07, 0.05, RED, { y: 0.056, z: 0.215 });
    g.box(0.124, 0.012, 0.052, D, { y: 0.126, z: 0.215 });
    for (let k = 0; k < 4; k++) g.box(0.02, 0.006, 0.004, YEL, { x: -0.045 + k * 0.03, y: 0.07, z: 0.242, rz: 0.6 });
    win.box(0.026, 0.016, 0.006, HEAD, { x: -0.035, y: 0.105, z: 0.242 }); win.box(0.026, 0.016, 0.006, HEAD, { x: 0.035, y: 0.105, z: 0.242 });
    win.box(0.018, 0.012, 0.004, HEAD, { y: 0.2, z: 0.193 });
    win.box(0.02, 0.012, 0.006, TAIL, { x: -0.04, y: 0.1, z: -0.211 }); win.box(0.02, 0.012, 0.006, TAIL, { x: 0.04, y: 0.1, z: -0.211 });
    g.add(fromTris([[-0.08, 0.0, 0.24], [0.08, 0.0, 0.24], [0, 0.03, 0.27], [-0.08, 0.0, 0.24], [0, 0.03, 0.27], [-0.08, 0.035, 0.235], [0.08, 0.0, 0.24], [0.08, 0.035, 0.235], [0, 0.03, 0.27]]), 0x3a3640, {}); // chasse-pierres
    // Filet jaune, numéro, mains courantes, marchepieds
    g.box(0.172, 0.01, 0.482, YEL, { y: 0.045 });
    g.box(0.003, 0.02, 0.05, 0xf4efe6, { x: 0.076, y: 0.085, z: 0.15 });
    for (const sx of [-1, 1]) {
      handrail(sx * 0.082, -0.22, 0.07, 0.056);
      for (const z of [-0.23, 0.23]) { g.box(0.03, 0.004, 0.02, YEL, { x: sx * 0.075, y: 0.015, z }); g.box(0.03, 0.004, 0.02, YEL, { x: sx * 0.075, y: 0.03, z }); }
    }
  } else if (kind === 'wagon') {
    bogie(-0.14); bogie(0.14); coupler(-0.23); coupler(0.23);
    g.box(0.15, 0.022, 0.44, D, { y: 0.034 });                                               // plateau
    g.box(0.152, 0.012, 0.442, 0x3a3640, { y: 0.03 });                                       // longrines
    const pal = [[0xd8433a, 0x3fa86b], [0x3fa86b, 0xd8433a], [0x3fa86b, 0x3fa86b], [0xd8433a, 0xf2b033], [0x3a6fd8, 0xd8433a], [0xd8433a, 0xd8433a]];
    const c = rng.pick(pal);
    for (const [z, col] of [[-0.105, c[0]], [0.105, c[1]]]) {
      const lo = shade(col, 0.78), hi = shade(col, 1.12);
      g.box(0.14, 0.12, 0.2, col, { y: 0.056, z });
      for (let k = 0; k < 9; k++) for (const sx of [-1, 1]) g.box(0.006, 0.108, 0.01, lo, { x: sx * 0.072, y: 0.062, z: z - 0.088 + k * 0.022 }); // tôle ondulée
      for (let k = 0; k < 4; k++) g.box(0.13, 0.006, 0.01, lo, { y: 0.178, z: z - 0.07 + k * 0.047 });         // nervures de toit
      g.box(0.142, 0.006, 0.202, hi, { y: 0.176, z });
      for (const sx of [-1, 1]) for (const sy of [0, 1]) for (const sz of [-1, 1]) g.box(0.014, 0.014, 0.014, shade(col, 0.55), { x: sx * 0.066, y: 0.054 + sy * 0.11, z: z + sz * 0.094 }); // coins
      const ez = z + (z > 0 ? 0.101 : -0.101);                                               // porte d'extrémité
      for (const sx of [-0.035, -0.012, 0.012, 0.035]) g.box(0.004, 0.11, 0.004, SILVER, { x: sx, y: 0.06, z: ez });
      g.box(0.12, 0.004, 0.004, lo, { y: 0.1, z: ez });
      if (rng() < 0.6) g.box(0.003, 0.02, 0.09, 0xf4efe6, { x: 0.0725, y: 0.12, z });          // logo
    }
  } else if (kind === 'van') {
    const col = rng.pick([0xf5f2ed, 0x3a6fd8, 0xe0503a, 0xf2b033, 0x3fa86b, 0x2f2b36, 0xc8ccd4]);
    const type = rng.pick(['car', 'car', 'van', 'truck']);
    const wheel = (x, z) => { g.cyl(0.018, 0.018, 0.014, 8, DK, { x, y: 0.018, z, rz: Math.PI / 2 }); g.cyl(0.008, 0.008, 0.016, 6, SILVER, { x, y: 0.018, z, rz: Math.PI / 2 }); };
    for (const [x, z] of [[-0.046, -0.055], [0.046, -0.055], [-0.046, 0.055], [0.046, 0.055]]) wheel(x, z);
    if (type === 'truck') {
      g.box(0.09, 0.07, 0.05, col, { y: 0.018, z: 0.065 }); win.box(0.08, 0.025, 0.004, GLASS, { y: 0.06, z: 0.091 });
      g.box(0.094, 0.08, 0.12, 0xe8e4dc, { y: 0.02, z: -0.03 }); g.box(0.096, 0.008, 0.122, shade(col, 0.9), { y: 0.06, z: -0.03 });
    } else if (type === 'van') {
      g.box(0.09, 0.075, 0.17, col, { y: 0.018 }); g.box(0.088, 0.006, 0.12, shade(col, 0.85), { y: 0.094, z: -0.02 });
      win.box(0.08, 0.028, 0.004, GLASS, { y: 0.065, z: 0.086 }); win.box(0.092, 0.02, 0.04, GLASS, { y: 0.07, z: 0.055 });
    } else {
      g.box(0.09, 0.035, 0.17, col, { y: 0.016 });                                           // caisse basse
      g.box(0.082, 0.032, 0.09, col, { y: 0.05, z: -0.01 });                                 // habitacle
      win.box(0.084, 0.024, 0.07, GLASS, { y: 0.054, z: -0.01 }); win.box(0.074, 0.022, 0.004, GLASS, { y: 0.056, z: 0.036, rx: -0.4 });
    }
    g.box(0.094, 0.01, 0.006, 0x8a8f99, { y: 0.02, z: 0.088 }); g.box(0.094, 0.01, 0.006, 0x8a8f99, { y: 0.02, z: -0.088 }); // pare-chocs
    win.box(0.018, 0.01, 0.004, HEAD, { x: -0.03, y: 0.035, z: 0.089 }); win.box(0.018, 0.01, 0.004, HEAD, { x: 0.03, y: 0.035, z: 0.089 });
    win.box(0.018, 0.01, 0.004, TAIL, { x: -0.03, y: 0.035, z: -0.089 }); win.box(0.018, 0.01, 0.004, TAIL, { x: 0.03, y: 0.035, z: -0.089 });
  } else if (kind === 'cargo') {
    const hull = new THREE.CylinderGeometry(0.2, 0.2, 1.5, 6, 1); hull.rotateX(Math.PI / 2); hull.scale(1, 0.45, 1);
    g.add(hull, (x, y) => (y < -0.04 ? 0xb8323a : y < -0.02 ? 0xf4efe6 : 0x2f3a55), { y: 0.03 });
    g.cone(0.17, 0.25, 6, 0x2f3a55, { z: 0.85, rx: Math.PI / 2, y: 0.05, sy: 1 });
    g.box(0.32, 0.012, 1.4, 0x8a5a3a, { y: 0.115, z: 0.02 });                                // pont
    // Conteneurs empilés en rangées
    const cc = [0xd8433a, 0x3a6fd8, 0xf2b033, 0x3fa86b, 0xf07a2e, 0xe8e2d8];
    for (let r = 0; r < 5; r++) for (let x = -1; x <= 1; x++) {
      const h = rng.int(1, 3);
      for (let k = 0; k < h; k++) {
        const col = rng.pick(cc);
        g.box(0.095, 0.065, 0.16, col, { x: x * 0.1, y: 0.125 + k * 0.066, z: -0.32 + r * 0.17 });
        g.box(0.097, 0.004, 0.162, shade(col, 0.7), { x: x * 0.1, y: 0.125 + k * 0.066 + 0.03, z: -0.32 + r * 0.17 });
      }
    }
    // Château : passerelle vitrée, ailerons, cheminée à bande rouge, mât radar
    g.box(0.3, 0.22, 0.16, PAL.white, { y: 0.12, z: -0.6 });
    for (let k = 0; k < 3; k++) win.box(0.302, 0.02, 0.162, HEAD, { y: 0.16 + k * 0.05, z: -0.6 });
    g.box(0.42, 0.012, 0.06, PAL.white, { y: 0.34, z: -0.56 });
    win.box(0.3, 0.03, 0.005, GLASS, { y: 0.31, z: -0.519 });
    g.cyl(0.04, 0.045, 0.12, 8, PAL.white, { y: 0.34, z: -0.67 }); g.cyl(0.042, 0.042, 0.03, 8, 0xd8433a, { y: 0.42, z: -0.67 }); g.cyl(0.042, 0.042, 0.012, 8, D, { y: 0.45, z: -0.67 });
    g.seg([0, 0.34, -0.58], [0, 0.5, -0.58], 0.004, SILVER); g.box(0.08, 0.008, 0.01, SILVER, { y: 0.47, z: -0.58 });
    // Grues de pont, garde-corps, ancres
    for (const z of [-0.12, 0.32]) { g.cyl(0.012, 0.014, 0.2, 6, YEL, { x: 0.14, y: 0.12, z }); g.seg([0.14, 0.31, z], [-0.05, 0.36, z + 0.05], 0.006, YEL); }
    for (const sx of [-1, 1]) g.seg([sx * 0.19, 0.14, -0.7], [sx * 0.19, 0.14, 0.7], 0.003, 0xf4efe6);
    for (const sx of [-1, 1]) g.box(0.006, 0.03, 0.02, D, { x: sx * 0.16, y: 0.03, z: 0.78 });
  } else if (kind === 'voilier') {
    const hull = new THREE.CylinderGeometry(0.06, 0.06, 0.4, 6); hull.rotateX(Math.PI / 2); hull.scale(1, 0.5, 1);
    g.add(hull, (x, y) => (y < 0.0 ? 0x3a6fd8 : PAL.white), { y: 0.02 });
    g.cone(0.05, 0.1, 6, PAL.white, { z: 0.24, rx: Math.PI / 2, y: 0.03 });
    g.box(0.07, 0.035, 0.12, 0xf4efe6, { y: 0.045, z: -0.04 }); win.box(0.072, 0.012, 0.08, GLASS, { y: 0.06, z: -0.04 }); // cabine
    g.box(0.1, 0.006, 0.36, 0xc89a64, { y: 0.045 });                                         // pont en teck
    g.box(0.008, 0.45, 0.008, PAL.wood, { y: 0.03 });
    g.seg([0, 0.1, 0], [0, 0.1, -0.16], 0.004, PAL.wood);                                    // bôme
    g.add(fromTris([[0, 0.1, -0.15], [0, 0.48, 0.0], [0, 0.1, 0.0]]), 0xffffff, {}); g.add(fromTris([[0, 0.1, -0.15], [0, 0.1, 0.0], [0, 0.48, 0.0]]), 0xf0ece4, {});
    g.add(fromTris([[0, 0.08, 0.02], [0, 0.42, 0.01], [0, 0.06, 0.2]]), 0xf6d8c0, {}); g.add(fromTris([[0, 0.08, 0.02], [0, 0.06, 0.2], [0, 0.42, 0.01]]), 0xf0d0b8, {}); // foc
    g.seg([0, 0.48, 0], [0, 0.05, 0.22], 0.0015, 0x8a8f99); g.seg([0, 0.48, 0], [0, 0.05, -0.18], 0.0015, 0x8a8f99); // haubans
    win.box(0.01, 0.01, 0.01, TAIL, { y: 0.49 });
  } else if (kind === 'ballon') {
    const prof = [[0.0, 0], [0.06, 0.02], [0.2, 0.17], [0.3, 0.38], [0.31, 0.52], [0.27, 0.66], [0.16, 0.77], [0.0, 0.81]];
    g.lathe(prof, 16, (x, y, z) => { const a = Math.atan2(z, x); const b = Math.floor((a + Math.PI) / (Math.PI / 8)) % 2; return y > 0.86 ? 0xd8433a : b ? 0xf28c3a : 0xfaf4ea; }, { y: 0.2 });
    for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; g.seg([Math.cos(a) * 0.06, 0.22, Math.sin(a) * 0.06], [Math.cos(a) * 0.036, 0.075, Math.sin(a) * 0.036], 0.0018, 0x5a4a3a); } // suspentes
    g.box(0.08, 0.06, 0.08, 0xa0743e, { y: 0.0 });                                           // nacelle en osier
    for (let k = 0; k < 4; k++) g.box(0.082, 0.004, 0.082, 0x7a5232, { y: 0.012 + k * 0.014 });
    g.box(0.084, 0.008, 0.084, 0x6a4a2e, { y: 0.06 });
    g.cyl(0.012, 0.016, 0.02, 6, 0x8a8f99, { y: 0.1 });                                       // brûleur
    win.ball(0.022, 0xffb050, { y: 0.13 });
  } else if (kind === 'fusee') {
    g.add(new THREE.CylinderGeometry(0.08, 0.08, 1.0, 16).translate(0, 0.5, 0), (x, y) => (y > 0.2 && y < 0.62 ? PAL.orange : y > 0.62 && y < 0.65 ? 0x2a2730 : PAL.white));
    g.lathe([[0.08, 0], [0.078, 0.08], [0.06, 0.18], [0.03, 0.26], [0, 0.3]], 16, PAL.white, { y: 1.0 });
    g.cyl(0.06, 0.07, 0.06, 12, 0x3d3a44, { y: -0.05 });                                     // tuyère
    for (const [x, z] of [[-0.11, 0.06], [0.11, 0.06], [-0.07, -0.1], [0.07, -0.1]]) {
      g.cyl(0.038, 0.038, 0.6, 12, PAL.white, { x, z }); g.lathe([[0.038, 0], [0.028, 0.07], [0, 0.12]], 12, 0xd8dce4, { x, y: 0.6, z });
      g.cyl(0.028, 0.036, 0.05, 8, 0x3d3a44, { x, y: -0.05, z }); g.cyl(0.039, 0.039, 0.02, 12, 0x2a2730, { x, y: 0.42, z });
    }
    for (let k = 0; k < 6; k++) g.box(0.004, 0.012, 0.004, 0x2a2730, { x: Math.cos(k) * 0.081, y: 0.8 + k * 0.01, z: Math.sin(k) * 0.081 });
    for (let k = 0; k < 4; k++) g.box(0.01, 0.14, 0.09, 0x3d3a44, { rx: 0, ry: k * Math.PI / 2, x: Math.sin(k * Math.PI / 2) * 0.1, z: Math.cos(k * Math.PI / 2) * 0.1 });
  }
  return { body: g.build(), win: win.empty ? null : win.build() };
}

// Les aides de modelage et d'animation, pour les modèles d'époque écrits ailleurs (Empire.js)
export { M as nouveauModele, rot, geoDe, passant, trajet, tour6, monte, balance, helice, A as animer };
// (le vocabulaire des modèles modernes, prêté aux installations des jeux : InstallationsEnergie.js, InstallationsEau.js)
export { roofProps, gratte, tour, plot, windows, house, immeuble, lamp, crate, barrels, car, treeS, hedge, railing, ladder, fenceHex, parking, bench, planter, floodlight, hazard, cabinet, bikes, auto, camion, gyro, ventilo, METAL, DARKM, WOOD };
// (le vocabulaire des bâtiments modernes, prêté à epoques/batiments_modernes.js)
export { LIGHT, ascenseur };
