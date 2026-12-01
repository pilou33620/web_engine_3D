// ─────────────────────────────────────────────────────────────
//  1789 · Révolution et Empire : les bâtiments de l'époque, dessinés pour ce moteur (ils remplacent ceux de web_engine).
//  Même vocabulaire que models.js : un modèle = { body, win (s'allume la nuit), neon, parts (pièces animées), emitters (fumées) }.
//  Chaque modèle reçoit (rng, variante, couleur du royaume) ; le côté de l'eau des bâtiments de côte est en +z.
// ─────────────────────────────────────────────────────────────
import * as THREE from 'three';
import { U } from './shared.js';
import { Geo, nouveauModele as M, rot, geoDe, passant, trajet, tour6, monte, balance, helice, animer as A } from './models.js';

const MURS = [0xe9e0ca, 0xddd3bc, 0xefe7d6, 0xe6d2b0, 0xf2e6cc], ARDOISE = [0x5d6f80, 0x58606c, 0x6a7a8c], TUILE = [0xc4493a, 0xb8553a, 0xcf6a45];
const VOLETS = [0x6f8f6a, 0x7a95b0, 0x9a5a4a, 0xe8e2d8, 0x5a7a8a], CHAUME = [0xc9a85a, 0xb8964a, 0xd4b468];
const BOIS = 0x8a5a3a, BRUN = 0x5b3a1e, PIERRE = 0xbcb6a8, PAVE = 0xb9ad94, NOIR = 0x3d3a44, OR = 0xe2b84a, VITRE = 0xffe2a8, VERT = 0x7fb23c, BUIS = 0x4f8a3a, EAU = 0x5fc0ee, FER = 0x4a4654, BLEU = 0x2f5fa8, BLANC = 0xf4f1ea, ROUGE = 0xc8402f;
const ROY = '#2f5fa8';

// ── Le kit
/** Un repère local posé en (x, z), tourné de ry, au niveau y0 : b (pièce), w (vitre), et les toits. */
function cadre(m, x = 0, z = 0, ry = 0, y0 = 0) {
  const p = (lx, lz) => { const r = rot(lx, lz, ry); return { x: x + r.x, z: z + r.z }; };
  const F = {
    m, ry, y0, p,
    b: (w, h, d, c, lx = 0, lz = 0, y = 0, o = {}) => (m.body.box(w, h, d, c, { ...p(lx, lz), y: y0 + y, ry: ry + (o.ry || 0), rx: o.rx, rz: o.rz }), F),
    w: (w, h, d, lx = 0, lz = 0, y = 0, c = VITRE) => (m.win.box(w, h, d, c, { ...p(lx, lz), y: y0 + y, ry }), F),
    cyl: (rt, rb, h, n, c, lx = 0, lz = 0, y = 0) => (m.body.cyl(rt, rb, h, n, c, { ...p(lx, lz), y: y0 + y, ry }), F),
    cone: (r, h, n, c, lx = 0, lz = 0, y = 0) => (m.body.cone(r, h, n, c, { ...p(lx, lz), y: y0 + y, ry }), F),
    ball: (r, c, lx = 0, lz = 0, y = 0, sy = 1) => (m.body.ball(r, c, { ...p(lx, lz), y: y0 + y, sy }, 1), F),
    /** Toit à deux pans (faîtage le long de x ; tourne : le long de z). */
    toit: (w, d, h, c, lx = 0, lz = 0, y = 0, tourne = false) => (tourne ? m.body.roof(d, w, h, c, { ...p(lx, lz), y: y0 + y, ry: ry + Math.PI / 2 }) : m.body.roof(w, d, h, c, { ...p(lx, lz), y: y0 + y, ry }), F),
    /** Tronc de pyramide (k : part du sommet) : croupe, brisis de mansarde, flèche. */
    tronc: (w, d, h, k, c, lx = 0, lz = 0, y = 0) => (m.body.add(new THREE.CylinderGeometry(k, 1, h, 4, 1).rotateY(Math.PI / 4).translate(0, h / 2, 0), c, { ...p(lx, lz), y: y0 + y, ry, sx: w / Math.SQRT2, sz: d / Math.SQRT2 }), F),
  };
  m.height = Math.max(m.height, y0 + 0.3);
  return F;
}
/** Fenêtres à volets sur les deux façades (±z) d'un corps de logis, par étages. */
function fenetres(F, w, d, y, h, cols, rows, volet, lx = 0, lz = 0, cotes = [1, -1]) {
  const fw = Math.min(0.03, w / cols * 0.42), fh = h / rows * 0.55;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) for (const s of cotes) {
    const X = lx - w / 2 + (c + 0.5) * w / cols, Y = y + (r + 0.28) * h / rows, Z = lz + s * (d / 2 + 0.002);
    F.w(fw, fh, 0.006, X, Z, Y); F.b(fw + 0.012, 0.005, 0.012, BLANC, X, Z, Y - 0.005);
    if (volet != null) for (const k of [-1, 1]) F.b(fw * 0.45, fh, 0.004, volet, X + k * fw * 0.78, Z, Y);
  }
}
/** Un corps de logis : murs, soubassement, corniche, fenêtres à volets, porte, toit (pignon, mansarde, croupe, chaume), lucarnes, cheminées. */
function logis(F, rng, w, d, h, o = {}) {
  const mur = o.mur ?? rng.pick(MURS), toit = o.toit ?? rng.pick(ARDOISE), et = o.etages ?? Math.max(1, Math.round(h / 0.075)), forme = o.forme || 'mansarde', lx = o.lx || 0, lz = o.lz || 0, y = o.y || 0;
  F.b(w, h, d, mur, lx, lz, y).b(w + 0.01, 0.014, d + 0.01, PIERRE, lx, lz, y).b(w + 0.014, 0.01, d + 0.014, BLANC, lx, lz, y + h - 0.01);
  if (o.colombage) for (const s of [1, -1]) {
    const n = Math.round(w / 0.05);
    for (let k = 0; k <= n; k++) F.b(0.006, h, 0.004, BRUN, lx - w / 2 + k * w / n, lz + s * (d / 2 + 0.001), y);
    for (let e = 0; e <= et; e++) F.b(w, 0.006, 0.004, BRUN, lx, lz + s * (d / 2 + 0.001), y + Math.min(h - 0.006, e * h / et));
    for (let k = 0; k < n; k += 2) F.b(0.005, h / et * 1.05, 0.004, BRUN, lx - w / 2 + (k + 0.5) * w / n, lz + s * (d / 2 + 0.0015), y + h * (1 - 1 / et), { rz: (k % 4 ? 1 : -1) * 0.45 });
  }
  if (o.fen !== false) fenetres(F, w * (o.porte === false ? 0.9 : 0.86), d, y + 0.012, h - 0.02, o.cols || Math.max(2, Math.round(w / 0.065)), et, o.volet === undefined ? rng.pick(VOLETS) : o.volet, lx, lz);
  if (o.porte !== false) { F.b(0.03, 0.055, 0.008, o.porteC || BRUN, lx + (o.porteX ?? 0), lz + d / 2 + 0.003, y).b(0.044, 0.008, 0.02, PIERRE, lx + (o.porteX ?? 0), lz + d / 2 + 0.012, y).b(0.04, 0.006, 0.012, BLANC, lx + (o.porteX ?? 0), lz + d / 2 + 0.004, y + 0.057); }
  let top = y + h;
  if (forme === 'mansarde') {
    F.tronc(w + 0.02, d + 0.02, 0.06, 0.8, toit, lx, lz, top).tronc(w * 0.8 + 0.016, d * 0.8 + 0.016, 0.03, 0.35, toit, lx, lz, top + 0.06);
    const n = o.lucarnes ?? Math.max(1, Math.round(w / 0.09));
    for (let k = 0; k < n; k++) for (const s of [1, -1]) { const X = lx - w / 2 + (k + 0.5) * w / n; F.b(0.03, 0.035, 0.03, mur, X, lz + s * (d / 2 - 0.012), top + 0.008).toit(0.036, 0.036, 0.014, toit, X, lz + s * (d / 2 - 0.012), top + 0.043, true).w(0.016, 0.02, 0.006, X, lz + s * (d / 2 + 0.004), top + 0.014); }
    top += 0.09;
  } else if (forme === 'croupe') { F.tronc(w + 0.024, d + 0.024, d * 0.42, 0.2, toit, lx, lz, top); top += d * 0.42; }
  else if (forme === 'chaume') { F.toit(w + 0.04, d + 0.06, d * 0.62, toit, lx, lz, top - 0.004).b(w + 0.03, 0.012, 0.03, 0x8a7240, lx, lz, top + d * 0.6); top += d * 0.62; }
  else if (forme === 'plat') { F.b(w + 0.016, 0.014, d + 0.016, PIERRE, lx, lz, top); top += 0.014; }
  else { F.toit(w + 0.02, d + 0.03, d * 0.45, toit, lx, lz, top); top += d * 0.45; }
  const nc = o.cheminees ?? 1;
  for (let k = 0; k < nc; k++) { const X = lx + (nc === 1 ? w * 0.28 : -w * 0.32 + k * w * 0.64 / (nc - 1)); F.b(0.026, 0.07, 0.026, 0xa0583e, X, lz - d * 0.1, top - 0.04).b(0.032, 0.008, 0.032, 0x6a3a2a, X, lz - d * 0.1, top + 0.03); if (o.fumee && k === 0) { const q = F.p(X, lz - d * 0.1); F.m.emitters.push({ x: q.x, y: F.y0 + top + 0.045, z: q.z, type: 'smoke', rate: o.fumee }); } }
  F.m.height = Math.max(F.m.height, F.y0 + top + 0.05);
  return top;
}
function arbre(m, x, z, s = 1, c = null) { m.body.cyl(0.008 * s, 0.012 * s, 0.08 * s, 5, 0x7a5236, { x, z }); const k = c ?? [0x8fb63c, 0xa4c23f, 0x7aa63e, 0xc4cc48][Math.abs(Math.round((x * 7 + z * 13) * 10)) % 4]; m.body.ball(0.06 * s, k, { x, y: 0.12 * s, z }, 1); m.body.ball(0.04 * s, k, { x: x + 0.03 * s, y: 0.1 * s, z: z + 0.02 * s }, 1); }
function lanterne(m, x, z, h = 0.16) { m.body.cyl(0.004, 0.006, h, 4, FER, { x, z }); m.body.box(0.02, 0.004, 0.02, FER, { x, y: h + 0.022, z }); m.win.box(0.014, 0.02, 0.014, VITRE, { x, y: h, z }); }
function tonneaux(m, x, z, n = 3) { for (let k = 0; k < n; k++) { const X = x + (k % 2) * 0.034, Z = z + (k > 1 ? 0.032 : 0); m.body.cyl(0.014, 0.014, 0.04, 8, BOIS, { x: X, z: Z }); m.body.cyl(0.0155, 0.0155, 0.005, 8, NOIR, { x: X, y: 0.008, z: Z }); m.body.cyl(0.0155, 0.0155, 0.005, 8, NOIR, { x: X, y: 0.028, z: Z }); } }
function caisses(m, x, z, n = 3) { for (let k = 0; k < n; k++) m.body.box(0.04, 0.035, 0.04, k % 2 ? 0x9a6a42 : 0xb08a5a, { x: x + (k % 2) * 0.045, y: k > 1 ? 0.035 : 0, z: z + (k === 1 ? 0.01 : 0), ry: k * 0.3 }); }
function sacs(m, x, z, n = 4) { for (let k = 0; k < n; k++) m.body.ball(0.018, 0xd8c9a0, { x: x + (k % 2) * 0.03, y: 0.012 + (k > 1 ? 0.02 : 0), z: z + (k % 3) * 0.012, sy: 0.7 }, 1); }
function banc(m, x, z, ry = 0) { m.body.box(0.07, 0.006, 0.022, BOIS, { x, y: 0.02, z, ry }); m.body.box(0.06, 0.02, 0.006, PIERRE, { x, z, ry }); }
function haie(m, x0, z0, x1, z1, h = 0.03, c = BUIS) { const L = Math.hypot(x1 - x0, z1 - z0); m.body.box(L, h, 0.03, c, { x: (x0 + x1) / 2, z: (z0 + z1) / 2, ry: -Math.atan2(z1 - z0, x1 - x0) }); }
function pave(m, w, d, x = 0, z = 0, ry = 0, c = PAVE) { m.body.box(w, 0.006, d, c, { x, z, ry }); }
function puitsP(m, x, z) { m.body.cyl(0.04, 0.045, 0.045, 10, PIERRE, { x, z }); m.body.cyl(0.03, 0.03, 0.004, 10, 0x2a3a4a, { x, y: 0.043, z }); for (const s of [-1, 1]) m.body.box(0.006, 0.07, 0.006, BOIS, { x: x + s * 0.04, y: 0.04, z }); m.body.roof(0.11, 0.07, 0.03, ARDOISE[0], { x, y: 0.11, z }); m.body.box(0.09, 0.006, 0.006, BOIS, { x, y: 0.09, z }); }
function etal(m, x, z, ry, c) { const F = cadre(m, x, z, ry); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) F.b(0.005, 0.06, 0.005, BOIS, a * 0.045, b * 0.03); F.b(0.1, 0.02, 0.06, BOIS, 0, 0, 0.012); for (let k = 0; k < 5; k++) F.b(0.022, 0.004, 0.08, k % 2 ? BLANC : c, -0.044 + k * 0.022, 0, 0.062, { rx: 0.25 }); for (let k = 0; k < 4; k++) F.ball(0.009, [0xe2504a, 0xf2c94c, 0x7fb23c, 0xe98a5a][k], -0.03 + k * 0.02, 0.005, 0.036); }
function grille(m, x0, z0, x1, z1, h = 0.04) { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(2, Math.round(L / 0.03)), ry = -Math.atan2(z1 - z0, x1 - x0); m.body.box(L, 0.004, 0.004, FER, { x: (x0 + x1) / 2, y: h, z: (z0 + z1) / 2, ry }); for (let k = 0; k <= n; k++) m.body.box(0.004, h + 0.01, 0.004, FER, { x: x0 + (x1 - x0) * k / n, z: z0 + (z1 - z0) * k / n }); }
function colonnade(F, n, w, h, lx, lz, y = 0, c = BLANC) { for (let k = 0; k < n; k++) F.cyl(0.011, 0.013, h, 8, c, lx - w / 2 + (n === 1 ? w / 2 : k * w / (n - 1)), lz, y); F.b(w + 0.03, 0.014, 0.034, c, lx, lz, y + h); }
function fronton(F, w, h, lx, lz, y, c = BLANC) { F.toit(w, 0.03, h, c, lx, lz, y); }
function clocher(F, w, h, c, toit, lx, lz, y = 0, fleche = 0.16) { F.b(w, h, w, c, lx, lz, y).b(w + 0.012, 0.01, w + 0.012, BLANC, lx, lz, y + h - 0.01); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) F.b(a ? 0.004 : w * 0.4, 0.04, a ? w * 0.4 : 0.004, NOIR, lx + a * (w / 2 + 0.001), lz + b * (w / 2 + 0.001), y + h - 0.065); F.tronc(w + 0.016, w + 0.016, fleche, 0.02, toit, lx, lz, y + h); F.b(0.004, 0.03, 0.004, OR, lx, lz, y + h + fleche).b(0.016, 0.004, 0.004, OR, lx, lz, y + h + fleche + 0.018); F.m.height = Math.max(F.m.height, F.y0 + y + h + fleche + 0.04); }
/** Le drapeau du royaume (tricolore par défaut) qui bat au vent, sur sa hampe. */
function drapeau(m, x, y, z, couleur = ROY, h = 0.16) {
  m.body.cyl(0.003, 0.004, h, 4, BLANC, { x, y, z });
  const tri = couleur === ROY;
  A(m, 'drapeau' + m.parts.length, geoDe(g => { for (let k = 0; k < 3; k++) g.box(0.026, 0.05, 0.004, tri ? [BLEU, BLANC, ROUGE][k] : k === 1 ? BLANC : new THREE.Color(couleur).getHex(), { x: 0.013 + k * 0.026, y: -0.05 }); }), (t, o) => o.makeRotationY(Math.sin(t * 2.4) * 0.45).setPosition(x, y + h, z));
}
// ── Personnages et attelages (pièces animées)
const perso = (habit, coiffe = NOIR, bas = BLANC) => geoDe(g => { g.box(0.011, 0.013, 0.008, bas); g.box(0.013, 0.018, 0.009, habit, { y: 0.013 }); g.ball(0.007, 0xf0c8a0, { y: 0.037 }); g.box(0.016, 0.004, 0.008, coiffe, { y: 0.042 }); });
const dame = (robe) => geoDe(g => { g.cone(0.012, 0.026, 6, robe); g.box(0.01, 0.012, 0.008, robe, { y: 0.022 }); g.ball(0.007, 0xf0c8a0, { y: 0.04 }); g.ball(0.006, BLANC, { y: 0.046, sy: 0.6 }); });
const soldat = () => perso(BLEU, NOIR, BLANC);
const enfant = (c) => geoDe(g => { g.box(0.008, 0.016, 0.006, c); g.ball(0.0055, 0xf0c8a0, { y: 0.022 }); });
const charrette = (charge = 0xd8c9a0) => geoDe(g => { g.box(0.016, 0.022, 0.05, 0x7a5236, { y: 0.016, z: 0.06 }); g.box(0.012, 0.016, 0.016, 0x7a5236, { y: 0.034, z: 0.085 }); for (const [a, b] of [[-1, 0.045], [1, 0.045], [-1, 0.078], [1, 0.078]]) g.box(0.004, 0.018, 0.004, 0x5b3a1e, { x: a * 0.006, z: b }); g.box(0.04, 0.008, 0.07, BOIS, { y: 0.018, z: -0.02 }); g.box(0.034, 0.02, 0.06, charge, { y: 0.026, z: -0.02 }); for (const s of [-1, 1]) g.cyl(0.016, 0.016, 0.004, 8, BRUN, { x: s * 0.022, y: 0.016, z: -0.02, rz: Math.PI / 2 }); });
const carrosse = (c = NOIR) => geoDe(g => { for (const s of [-1, 1]) { g.box(0.012, 0.02, 0.045, 0x7a5236, { x: s * 0.009, y: 0.016, z: 0.07 }); g.cyl(0.014, 0.014, 0.004, 8, OR, { x: s * 0.022, y: 0.014, z: -0.03, rz: Math.PI / 2 }); g.cyl(0.011, 0.011, 0.004, 8, OR, { x: s * 0.022, y: 0.011, z: 0.02, rz: Math.PI / 2 }); } g.box(0.036, 0.034, 0.05, c, { y: 0.02, z: -0.012 }); g.box(0.038, 0.006, 0.054, OR, { y: 0.054, z: -0.012 }); g.box(0.012, 0.02, 0.008, BLEU, { y: 0.04, z: 0.03 }); });
const oiseaux = (c = 0x8a8f99, r = 0.2) => geoDe(g => { for (const [a, yy] of [[0, 0], [1.2, 0.03], [2.6, -0.02], [4, 0.02]]) { const x = Math.cos(a) * r, z = Math.sin(a) * r; g.box(0.02, 0.002, 0.006, c, { x, y: yy, z, rz: 0.3 }); g.box(0.02, 0.002, 0.006, c, { x: x + 0.017, y: yy, z, rz: -0.3 }); } });
const poules = () => geoDe(g => { for (const [x, z] of [[0, 0], [0.03, 0.02], [-0.02, 0.035]]) { g.ball(0.008, BLANC, { x, y: 0.008, z }, 0); g.box(0.004, 0.004, 0.004, ROUGE, { x, y: 0.016, z: z + 0.006 }); } });
const jet = (h = 0.08, r = 0.012) => geoDe(g => { g.cone(r, h, 6, 0xcfeaf6); g.cyl(r * 2.4, r * 0.6, h * 0.25, 6, 0xcfeaf6, { y: h * 0.75 }); });
const pulse = (x, y, z, w = 5, a = 0.25) => (t, o) => o.makeScale(1, 1 + Math.sin(t * w) * a, 1).setPosition(x, y, z);
const linge = () => geoDe(g => { g.box(0.14, 0.002, 0.002, 0xd8d2c8); for (let k = 0; k < 5; k++) g.box(0.02, 0.028, 0.002, [BLANC, 0xd8a8a0, BLANC, 0xa8c0d8, 0xe8dca0][k], { x: -0.056 + k * 0.028, y: -0.03 }); });
/** La vie d'une rue : deux passants en sens inverse, et une charrette (ou un carrosse) qui fait le tour. */
function rue(m, r = 0.78, o = {}) {
  A(m, 'bourgeois', perso(o.habit || 0x6a4a3a), trajet(tour6(r), 0.03, 0, { loop: true })); A(m, 'dame', dame(o.robe || 0xb05a7a), trajet(tour6(r - 0.05, -1), 0.025, 0, { loop: true }));
  if (o.attelage !== false) A(m, 'attelage', o.carrosse ? carrosse() : charrette(o.charge), trajet(tour6(r + 0.04), o.carrosse ? 0.07 : 0.045, 0, { loop: true }));
}

