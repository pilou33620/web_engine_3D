// ─────────────────────────────────────────────────────────────
//  La campagne habitée : hameaux de pierre, moulins à vent dont les ailes tournent, petits champs, et les chemins de terre bordés de haies qui les relient à la ville.
//  e.campagne = e.add(new Campagne(e)) ; set([{ c : l'indice de la case, t : 'hameau' | 'moulin', n : les maisons }]) ; rend les cases prises (le jeu y retire les arbres).
//  Une géométrie par case dans deux lots (BatchedMesh), gardée tant que rien n'y change, refaite case après case quand la saison tourne. Sur une case bâtie, rien.
// ─────────────────────────────────────────────────────────────
import * as THREE from '../three/three.module.js';
import { Geo } from './models.js';
import { makeRng } from './noise.js';
import { banlieue, CULTURES } from './Buildings.js';
import { SAISON, classer, compacter, feuillage, lotRapide, surfaceMaterial } from './shared.js';

const LONG = 7, APOTHEME = 0.866, MURS = [0xe8dcc4, 0xddcdb0, 0xf0e8d8, 0xcfc0a4], TOITS = [0xb0603e, 0xa8553a, 0x8a5a44, 0x6a6a72], VOLETS = [0x4a7a9a, 0x5a8a5a, 0xa8453a, 0xf4f1ea, 0x6a8a9a], BOIS = 0x7a5236, TERRE = 0xc4a877;
const nrm = (k) => [Math.cos(k * Math.PI / 3), Math.sin(k * Math.PI / 3)], coin = (k, r) => [Math.cos((k - 0.5) * Math.PI / 3) * r, Math.sin((k - 0.5) * Math.PI / 3) * r];
const mix = (P, Q, t) => [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t];
const plat = (L) => { const P = []; for (const [a, b, c, h] of L) P.push(a[0], h, a[1], c[0], h, c[1], b[0], h, b[1]); return new Float32Array(P); };