// ── Habitat : des quartiers de plusieurs maisons, toutes différentes
const PLACES = [[0, 0], [0.42, 0.2], [-0.4, 0.26], [0.1, -0.46], [-0.34, -0.3], [0.4, -0.28], [-0.04, 0.5]];
function quartier(m, rng, n, maison, ecart = 0.06) {
  const P = PLACES.slice(0, n);
  P.forEach(([x, z], i) => maison(cadre(m, x + (rng() - 0.5) * ecart, z + (rng() - 0.5) * ecart, rng.int(0, 5) * Math.PI / 3 + (rng() - 0.5) * 0.3), i));
}
const chaumiere = (rng) => (F, i) => {
  const w = 0.17 + rng() * 0.06, d = 0.13 + rng() * 0.03, k = rng.int(0, 3);
  logis(F, rng, w, d, 0.075, { forme: 'chaume', toit: rng.pick(CHAUME), mur: rng.pick([0xefe7d6, 0xe6d2b0, 0xd9c9a8]), etages: 1, cols: 2, volet: rng.pick([BRUN, 0x6f8f6a, null]), colombage: k === 1, porteX: -w * 0.25, fumee: i === 0 ? 0.4 : 0 });
  if (k === 2) logis(F, rng, w * 0.5, d * 0.8, 0.055, { forme: 'chaume', toit: CHAUME[1], lx: w * 0.72, etages: 1, fen: false, porte: false, cheminees: 0 });          // étable accolée
  if (k === 3) { F.b(w * 0.5, 0.004, 0.08, 0x7a5a3a, w * 0.2, d / 2 + 0.07); for (let q = 0; q < 4; q++) F.ball(0.01, VERT, w * 0.05 + q * 0.03, d / 2 + 0.07, 0.008); }   // potager
  if (rng() < 0.5) F.b(0.05, 0.03, 0.03, BOIS, -w / 2 - 0.035, 0, 0).b(0.05, 0.03, 0.03, 0x9a6a42, -w / 2 - 0.035, 0.032, 0);                                           // tas de bois
};
const colombage = (rng) => (F, i) => {
  const w = 0.17 + rng() * 0.07, d = 0.13 + rng() * 0.04, k = rng.int(0, 3), h = k === 0 ? 0.1 : 0.15;
  const top = logis(F, rng, w, d, h, { forme: 'pignon', toit: rng.pick(TUILE), colombage: true, mur: rng.pick([0xefe7d6, 0xf2e6cc, 0xe6d2b0]), volet: rng.pick(VOLETS), porteX: -w * 0.28, fumee: i === 1 ? 0.4 : 0 });
  if (k === 1) F.b(w + 0.012, 0.008, d + 0.03, BRUN, 0, 0, h * 0.5);                                                                                                   // étage en encorbellement
  if (k === 2) { F.b(w * 0.5, 0.006, 0.05, rng.pick(TUILE), w * 0.2, d / 2 + 0.025, 0.07, { rx: 0.3 }); F.b(w * 0.4, 0.02, 0.03, BOIS, w * 0.2, d / 2 + 0.03); }          // échoppe : auvent et étal
  if (k === 3) { F.b(0.05, top - 0.02, 0.05, PIERRE, w / 2 + 0.02, -d * 0.2); F.cone(0.04, 0.06, 6, ARDOISE[0], w / 2 + 0.02, -d * 0.2, top - 0.02); }                   // tourelle d'escalier
};
const pierre = (rng) => (F, i) => {
  const w = 0.18 + rng() * 0.07, d = 0.14 + rng() * 0.04, k = rng.int(0, 3), h = 0.15 + rng() * 0.06;
  logis(F, rng, w, d, h, { forme: k === 2 ? 'croupe' : 'mansarde', cheminees: 2, fumee: i === 0 ? 0.4 : 0 });
  if (k === 1) { F.b(w * 0.4, 0.006, 0.03, PIERRE, 0, d / 2 + 0.015, h * 0.5); for (let q = 0; q < 5; q++) F.b(0.003, 0.022, 0.003, FER, -w * 0.2 + q * w * 0.1, d / 2 + 0.028, h * 0.5); F.b(w * 0.4, 0.003, 0.003, FER, 0, d / 2 + 0.028, h * 0.5 + 0.022); } // balcon en fer forgé
  if (k === 3) logis(F, rng, w * 0.45, d * 0.75, h * 0.6, { forme: 'croupe', lx: -w * 0.7, cheminees: 0, porte: false });                                                // aile basse
  if (rng() < 0.6) { F.b(0.03, 0.016, 0.014, 0xd8d2c8, w * 0.3, d / 2 + 0.014); F.ball(0.012, rng.pick([0xe2504a, 0xf2c94c, 0xb57ae0]), w * 0.3, d / 2 + 0.014, 0.022); } // jardinière
};

export const EMPIRE = {
  cabane(rng, v) {
    const m = M(); quartier(m, rng, 4 + (v % 2), chaumiere(rng));
    puitsP(m, 0.22, 0.52); arbre(m, -0.62, -0.05, 1.1); arbre(m, 0.62, 0.45, 0.9); haie(m, -0.5, 0.52, -0.2, 0.68);
    for (const [x, z] of [[0.6, -0.05], [0.66, 0.02]]) m.body.cyl(0.03, 0.036, 0.04, 8, 0xd8b85a, { x, z });                                                              // meules
    A(m, 'poules', poules(), trajet([[0.2, 0.2], [0.3, 0.3], [0.14, 0.34]], 0.012, 0, { loop: true })); A(m, 'paysanne', dame(0x8a6a4a), trajet([[0.22, 0.44], [0.0, 0.2], [-0.2, 0.1]], 0.02, 0));
    A(m, 'paysan', perso(0x7a6a4a, 0xc9a85a, 0x6a5a4a), trajet(tour6(0.74), 0.025, 0, { loop: true })); A(m, 'charrette', charrette(0xd8b85a), trajet(tour6(0.8, -1), 0.035, 0, { loop: true }));
    A(m, 'linge', linge(), balance(-0.18, 0.08, 0.62, 0.25, 2.2)); for (const x of [-0.25, -0.11]) m.body.box(0.004, 0.08, 0.004, BOIS, { x, z: 0.62 });
    return m;
  },
  maison(rng, v) {
    const m = M(); quartier(m, rng, 5 + (v % 2), colombage(rng));
    lanterne(m, 0.2, 0.22); lanterne(m, -0.18, -0.08); arbre(m, 0.64, -0.02); tonneaux(m, -0.6, 0.02); banc(m, 0.25, 0.62, 0.2);
    rue(m, 0.78, { charge: 0xb08a5a }); A(m, 'enfant', enfant(0xc8402f), trajet([[0.1, 0.25], [0.25, 0.4], [-0.1, 0.36], [-0.15, 0.15]], 0.06, 0, { loop: true }));
    A(m, 'enfant2', enfant(0x3a6fd8), trajet([[0.25, 0.4], [-0.1, 0.36], [-0.15, 0.15], [0.1, 0.25]], 0.06, 0, { loop: true })); A(m, 'linge', linge(), balance(0.52, 0.09, 0.02, 0.25, 2.2, 'z'));
    for (const z of [-0.05, 0.09]) m.body.box(0.004, 0.09, 0.004, BOIS, { x: 0.52, z });
    return m;
  },
  maison_pierre(rng, v) {
    const m = M(); quartier(m, rng, 4 + (v % 2), pierre(rng), 0.04);
    pave(m, 0.5, 0.05, 0.1, 0.22, 0.3); lanterne(m, 0.24, 0.3); lanterne(m, -0.2, 0.0); lanterne(m, 0.62, -0.02); arbre(m, -0.62, -0.02, 1.1); arbre(m, 0.2, 0.66, 0.9); banc(m, -0.2, 0.66, -0.2);
    rue(m, 0.78, { carrosse: v % 2 === 1, habit: 0x3a4a6a, robe: 0x8a5ab0 }); A(m, 'porteur', perso(0x8a6a4a, 0x5b3a1e), trajet([[0.1, 0.24], [0.34, 0.14], [0.6, 0.3]], 0.02, 0));
    A(m, 'allumeur', perso(0x4a4654), trajet([[0.24, 0.34], [-0.2, 0.04], [0.6, 0.02]], 0.018, 0));
    return m;
  },
  hotel_particulier(rng, v) {
    const m = M(), F = cadre(m), mur = rng.pick(MURS), toit = rng.pick(ARDOISE), volet = rng.pick([0xe8e2d8, 0x7a95b0, 0x6f8f6a]);
    const h = 0.19 + (v % 2) * 0.04;
    logis(F, rng, 0.52, 0.2, h, { mur, toit, volet, lz: -0.28, cheminees: 3, fumee: 0.4, porte: false });                                                                 // corps de logis au fond de la cour
    for (const s of [-1, 1]) logis(cadre(m, s * 0.35, 0.0, Math.PI / 2 * s), rng, 0.36, 0.15, h * 0.8, { mur, toit, volet, cheminees: 1, porte: false, lucarnes: 2 });  // deux ailes
    F.b(0.14, 0.012, 0.05, PIERRE, 0, -0.16).b(0.04, 0.07, 0.008, BRUN, 0, -0.178); colonnade(F, 4, 0.13, 0.085, 0, -0.15, 0.012); fronton(F, 0.16, 0.035, 0, -0.15, 0.111); // perron à colonnes, fronton
    pave(m, 0.5, 0.36, 0, 0.06); m.body.cyl(0.05, 0.055, 0.02, 10, PIERRE, { z: 0.06 }); m.body.cyl(0.042, 0.042, 0.004, 10, EAU, { y: 0.019, z: 0.06 });                       // cour pavée, bassin
    for (const s of [-1, 1]) { F.b(0.2, 0.07, 0.03, mur, s * 0.3, 0.3).b(0.21, 0.01, 0.036, BLANC, s * 0.3, 0.3, 0.07); F.b(0.04, 0.1, 0.04, PIERRE, s * 0.14, 0.3).ball(0.016, PIERRE, s * 0.14, 0.3, 0.11); } // mur de clôture, piliers du portail
    grille(m, -0.12, 0.3, 0.12, 0.3, 0.07); if (v % 3 === 0) { haie(m, -0.5, 0.5, -0.2, 0.5); haie(m, 0.2, 0.5, 0.5, 0.5); } else { arbre(m, -0.5, 0.52, 0.9); arbre(m, 0.5, 0.52, 0.9); }
    for (const s of [-1, 1]) { m.body.cone(0.025, 0.07, 8, BUIS, { x: s * 0.2, z: -0.06 }); lanterne(m, s * 0.18, 0.36); }
    A(m, 'jet', jet(0.05, 0.008), pulse(0, 0.02, 0.06)); A(m, 'carrosse', carrosse(), trajet([[0, 0.8], [0, 0.34], [0.12, 0.1], [0, -0.08], [-0.12, 0.1], [0, 0.34]], 0.05, 0, { loop: true }));
    A(m, 'valet', perso(BLEU, BLANC), trajet([[0.04, -0.12], [0.2, 0.1], [0.04, 0.24]], 0.02, 0)); A(m, 'dame', dame(0xd8a8c8), trajet([[-0.16, -0.08], [-0.2, 0.2], [-0.06, 0.1]], 0.018, 0));
    drapeau(m, 0, h + 0.09, -0.28, undefined, 0.1);
    return m;
  },
  immeuble(rng, v) {
    const m = M();
    [[-0.26, -0.14], [0.26, 0.08], [-0.02, 0.4]].forEach(([x, z], i) => {
      const F = cadre(m, x, z, rng.int(0, 2) * Math.PI / 3), k = (v + i) % 4, w = 0.27, d = 0.2, h = 0.3 + rng() * 0.12, mur = rng.pick(MURS);
      logis(F, rng, w, d, h, { mur, forme: k === 3 ? 'pignon' : 'mansarde', toit: k === 3 ? rng.pick(TUILE) : rng.pick(ARDOISE), etages: 4, cheminees: 3, fumee: i === 0 ? 0.5 : 0, porteX: -w * 0.3 });
      if (k === 0) { F.b(w * 0.5, 0.006, 0.05, rng.pick([ROUGE, 0x3a6a4a, 0x7a95b0]), w * 0.15, d / 2 + 0.025, 0.07, { rx: 0.3 }); F.w(w * 0.4, 0.045, 0.006, w * 0.15, d / 2 + 0.004, 0.015); F.b(0.05, 0.016, 0.004, OR, w * 0.15, d / 2 + 0.006, 0.085); } // boutique : vitrine, store, enseigne
      if (k === 1) for (let e = 1; e < 4; e++) { F.b(w * 0.9, 0.005, 0.022, PIERRE, 0, d / 2 + 0.011, e * h / 4); F.b(w * 0.9, 0.003, 0.003, FER, 0, d / 2 + 0.02, e * h / 4 + 0.02); }        // balcons filants
      if (k === 2) { F.b(0.07, 0.085, 0.01, NOIR, w * 0.2, d / 2 + 0.002).b(0.08, 0.008, 0.014, BLANC, w * 0.2, d / 2 + 0.004, 0.085); }                                               // porte cochère
      if (k === 3) F.b(0.012, h, 0.012, BRUN, w / 2, d / 2).b(0.012, h, 0.012, BRUN, -w / 2, d / 2);
    });
    lanterne(m, 0.02, 0.1); lanterne(m, 0.6, 0.36); lanterne(m, -0.6, 0.28); tonneaux(m, 0.5, -0.4); caisses(m, -0.55, -0.45, 2); arbre(m, 0.32, 0.64, 0.8);
    rue(m, 0.78, { carrosse: v % 2 === 0 }); A(m, 'ouvrier', perso(0x5a6a7a, 0x8a6a4a, 0x4a4654), trajet([[0, 0.12], [0.3, 0.3], [0.56, 0.3]], 0.025, 0)); A(m, 'porteuse', dame(0x7a8a6a), trajet([[-0.5, 0.1], [-0.1, 0.14], [0.0, -0.3]], 0.02, 0));
    A(m, 'linge', linge(), balance(-0.02, 0.2, 0.14, 0.2, 2, 'x')); A(m, 'pigeons', oiseaux(0x8a8f99, 0.18), { pivot: [0, 0.62, 0.1], speed: 0.8 });
    return m;
  },

  // ── Services
  puits(rng, v) {
    const m = M(); pave(m, 0.5, 0.5, 0, 0, Math.PI / 4); m.body.cyl(0.09, 0.1, 0.07, 12, PIERRE); m.body.cyl(0.07, 0.07, 0.004, 12, 0x2a3a4a, { y: 0.068 });
    for (const s of [-1, 1]) m.body.box(0.012, 0.13, 0.012, BOIS, { x: s * 0.09, y: 0.05 }); m.body.roof(0.24, 0.14, 0.06, v % 2 ? TUILE[0] : ARDOISE[0], { y: 0.18 }); m.body.box(0.2, 0.01, 0.01, BOIS, { y: 0.15 });
    m.body.cyl(0.02, 0.02, 0.012, 8, BOIS, { x: 0.11, y: 0.15, rz: Math.PI / 2 }); m.body.box(0.3, 0.03, 0.07, PIERRE, { x: -0.3, z: 0.25, ry: 0.4 }); m.body.box(0.27, 0.004, 0.05, EAU, { x: -0.3, y: 0.028, z: 0.25, ry: 0.4 });  // manivelle, abreuvoir
    arbre(m, 0.4, -0.35, 1.3); arbre(m, -0.45, -0.3, 1.1); banc(m, 0.3, 0.3, -0.7); banc(m, -0.05, -0.36); lanterne(m, 0.32, 0.02); tonneaux(m, 0.2, -0.22, 2);
    A(m, 'seau', geoDe(g => { g.cyl(0.014, 0.011, 0.02, 6, BOIS); g.box(0.002, 0.1, 0.002, 0xd8d2c8, { y: 0.02 }); }), monte(0, 0, 0.06, 0.12, 0.9)); A(m, 'manivelle', geoDe(g => g.box(0.006, 0.05, 0.006, FER, { y: 0.0 })), { pivot: [0.12, 0.15, 0], axis: 'x', speed: 1.8 });
    A(m, 'porteuse', dame(0x7a8a6a), trajet([[0.12, 0.06], [0.4, 0.4], [0.7, 0.3]], 0.022, 0)); A(m, 'cheval', geoDe(g => { g.box(0.016, 0.022, 0.05, 0x7a5236, { y: 0.016 }); g.box(0.012, 0.02, 0.016, 0x7a5236, { y: 0.02, z: 0.03, rx: 0.9 }); }), (t, o) => o.makeRotationY(0.4 + Math.PI / 2).multiply(new THREE.Matrix4().makeRotationX(Math.max(0, Math.sin(t * 0.7)) * 0.25)).setPosition(-0.28, 0, 0.36));
    A(m, 'pigeons', oiseaux(), { pivot: [0, 0.3, 0], speed: 1 }); A(m, 'enfant', enfant(ROUGE), trajet(tour6(0.3), 0.07, 0, { loop: true }));
    return m;
  },
  taverne(rng, v) {
    const m = M(), F = cadre(m, -0.08, -0.12), toit = v % 2 ? rng.pick(TUILE) : rng.pick(ARDOISE);
    logis(F, rng, 0.46, 0.24, 0.17, { forme: 'pignon', toit, colombage: v % 3 !== 2, cheminees: 2, fumee: 0.8, porteX: -0.1 });
    logis(cadre(m, 0.36, 0.05, Math.PI / 2), rng, 0.3, 0.16, 0.09, { forme: 'pignon', toit, etages: 1, fen: false, porte: false, cheminees: 0, mur: 0xd9c9a8 });                  // écurie
    for (let k = 0; k < 3; k++) m.body.box(0.006, 0.07, 0.06, BRUN, { x: 0.275, z: -0.04 + k * 0.09 });
    m.body.box(0.004, 0.05, 0.004, FER, { x: -0.18, y: 0.12, z: 0.03 }); m.body.box(0.06, 0.004, 0.004, FER, { x: -0.18, y: 0.17, z: 0.05 });
    A(m, 'enseigne', geoDe(g => { g.box(0.045, 0.035, 0.004, 0x3a6a4a, { y: -0.03 }); g.ball(0.01, OR, { y: -0.03, z: 0.004 }, 0); }), balance(-0.18, 0.168, 0.075, 0.3, 2.5, 'z'));
    for (const [x, z] of [[-0.3, 0.3], [-0.05, 0.36], [0.2, 0.42]]) { m.body.box(0.09, 0.006, 0.05, BOIS, { x, y: 0.03, z }); m.body.box(0.006, 0.03, 0.04, BOIS, { x, z }); for (const s of [-1, 1]) m.body.box(0.09, 0.005, 0.016, BOIS, { x, y: 0.016, z: z + s * 0.045 }); m.body.cyl(0.006, 0.005, 0.012, 6, 0xd8d2c8, { x: x + 0.02, y: 0.036, z }); } // tables et bancs
    tonneaux(m, -0.42, 0.08, 4); tonneaux(m, 0.05, 0.08, 2); lanterne(m, -0.02, 0.06); lanterne(m, 0.5, 0.4); arbre(m, -0.6, 0.4, 1.1); m.body.box(0.1, 0.03, 0.035, PIERRE, { x: 0.56, z: -0.2 });
    A(m, 'servante', dame(0xa85a4a), trajet([[-0.18, 0.04], [-0.3, 0.26], [-0.05, 0.3], [0.2, 0.36]], 0.03, 0)); A(m, 'buveur', perso(0x6a4a3a), trajet([[0.6, 0.6], [0.3, 0.5], [0.0, 0.44]], 0.02, 0));
    A(m, 'diligence', carrosse(0x7a3a2a), trajet([[0.85, 0.3], [0.5, 0.2], [0.4, -0.1], [0.62, -0.4], [0.85, -0.2]], 0.05, 0, { loop: true })); A(m, 'palefrenier', perso(0x8a6a4a, 0x5b3a1e), trajet([[0.3, 0.05], [0.5, -0.15], [0.56, -0.26]], 0.02, 0));
    A(m, 'chien', geoDe(g => { g.box(0.008, 0.01, 0.022, 0x8a5a3a, { y: 0.006 }); g.box(0.007, 0.008, 0.008, 0x8a5a3a, { y: 0.012, z: 0.014 }); }), trajet([[-0.4, 0.5], [-0.1, 0.52], [0.1, 0.6], [-0.3, 0.62]], 0.05, 0, { loop: true }));
    return m;
  },
  eglise(rng, v) {
    const m = M(), F = cadre(m, 0, -0.05), mur = rng.pick([0xe9e0ca, 0xddd3bc, 0xd8cdb4]), toit = rng.pick(ARDOISE);
    F.b(0.24, 0.2, 0.52, mur, 0, 0).b(0.25, 0.014, 0.53, PIERRE, 0, 0).toit(0.26, 0.54, 0.12, toit, 0, 0, 0.2, true);
    m.body.cyl(0.12, 0.12, 0.18, 10, mur, { z: -0.31 }); m.body.cone(0.13, 0.09, 10, toit, { y: 0.18, z: -0.31 });                                                                 // abside
    for (const s of [-1, 1]) for (let k = 0; k < 4; k++) { F.b(0.03, 0.15, 0.03, PIERRE, s * 0.135, -0.2 + k * 0.13); F.w(0.006, 0.08, 0.035, s * 0.122, -0.135 + k * 0.13, 0.07, 0x9ad0f0); } // contreforts, vitraux
    clocher(F, 0.14, 0.34 + (v % 2) * 0.06, mur, toit, 0, 0.3, 0, 0.2 + (v % 3) * 0.04); F.b(0.05, 0.08, 0.008, BRUN, 0, 0.372).w(0.05, 0.05, 0.006, 0, 0.372, 0.13, 0xf0b0d0);      // portail, rosace
    for (let k = 0; k < 6; k++) { const x = 0.32 + (k % 3) * 0.08, z = -0.3 + Math.floor(k / 3) * 0.1; m.body.box(0.006, 0.035, 0.006, PIERRE, { x, z }); m.body.box(0.02, 0.006, 0.006, PIERRE, { x, y: 0.022, z }); } // cimetière
    for (const [a, b, c, d] of [[0.24, -0.4, 0.56, -0.4], [0.56, -0.4, 0.56, -0.1], [0.24, -0.1, 0.56, -0.1]]) haie(m, a, b, c, d, 0.022, PIERRE);
    arbre(m, -0.42, -0.25, 1.2); arbre(m, -0.48, 0.2, 1.0); m.body.cone(0.035, 0.16, 8, 0x3f6a4a, { x: 0.4, z: 0.3 }); pave(m, 0.2, 0.3, 0, 0.56); lanterne(m, -0.14, 0.5); lanterne(m, 0.14, 0.5);
    A(m, 'cloche', geoDe(g => { g.cyl(0.012, 0.026, 0.035, 8, OR, { y: -0.04 }); g.ball(0.006, NOIR, { y: -0.042 }, 0); }), balance(0, 0.33 + (v % 2) * 0.06 - 0.04, 0.25, 0.6, 2.6));
    A(m, 'cure', perso(NOIR, NOIR, NOIR), trajet([[0, 0.46], [0.2, 0.56], [0.4, 0.1], [0.4, -0.05]], 0.018, 0)); A(m, 'fidele', dame(0x4a4654), trajet([[0, 0.8], [0, 0.44]], 0.02, 0)); A(m, 'fidele2', perso(0x6a4a3a), trajet([[-0.3, 0.75], [-0.04, 0.46]], 0.018, 0));
    A(m, 'corneilles', oiseaux(0x2a2730, 0.14), { pivot: [0, 0.62, 0.25], speed: 0.9 });
    return m;
  },
  jardin(rng, v) {
    const m = M(); m.body.box(1.1, 0.004, 0.08, 0xd9cfa8, {}); m.body.box(0.08, 0.004, 1.1, 0xd9cfa8, {}); m.body.cyl(0.2, 0.2, 0.004, 16, 0xd9cfa8);                                  // allées de gravier
    for (const [sx, sz] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) {                                                                                                                 // quatre parterres de buis
      const x = sx * 0.32, z = sz * 0.32; m.body.box(0.36, 0.008, 0.36, 0x8fb63c, { x, z });
      for (const [a, b, c, d] of [[-1, -1, 1, -1], [1, -1, 1, 1], [1, 1, -1, 1], [-1, 1, -1, -1]]) haie(m, x + a * 0.17, z + b * 0.17, x + c * 0.17, z + d * 0.17, 0.022);
      if (v % 2) { m.body.cyl(0.06, 0.06, 0.012, 10, [0xe2504a, 0xf2c94c, 0xb57ae0, 0xf07aa8][(sx + 1) + (sz + 1) / 2], { x, z }); m.body.cone(0.022, 0.07, 8, BUIS, { x, z }); }
      else { for (let k = 0; k < 4; k++) m.body.ball(0.022, [0xe2504a, 0xf2c94c, 0xb57ae0, 0xf07aa8][k], { x: x + Math.cos(k * 1.57) * 0.08, y: 0.016, z: z + Math.sin(k * 1.57) * 0.08 }, 1); m.body.ball(0.03, BUIS, { x, y: 0.03, z }, 1); }
      m.body.cone(0.022, 0.08, 8, BUIS, { x: sx * 0.12, z: sz * 0.12 }); m.body.box(0.02, 0.03, 0.02, PIERRE, { x: sx * 0.52, z: sz * 0.12 }); m.body.ball(0.012, BLANC, { x: sx * 0.52, y: 0.04, z: sz * 0.12 }, 1);      // topiaires, vases
    }
    m.body.cyl(0.11, 0.12, 0.022, 14, PIERRE); m.body.cyl(0.095, 0.095, 0.004, 14, EAU, { y: 0.021 }); m.body.cyl(0.012, 0.016, 0.05, 8, PIERRE); m.body.cyl(0.03, 0.012, 0.012, 8, PIERRE, { y: 0.05 });
    for (const s of [-1, 1]) { banc(m, s * 0.26, 0.07, Math.PI / 2); arbre(m, s * 0.62, 0.62, 0.9); arbre(m, s * 0.62, -0.62, 0.9); lanterne(m, s * 0.07, 0.5); }
    m.body.box(0.03, 0.05, 0.03, PIERRE, { z: -0.56 }); m.body.box(0.014, 0.05, 0.012, BLANC, { y: 0.05, z: -0.56 }); m.body.ball(0.009, BLANC, { y: 0.108, z: -0.56 }, 1);                    // statue au fond
    A(m, 'jet', jet(0.1, 0.01), pulse(0, 0.06, 0, 4, 0.3)); A(m, 'promeneur', perso(0x3a4a6a), trajet([[0, 0.7], [0, 0.22], [0.22, 0], [0.7, 0]], 0.02, 0)); A(m, 'promeneuse', dame(0xd8a8c8), trajet([[-0.7, 0], [-0.22, 0], [0, -0.22], [0, -0.5]], 0.018, 0));
    A(m, 'jardinier', perso(0x6a7a4a, 0xc9a85a), trajet([[0.32, 0.12], [0.5, 0.32], [0.32, 0.5]], 0.015, 0)); A(m, 'papillons', oiseaux(0xf2c94c, 0.1), { pivot: [0.32, 0.08, 0.32], speed: 1.6 }); A(m, 'ombrelle', geoDe(g => { g.cone(0.012, 0.026, 6, 0xf0e0a0); g.ball(0.007, 0xf0c8a0, { y: 0.04 }, 0); g.cone(0.022, 0.01, 8, BLANC, { y: 0.056 }); }), trajet(tour6(0.24), 0.016, 0, { loop: true }));
    return m;
  },
  ecole(rng, v) {
    const m = M(), F = cadre(m, -0.05, -0.2), toit = v % 2 ? rng.pick(TUILE) : rng.pick(ARDOISE);
    const top = logis(F, rng, 0.42, 0.2, 0.15, { forme: 'croupe', toit, cheminees: 1, fumee: 0.4, cols: 5 }); F.b(0.05, 0.05, 0.05, BLANC, 0, 0, top - 0.02).tronc(0.07, 0.07, 0.05, 0.05, toit, 0, 0, top + 0.03);   // clocheton
    logis(cadre(m, 0.36, -0.12, Math.PI / 2), rng, 0.2, 0.12, 0.08, { forme: 'pignon', toit, etages: 1, porte: false, cheminees: 0 });                                                  // préau
    pave(m, 0.6, 0.4, 0, 0.22, 0, 0xcdbf9e); for (const [a, b, c, d] of [[-0.34, 0.44, 0.34, 0.44], [-0.34, 0.0, -0.34, 0.44], [0.34, 0.0, 0.34, 0.44]]) grille(m, a, b, c, d, 0.03);
    arbre(m, -0.2, 0.3, 1.1); arbre(m, 0.2, 0.3, 1.1); banc(m, 0, 0.38); m.body.box(0.05, 0.035, 0.004, NOIR, { x: -0.5, y: 0.03, z: 0.0, ry: 0.5 }); lanterne(m, -0.42, 0.5);
    A(m, 'cloche', geoDe(g => g.cyl(0.006, 0.012, 0.018, 6, OR, { y: -0.02 })), balance(-0.05, top + 0.03, -0.2, 0.6, 3)); A(m, 'maitre', perso(NOIR), trajet([[-0.05, -0.08], [-0.1, 0.1], [0.1, 0.14]], 0.015, 0));
    ['enfant', 'enfant2', 'enfant3', 'enfant4'].forEach((id, i) => A(m, id, enfant([ROUGE, 0x3a6fd8, 0xf2c94c, 0x3fa86b][i]), trajet([[-0.25, 0.12], [0.25, 0.14], [0.26, 0.38], [-0.26, 0.36]].map(([x, z]) => [x * (1 - i * 0.15), z]), (i % 2 ? -1 : 1) * (0.05 + i * 0.012), 0, { loop: true })));
    A(m, 'cerceau', geoDe(g => g.add(new THREE.TorusGeometry(0.012, 0.002, 4, 10), BOIS, { y: 0.012 })), trajet([[-0.2, 0.2], [0.2, 0.2]], 0.06, 0));
    return m;
  },
  fontaine(rng, v) {
    const m = M(); pave(m, 0.9, 0.9, 0, 0, Math.PI / 4); m.body.cyl(0.24, 0.26, 0.04, 8, PIERRE); m.body.cyl(0.21, 0.21, 0.004, 8, EAU, { y: 0.038 });
    m.body.cyl(0.03, 0.045, 0.12, 8, PIERRE); m.body.cyl(0.1, 0.03, 0.02, 10, PIERRE, { y: 0.12 }); m.body.cyl(0.085, 0.085, 0.004, 10, EAU, { y: 0.138 }); m.body.cyl(0.016, 0.022, 0.08, 8, PIERRE, { y: 0.14 });
    if (v % 2) { m.body.cyl(0.05, 0.016, 0.014, 10, PIERRE, { y: 0.22 }); m.body.ball(0.016, OR, { y: 0.25 }, 1); } else { m.body.box(0.02, 0.05, 0.016, BLANC, { y: 0.22 }); m.body.ball(0.011, BLANC, { y: 0.282 }, 1); }
    for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + Math.PI / 4; m.body.ball(0.02, PIERRE, { x: Math.cos(a) * 0.22, y: 0.05, z: Math.sin(a) * 0.22 }, 1); banc(m, Math.cos(a) * 0.42, Math.sin(a) * 0.42, -a + Math.PI / 2); lanterne(m, Math.cos(a + 0.785) * 0.5, Math.sin(a + 0.785) * 0.5); }
    arbre(m, 0.6, 0.6, 1); arbre(m, -0.6, -0.6, 1); etal(m, -0.56, 0.5, 0.8, ROUGE);
    A(m, 'jet', jet(0.09, 0.012), pulse(0, 0.22, 0, 5, 0.3)); for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2; A(m, 'jet' + k, jet(0.05, 0.006), pulse(Math.cos(a) * 0.14, 0.04, Math.sin(a) * 0.14, 4 + k, 0.4)); }
    A(m, 'pigeons', oiseaux(0x8a8f99, 0.3), { pivot: [0, 0.36, 0], speed: 0.7 }); A(m, 'porteuse', dame(0x7a8a6a), trajet([[0.27, 0.05], [0.6, 0.2], [0.8, 0.0]], 0.02, 0)); rue(m, 0.74, { carrosse: v % 2 === 0 });
    A(m, 'enfant', enfant(ROUGE), trajet(tour6(0.34), 0.07, 0, { loop: true }));
    return m;
  },
  statue(rng, v) {
    const m = M(); pave(m, 0.8, 0.8, 0, 0, Math.PI / 4); m.body.box(0.3, 0.02, 0.4, PIERRE, {}); m.body.box(0.24, 0.02, 0.34, PIERRE, { y: 0.02 }); m.body.box(0.14, 0.16, 0.24, BLANC, { y: 0.04 }); m.body.box(0.16, 0.012, 0.26, PIERRE, { y: 0.2 });
    const br = v % 2 ? 0x6a8a7a : 0x7a6a4a;                                                                                                                                         // bronze patiné ou doré
    m.body.box(0.04, 0.05, 0.13, br, { y: 0.26 }); for (const [x, z] of [[-1, 0.04], [1, 0.04], [-1, -0.04], [1, -0.04]]) m.body.box(0.01, 0.05, 0.012, br, { x: x * 0.014, y: 0.212, z }); m.body.box(0.03, 0.05, 0.03, br, { y: 0.3, z: 0.07, rx: 0.7 }); // cheval
    m.body.box(0.024, 0.06, 0.02, br, { y: 0.31 }); m.body.ball(0.012, br, { y: 0.385 }, 1); m.body.box(0.03, 0.006, 0.012, br, { y: 0.396 }); m.body.box(0.006, 0.006, 0.06, br, { x: 0.02, y: 0.35, z: 0.03, rx: -0.6 });      // cavalier, bras tendu
    for (const [a, b, c, d] of [[-0.22, -0.26, 0.22, -0.26], [0.22, -0.26, 0.22, 0.26], [0.22, 0.26, -0.22, 0.26], [-0.22, 0.26, -0.22, -0.26]]) grille(m, a, b, c, d, 0.035);
    for (const [x, z] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) { lanterne(m, x * 0.3, z * 0.34, 0.18); m.body.cone(0.03, 0.09, 8, BUIS, { x: x * 0.5, z: z * 0.2 }); }
    m.body.add(new THREE.TorusGeometry(0.03, 0.008, 5, 12), 0x4f8a3a, { y: 0.045, z: 0.2, rx: 1.2 }); banc(m, 0.5, 0.5, -0.8); banc(m, -0.5, 0.5, 0.8); arbre(m, 0.6, -0.5, 1); arbre(m, -0.6, -0.5, 1);
    A(m, 'garde', soldat(), trajet([[-0.3, 0.36], [0.3, 0.36]], 0.02, 0)); A(m, 'garde2', soldat(), trajet([[0.3, -0.36], [-0.3, -0.36]], 0.02, 0)); rue(m, 0.74, { carrosse: true });
    A(m, 'pigeons', oiseaux(0x8a8f99, 0.12), { pivot: [0, 0.44, 0], speed: 1 }); drapeau(m, 0.36, 0, 0.0); drapeau(m, -0.36, 0, 0.0);
    return m;
  },
  academie(rng, v) {
    const m = M(), F = cadre(m, 0, -0.12), mur = rng.pick(MURS), toit = rng.pick(ARDOISE);
    logis(F, rng, 0.7, 0.26, 0.2, { mur, toit, forme: 'croupe', cheminees: 2, porte: false, volet: null, cols: 9 });
    F.b(0.3, 0.02, 0.1, PIERRE, 0, 0.17).b(0.26, 0.012, 0.08, PIERRE, 0, 0.16, 0.02); colonnade(F, 6, 0.26, 0.15, 0, 0.18, 0.032); fronton(F, 0.3, 0.06, 0, 0.18, 0.196); F.b(0.05, 0.09, 0.008, BRUN, 0, 0.134, 0.03);
    m.body.cyl(0.11, 0.11, 0.07, 12, mur, { y: 0.28, z: -0.12 }); m.body.add(new THREE.SphereGeometry(0.115, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), v % 2 ? 0x6a9a8a : toit, { y: 0.35, z: -0.12 }); m.body.cyl(0.012, 0.016, 0.04, 6, OR, { y: 0.46, z: -0.12 });   // coupole
    m.body.cyl(0.05, 0.05, 0.1, 10, mur, { x: 0.3, y: 0.2, z: -0.12 }); A(m, 'observatoire', geoDe(g => { g.add(new THREE.SphereGeometry(0.055, 10, 5, 0, Math.PI * 2, 0, Math.PI / 2), 0xb8bcc6); g.box(0.012, 0.05, 0.06, NOIR, { y: 0.01, z: 0.02, rx: 0.5 }); g.cyl(0.006, 0.008, 0.05, 6, OR, { y: 0.03, z: 0.04, rx: 0.9 }); }), { pivot: [0.3, 0.3, -0.12], speed: 0.25 }); // coupole tournante et sa lunette
    pave(m, 0.4, 0.3, 0, 0.36); for (const s of [-1, 1]) { lanterne(m, s * 0.22, 0.3); m.body.cone(0.028, 0.08, 8, BUIS, { x: s * 0.42, z: 0.14 }); arbre(m, s * 0.6, 0.5, 0.9); m.body.box(0.03, 0.05, 0.03, PIERRE, { x: s * 0.2, z: 0.48 }); m.body.ball(0.016, 0x7a6a4a, { x: s * 0.2, y: 0.066, z: 0.48 }, 1); }
    A(m, 'savant', perso(0x4a3a5a, BLANC), trajet([[0, 0.1], [0.1, 0.4], [0.4, 0.5]], 0.018, 0)); A(m, 'savant2', perso(NOIR, BLANC), trajet([[-0.4, 0.5], [-0.1, 0.36], [0, 0.08]], 0.016, 0)); A(m, 'globe', geoDe(g => { g.ball(0.022, 0x5a8ab0, {}, 1); g.box(0.05, 0.003, 0.003, OR); }), { pivot: [-0.2, 0.09, 0.48], speed: 0.8 });
    m.body.box(0.03, 0.05, 0.03, PIERRE, { x: -0.2, z: 0.48 }); rue(m, 0.8, { carrosse: true, attelage: v % 2 === 0 }); drapeau(m, 0, 0.5, -0.12, undefined, 0.08);
    return m;
  },
  theatre(rng, v) {
    const m = M(), F = cadre(m, 0, -0.1), mur = rng.pick(MURS), toit = rng.pick(ARDOISE);
    F.b(0.56, 0.24, 0.5, mur, 0, 0).b(0.57, 0.014, 0.51, PIERRE, 0, 0).b(0.58, 0.012, 0.52, BLANC, 0, 0, 0.228).tronc(0.58, 0.52, 0.09, 0.55, toit, 0, 0, 0.24).b(0.3, 0.1, 0.24, mur, 0, -0.1, 0.3).tronc(0.32, 0.26, 0.05, 0.4, toit, 0, -0.1, 0.4); // salle, cage de scène
    F.b(0.5, 0.03, 0.1, PIERRE, 0, 0.3); colonnade(F, 6, 0.44, 0.17, 0, 0.3, 0.03); fronton(F, 0.5, 0.07, 0, 0.3, 0.214); for (let k = 0; k < 3; k++) { F.b(0.04, 0.09, 0.008, BRUN, -0.12 + k * 0.12, 0.252, 0.03); F.w(0.04, 0.05, 0.006, -0.12 + k * 0.12, 0.252, 0.14); }
    for (const s of [-1, 1]) { fenetres(cadre(m, s * 0.281, -0.1, Math.PI / 2), 0.44, 0.0, 0.03, 0.2, 5, 2, null, 0, 0, [s]); F.b(0.05, 0.07, 0.004, v % 2 ? ROUGE : 0xe2b84a, s * 0.2, 0.254, 0.04); lanterne(m, s * 0.3, 0.3, 0.18); lanterne(m, s * 0.12, 0.42, 0.18); }
    m.body.ball(0.018, OR, { y: 0.31, z: 0.2 }, 1); pave(m, 0.7, 0.3, 0, 0.5); arbre(m, 0.62, 0.3, 0.9); arbre(m, -0.62, 0.3, 0.9);
    A(m, 'carrosse', carrosse(), trajet([[-0.85, 0.5], [-0.3, 0.46], [0.3, 0.46], [0.85, 0.5]], 0.05, 0, { flip: false })); A(m, 'carrosse2', carrosse(0x3a2a4a), trajet([[0.85, 0.62], [0.3, 0.58], [-0.3, 0.58], [-0.85, 0.62]], 0.04, 0, { flip: false }));
    A(m, 'spectateur', perso(0x3a3a5a), trajet([[0.3, 0.44], [0.05, 0.28], [0, 0.18]], 0.02, 0)); A(m, 'spectatrice', dame(0xc85a7a), trajet([[-0.3, 0.44], [-0.1, 0.28], [-0.04, 0.18]], 0.018, 0)); A(m, 'crieur', perso(ROUGE), trajet([[-0.2, 0.36], [0.2, 0.36]], 0.03, 0));
    drapeau(m, 0, 0.45, -0.2, undefined, 0.08);
    return m;
  },
  hopital(rng, v) {
    const m = M(), mur = rng.pick(MURS), toit = v % 2 ? rng.pick(TUILE) : rng.pick(ARDOISE), F = cadre(m, 0, 0);
    logis(F, rng, 0.66, 0.18, 0.17, { mur, toit, lz: -0.34, cheminees: 3, fumee: 0.4, volet: null, cols: 8, porte: false });
    for (const s of [-1, 1]) logis(cadre(m, s * 0.33, 0.0, Math.PI / 2 * s), rng, 0.5, 0.16, 0.15, { mur, toit, volet: null, cheminees: 1, porte: false, cols: 6 });
    clocher(F, 0.1, 0.3, mur, toit, 0, -0.34, 0, 0.14); F.b(0.04, 0.06, 0.008, BRUN, 0, -0.245);
    for (let k = 0; k < 6; k++) for (const s of [-1, 1]) F.cyl(0.008, 0.01, 0.07, 6, BLANC, s * 0.235, -0.2 + k * 0.09);                                                            // galerie du cloître
    for (const s of [-1, 1]) F.b(0.03, 0.008, 0.5, toit, s * 0.235, 0.02, 0.07);
    m.body.box(0.36, 0.006, 0.4, 0x8fb63c, { z: 0.04 }); m.body.box(0.36, 0.008, 0.04, 0xd9cfa8, { z: 0.04 }); m.body.box(0.04, 0.008, 0.4, 0xd9cfa8, { z: 0.04 }); puitsP(m, 0, 0.04);    // jardin des simples
    for (const [x, z] of [[0.1, 0.16], [-0.1, 0.16], [0.1, -0.08], [-0.1, -0.08]]) for (let k = 0; k < 3; k++) m.body.ball(0.012, k % 2 ? 0x6c9c3a : 0xb57ae0, { x: x - 0.03 + k * 0.03, y: 0.012, z }, 0);
    grille(m, -0.24, 0.3, 0.24, 0.3, 0.04); lanterne(m, 0.3, 0.36); lanterne(m, -0.3, 0.36); arbre(m, 0.6, 0.5, 0.9); arbre(m, -0.6, 0.5, 0.9);
    A(m, 'soeur', dame(BLANC), trajet([[-0.16, -0.2], [0.16, -0.2], [0.16, 0.24], [-0.16, 0.24]], 0.016, 0, { loop: true })); A(m, 'soeur2', dame(0x4a4654), trajet([[0.16, 0.24], [-0.16, 0.24], [-0.16, -0.2], [0.16, -0.2]], 0.014, 0, { loop: true }));
    A(m, 'medecin', perso(NOIR), trajet([[0, -0.24], [0, 0.3], [0.3, 0.5]], 0.018, 0)); A(m, 'charrette', charrette(BLANC), trajet([[0.85, 0.5], [0.2, 0.44], [-0.85, 0.5]], 0.04, 0, { flip: false })); A(m, 'cloche', geoDe(g => g.cyl(0.006, 0.014, 0.02, 6, OR, { y: -0.02 })), balance(0, 0.27, -0.29, 0.5, 2.8));
    return m;
  },
  cathedrale(rng, v) {
    const m = M(), F = cadre(m, 0, -0.05), mur = rng.pick([0xe9e0ca, 0xddd3bc, 0xd8cdb4]), toit = rng.pick(ARDOISE);
    F.b(0.26, 0.34, 0.74, mur, 0, -0.05).toit(0.28, 0.76, 0.14, toit, 0, -0.05, 0.34, true).b(0.6, 0.3, 0.2, mur, 0, -0.14).toit(0.62, 0.22, 0.1, toit, 0, -0.14, 0.3);                    // nef, transept
    m.body.cyl(0.13, 0.13, 0.3, 10, mur, { z: -0.47 }); m.body.cone(0.14, 0.1, 10, toit, { y: 0.3, z: -0.47 }); F.tronc(0.07, 0.07, 0.3, 0.02, toit, 0, -0.14, 0.44).b(0.004, 0.03, 0.004, OR, 0, -0.14, 0.74); // chevet, flèche de croisée
    for (const s of [-1, 1]) { for (let k = 0; k < 5; k++) { const z = -0.32 + k * 0.13; if (Math.abs(z + 0.14) < 0.11) continue; F.b(0.03, 0.2, 0.04, PIERRE, s * 0.21, z).b(0.1, 0.012, 0.02, PIERRE, s * 0.16, z, 0.21, { rz: s * 0.5 }).w(0.006, 0.16, 0.05, s * 0.132, z, 0.1, [0x9ad0f0, 0xf0b0d0, 0xf2c94c][k % 3]); }
      clocher(F, 0.15, 0.5 + (v % 2) * 0.08, mur, toit, s * 0.14, 0.36, 0, v % 3 === 2 ? 0.06 : 0.24); }
    F.b(0.13, 0.36, 0.12, mur, 0, 0.36).w(0.08, 0.08, 0.006, 0, 0.422, 0.2, 0xf0b0d0).b(0.07, 0.12, 0.008, BRUN, 0, 0.422).toit(0.1, 0.03, 0.03, PIERRE, 0, 0.425, 0.12); for (const s of [-1, 1]) F.b(0.035, 0.08, 0.008, BRUN, s * 0.14, 0.437);  // rosace, trois portails
    pave(m, 0.6, 0.26, 0, 0.6); for (const s of [-1, 1]) { lanterne(m, s * 0.3, 0.5, 0.18); arbre(m, s * 0.6, 0.2, 1); m.body.box(0.6, 0.012, 0.04, PIERRE, { z: 0.46 + s * 0.0 }); }
    A(m, 'bourdon', geoDe(g => g.cyl(0.016, 0.034, 0.045, 8, OR, { y: -0.05 })), balance(-0.14, 0.46 + (v % 2) * 0.08, 0.31, 0.5, 2.2)); A(m, 'cloche', geoDe(g => g.cyl(0.012, 0.026, 0.035, 8, OR, { y: -0.04 })), balance(0.14, 0.46 + (v % 2) * 0.08, 0.31, 0.6, 2.9));
    A(m, 'pigeons', oiseaux(0x8a8f99, 0.24), { pivot: [0, 0.82, 0.3], speed: 0.7 }); A(m, 'eveque', perso(0x8a3ab0, OR, 0x8a3ab0), trajet([[0, 0.5], [0.2, 0.62], [-0.2, 0.62]], 0.015, 0, { loop: true }));
    A(m, 'pelerin', perso(0x8a6a4a), trajet([[0.6, 0.75], [0.1, 0.56], [0, 0.48]], 0.02, 0)); A(m, 'pelerine', dame(0x4a4654), trajet([[-0.6, 0.75], [-0.1, 0.56], [-0.04, 0.48]], 0.018, 0)); A(m, 'mendiant', perso(0x6a5a4a, 0x6a5a4a, 0x6a5a4a), trajet([[0.2, 0.5], [0.26, 0.52]], 0.004, 0));
    return m;
  },
  universite(rng, v) {
    const m = M(), mur = rng.pick(MURS), toit = rng.pick(ARDOISE), F = cadre(m);
    for (const [x, z, ry, w] of [[0, -0.36, 0, 0.72], [0, 0.36, 0, 0.72], [-0.3, 0, Math.PI / 2, 0.56], [0.3, 0, Math.PI / 2, 0.56]]) logis(cadre(m, x, z, ry), rng, w, 0.15, 0.16, { mur, toit, volet: null, cheminees: 1, porte: false, forme: 'pignon', cols: Math.round(w / 0.07) });
    clocher(F, 0.13, 0.34, mur, toit, 0, 0.36, 0, 0.1); F.b(0.06, 0.09, 0.16, NOIR, 0, 0.36).w(0.05, 0.05, 0.006, 0, 0.427, 0.24, BLANC);                                               // tour de l'horloge, porche
    A(m, 'aiguille', geoDe(g => g.box(0.004, 0.022, 0.004, NOIR, { y: 0 })), { pivot: [0, 0.265, 0.432], axis: 'z', speed: -0.5 });
    m.body.box(0.42, 0.006, 0.52, 0x8fb63c, {}); m.body.box(0.42, 0.008, 0.04, 0xd9cfa8, {}); m.body.box(0.04, 0.008, 0.52, 0xd9cfa8, {}); m.body.cyl(0.04, 0.045, 0.02, 8, PIERRE); arbre(m, 0.12, 0.14, 0.8); arbre(m, -0.12, -0.14, 0.8);
    for (let k = 0; k < 6; k++) for (const s of [-1, 1]) F.cyl(0.007, 0.009, 0.06, 6, BLANC, s * 0.215, -0.24 + k * 0.096); banc(m, 0.1, -0.1); banc(m, -0.1, 0.12);
    lanterne(m, 0.12, 0.52); lanterne(m, -0.12, 0.52); A(m, 'etudiant', perso(NOIR, NOIR), trajet([[0, 0.26], [0, 0], [0.18, 0]], 0.022, 0)); A(m, 'etudiant2', perso(0x3a4a6a), trajet([[-0.18, 0.2], [-0.18, -0.2], [0.18, -0.2], [0.18, 0.2]], 0.02, 0, { loop: true }));
    A(m, 'etudiant3', perso(0x6a4a3a), trajet([[0.18, 0.2], [0.18, -0.2], [-0.18, -0.2], [-0.18, 0.2]], 0.017, 0, { loop: true })); A(m, 'professeur', perso(0x8a3a3a, NOIR), trajet([[0, 0.8], [0, 0.5]], 0.018, 0)); A(m, 'pigeons', oiseaux(), { pivot: [0, 0.5, 0.36], speed: 0.9 });
    drapeau(m, 0, 0.47, 0.36, undefined, 0.06);
    return m;
  },
  seminaire(rng, v) {
    const m = M(), mur = rng.pick([0xe9e0ca, 0xddd3bc]), toit = v % 2 ? rng.pick(TUILE) : rng.pick(ARDOISE), F = cadre(m);
    for (const [x, z, ry, w] of [[0, 0.34, 0, 0.66], [-0.28, -0.02, Math.PI / 2, 0.56], [0.28, -0.02, Math.PI / 2, 0.56]]) logis(cadre(m, x, z, ry), rng, w, 0.14, 0.13, { mur, toit, volet: null, cheminees: 1, porte: false, forme: 'pignon', cols: Math.round(w / 0.07) });
    F.b(0.2, 0.2, 0.4, mur, 0, -0.34, 0, { ry: Math.PI / 2 }).toit(0.42, 0.22, 0.1, toit, 0, -0.34, 0.2); clocher(F, 0.1, 0.3, mur, toit, -0.24, -0.34, 0, 0.14);                           // chapelle
    for (let k = 0; k < 4; k++) F.w(0.02, 0.09, 0.006, -0.1 + k * 0.09, -0.238, 0.06, 0x9ad0f0);
    m.body.box(0.4, 0.006, 0.42, 0x8fb63c, { z: 0.02 }); puitsP(m, 0, 0.02); for (let k = 0; k < 5; k++) for (const s of [-1, 1]) F.cyl(0.007, 0.009, 0.06, 6, BLANC, s * 0.2, -0.16 + k * 0.09);
    for (const [x, z] of [[0.1, 0.14], [-0.1, 0.14], [0.1, -0.1], [-0.1, -0.1]]) { m.body.box(0.08, 0.008, 0.05, 0x7a5a3a, { x, z }); for (let k = 0; k < 3; k++) m.body.ball(0.01, 0x6c9c3a, { x: x - 0.025 + k * 0.025, y: 0.012, z }, 0); }
    arbre(m, 0.6, 0.55, 0.9); arbre(m, -0.6, 0.55, 0.9); m.body.cone(0.03, 0.14, 8, 0x3f6a4a, { x: 0.56, z: -0.3 });
    ['moine', 'moine2', 'moine3'].forEach((id, i) => A(m, id, perso(0x6a4a3a, 0x6a4a3a, 0x6a4a3a), trajet([[-0.15, -0.16], [0.15, -0.16], [0.15, 0.2], [-0.15, 0.2]].map(p => p), 0.012 + i * 0.002, 0, { loop: true })));
    m.parts.slice(-3).forEach((p, i) => { const f = p.move; p.move = (t, o) => f(t + i * 18, o); });                                                                                // les moines se suivent en procession
    A(m, 'cloche', geoDe(g => g.cyl(0.006, 0.014, 0.02, 6, OR, { y: -0.02 })), balance(-0.24, 0.27, -0.29, 0.5, 2.6)); A(m, 'jardinier', perso(0x6a4a3a, 0xc9a85a, 0x6a4a3a), trajet([[0.1, 0.1], [0.1, -0.06]], 0.008, 0));
    return m;
  },
  palais(rng, v) {
    const m = M(), mur = rng.pick([0xefe7d6, 0xe9e0ca, 0xf2e6cc]), toit = rng.pick(ARDOISE), F = cadre(m);
    logis(F, rng, 0.5, 0.22, 0.24, { mur, toit, lz: -0.36, cheminees: 4, fumee: 0.3, volet: null, cols: 7, porte: false, etages: 3 });
    F.b(0.2, 0.3, 0.26, mur, 0, -0.36).b(0.21, 0.012, 0.27, BLANC, 0, -0.36, 0.3); m.body.add(new THREE.SphereGeometry(0.11, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), toit, { y: 0.31, z: -0.36, sy: 1.2 }); m.body.cyl(0.012, 0.018, 0.05, 6, OR, { y: 0.44, z: -0.36 }); // pavillon central à dôme
    F.b(0.24, 0.02, 0.08, PIERRE, 0, -0.2); colonnade(F, 6, 0.2, 0.2, 0, -0.2, 0.02); fronton(F, 0.24, 0.06, 0, -0.2, 0.234); F.b(0.05, 0.1, 0.008, BRUN, 0, -0.228, 0.02);
    for (const s of [-1, 1]) { logis(cadre(m, s * 0.42, -0.1, Math.PI / 2 * s), rng, 0.5, 0.16, 0.19, { mur, toit, volet: null, cheminees: 2, porte: false, cols: 6 }); logis(cadre(m, s * 0.42, 0.22), rng, 0.2, 0.2, 0.22, { mur, toit, volet: null, cheminees: 0, porte: false, forme: 'croupe', cols: 3 }); } // ailes, pavillons d'angle
    pave(m, 0.6, 0.52, 0, 0.1); grille(m, -0.3, 0.36, -0.08, 0.36, 0.07); grille(m, 0.08, 0.36, 0.3, 0.36, 0.07); for (const s of [-1, 1]) { F.b(0.04, 0.1, 0.04, PIERRE, s * 0.08, 0.36).ball(0.014, OR, s * 0.08, 0.36, 0.11); m.body.box(0.03, 0.06, 0.03, 0xe8e2d8, { x: s * 0.14, z: 0.42 }); }
    m.body.cyl(0.06, 0.066, 0.02, 10, PIERRE, { z: 0.1 }); m.body.cyl(0.05, 0.05, 0.004, 10, EAU, { y: 0.019, z: 0.1 }); for (const s of [-1, 1]) { m.body.box(0.2, 0.008, 0.16, 0x8fb63c, { x: s * 0.3, z: 0.6 }); haie(m, s * 0.2, 0.52, s * 0.4, 0.52, 0.02); m.body.cone(0.02, 0.06, 8, BUIS, { x: s * 0.3, z: 0.6 }); lanterne(m, s * 0.12, 0.5, 0.18); }
    A(m, 'jet', jet(0.07, 0.009), pulse(0, 0.02, 0.1, 4, 0.3)); A(m, 'garde', soldat(), trajet([[-0.14, 0.44], [-0.14, 0.56]], 0.01, 0)); A(m, 'garde2', soldat(), trajet([[0.14, 0.56], [0.14, 0.44]], 0.01, 0));
    A(m, 'patrouille', geoDe(g => { for (let k = 0; k < 4; k++) { const x = (k % 2) * 0.02, z = (k >> 1) * 0.024; g.box(0.011, 0.013, 0.008, BLANC, { x, z }); g.box(0.013, 0.018, 0.009, BLEU, { x, y: 0.013, z }); g.ball(0.007, 0xf0c8a0, { x, y: 0.037, z }, 0); g.box(0.012, 0.014, 0.008, NOIR, { x, y: 0.042, z }); } }), trajet([[-0.22, 0.28], [0.22, 0.28], [0.22, -0.06], [-0.22, -0.06]], 0.02, 0, { loop: true }));
    A(m, 'carrosse', carrosse(0x8a2a3a), trajet([[0, 0.85], [0, 0.4], [0.14, 0.14], [0, -0.1], [-0.14, 0.14], [0, 0.4]], 0.05, 0, { loop: true })); A(m, 'courtisan', perso(0x8a5ab0, BLANC), trajet([[0.04, -0.14], [0.2, 0.1]], 0.016, 0)); A(m, 'courtisane', dame(0xe0b0c8), trajet([[-0.04, -0.14], [-0.2, 0.16]], 0.014, 0));
    drapeau(m, 0, 0.48, -0.36, undefined, 0.1); for (const s of [-1, 1]) drapeau(m, s * 0.42, 0.34, 0.22, undefined, 0.06);
    return m;
  },
};