/** Le crayon d'une case : les pièces communes, dans le repère de la case (x, z autour du milieu, y : le sol). */
function crayon(rng) {
  const g = new Geo(), win = new Geo(), V = SAISON.v, L = (x, z, ry) => (lx, lz, y = 0) => ({ x: x + lx * Math.cos(ry) + lz * Math.sin(ry), y, z: z - lx * Math.sin(ry) + lz * Math.cos(ry), ry });
  const vert = (c, x, z) => feuillage(c, x, z), HAIE = [0x6a6a44, 0x5f9e3a, 0x4f8a34, 0x7a7a34][V];
  const o = { g, win, V, L,
    arbre(x, z, s = 1) { const [c, k] = vert(rng.pick([0x5f9e3a, 0x6aa548, 0x7aa63e, 0x8fbf4a]), x, z), n = Math.max(0.55, k); g.cyl(0.006 * s, 0.0105 * s, 0.075 * s, 6, BOIS, { x, z }); if (V === 0) for (let i = 0; i < 4; i++) { const a = i * 1.571 + x * 9; g.seg([x, 0.055 * s, z], [x + Math.cos(a) * 0.035 * s, (0.1 + i * 0.006) * s, z + Math.sin(a) * 0.035 * s], 0.0028 * s, BOIS); } g.ball(0.046 * s * n, c, { x, y: 0.108 * s, z }, 1); for (let i = 0; i < 3; i++) { const a = i * 2.1 + z * 7; g.ball(0.031 * s * n, c, { x: x + Math.cos(a) * 0.03 * s, y: (0.09 + (i % 2) * 0.03) * s, z: z + Math.sin(a) * 0.03 * s }); } },
    cypres(x, z, s = 1) { g.cyl(0.005 * s, 0.006 * s, 0.03 * s, 5, BOIS, { x, z }); g.ball(0.022 * s, 0x3f6a3a, { x, y: 0.085 * s, z, sy: 3.1 }, 1); },
    /** Une haie vive de a à b : touffes serrées de tailles inégales, fleurs blanches au printemps, baies à l'automne. */
    haie(a, b) { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / 0.036)); for (let i = 0; i < n; i++) { const [x, z] = mix(a, b, (i + 0.5) / n), r = 0.019 + rng() * 0.006; g.ball(r, i % 3 ? HAIE : rng.pick([0x5a8a34, 0x6a9a3e, 0x4f7a32].map(c => (V === 0 ? 0x74704a : c))), { x: x + (rng() - 0.5) * 0.006, y: r * 0.75, z: z + (rng() - 0.5) * 0.006, sy: 1.15 }, 0); if (V % 2 && rng() < 0.5) g.ball(0.0042, V === 1 ? 0xfbf6f0 : 0xc8322a, { x: x + (rng() - 0.5) * 0.02, y: r * 1.6, z: z + (rng() - 0.5) * 0.02 }, 0); } },
    /** Une maison de pierre à deux pans : soubassement, cheminée, porte, fenêtres à volets, glycine au printemps ; lo : plus longue. */
    maison(x, z, ry, k = 1, lo = 1) {
      const P = L(x, z, ry), w = 0.13 * lo * k, d = 0.082 * k, h = 0.062 * k, mur = rng.pick(MURS), toit = rng.pick(TOITS), volet = rng.pick(VOLETS);
      g.box(w + 0.006, 0.008, d + 0.006, 0xa89c88, P(0, 0)); g.box(w, h, d, mur, P(0, 0)); g.roof(w + 0.018, d + 0.024, 0.046 * k, toit, P(0, 0, h)); g.box(w + 0.02, 0.004, 0.006, 0x8a4a34, P(0, 0, h + 0.0435 * k)); for (const s of [-1, 1]) g.box(w + 0.018, 0.0035, 0.003, 0xf0e8d8, P(0, s * (d / 2 + 0.011), h - 0.002));
      g.box(0.016, 0.03, 0.014, mur, P(w * 0.3, 0.004, h + 0.026 * k)); g.box(0.019, 0.004, 0.017, 0xa8553a, P(w * 0.3, 0.004, h + 0.055 * k));
      const f = (lx, lz, y, s) => { win.box(0.0125, 0.0155, 0.0024, 0xfff0c0, P(lx, lz, y)); for (const e of [-1, 1]) g.box(0.0068, 0.0175, 0.0026, volet, P(lx + e * 0.0102, lz + s * 0.0006, y - 0.001)); g.box(0.0135, 0.002, 0.005, 0xf0e8d8, P(lx, lz + s * 0.001, y - 0.002)); }, n = lo > 1.2 ? 3 : 2;
      g.box(0.0165, 0.0335, 0.003, volet === 0xf4f1ea ? 0x8a5a34 : volet, P(0, d / 2 + 0.0008)); g.box(0.022, 0.003, 0.011, 0xb8ac98, P(0, d / 2 + 0.006)); g.box(0.021, 0.0035, 0.004, 0xf0e8d8, P(0, d / 2 + 0.001, 0.0335));
      for (let i = 1; i < n; i++) for (const s of [-1, 1]) f(s * (0.006 + i * 0.03 * k), d / 2, 0.024 * k, 1); f(-w * 0.25, -d / 2, 0.024 * k, -1); f(w * 0.22, -d / 2, 0.024 * k, -1);
      if (V === 1 || V === 2) for (let i = 0; i < 5; i++) g.ball(0.0055, V === 1 ? 0xa98ad6 : 0x6a9a44, P(-w * 0.42 + i * 0.006, d / 2 + 0.003, 0.034 + (i % 2) * 0.009), 0);
      return P;
    },
    /** La grange en bois et pierre, grandes portes, foin au grenier. */
    grange(x, z, ry) { const P = L(x, z, ry); g.box(0.15, 0.03, 0.1, 0xb8ac98, P(0, 0)); g.box(0.147, 0.045, 0.097, 0x8a5a3a, P(0, 0, 0.03)); for (let i = 0; i < 9; i++) g.box(0.0025, 0.045, 0.0985, 0x6f4730, P(-0.068 + i * 0.017, 0, 0.03)); g.roof(0.17, 0.125, 0.056, 0x7a5a4a, P(0, 0, 0.075)); for (const s of [-1, 1]) { g.box(0.026, 0.052, 0.003, 0xa8453a, P(s * 0.0135, 0.0505)); g.box(0.036, 0.0035, 0.0036, 0xf0e8d8, { ...P(s * 0.0135, 0.0515, 0.026), rz: s * 0.95 }); } for (let i = 0; i < 3; i++) g.cyl(0.0145, 0.0145, 0.026, 10, V === 0 ? 0xc0a050 : 0xe2c25a, { ...P(-0.1, -0.03 + i * 0.031, 0.0145), rz: Math.PI / 2 }); },
    puits(x, z) { g.cyl(0.019, 0.02, 0.018, 10, 0xb8ac98, { x, z }); g.cyl(0.0145, 0.0145, 0.001, 10, 0x2a4a5a, { x, y: 0.0178, z }); for (const s of [-1, 1]) g.box(0.0035, 0.045, 0.0035, BOIS, { x: x + s * 0.017, z }); g.roof(0.046, 0.034, 0.015, 0x8a5a44, { x, y: 0.045, z }); g.cyl(0.002, 0.002, 0.034, 6, 0x5a4a3a, { x: x + 0.017, y: 0.036, z, rz: Math.PI / 2 }); g.cyl(0.0042, 0.0036, 0.007, 7, 0x8a929c, { x, y: 0.02, z }); },
    potager(x, z, ry) { const P = L(x, z, ry); g.box(0.1, 0.004, 0.075, 0x7a5a3a, P(0, 0)); for (let i = 0; i < 5; i++) for (let k = 0; k < 7; k++) if (V) g.ball(0.0052, [0x6aa548, 0x9fd35a, 0x4f8a34, 0xd8433a, 0xf29a3a][(i + (k > 4 && V > 1 ? 3 : 0)) % 5], P(-0.042 + k * 0.014, -0.03 + i * 0.015, 0.006), 0); },
    cloture(a, b) { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / 0.04)), ry = Math.atan2(-(b[1] - a[1]), b[0] - a[0]), M = mix(a, b, 0.5); for (let i = 0; i <= n; i++) { const [x, z] = mix(a, b, i / n); g.box(0.005, 0.024, 0.005, 0x8a6a4a, { x, z }); } for (const y of [0.009, 0.018]) g.box(l, 0.003, 0.002, 0x9a7a56, { x: M[0], y, z: M[1], ry }); },
    mouton(x, z, a) { const P = L(x, z, a); g.ball(0.0085, 0xf4f1ea, { ...P(0, 0, 0.0115), sz: 1.35 }, 0); g.ball(0.0042, 0x3a3440, P(0, 0.0125, 0.0145), 0); for (const s of [-1, 1]) for (const e of [-1, 1]) g.box(0.0016, 0.006, 0.0016, 0x3a3440, P(s * 0.0038, e * 0.006)); },
    /** Un champ en coin de case, entre les rayons r0 et r1 du sixième k : sillons aux couleurs de la saison, ou un pré clos et ses moutons. */
    champ(k, r0, r1, pre) {
      const c = (j, r) => coin(j, r), P1 = mix(c(k, r1), c(k + 1, r1), 0.05), P2 = mix(c(k + 1, r1), c(k, r1), 0.05), Q1 = mix(c(k, r0), c(k + 1, r0), 0.09), Q2 = mix(c(k + 1, r0), c(k, r0), 0.09), aire = (A, B, C, D, h, col) => g.tris(plat([[A, B, C, h], [A, C, D, h]]), col, {});
      if (pre) { aire(P1, P2, Q2, Q1, 0.0035, [0xb8b07a, 0x8fd050, 0x9cc456, 0xa8a860][V]); o.cloture(P1, P2); o.cloture(P2, Q2); o.cloture(Q1, P1); for (let i = 0; i < 5; i++) { const [x, z] = mix(mix(P1, P2, 0.15 + rng() * 0.7), mix(Q1, Q2, 0.15 + rng() * 0.7), 0.15 + rng() * 0.7); o.mouton(x, z, rng() * 6.28); } return; }
      const [A, B] = rng.pick(CULTURES[V]), n = Math.max(3, Math.round((r1 - r0) / 0.032)); aire(P1, P2, Q2, Q1, 0.003, 0x7a5a3a); for (let i = 0; i < n; i++) { const a = i / n, b = (i + 0.72) / n; aire(mix(P1, Q1, a), mix(P2, Q2, a), mix(P2, Q2, b), mix(P1, Q1, b), 0.0075, i % 2 ? A : B); }
    },
  };
  return o;
}
/** Les chemins d'une case, d'un côté à l'autre ou jusqu'au milieu : la terre, ses deux ornières, l'herbe entre elles ; de chaque côté une haie vive percée de barrières, un arbre de loin en loin. bout : le rayon de la cour où il s'arrête. */
function chemins(o, liens, rng, bout = 0) {
  const { g, V } = o, D = [...liens], P = [];
  const courbe = (a, b) => { const A = nrm(a).map(x => x * APOTHEME), B = b == null ? nrm(a).map(x => x * bout) : nrm(b).map(x => x * APOTHEME), S = (a * 7 + (b ?? 0) * 3) % 2 ? 0.07 : -0.07, l = []; for (let i = 0; i <= 14; i++) { const t = i / 14, u = 1 - t, e = Math.sin(t * Math.PI * 2) * S * (b == null ? 0.5 : 1); const m = b == null ? mix(A, B, 0.5) : [0, 0], x = u * u * A[0] + 2 * u * t * m[0] + t * t * B[0], z = u * u * A[1] + 2 * u * t * m[1] + t * t * B[1], dx = B[0] - A[0], dz = B[1] - A[1], L = Math.hypot(dx, dz) || 1; l.push([x - dz / L * e, z + dx / L * e]); } return l; };
  if (bout || D.length !== 2) for (const a of D) P.push(courbe(a, null)); else P.push(courbe(D[0], D[1]));
  const loin = (p, r) => P.every(l => l.every(q => Math.hypot(p[0] - q[0], p[1] - q[1]) > r));
  for (const l of P) {
    const N = l.map((p, i) => { const a = l[Math.max(0, i - 1)], b = l[Math.min(l.length - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / d, (b[0] - a[0]) / d]; }), cote = (i, d) => [l[i][0] + N[i][0] * d, l[i][1] + N[i][1] * d], bande = (d0, d1, h, c) => { for (let i = 1; i < l.length; i++) { const a = cote(i - 1, d0), b = cote(i - 1, d1), e = cote(i, d1), f = cote(i, d0); g.tris(plat([[a, f, e, h], [a, e, b, h]]), c, {}); } };
    bande(-0.036, 0.036, 0.0035, TERRE); for (const s of [-1, 1]) bande(s * 0.017 - 0.006, s * 0.017 + 0.006, 0.0045, 0xa88c5e); bande(-0.0055, 0.0055, 0.006, [0xa8a06a, 0x8fc050, 0x8ab04a, 0x9a9a50][V]);
    for (const s of [-1, 1]) { const passage = 3 + Math.floor(rng() * 7); for (let i = 1; i < l.length; i++) { const a = cote(i - 1, s * 0.064), b = cote(i, s * 0.064); if (!loin(mix(a, b, 0.5), 0.052) || (bout && Math.hypot(...b) < bout + 0.05)) continue; if (i === passage) { o.cloture(a, b); continue; } o.haie(a, b); if (i % 4 === (s > 0 ? 2 : 0) && rng() < 0.75) { const p = cote(i, s * 0.082); o.arbre(p[0], p[1], 0.9 + rng() * 0.5); } } }
  }
  return loin;
}
function hameau(o, liens, n, rng) {
  const { g, V } = o, R = 0.2, cote = [...liens].map(k => k * Math.PI / 3), loin = chemins(o, liens, rng, R - 0.02), cour = new THREE.CylinderGeometry(R, R, 0.004, 14); cour.translate(0, 0.002, 0); g.add(cour, TERRE);
  o.puits(0.03, -0.02); o.arbre(-0.06, 0.05, 1.5); g.cyl(0.03, 0.03, 0.006, 8, 0xb8ac98, { x: -0.06, z: 0.05 });
  const libres = Array.from({ length: 24 }, (_, i) => i * Math.PI / 12).filter(a => cote.every(b => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b))) > 0.42)), pris = []; let fait = 0; // (les maisons en rond autour de la cour, façade vers le puits)
  for (const a of libres) { if (fait >= n || pris.some(b => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b))) < 0.72)) continue; pris.push(a); const d = R + 0.055 + rng() * 0.02, x = Math.cos(a) * d, z = Math.sin(a) * d, ry = Math.atan2(-x, -z); if (fait === 1) o.grange(x * 1.1, z * 1.1, ry); else o.maison(x, z, ry, 0.95 + rng() * 0.15, fait % 3 ? 1 : 1.35); if (fait && fait % 2 === 0) { const e = d + 0.13; if (loin([Math.cos(a) * e, Math.sin(a) * e], 0.1)) o.potager(Math.cos(a) * e, Math.sin(a) * e, ry); } fait++; }
  if (n >= 5) { const a = libres.find(a => pris.every(b => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b))) > 0.5)); if (a != null) { const x = Math.cos(a) * 0.36, z = Math.sin(a) * 0.36, P = o.L(x, z, Math.atan2(-x, -z)); g.box(0.058, 0.07, 0.1, 0xddcdb0, P(0, -0.02)); g.roof(0.11, 0.07, 0.04, 0x6a6a72, { ...P(0, -0.02, 0.07), ry: P(0, 0).ry + Math.PI / 2 }); g.box(0.034, 0.125, 0.03, 0xe8dcc4, P(0, 0.04)); g.cone(0.026, 0.055, 4, 0x6a6a72, { ...P(0, 0.04, 0.125), ry: P(0, 0).ry + Math.PI / 4 }); g.box(0.012, 0.028, 0.003, BOIS, P(0, 0.056)); o.win.cyl(0.006, 0.006, 0.003, 10, 0xffe0a0, { ...P(0, 0.0545, 0.05), rx: Math.PI / 2 }); g.box(0.0016, 0.014, 0.0016, 0xe2b84a, P(0, 0.04, 0.178)); g.box(0.007, 0.0016, 0.0016, 0xe2b84a, P(0, 0.04, 0.187)); } } // (le village a sa chapelle)
  champs(o, liens, rng, 0.52, loin); return V;
}
/** Le tour de la case : champs et prés entre les chemins, haies entre eux. */
function champs(o, liens, rng, r0, loin) {
  let moutons = true; for (let k = 0; k < 6; k++) { if (liens.has(k)) continue; const pre = moutons && rng() < 0.4; if (pre) moutons = false; o.champ(k, r0, 0.93, pre); }
  for (let k = 0; k < 6; k++) { const a = coin(k, r0 + 0.02), b = coin(k, 0.93); if (loin(mix(a, b, 0.5), 0.13) && rng() < 0.75) { o.haie(a, b); for (let t = 0.2; t < 1; t += 0.4) if (rng() < 0.7) { const p = mix(a, b, t); o.arbre(p[0], p[1], 1 + rng() * 0.5); } } }
}
const MOULIN = { h: 0.205, moyeu: 0.185, avant: 0.066 };
function moulin(o, liens, n, rng) {
  const { g, win } = o, loin = chemins(o, liens, rng, 0.17), vert = [0xa8a878, 0x84bd4c, 0x8ab04a, 0x97a04a][o.V]; g.ball(0.19, vert, { y: -0.005, sy: 0.16 }, 2); const y = 0.024; // (sur sa butte)
  g.cyl(0.07, 0.074, 0.01, 16, 0xa89c88, { y }); g.lathe([[0.066, 0], [0.06, 0.07], [0.053, 0.14], [0.05, MOULIN.h - 0.03]], 18, 0xf0e8d8, { y: y + 0.008 }); for (const h of [0.06, 0.12]) g.cyl(0.0625 - h * 0.085, 0.0632 - h * 0.085, 0.004, 18, 0xd2c6b0, { y: y + h });
  const a = o.face, P = o.L(0, 0, a); g.cyl(0.055, 0.055, 0.008, 18, 0x6f4730, { y: y + MOULIN.h - 0.026 }); g.cone(0.061, 0.07, 18, 0x6a5a56, { y: y + MOULIN.h - 0.018 }); g.ball(0.006, 0xe2b84a, { y: y + MOULIN.h + 0.054 }, 0); g.cyl(0.0065, 0.0065, 0.045, 8, BOIS, { ...P(0, 0.03, y + MOULIN.moyeu - 0.008), rx: Math.PI / 2 });
  g.box(0.02, 0.04, 0.006, 0x4a7a9a, P(0, 0.0645, y + 0.008)); g.box(0.03, 0.005, 0.02, 0xb8ac98, P(0, 0.07, y)); for (const [r, h, d] of [[0, 0.085, 0.0575], [0, 0.125, 0.0535]]) { win.box(0.013, 0.017, 0.003, 0xfff0c0, P(r, d + 0.0008, y + h)); g.box(0.016, 0.002, 0.006, 0xd2c6b0, P(r, d + 0.001, y + h - 0.002)); } for (const s of [-1, 1]) { const Q = o.L(0, 0, a + s * 1.7); win.box(0.012, 0.015, 0.003, 0xfff0c0, Q(0, 0.0575, y + 0.095)); }
  for (let i = 0; i < 5; i++) g.ball(0.0095, 0xe8dcc0, { ...P(0.04 + (i % 3) * 0.013, 0.07 + (i > 2 ? 0.006 : 0), y + 0.004 + (i > 2 ? 0.012 : 0)), sy: 1.25 }, 1); // (les sacs de farine)
  const libre = [0, 1, 2, 3, 4, 5].map(k => (k + 0.5) * Math.PI / 3).filter(t => loin([Math.cos(t) * 0.33, Math.sin(t) * 0.33], 0.14)); [libre[1], libre[3]].forEach((t, i) => { if (t == null) return; const x = Math.cos(t) * 0.34, z = Math.sin(t) * 0.34, ry = Math.atan2(-x, -z); if (i) o.grange(x, z, ry); else o.maison(x, z, ry, 1.05, 1.3); });
  for (const t of libre.slice(4)) o.cypres(Math.cos(t) * 0.33, Math.sin(t) * 0.33, 1.2); champs(o, liens, rng, 0.5, loin);
}
/** Les quatre ailes, autour du moyeu (elles tournent dans le plan x-y) : la vergue, le treillis et sa toile. */
function ailes() { const g = new Geo(); g.cyl(0.011, 0.011, 0.014, 10, 0x6f4730, { z: -0.007, rx: Math.PI / 2 }); for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2, P = (x, y) => ({ x: x * Math.cos(a) - y * Math.sin(a), y: x * Math.sin(a) + y * Math.cos(a), rz: a }); g.box(0.0052, 0.17, 0.0042, 0x6f4730, P(0, 0)); g.box(0.027, 0.125, 0.0014, 0xfaf4e6, { ...P(0.0165, 0.04), z: 0.001 }); for (let i = 0; i < 8; i++) g.box(0.033, 0.0019, 0.0024, 0x8a6244, { ...P(0.0155, 0.041 + i * 0.0172), z: 0.0015 }); g.box(0.002, 0.127, 0.0024, 0x8a6244, { ...P(0.0315, 0.04), z: 0.0015 }); } return g.build(); }