// ── Commerce et expansion
const bateau = (coque = 0x6a4a30, n = 2) => geoDe(g => { g.box(0.07, 0.03, 0.2, coque, { y: 0 }); g.box(0.05, 0.03, 0.05, coque, { y: 0.004, z: 0.11 }); g.box(0.06, 0.02, 0.05, coque, { y: 0.03, z: -0.075 }); g.box(0.072, 0.006, 0.2, OR, { y: 0.026 }); for (let k = 0; k < n; k++) { const z = n === 1 ? 0 : -0.04 + k * 0.09; g.cyl(0.004, 0.005, 0.2, 5, BOIS, { y: 0.03, z }); g.box(0.09, 0.07, 0.004, BLANC, { y: 0.1, z: z + 0.004 }); g.box(0.07, 0.04, 0.004, BLANC, { y: 0.175, z: z + 0.004 }); } });
const tangue = (x, y, z, ry = 0) => (t, o) => o.makeRotationY(ry).multiply(new THREE.Matrix4().makeRotationZ(Math.sin(t * 1.3) * 0.05)).setPosition(x, y + Math.sin(t * 1.1) * 0.006, z);
/** Le quai de pierre du côté de l'eau (+z), ses bittes et ses anneaux. */
function quai(m, w = 1.1) { m.body.box(w, 0.03, 0.22, PIERRE, { z: 0.66 }); m.body.box(w, 0.012, 0.02, 0x9a9488, { y: 0.03, z: 0.76 }); for (let k = 0; k < 6; k++) m.body.cyl(0.01, 0.012, 0.022, 6, FER, { x: -w * 0.42 + k * w * 0.168, y: 0.03, z: 0.72 }); }
const docker = () => perso(0x8a6a4a, 0x5b3a1e, 0x6a5a4a);

Object.assign(EMPIRE, {
  entrepot(rng, v) {
    const m = M(), toit = v % 2 ? rng.pick(TUILE) : rng.pick(ARDOISE);
    for (const [i, z] of [-0.26, 0.08].entries()) { const F = cadre(m, -0.06, z); logis(F, rng, 0.62, 0.24, 0.16, { forme: 'pignon', toit, mur: i ? 0xd9c9a8 : 0xc9a880, etages: 2, volet: BRUN, cols: 5, porte: false, cheminees: 0 }); F.b(0.09, 0.1, 0.008, BRUN, 0, 0.123).b(0.006, 0.1, 0.008, NOIR, 0, 0.126); }
    m.body.box(0.008, 0.26, 0.008, BOIS, { x: 0.3, z: 0.24 }); m.body.box(0.008, 0.008, 0.16, BOIS, { x: 0.3, y: 0.26, z: 0.3 });                                                          // potence de levage
    A(m, 'ballot', geoDe(g => { g.box(0.04, 0.035, 0.04, 0xd8c9a0, { y: -0.035 }); g.box(0.002, 0.14, 0.002, 0x6a5a4a, { y: 0 }); }), monte(0.3, 0.36, 0.06, 0.22, 0.6));
    caisses(m, 0.4, -0.1, 4); caisses(m, 0.44, 0.1, 3); tonneaux(m, -0.5, 0.4, 4); tonneaux(m, 0.1, 0.42, 3); sacs(m, -0.2, 0.42, 5); lanterne(m, 0.56, 0.36); lanterne(m, -0.6, 0.0);
    A(m, 'chariot', charrette(0xb08a5a), trajet([[0.85, 0.5], [0.3, 0.52], [-0.4, 0.56], [-0.85, 0.4]], 0.04, 0, { flip: false })); A(m, 'chariot2', charrette(0x9a6a42), trajet(tour6(0.8, -1), 0.035, 0, { loop: true }));
    A(m, 'commis', perso(0x3a4a6a), trajet([[0.3, 0.3], [0.44, 0.0], [0.4, -0.2]], 0.02, 0)); A(m, 'portefaix', docker(), trajet([[-0.5, 0.34], [-0.06, 0.24], [0.2, 0.36]], 0.025, 0)); A(m, 'chat', geoDe(g => { g.box(0.006, 0.008, 0.018, 0x4a4654, { y: 0.004 }); g.box(0.006, 0.006, 0.006, 0x4a4654, { y: 0.01, z: 0.01 }); }), trajet([[0.38, -0.02], [0.5, 0.2], [0.36, 0.3]], 0.03, 0, { loop: true }));
    return m;
  },
  grenier(rng, v) {
    const m = M(), F = cadre(m, -0.05, -0.1), toit = v % 2 ? rng.pick(ARDOISE) : rng.pick(TUILE);
    const top = logis(F, rng, 0.4, 0.28, 0.3, { forme: 'pignon', toit, mur: rng.pick([0xe6d2b0, 0xd9c9a8]), etages: 3, volet: BRUN, cols: 4, cheminees: 0, porteX: -0.1, porteC: BRUN });
    F.b(0.07, 0.07, 0.05, 0xe6d2b0, 0, 0.14, 0.3).toit(0.09, 0.07, 0.03, toit, 0, 0.14, 0.37, true).b(0.006, 0.006, 0.1, BOIS, 0, 0.2, 0.38);                                           // lucarne à poulie
    A(m, 'sac', geoDe(g => { g.ball(0.018, 0xd8c9a0, { y: -0.02, sy: 0.8 }, 1); g.box(0.002, 0.3, 0.002, 0x6a5a4a, { y: 0 }); }), monte(-0.05, 0.14, 0.05, 0.34, 0.5));
    for (const x of [0.36, 0.5]) { m.body.cyl(0.05, 0.055, 0.2, 10, 0xd9c9a8, { x, z: -0.3 + (x - 0.36) }); m.body.cone(0.06, 0.06, 10, toit, { x, y: 0.2, z: -0.3 + (x - 0.36) }); }           // silos de pierre
    sacs(m, 0.1, 0.16, 6); sacs(m, -0.3, 0.2, 4); m.body.box(0.14, 0.004, 0.14, 0xe2c25a, { x: 0.4, z: 0.3 }); m.body.cone(0.05, 0.05, 8, 0xe2c25a, { x: 0.4, z: 0.3 }); tonneaux(m, -0.52, -0.1, 2); lanterne(m, 0.2, 0.3);
    arbre(m, -0.6, 0.45, 1); A(m, 'charrette', charrette(0xe2c25a), trajet([[0.85, 0.55], [0.1, 0.4], [-0.3, 0.44], [-0.85, 0.5]], 0.04, 0, { flip: false })); A(m, 'meunier', perso(BLANC, BLANC), trajet([[-0.05, 0.1], [0.1, 0.3], [0.36, 0.34]], 0.02, 0));
    A(m, 'vanneur', perso(0x8a6a4a, 0xc9a85a), trajet([[0.3, 0.24], [0.5, 0.36]], 0.01, 0)); A(m, 'moineaux', oiseaux(0x8a6a4a, 0.08), { pivot: [0.4, 0.12, 0.3], speed: 2 }); A(m, 'chat', geoDe(g => { g.box(0.006, 0.008, 0.018, 0xd8a050, { y: 0.004 }); g.box(0.006, 0.006, 0.006, 0xd8a050, { y: 0.01, z: 0.01 }); }), trajet([[-0.3, 0.26], [0.0, 0.2], [0.2, 0.22]], 0.025, 0));
    return m;
  },
  marche(rng, v) {
    const m = M(), toit = v % 2 ? rng.pick(TUILE) : rng.pick(ARDOISE); pave(m, 1.0, 1.0, 0, 0, Math.PI / 4);
    for (let i = 0; i < 5; i++) for (const s of [-1, 1]) { m.body.box(0.02, 0.15, 0.02, BOIS, { x: -0.28 + i * 0.14, z: s * 0.15 }); m.body.box(0.004, 0.06, 0.05, BOIS, { x: -0.28 + i * 0.14, y: 0.11, z: s * 0.125, rx: s * 0.6 }); } // la halle : poteaux et aisseliers
    m.body.roof(0.68, 0.42, 0.16, toit, { y: 0.15 }); m.body.box(0.6, 0.012, 0.012, BOIS, { y: 0.15, z: 0.15 }); m.body.box(0.6, 0.012, 0.012, BOIS, { y: 0.15, z: -0.15 }); if (v % 3 === 0) { m.body.box(0.05, 0.05, 0.05, BLANC, { y: 0.29 }); m.body.cone(0.045, 0.05, 4, toit, { y: 0.34, ry: 0.785 }); }
    for (let k = 0; k < 4; k++) { m.body.box(0.1, 0.03, 0.05, BOIS, { x: -0.21 + k * 0.14, z: 0.0 }); for (let q = 0; q < 3; q++) m.body.ball(0.01, [0xe2504a, 0xf2c94c, 0x7fb23c, 0xe98a5a][(k + q) % 4], { x: -0.24 + k * 0.14 + q * 0.03, y: 0.036, z: 0 }, 0); }
    const C = [ROUGE, 0x3a6a8a, 0xe2b84a, 0x3a7a4a, 0x8a4a8a, ROUGE]; for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3 + 0.3; etal(m, Math.cos(a) * 0.56, Math.sin(a) * 0.56, -a + Math.PI / 2, C[k]); }
    tonneaux(m, 0.36, 0.3, 3); caisses(m, -0.42, -0.26, 3); sacs(m, -0.4, 0.28, 4); lanterne(m, 0.4, -0.1); lanterne(m, -0.4, 0.06); m.body.box(0.05, 0.06, 0.004, 0xe8e2d8, { x: 0.4, y: 0.04, z: -0.3, ry: 0.5 });
    ['chaland', 'chalande', 'chaland2', 'chalande2'].forEach((id, i) => A(m, id, i % 2 ? dame([0xb05a7a, 0x7a8a6a][i >> 1]) : perso([0x6a4a3a, 0x3a4a6a][i >> 1]), trajet(tour6(0.4 + (i % 2) * 0.04, i % 2 ? -1 : 1), 0.02 + i * 0.004, 0, { loop: true })));
    A(m, 'marchande', dame(0xa85a4a), trajet([[-0.2, 0.06], [0.2, 0.06]], 0.012, 0)); A(m, 'charrette', charrette(0x7fb23c), trajet(tour6(0.8), 0.04, 0, { loop: true })); A(m, 'pigeons', oiseaux(), { pivot: [0, 0.38, 0], speed: 0.9 });
    A(m, 'chien', geoDe(g => { g.box(0.008, 0.01, 0.022, 0x8a5a3a, { y: 0.006 }); g.box(0.007, 0.008, 0.008, 0x8a5a3a, { y: 0.012, z: 0.014 }); }), trajet(tour6(0.3, -1), 0.06, 0, { loop: true })); A(m, 'balance', geoDe(g => { g.box(0.05, 0.003, 0.003, OR); g.cyl(0.01, 0.01, 0.002, 6, OR, { x: -0.022, y: -0.014 }); g.cyl(0.01, 0.01, 0.002, 6, OR, { x: 0.022, y: -0.014 }); }), balance(0.21, 0.08, 0, 0.2, 2, 'z'));
    return m;
  },
  comptoir(rng, v) {
    const m = M(), F = cadre(m, 0, -0.16), mur = rng.pick(MURS), toit = rng.pick(ARDOISE);
    const top = logis(F, rng, 0.56, 0.26, 0.22, { mur, toit, cheminees: 2, fumee: 0.3, porte: false, etages: 2, y: 0.07 }); F.b(0.56, 0.07, 0.26, mur, 0, 0).b(0.57, 0.014, 0.27, PIERRE, 0, 0);
    for (let k = 0; k < 5; k++) { F.b(0.07, 0.055, 0.008, NOIR, -0.2 + k * 0.1, 0.132).b(0.02, 0.07, 0.03, PIERRE, -0.25 + k * 0.1, 0.14); } F.b(0.02, 0.07, 0.03, PIERRE, 0.25, 0.14);          // arcades du rez-de-chaussée
    F.b(0.16, 0.03, 0.004, v % 2 ? 0x3a6a4a : BLEU, 0, 0.134, 0.085).b(0.1, 0.012, 0.005, OR, 0, 0.136, 0.094);                                                                          // enseigne
    for (let k = 0; k < 4; k++) m.body.box(0.06, 0.04, 0.045, [0xd8c9a0, 0xb05a4a, 0x5a7a9a, 0xe2c25a][k], { x: -0.4 + (k % 2) * 0.07, y: k > 1 ? 0.04 : 0, z: 0.3 });                        // ballots d'étoffes
    caisses(m, 0.36, 0.26, 4); tonneaux(m, 0.14, 0.34, 3); sacs(m, -0.12, 0.36, 4); for (let k = 0; k < 3; k++) m.body.cyl(0.014, 0.01, 0.03, 6, 0x9a6a8a, { x: 0.5 + k * 0.03, z: -0.02 }); lanterne(m, 0.3, 0.06); lanterne(m, -0.3, 0.06);
    pave(m, 0.7, 0.34, 0, 0.26); arbre(m, 0.62, 0.5, 0.9); A(m, 'negociant', perso(0x3a4a6a, NOIR), trajet([[0, 0.02], [0.2, 0.2], [0.36, 0.16]], 0.018, 0)); A(m, 'commis', perso(0x6a4a3a), trajet([[-0.36, 0.2], [-0.1, 0.26], [0.1, 0.24]], 0.02, 0));
    A(m, 'portefaix', docker(), trajet([[0.4, 0.4], [0.1, 0.02]], 0.022, 0)); A(m, 'chariot', charrette(0x5a7a9a), trajet([[-0.85, 0.5], [0, 0.5], [0.85, 0.5]], 0.045, 0, { flip: false })); A(m, 'balance', geoDe(g => { g.box(0.06, 0.004, 0.004, OR); g.cyl(0.012, 0.012, 0.002, 6, OR, { x: -0.026, y: -0.02 }); g.cyl(0.012, 0.012, 0.002, 6, OR, { x: 0.026, y: -0.02 }); }), balance(-0.3, 0.1, 0.1, 0.2, 1.8, 'z'));
    m.body.box(0.006, 0.1, 0.006, FER, { x: -0.3, z: 0.1 }); drapeau(m, 0, top, -0.16, undefined, 0.08);
    return m;
  },
  port(rng, v) {
    const m = M(), toit = v % 2 ? rng.pick(TUILE) : rng.pick(ARDOISE); quai(m); pave(m, 1.0, 0.4, 0, 0.36);
    logis(cadre(m, -0.3, -0.2), rng, 0.4, 0.2, 0.15, { forme: 'pignon', toit, mur: 0xd9c9a8, volet: BRUN, etages: 2, cheminees: 1, fumee: 0.3 });                                          // capitainerie
    logis(cadre(m, 0.3, -0.16, 0.2), rng, 0.34, 0.22, 0.12, { forme: 'pignon', toit, mur: 0xc9a880, volet: BRUN, etages: 1, cheminees: 0, porte: false });                                  // magasin
    m.body.cyl(0.05, 0.06, 0.06, 8, PIERRE, { x: 0.34, z: 0.56 }); m.body.box(0.05, 0.14, 0.05, BOIS, { x: 0.34, y: 0.06, z: 0.56 }); m.body.box(0.012, 0.012, 0.34, BOIS, { x: 0.34, y: 0.2, z: 0.7, rx: -0.4 }); // grue à cage d'écureuil
    A(m, 'roue', geoDe(g => { g.cyl(0.05, 0.05, 0.03, 10, BOIS, { rz: Math.PI / 2 }); g.box(0.034, 0.1, 0.008, BRUN); g.box(0.034, 0.008, 0.1, BRUN); }), { pivot: [0.34, 0.1, 0.5], axis: 'x', speed: 1.4 });
    A(m, 'charge', geoDe(g => { g.box(0.04, 0.035, 0.04, 0xb08a5a, { y: -0.035 }); g.box(0.002, 0.2, 0.002, 0x6a5a4a); }), monte(0.34, 0.86, 0.03, 0.2, 0.7));
    m.body.box(0.1, 0.012, 0.3, BOIS, { x: -0.3, y: 0.012, z: 0.9 }); for (let k = 0; k < 3; k++) for (const s of [-1, 1]) m.body.cyl(0.008, 0.008, 0.16, 5, BRUN, { x: -0.3 + s * 0.05, y: -0.12, z: 0.8 + k * 0.1 });                 // ponton
    A(m, 'navire', bateau(0x6a4a30, 2 + (v % 2)), tangue(0.05, -0.1, 0.96, Math.PI / 2)); A(m, 'barque', geoDe(g => { g.box(0.03, 0.014, 0.08, 0x8a5a3a); g.box(0.02, 0.014, 0.02, 0x8a5a3a, { z: 0.045 }); }), tangue(-0.44, -0.11, 0.92, 0.3));
    tonneaux(m, -0.02, 0.5, 4); caisses(m, 0.1, 0.36, 4); sacs(m, -0.2, 0.52, 4); lanterne(m, -0.5, 0.56); lanterne(m, 0.5, 0.4); m.body.box(0.1, 0.004, 0.1, 0x6a5a4a, { x: -0.5, y: 0.03, z: 0.66 }); m.body.add(new THREE.TorusGeometry(0.02, 0.006, 4, 8).rotateX(Math.PI / 2), 0xd8c9a0, { x: 0.16, y: 0.036, z: 0.68 });
    A(m, 'docker', docker(), trajet([[0.1, 0.4], [0.2, 0.66]], 0.02, 0)); A(m, 'docker2', docker(), trajet([[-0.1, 0.5], [-0.3, 0.7], [-0.3, 0.98]], 0.022, 0.012)); A(m, 'capitaine', perso(BLEU, NOIR), trajet([[-0.3, -0.08], [-0.1, 0.3], [0.0, 0.62]], 0.018, 0));
    A(m, 'chariot', charrette(0xb08a5a), trajet([[0.85, 0.3], [0.2, 0.26], [-0.5, 0.3], [-0.85, 0.2]], 0.04, 0, { flip: false })); A(m, 'mouettes', oiseaux(BLANC, 0.3), { pivot: [0, 0.4, 0.7], speed: -0.7 }); drapeau(m, -0.3, 0.24, -0.2, undefined, 0.08);
    return m;
  },
  banque(rng, v) {
    const m = M(), F = cadre(m, 0, -0.14), mur = rng.pick([0xefe7d6, 0xe9e0ca]);
    logis(F, rng, 0.52, 0.34, 0.22, { mur, forme: v % 2 ? 'croupe' : 'plat', toit: rng.pick(ARDOISE), volet: null, cheminees: 2, porte: false, cols: 6 });
    for (let k = 0; k < 3; k++) F.b(0.5 - k * 0.04, 0.012, 0.12 - k * 0.025, PIERRE, 0, 0.21 - k * 0.012, k * 0.012); colonnade(F, 6, 0.4, 0.17, 0, 0.21, 0.036); fronton(F, 0.46, 0.07, 0, 0.21, 0.22);
    F.b(0.06, 0.1, 0.01, 0x4a3a2a, 0, 0.172, 0.036).ball(0.02, OR, 0, 0.212, 0.25); for (const s of [-1, 1]) for (let k = 0; k < 2; k++) F.b(0.035, 0.05, 0.004, FER, s * (0.1 + k * 0.08), 0.172, 0.06);  // porte de bronze, fenêtres grillées
    pave(m, 0.6, 0.3, 0, 0.3); for (const s of [-1, 1]) { lanterne(m, s * 0.26, 0.2, 0.18); m.body.cone(0.026, 0.07, 8, BUIS, { x: s * 0.4, z: 0.12 }); m.body.box(0.04, 0.03, 0.04, PIERRE, { x: s * 0.4, z: 0.12 }); arbre(m, s * 0.62, 0.5, 0.9); }
    A(m, 'fourgon', geoDe(g => { for (const s of [-1, 1]) { g.box(0.012, 0.02, 0.045, 0x7a5236, { x: s * 0.009, y: 0.016, z: 0.07 }); g.cyl(0.014, 0.014, 0.004, 8, FER, { x: s * 0.022, y: 0.014, z: -0.02, rz: Math.PI / 2 }); } g.box(0.04, 0.04, 0.07, FER, { y: 0.02, z: -0.015 }); g.box(0.042, 0.006, 0.02, OR, { y: 0.036, z: -0.015 }); }), trajet([[0.85, 0.5], [0.2, 0.4], [-0.2, 0.4], [-0.85, 0.5]], 0.035, 0, { flip: false }));
    A(m, 'garde', soldat(), trajet([[-0.1, 0.12], [-0.1, 0.24]], 0.008, 0)); A(m, 'garde2', soldat(), trajet([[0.1, 0.24], [0.1, 0.12]], 0.008, 0)); A(m, 'banquier', perso(NOIR, NOIR), trajet([[0, 0.06], [0.1, 0.3], [0.4, 0.4]], 0.018, 0)); A(m, 'cliente', dame(0x8a5ab0), trajet([[-0.5, 0.5], [-0.1, 0.32], [-0.02, 0.08]], 0.016, 0));
    rue(m, 0.8, { carrosse: true }); drapeau(m, 0, 0.3, -0.14, undefined, 0.08);
    return m;
  },
  gare(rng, v) { // en 1789 : le relais de poste, sa cour, ses écuries et ses diligences
    const m = M(), toit = v % 2 ? rng.pick(TUILE) : rng.pick(ARDOISE), mur = rng.pick(MURS); pave(m, 0.7, 0.5, 0, 0.14);
    const top = logis(cadre(m, 0, -0.3), rng, 0.6, 0.2, 0.17, { mur, toit, cheminees: 2, fumee: 0.4, porte: false }); m.body.box(0.1, 0.11, 0.21, NOIR, { z: -0.3 }); m.body.box(0.12, 0.012, 0.22, BLANC, { y: 0.11, z: -0.3 });               // porche charretier
    m.body.cyl(0.035, 0.035, 0.008, 12, BLANC, { y: 0.19, z: -0.195, rx: Math.PI / 2 }); A(m, 'aiguille', geoDe(g => g.box(0.004, 0.026, 0.004, NOIR)), { pivot: [0, 0.19, -0.188], axis: 'z', speed: -0.4 });                            // horloge
    for (const s of [-1, 1]) { const F = cadre(m, s * 0.38, 0.12, Math.PI / 2 * s); logis(F, rng, 0.46, 0.14, 0.1, { forme: 'pignon', toit, mur: 0xd9c9a8, etages: 1, fen: false, porte: false, cheminees: 0 }); for (let k = 0; k < 4; k++) F.b(0.06, 0.07, 0.008, BRUN, -0.17 + k * 0.11, 0.073); } // écuries
    m.body.box(0.2, 0.03, 0.05, PIERRE, { x: 0.0, z: 0.36 }); m.body.box(0.18, 0.004, 0.035, EAU, { y: 0.028, z: 0.36 }); for (let k = 0; k < 3; k++) m.body.cyl(0.03, 0.03, 0.05, 8, 0xe2c25a, { x: -0.2 + k * 0.05, y: 0.03, z: 0.42, rz: Math.PI / 2 });
    lanterne(m, 0.14, -0.14, 0.18); lanterne(m, -0.14, -0.14, 0.18); tonneaux(m, 0.2, 0.44, 2); caisses(m, -0.14, -0.12, 2); m.body.box(0.004, 0.14, 0.004, BOIS, { x: 0.3, z: 0.5 }); m.body.box(0.07, 0.03, 0.004, BLANC, { x: 0.3, y: 0.12, z: 0.5 });
    A(m, 'diligence', carrosse(0xc8a030), trajet([[0, 0.9], [0, 0.4], [0.16, 0.1], [0, -0.14], [-0.16, 0.1], [0, 0.4]], 0.06, 0, { loop: true })); A(m, 'malle', carrosse(0x3a5a7a), trajet([[0.85, 0.62], [0.3, 0.6], [-0.3, 0.6], [-0.85, 0.62]], 0.07, 0, { flip: false }));
    A(m, 'postillon', perso(BLEU, NOIR, 0xe2b84a), trajet([[0.05, -0.16], [0.2, 0.1], [0.3, 0.14]], 0.02, 0)); A(m, 'palefrenier', perso(0x8a6a4a, 0x5b3a1e), trajet([[-0.28, 0.0], [-0.1, 0.36], [0.1, 0.36]], 0.018, 0)); A(m, 'voyageuse', dame(0x7a5a8a), trajet([[-0.05, -0.16], [-0.1, 0.2], [0.0, 0.5]], 0.016, 0));
    A(m, 'cheval', geoDe(g => { g.box(0.016, 0.022, 0.05, 0x7a5236, { y: 0.016 }); g.box(0.012, 0.02, 0.016, 0x7a5236, { y: 0.02, z: 0.03, rx: 0.9 }); }), (t, o) => o.makeRotationX(Math.max(0, Math.sin(t * 0.8)) * 0.25).setPosition(0.04, 0, 0.3)); drapeau(m, 0, top, -0.3, undefined, 0.08);
    return m;
  },
  douane(rng, v) {
    const m = M(), toit = rng.pick(ARDOISE), mur = rng.pick(MURS); m.body.box(1.7, 0.006, 0.2, PAVE, { z: 0.3 });
    const top = logis(cadre(m, -0.1, -0.16), rng, 0.44, 0.22, 0.16, { mur, toit, cheminees: 1, fumee: 0.3, forme: v % 2 ? 'croupe' : 'mansarde' }); m.body.box(0.14, 0.04, 0.004, BLEU, { x: -0.1, y: 0.17, z: -0.046 }); m.body.box(0.08, 0.012, 0.005, OR, { x: -0.1, y: 0.184, z: -0.044 });
    for (const x of [-0.36, 0.36]) { m.body.box(0.05, 0.08, 0.05, BLANC, { x, z: 0.16 }); for (let k = 0; k < 4; k++) m.body.box(0.052, 0.01, 0.052, k % 2 ? ROUGE : BLEU, { x, y: 0.01 + k * 0.02, z: 0.16 }); m.body.cone(0.04, 0.03, 4, toit, { x, y: 0.08, z: 0.16, ry: 0.785 }); } // guérites rayées
    m.body.box(0.02, 0.08, 0.02, BLANC, { x: -0.3, z: 0.42 }); m.body.box(0.02, 0.06, 0.02, BLANC, { x: 0.3, z: 0.42 });
    A(m, 'barriere', geoDe(g => { for (let k = 0; k < 6; k++) g.box(0.1, 0.012, 0.012, k % 2 ? ROUGE : BLANC, { x: 0.05 + k * 0.1 }); g.box(0.04, 0.03, 0.03, FER, { x: -0.03 }); }), (t, o) => o.makeRotationZ(Math.max(0, Math.sin(t * 0.45)) * 1.2).setPosition(-0.3, 0.07, 0.3));       // la barrière se lève au passage
    m.body.box(0.006, 0.12, 0.006, FER, { x: 0.2, z: 0.02 }); A(m, 'balance', geoDe(g => { g.box(0.08, 0.004, 0.004, FER); g.cyl(0.016, 0.016, 0.003, 6, FER, { x: -0.036, y: -0.03 }); g.cyl(0.016, 0.016, 0.003, 6, FER, { x: 0.036, y: -0.03 }); }), balance(0.2, 0.12, 0.02, 0.18, 1.6, 'z'));
    caisses(m, 0.36, -0.1, 4); tonneaux(m, 0.5, 0.06, 3); sacs(m, 0.3, 0.08, 3); lanterne(m, -0.44, 0.44); lanterne(m, 0.44, 0.44); arbre(m, -0.6, -0.3, 1); arbre(m, 0.6, -0.4, 0.9);
    A(m, 'chariot', charrette(0xb08a5a), trajet([[-0.85, 0.3], [0.85, 0.3]], 0.03, 0, { flip: false })); A(m, 'douanier', soldat(), trajet([[-0.36, 0.22], [-0.2, 0.36]], 0.01, 0)); A(m, 'douanier2', soldat(), trajet([[0.36, 0.22], [0.36, 0.0], [0.24, -0.04]], 0.015, 0));
    A(m, 'commis', perso(0x3a4a6a), trajet([[-0.1, -0.04], [0.2, 0.06], [0.36, 0.0]], 0.016, 0)); A(m, 'marchand', perso(0x6a4a3a), trajet([[0.5, 0.2], [0.3, 0.1]], 0.012, 0)); drapeau(m, -0.1, top, -0.16, undefined, 0.1);
    return m;
  },
  phare(rng, v) {
    const m = M(), h = 0.62 + (v % 2) * 0.12; for (let k = 0; k < 6; k++) { const a = k * 1.05 + 0.3; m.body.add(new THREE.DodecahedronGeometry(0.1 + (k % 3) * 0.03), k % 2 ? 0x9d978f : 0xb0aaa2, { x: Math.cos(a) * 0.2, y: 0.02, z: 0.3 + Math.sin(a) * 0.16, sy: 0.6 }); } // rochers
    m.body.cyl(0.13, 0.15, 0.06, 10, PIERRE, { z: 0.3 }); m.body.add(new THREE.CylinderGeometry(0.07, 0.11, h, 10, 5).translate(0, h / 2, 0), v % 3 === 1 ? ((x, y) => (Math.floor(y / (h / 5)) % 2 ? ROUGE : BLANC)) : BLANC, { y: 0.06, z: 0.3 });
    m.body.cyl(0.1, 0.1, 0.016, 10, PIERRE, { y: h + 0.06, z: 0.3 }); for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5; m.body.box(0.004, 0.03, 0.004, FER, { x: Math.cos(a) * 0.095, y: h + 0.076, z: 0.3 + Math.sin(a) * 0.095 }); }
    m.win.cyl(0.05, 0.05, 0.07, 8, 0xfff2b0, { y: h + 0.076, z: 0.3 }); m.body.cone(0.065, 0.06, 8, v % 2 ? 0x5d6f80 : ROUGE, { y: h + 0.146, z: 0.3 }); m.body.ball(0.012, OR, { y: h + 0.21, z: 0.3 }, 1); for (const y of [0.2, 0.38, 0.54]) m.win.box(0.016, 0.03, 0.008, VITRE, { y, z: 0.3 + 0.105 - y * 0.05 }); m.body.box(0.035, 0.06, 0.008, BRUN, { y: 0.06, z: 0.412 });
    A(m, 'feu', geoDe(g => { g.cone(0.04, 0.9, 6, 0xfff2b0, { rz: Math.PI / 2, x: 0.9 }); g.cone(0.04, 0.9, 6, 0xfff2b0, { rz: -Math.PI / 2, x: -0.9 }); }), { glow: true, move: (t, o) => U.uNight.value > 0.35 ? o.makeRotationY(t * 0.8).setPosition(0, h + 0.11, 0.3) : o.makeScale(0, 0, 0) }); // les faisceaux ne se voient que la nuit
    logis(cadre(m, -0.2, -0.3, 0.3), rng, 0.3, 0.18, 0.1, { forme: 'pignon', toit: rng.pick(TUILE), mur: BLANC, volet: BLEU, etages: 1, cheminees: 1, fumee: 0.3 });                              // maison du gardien
    m.body.box(0.14, 0.03, 0.1, BOIS, { x: 0.36, z: -0.3 }); for (let k = 0; k < 3; k++) m.body.box(0.12, 0.02, 0.02, 0x9a6a42, { x: 0.36, y: 0.03 + k * 0.02, z: -0.3 }); tonneaux(m, 0.3, -0.1, 2); haie(m, -0.5, -0.02, -0.1, 0.02, 0.022, PIERRE);
    A(m, 'gardien', perso(BLEU, NOIR), trajet([[-0.14, -0.18], [0.0, 0.06], [0.0, 0.2]], 0.015, 0)); A(m, 'mouettes', oiseaux(BLANC, 0.22), { pivot: [0, h + 0.2, 0.3], speed: -0.7 }); A(m, 'mouettes2', oiseaux(BLANC, 0.12), { pivot: [0.2, 0.3, 0.5], speed: 1.1 });
    A(m, 'barque', geoDe(g => { g.box(0.03, 0.014, 0.08, 0x8a5a3a); g.box(0.02, 0.014, 0.02, 0x8a5a3a, { z: 0.045 }); g.cyl(0.003, 0.003, 0.08, 4, BOIS, { y: 0.01 }); g.box(0.04, 0.05, 0.003, BLANC, { y: 0.05 }); }), tangue(0.4, -0.11, 0.9, 0.6)); A(m, 'linge', linge(), balance(-0.44, 0.08, -0.14, 0.25, 2.2));
    drapeau(m, 0.3, 0, 0.1, undefined, 0.2);
    return m;
  },
  chantier_naval(rng, v) {
    const m = M(), toit = v % 2 ? rng.pick(TUILE) : rng.pick(ARDOISE); quai(m, 0.5); m.body.box(0.26, 0.012, 0.9, 0x9a8a6a, { x: 0.1, y: 0.012, z: 0.4, rx: 0.06 });                                    // cale de lancement
    for (let k = 0; k < 9; k++) { const z = 0.0 + k * 0.09, w = 0.1 * Math.sin((k + 0.6) / 9.4 * Math.PI) + 0.02; m.body.box(w * 2, 0.012, 0.012, 0xb08a5a, { x: 0.1, y: 0.03, z }); for (const s of [-1, 1]) m.body.box(0.01, 0.1, 0.012, 0xb08a5a, { x: 0.1 + s * w, y: 0.03, z, rz: -s * 0.25 }); } // membrures
    m.body.box(0.02, 0.02, 0.84, 0x6a4a30, { x: 0.1, y: 0.02, z: 0.36 }); if (v % 2) for (const s of [-1, 1]) m.body.box(0.008, 0.05, 0.5, 0x9a6a42, { x: 0.1 + s * 0.1, y: 0.04, z: 0.3, rz: -s * 0.25 });                // quille, premiers bordés
    for (const s of [-1, 1]) { for (let k = 0; k < 4; k++) m.body.box(0.008, 0.16, 0.008, BOIS, { x: 0.1 + s * 0.2, z: 0.05 + k * 0.2 }); m.body.box(0.04, 0.006, 0.66, BOIS, { x: 0.1 + s * 0.2, y: 0.1, z: 0.35 }); m.body.box(0.008, 0.2, 0.008, BOIS, { x: 0.1 + s * 0.2, z: 0.1, rx: 1.1, y: 0.0 }); } // échafaudages
    logis(cadre(m, -0.42, -0.3), rng, 0.34, 0.2, 0.12, { forme: 'pignon', toit, mur: 0xc9a880, volet: BRUN, etages: 1, cheminees: 1, fumee: 0.5 });
    for (let k = 0; k < 5; k++) m.body.cyl(0.016, 0.016, 0.3, 6, 0x9a6a42, { x: -0.5 + (k % 3) * 0.034, y: 0.016 + (k > 2 ? 0.03 : 0), z: 0.2, rx: Math.PI / 2 });                                        // grumes
    for (let k = 0; k < 4; k++) m.body.box(0.3, 0.008, 0.03, 0xd8b880, { x: -0.3, y: k * 0.008, z: 0.42 + k * 0.004 }); tonneaux(m, -0.24, -0.06, 3); m.body.cyl(0.03, 0.035, 0.04, 8, NOIR, { x: -0.1, z: 0.3 }); m.emitters.push({ x: -0.1, y: 0.06, z: 0.3, type: 'dark', rate: 0.4 }); // chaudron de brai
    m.body.box(0.3, 0.05, 0.02, BOIS, { x: -0.44, y: 0.05, z: 0.0 }); for (const x of [-0.56, -0.32]) m.body.box(0.012, 0.05, 0.05, BOIS, { x, z: 0.0 }); A(m, 'scie', geoDe(g => { g.box(0.004, 0.09, 0.02, 0xb8bcc6); g.box(0.03, 0.006, 0.006, BOIS, { y: 0.045 }); }), (t, o) => o.makeTranslation(-0.44 + Math.sin(t * 0.3) * 0.08, 0.05 + Math.sin(t * 7) * 0.02, 0.0)); // scie de long
    A(m, 'charpentier', docker(), trajet([[-0.14, 0.1], [-0.14, 0.6]], 0.015, 0)); A(m, 'charpentier2', docker(), trajet([[0.34, 0.6], [0.34, 0.1]], 0.015, 0)); A(m, 'marteau', geoDe(g => { g.box(0.004, 0.03, 0.004, BOIS, { y: 0.015 }); g.box(0.014, 0.008, 0.008, FER, { y: 0.03 }); }), (t, o) => o.makeRotationX(Math.abs(Math.sin(t * 5)) * 1.1).setPosition(0.3, 0.1, 0.36));
    A(m, 'grumier', charrette(0x9a6a42), trajet([[-0.85, 0.3], [-0.5, 0.32], [-0.3, 0.3]], 0.03, 0, { flip: false })); A(m, 'maitre', perso(0x3a4a6a, NOIR), trajet([[-0.3, -0.16], [-0.2, 0.12], [-0.2, 0.5]], 0.014, 0)); A(m, 'mouettes', oiseaux(BLANC, 0.2), { pivot: [0.1, 0.4, 0.6], speed: 0.8 });
    drapeau(m, 0.1, 0.03, 0.02, undefined, 0.18);
    return m;
  },
  cale_seche(rng, v) {
    const m = M(), toit = v % 2 ? rng.pick(TUILE) : rng.pick(ARDOISE);
    for (const s of [-1, 1]) { m.body.box(0.1, 0.1, 0.9, PIERRE, { x: 0.05 + s * 0.24, z: 0.36 }); for (let k = 0; k < 3; k++) m.body.box(0.04, 0.03, 0.9, 0x9a9488, { x: 0.05 + s * (0.17 - k * 0.035), y: k * 0.03 - 0.02 * 0, z: 0.36 }); }   // bajoyers à gradins
    m.body.box(0.38, 0.1, 0.1, PIERRE, { x: 0.05, z: -0.1 }); m.body.box(0.28, 0.012, 0.86, 0x7a8a8a, { x: 0.05, z: 0.36 }); m.body.box(0.3, 0.09, 0.02, BRUN, { x: 0.05, z: 0.8 }); for (let k = 0; k < 3; k++) m.body.box(0.3, 0.006, 0.026, FER, { x: 0.05, y: 0.02 + k * 0.03, z: 0.8 }); // radier, porte-écluse
    for (let k = 0; k < 5; k++) m.body.box(0.06, 0.02, 0.03, BOIS, { x: 0.05, y: 0.012, z: 0.08 + k * 0.13 });                                                                                          // tins
    m.body.box(0.07, 0.035, 0.52, 0x6a4a30, { x: 0.05, y: 0.034, z: 0.34 }); m.body.box(0.05, 0.035, 0.06, 0x6a4a30, { x: 0.05, y: 0.04, z: 0.62 }); m.body.box(0.074, 0.006, 0.52, OR, { x: 0.05, y: 0.066, z: 0.34 });       // navire au radoub
    for (let k = 0; k < 2 + (v % 2); k++) m.body.cyl(0.004, 0.005, 0.24, 5, BOIS, { x: 0.05, y: 0.07, z: 0.2 + k * 0.14 }); for (const s of [-1, 1]) for (let k = 0; k < 3; k++) m.body.box(0.008, 0.008, 0.14, BOIS, { x: 0.05 + s * 0.1, y: 0.07, z: 0.16 + k * 0.16, ry: 1.2 * s, rz: 0.4 * s }); // étais
    m.body.cyl(0.03, 0.035, 0.05, 8, BOIS, { x: -0.34, z: 0.6 }); A(m, 'cabestan', geoDe(g => { g.box(0.16, 0.008, 0.008, BOIS); g.box(0.008, 0.008, 0.16, BOIS); }), { pivot: [-0.34, 0.05, 0.6], speed: 0.6 });
    A(m, 'haleurs', geoDe(g => { for (const [x, z] of [[0.08, 0], [-0.08, 0], [0, 0.08], [0, -0.08]]) { g.box(0.011, 0.03, 0.008, 0x8a6a4a, { x, z }); g.ball(0.007, 0xf0c8a0, { x, y: 0.037, z }, 0); } }), { pivot: [-0.34, 0, 0.6], speed: 0.6 });
    logis(cadre(m, -0.4, -0.28), rng, 0.36, 0.2, 0.13, { forme: 'pignon', toit, mur: 0xd9c9a8, volet: BRUN, etages: 1, cheminees: 1, fumee: 0.4 }); m.body.box(0.008, 0.3, 0.008, BOIS, { x: 0.4, z: 0.2 }); m.body.box(0.008, 0.008, 0.3, BOIS, { x: 0.4, y: 0.3, z: 0.2, ry: Math.PI / 2 - 0.2 });
    A(m, 'charge', geoDe(g => { g.box(0.05, 0.02, 0.02, 0x9a6a42, { y: -0.02 }); g.box(0.002, 0.2, 0.002, 0x6a5a4a); }), monte(0.28, 0.2, 0.12, 0.28, 0.5)); tonneaux(m, 0.44, -0.1, 3); caisses(m, -0.14, -0.12, 2); for (let k = 0; k < 4; k++) m.body.box(0.26, 0.008, 0.03, 0xd8b880, { x: -0.4, y: k * 0.008, z: 0.1 });
    m.body.cyl(0.03, 0.035, 0.04, 8, NOIR, { x: -0.2, z: 0.3 }); m.emitters.push({ x: -0.2, y: 0.06, z: 0.3, type: 'dark', rate: 0.4 }); lanterne(m, 0.44, 0.6); lanterne(m, -0.44, 0.3);
    A(m, 'calfat', docker(), trajet([[0.05 - 0.19, 0.1], [0.05 - 0.19, 0.7]], 0.014, 0.1)); A(m, 'calfat2', docker(), trajet([[0.24, 0.7], [0.24, 0.1]], 0.014, 0.1)); A(m, 'ingenieur', perso(BLEU, NOIR), trajet([[-0.3, -0.14], [0.0, -0.1], [0.3, -0.02]], 0.014, 0.0));
    A(m, 'mouettes', oiseaux(BLANC, 0.2), { pivot: [0.05, 0.4, 0.5], speed: 0.8 }); drapeau(m, -0.4, 0.2, -0.28, undefined, 0.08);
    return m;
  },
  colonie(rng, v) {
    const m = M(); for (let k = 0; k < 30; k++) { const a = k / 30 * Math.PI * 2; if (Math.abs(a - Math.PI / 2) < 0.22) continue; m.body.cyl(0.014, 0.016, 0.1 + (k % 2) * 0.012, 5, k % 3 ? 0x9a6a42 : 0x8a5a3a, { x: Math.cos(a) * 0.66, z: Math.sin(a) * 0.66 }); m.body.cone(0.014, 0.02, 5, 0x9a6a42, { x: Math.cos(a) * 0.66, y: 0.1 + (k % 2) * 0.012, z: Math.sin(a) * 0.66 }); } // palissade
    const F = cadre(m, 0, -0.3); F.b(0.24, 0.1, 0.2, 0x9a6a42, 0, 0).b(0.3, 0.09, 0.26, 0x8a5a3a, 0, 0, 0.1).tronc(0.32, 0.28, 0.1, 0.1, 0x6a5a3a, 0, 0, 0.19); for (let k = 0; k < 4; k++) F.b(0.24, 0.004, 0.204, BRUN, 0, 0, 0.02 + k * 0.022); F.b(0.03, 0.05, 0.008, BRUN, 0, 0.102).w(0.02, 0.01, 0.266, -0.08, 0, 0.14).w(0.02, 0.01, 0.266, 0.08, 0, 0.14); // fortin de rondins
    for (const [x, z, ry] of [[-0.34, 0.0, 0.3], [0.34, -0.02, -0.3]]) logis(cadre(m, x, z, ry), rng, 0.2, 0.14, 0.07, { forme: 'chaume', toit: 0x8a7a4a, mur: 0x9a6a42, volet: null, etages: 1, cols: 2, cheminees: 1, fumee: x < 0 ? 0.3 : 0 });  // cabanes de rondins
    for (const [x, z] of [[0.26, 0.3], [-0.24, 0.34], [0.02, 0.42]].slice(0, 2 + (v % 2))) { m.body.cone(0.07, 0.1, 6, 0xe8e2d0, { x, z }); m.body.box(0.02, 0.05, 0.004, 0x6a5a4a, { x, z: z + 0.062 }); }                                                // tentes
    m.body.cyl(0.03, 0.03, 0.008, 8, 0x4a4654, { z: 0.14 }); for (let k = 0; k < 3; k++) m.body.box(0.05, 0.008, 0.008, BRUN, { z: 0.14, y: 0.008, ry: k * 1.05 }); m.emitters.push({ x: 0, y: 0.03, z: 0.14, type: 'smoke', rate: 0.8 }); m.neon.cone(0.014, 0.03, 5, 0xffa040, { y: 0.01, z: 0.14 }); // feu de camp
    caisses(m, 0.44, 0.2, 3); tonneaux(m, -0.46, 0.2, 3); sacs(m, 0.14, -0.1, 3); m.body.box(0.2, 0.006, 0.1, 0x7a5a3a, { x: -0.3, z: -0.4 }); for (let k = 0; k < 6; k++) m.body.ball(0.012, VERT, { x: -0.38 + k * 0.03, y: 0.01, z: -0.4 }, 0); for (let k = 0; k < 3; k++) m.body.cyl(0.012, 0.012, 0.16, 5, 0x9a6a42, { x: 0.44, y: 0.012 + k * 0.0, z: -0.36 + k * 0.03, rx: Math.PI / 2 });
    A(m, 'colon', perso(0x8a6a4a, 0x5b3a1e), trajet([[0.0, -0.18], [0.1, 0.1], [0.3, 0.2]], 0.018, 0)); A(m, 'colone', dame(0x7a8a6a), trajet([[-0.3, 0.1], [-0.06, 0.16], [-0.3, -0.34]], 0.016, 0)); A(m, 'sentinelle', soldat(), trajet([[-0.14, 0.6], [0.14, 0.6]], 0.01, 0));
    A(m, 'bucheron', geoDe(g => { g.box(0.004, 0.035, 0.004, BOIS, { y: 0.017 }); g.box(0.014, 0.012, 0.004, FER, { y: 0.035 }); }), (t, o) => o.makeRotationX(Math.abs(Math.sin(t * 3)) * 1.2).setPosition(0.44, 0.03, -0.26)); A(m, 'chariot', charrette(0xe8e2d0), trajet([[0, 0.9], [0, 0.56], [0.2, 0.4]], 0.03, 0, { flip: false }));
    A(m, 'poules', poules(), trajet([[-0.2, 0.2], [-0.1, 0.28], [-0.24, 0.3]], 0.012, 0, { loop: true })); drapeau(m, 0, 0.29, -0.3, undefined, 0.14);
    return m;
  },
  /** L'hôtel de ville : cinq niveaux (variantes), de la maison commune au grand hôtel à beffroi et ailes. */
  hotel(rng, v) {
    const m = M(), n = (v % 5) + 1, mur = [0xe9e0ca, 0xefe7d6, 0xe6d2b0][v % 3], toit = ARDOISE[v % 3], w = 0.36 + n * 0.05, h = 0.14 + n * 0.022, F = cadre(m, 0, -0.16);
    pave(m, 1.0, 1.0, 0, 0, Math.PI / 4); const top = logis(F, rng, w, 0.24, h, { mur, toit, cheminees: Math.min(4, n), fumee: 0.3, porte: false, volet: null, etages: n > 2 ? 3 : 2, y: 0.07 }); F.b(w, 0.07, 0.24, mur, 0, 0).b(w + 0.01, 0.014, 0.25, PIERRE, 0, 0);
    const na = Math.round(w / 0.085); for (let k = 0; k < na; k++) { F.b(0.055, 0.052, 0.008, NOIR, -w / 2 + (k + 0.5) * w / na, 0.122); F.b(0.016, 0.07, 0.03, PIERRE, -w / 2 + k * w / na, 0.13); } F.b(0.016, 0.07, 0.03, PIERRE, w / 2, 0.13);          // arcades
    F.b(0.14, 0.006, 0.04, PIERRE, 0, 0.14, 0.07 + h * 0.45); for (let k = 0; k < 6; k++) F.b(0.003, 0.024, 0.003, FER, -0.06 + k * 0.024, 0.158, 0.07 + h * 0.45); F.b(0.14, 0.003, 0.003, FER, 0, 0.158, 0.094 + h * 0.45);                                // balcon d'honneur
    clocher(F, 0.1 + n * 0.006, top - 0.06 + 0.06 + n * 0.03, mur, toit, 0, 0, 0, 0.08 + n * 0.02); const yh = top + n * 0.03 - 0.05; F.cyl(0.03, 0.03, 0.006, 12, BLANC, 0, 0.056 + n * 0.003, yh); // beffroi et horloge
    A(m, 'aiguille', geoDe(g => g.box(0.004, 0.022, 0.004, NOIR)), { pivot: [0, yh + 0.003, -0.16 + 0.062 + n * 0.003], axis: 'z', speed: -0.4 }); A(m, 'cloche', geoDe(g => g.cyl(0.008, 0.018, 0.024, 6, OR, { y: -0.03 })), balance(0, top + n * 0.03 - 0.02, -0.16, 0.5, 2.6));
    if (n >= 3) for (const s of [-1, 1]) logis(cadre(m, s * (w / 2 + 0.1), -0.16), rng, 0.2, 0.2, h * 0.75, { mur, toit, volet: null, cheminees: 1, porte: false, forme: 'croupe', cols: 3 });                                                                // ailes
    if (n >= 4) { m.body.cyl(0.07, 0.076, 0.02, 10, PIERRE, { z: 0.34 }); m.body.cyl(0.06, 0.06, 0.004, 10, EAU, { y: 0.019, z: 0.34 }); A(m, 'jet', jet(0.06, 0.008), pulse(0, 0.02, 0.34, 4, 0.3)); }
    if (n >= 5) for (const s of [-1, 1]) { m.body.box(0.03, 0.05, 0.03, PIERRE, { x: s * 0.3, z: 0.3 }); m.body.box(0.014, 0.04, 0.012, 0x7a6a4a, { x: s * 0.3, y: 0.05, z: 0.3 }); }
    for (const s of [-1, 1]) { lanterne(m, s * 0.16, 0.12, 0.18); arbre(m, s * 0.6, 0.4, 0.9); banc(m, s * 0.3, 0.52, s * 0.3); drapeau(m, s * (w / 2 - 0.03), 0.07 + h, -0.03, undefined, 0.07); }
    A(m, 'crieur', perso(ROUGE, NOIR), trajet([[-0.1, 0.1], [0.1, 0.1]], 0.012, 0)); A(m, 'garde', soldat(), trajet([[-0.2, 0.02], [-0.2, 0.2]], 0.01, 0)); A(m, 'maire', perso(NOIR, NOIR), trajet([[0, 0.0], [0.1, 0.3], [0.4, 0.5]], 0.016, 0));
    rue(m, 0.76, { carrosse: n >= 3 }); A(m, 'pigeons', oiseaux(), { pivot: [0, top + 0.2, -0.16], speed: 0.8 }); if (n >= 2) etal(m, -0.46, 0.2, 0.6, ROUGE); if (n >= 3) etal(m, 0.46, 0.22, -0.6, 0x3a6a8a);
    return m;
  },
});