export class Campagne {
  constructor(engine) { this.e = engine; this.lieux = []; this.cases = new Map(); this.cache = new Map(); this.lots = []; this.group = new THREE.Group(); this.group.name = 'campagne'; engine.scene.add(this.group); }
  libre(c, bois) { return c && c.h >= 0 && c.h <= 0.5 && !c.road && !c.building && !c.rail && !c.tram && !c.river && !c.ligne && !c.gisement && !c.mont && !c.lava && !c.reserve && !c.islet && (bois || (c.biome !== 'forest' && c.biome !== 'jungle')) && !this.maisons.has(c); } // (un chemin peut traverser un bois)
  /** Les lieux de la campagne. Rend { prises, rendues } : les cases qu'elle occupe de plus et celles qu'elle laisse. */
  set(lieux) {
    const G = this.e.grid, M = new Map(), V = (c) => M.get(c) || M.set(c, { t: 'chemin', liens: new Set() }).get(c); this.lieux = lieux; this.maisons = new Set(this.e.liaisons?.pavillons?.map(p => p.c)); this.vues = this.e.liaisons?.pavillons;
    const L = lieux.filter(x => this.libre(G.cells[x.c])); for (const x of L) M.set(G.cells[x.c], { ...x, liens: new Set() });
    for (const x of L) { // le chemin le plus court vers la ville, une route, un chemin déjà tracé ou le lieu voisin
      const d = G.cells[x.c], de = new Map([[d, null]]), pas = new Map([[d, 0]]), file = [d]; if (M.get(d).liens.size) continue;
      boucle: for (const c of file) for (let k = 0; k < 6; k++) { const n = c.n[k]; if (!n || de.has(n) || Math.abs(n.h - c.h) > 0.05) continue;
        const but = n.road || (n.building && n.owner === d.owner) || M.has(n) || (this.maisons.has(n) && banlieue(n));
        if (but) { let a = c, kk = k; for (;;) { V(a).liens.add(kk); const p = de.get(a); if (!p) break; V(a).liens.add(a.n.indexOf(p)); kk = p.n.indexOf(a); a = p; } if (M.has(n)) M.get(n).liens.add(n.n.indexOf(c)); break boucle; }
        if (pas.get(c) < LONG && this.libre(n, true) && !M.has(n)) { de.set(n, c); pas.set(n, pas.get(c) + 1); file.push(n); } }
    }
    const prises = [...M.keys()].filter(c => !c.campagne), rendues = [...this.cases.keys()].filter(c => !M.has(c)); for (const c of rendues) c.campagne = false; for (const c of prises) c.campagne = true; this.cases = M; return { prises, rendues };
  }
  /** Redessine les cases qui ont changé, pas plus de ms millisecondes à la fois (toutes changent avec la saison). Rend le nombre de cases qui attendent. */
  dessiner(ms = Infinity) {
    const fin = performance.now() + ms; for (const [c, K] of this.cache) if (!this.cases.has(c)) { this.ranger(K); this.cache.delete(c); this.tourne = true; }
    let reste = 0; for (const [c, x] of this.cases) {
      const s = `${SAISON.v}|${x.t}|${x.n || 0}|${[...x.liens].sort()}`, K = this.cache.get(c); if (K?.s === s) continue; if (performance.now() > fin) { reste++; continue; }
      const rng = makeRng(`campagne:${c.q},${c.r}`), o = crayon(rng); o.face = rng() * 6.283; if (x.t === 'hameau') hameau(o, x.liens, x.n || 3, rng); else if (x.t === 'moulin') moulin(o, x.liens, x.n, rng);
      else { const loin = chemins(o, x.liens, rng); for (let i = 0; i < 5; i++) { const a = rng() * 6.283, r = 0.35 + rng() * 0.4, p = [Math.cos(a) * r, Math.sin(a) * r]; if (loin(p, 0.15)) o.arbre(p[0], p[1], 1 + rng() * 0.6); } }
      if (K) this.ranger(K); this.cache.set(c, { s, t: x.t, face: o.face, poses: [this.poser(0, o.g, c), this.poser(1, o.win, c)] }); this.tourne = true;
    }
    if (this.tourne) { this.tourne = false; this.hubs = [...this.cache].filter(([, K]) => K.t === 'moulin').map(([c, K]) => [c, K.face]); if (this.hubs.length > (this.ailes?.instanceMatrix.count || 0)) { this.ailes?.removeFromParent(); this.ailes?.dispose(); this.ailes = new THREE.InstancedMesh(this.aile ||= ailes(), this.mat, this.hubs.length + 8); this.ailes.castShadow = true; this.ailes.frustumCulled = false; this.group.add(this.ailes); } if (this.ailes) this.ailes.count = this.hubs.length; }
    return reste;
  }
  /** Les deux lots : les murs et les arbres, les fenêtres (un appel de dessin chacun, allégés de loin comme les quartiers). */
  poser(k, g, c) {
    if (!g.pos.length) return null; this.mat ||= surfaceMaterial({ roughness: 0.9 }); const mat = k ? this.e.buildings.winMat : this.mat, G = new THREE.BufferGeometry(); for (const [nom, A] of [['position', g.pos], ['normal', g.nor], ['color', g.col]]) G.setAttribute(nom, new THREE.Float32BufferAttribute(A, 3));
    let b = this.lots[k]; if (!b) { b = this.lots[k] = lotRapide(new THREE.BatchedMesh(64, 1 << 15, 0, mat)); b.frustumCulled = false; b.castShadow = !k; b.receiveShadow = true; this.group.add(b); }
    const n = g.pos.length / 3; if (b.unusedVertexCount < n) b.optimize(); if (b.unusedVertexCount < n) b.setGeometrySize(Math.max(Math.ceil(b._maxVertexCount * 1.25), b._maxVertexCount + n), 0); if (b.instanceCount >= b.maxInstanceCount) b.setInstanceCount(b.maxInstanceCount * 2);
    const gid = b.addGeometry(compacter(classer(G, k > 0)), n), id = b.addInstance(gid); b.setMatrixAt(id, new THREE.Matrix4().setPosition(c.x, c.h, c.z)); return [b, gid];
  }
  ranger(K) { for (const p of K.poses) p?.[0].deleteGeometry(p[1]); } // (et sa pose avec)
  update(dt, t) {
    if (this.lieux.length && this.vues !== this.e.liaisons?.pavillons) this.change = true; // (la banlieue a bougé : au jeu de rappeler set)
    this.dessiner(4); this.group.visible = this.cases.size > 0 && (this.e.rig?.dist ?? 0) < 110; if (!this.ailes?.count || !this.group.visible || this.e.rig.dist > 45) return;
    this.tour = (this.tour || 0) + dt * (0.5 + 1.4 * (this.e.weather?.s?.wind ?? 0.3)); const O = this.objet ||= new THREE.Object3D(); O.rotation.order = 'YXZ';
    this.hubs.forEach(([c, a], i) => { O.position.set(c.x + Math.sin(a) * MOULIN.avant, c.h + 0.024 + MOULIN.moyeu, c.z + Math.cos(a) * MOULIN.avant); O.rotation.set(0, a, this.tour + i); O.updateMatrix(); this.ailes.setMatrixAt(i, O.matrix); }); this.ailes.instanceMatrix.needsUpdate = true;
  }
}
