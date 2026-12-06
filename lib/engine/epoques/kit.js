// ─────────────────────────────────────────────────────────────
//  Le kit commun des époques : palettes et styles de chaque période (style(période)), aides de dessin (logis, fenêtres, toits,
//  clochers…), personnages, attelages, figurines, navires, la ruine d'un bâtiment, et REFAITS, le registre des bâtiments redessinés
//  que chaque époque remplit en se chargeant. Ne dessine aucun bâtiment par lui-même.
// ─────────────────────────────────────────────────────────────
import { rot, animer as A, geoDe, trajet, tour6, Geo, nouveauModele as M } from '../models.js';
import * as THREE from '../../three/three.module.js';
import { feuillage } from '../shared.js';

export let MURS = [0xe9e0ca, 0xddd3bc, 0xefe7d6, 0xe6d2b0, 0xf2e6cc], ARDOISE = [0x5d6f80, 0x58606c, 0x6a7a8c], TUILE = [0xc4493a, 0xb8553a, 0xcf6a45];
export let VOLETS = [0x6f8f6a, 0x7a95b0, 0x9a5a4a, 0xe8e2d8, 0x5a7a8a], CHAUME = [0xc9a85a, 0xb8964a, 0xd4b468];
export const BOIS = 0x8a5a3a, BRUN = 0x5b3a1e, PIERRE = 0xbcb6a8, PAVE = 0xb9ad94, NOIR = 0x3d3a44, OR = 0xe2b84a, VITRE = 0xffe2a8, VERT = 0x7fb23c, BUIS = 0x4f8a3a, EAU = 0x5fc0ee, FER = 0x4a4654, BLANC = 0xf4f1ea, ROUGE = 0xc8402f;
export let BLEU = 0x2f5fa8;                                  // l'habit des soldats et des gardes
export let FORME = 'mansarde', COLOMB = 0, BRIQUE = [0xb7634a, 0xa8553c, 0xc07a5a], DRAPEAU = [0x2f5fa8, BLANC, ROUGE];

/** Le style de chaque époque qui partage ces bâtiments : murs, toits (« ARDOISE » : le toit des beaux bâtiments), volets, forme de toit par défaut,
 *  part de colombages, brique des ateliers, habit des soldats, drapeau. Les modèles lisent ces valeurs au moment où on les assemble. */
export const STYLES = {
  ancien: { MURS: [0xf1e4c4, 0xead7b0, 0xf6eedb, 0xe6d2b0], ARDOISE: [0xa8553a, 0xb8903f, 0x8a5a3a], TUILE: [0xc9a14f, 0xb8903f, 0xa8553a], VOLETS: [0x5b3a1e, 0x7a5a3a, 0x6f8f6a, 0x8a3a2a], CHAUME: [0xc9a85a, 0xb8964a, 0xd4b468], FORME: 'pignon', COLOMB: 0.6, BRIQUE: [0xc9a880, 0xd9c9a8, 0xb89a70], BLEU: 0xd8d2c8, DRAPEAU: [BLANC, 0xe2b84a, BLANC] },
  lumieres: { MURS: [0xf6eedb, 0xf1e2c2, 0xfaf6ee, 0xf2e0c8], ARDOISE: [0xd9573b, 0x6a7a8c, 0xc4493a], TUILE: [0xd9573b, 0xe07a3a, 0xc4493a], VOLETS: [0x7a95b0, 0x6f8f6a, 0xe8e2d8, 0x9aa8b8], CHAUME: [0xc9a85a, 0xb8964a, 0xd4b468], FORME: 'croupe', COLOMB: 0.2, BRIQUE: [0xd9c9a8, 0xc9a880, 0xe6d2b0], BLEU: 0xe8e2d8, DRAPEAU: [BLANC, 0xe2b84a, BLANC] },
  empire: { MURS, ARDOISE, TUILE, VOLETS, CHAUME, FORME, COLOMB, BRIQUE, BLEU, DRAPEAU },
  gaulois: { MURS: [0xd9c9a8, 0xc9b088, 0xe0d0b0, 0xcdb890], ARDOISE: [0xc9a85a, 0xb8964a, 0xa88a4a], TUILE: [0xb8964a, 0xa88a4a, 0xc9a85a], VOLETS: [0x5b3a1e], CHAUME: [0xc9a85a, 0xb8964a, 0xa88a4a], FORME: 'chaume', COLOMB: 0, BRIQUE: [0xc9b088], BLEU: 0x3a6a4a, DRAPEAU: [0xc8402f, 0xe2b84a, 0xc8402f] },
  romain: { MURS: [0xf4ecd8, 0xefe0c0, 0xf8f2e4, 0xe8d0a8], ARDOISE: [0xc4593a, 0xb8553a, 0xcf6a45], TUILE: [0xc4593a, 0xb8553a, 0xcf6a45], VOLETS: [0x8a5a3a], CHAUME: [0xc9a85a, 0xb8964a, 0xd4b468], FORME: 'pignon', COLOMB: 0, BRIQUE: [0xd8a070, 0xc98a5a], BLEU: 0xc8402f, DRAPEAU: [0xc8402f, 0xe2b84a, 0xc8402f] },
  industrie: { MURS: [0xb7634a, 0xa8553c, 0xc07a5a, 0xc9a880, 0xd8cdb4], ARDOISE: [0x58606c, 0x5d6f80, 0x6b6470], TUILE: [0x8a4a3a, 0x9a5a45, 0x6b6470], VOLETS: [0x4a5a4a, 0x5a6a7a, 0x3d3a44, 0xe8e2d8], CHAUME: [0xb8964a, 0xa8864a, 0xc9a85a], FORME: 'pignon', COLOMB: 0, BRIQUE: [0xa8553c, 0x9a4a36, 0xb7634a], BLEU: 0x2a3f7a, DRAPEAU: [0x2f5fa8, BLANC, ROUGE] },
};
export let ERE = 'empire';
export function style(ep) { ERE = ep; const S = STYLES[ep]; ({ MURS, ARDOISE, TUILE, VOLETS, CHAUME, FORME, COLOMB, BRIQUE, BLEU, DRAPEAU } = S); }
export const ROY = '#2f5fa8';

// ── Le kit
/** Un repère local posé en (x, z), tourné de ry, au niveau y0 : b (pièce), w (vitre), et les toits. */
export function cadre(m, x = 0, z = 0, ry = 0, y0 = 0) {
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
export function fenetres(F, w, d, y, h, cols, rows, volet, lx = 0, lz = 0, cotes = [1, -1]) {
  const fw = Math.min(0.03, w / cols * 0.42), fh = h / rows * 0.55;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) for (const s of cotes) {
    const X = lx - w / 2 + (c + 0.5) * w / cols, Y = y + (r + 0.28) * h / rows, Z = lz + s * (d / 2 + 0.002);
    F.w(fw, fh, 0.006, X, Z, Y); F.b(fw + 0.012, 0.005, 0.012, BLANC, X, Z, Y - 0.005);
    if (volet != null) for (const k of [-1, 1]) F.b(fw * 0.45, fh, 0.004, volet, X + k * fw * 0.78, Z, Y);
  }
}
/** Un corps de logis : murs, soubassement, corniche, fenêtres à volets, porte, toit (pignon, mansarde, croupe, chaume), lucarnes, cheminées. */
export function logis(F, rng, w, d, h, o = {}) {
  const mur = o.mur ?? rng.pick(MURS), toit = o.toit ?? rng.pick(ARDOISE), et = o.etages ?? Math.max(1, Math.round(h / 0.075)), forme = o.forme || FORME, lx = o.lx || 0, lz = o.lz || 0, y = o.y || 0;
  F.b(w, h, d, mur, lx, lz, y).b(w + 0.01, 0.014, d + 0.01, PIERRE, lx, lz, y).b(w + 0.014, 0.01, d + 0.014, BLANC, lx, lz, y + h - 0.01);
  if (o.colombage ?? (COLOMB > 0 && forme === 'pignon' && !o.mur && rng() < COLOMB)) for (const s of [1, -1]) {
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
export function arbre(m, x, z, s = 1, c = null) { m.body.cyl(0.008 * s, 0.012 * s, 0.08 * s, 5, 0x7a5236, { x, z }); const [k, f] = feuillage(c ?? [0x8fb63c, 0xa4c23f, 0x7aa63e, 0xc4cc48][Math.abs(Math.round((x * 7 + z * 13) * 10)) % 4], x, z); m.body.ball(0.06 * s * f, k, { x, y: 0.12 * s, z }, 1); m.body.ball(0.04 * s * f, k, { x: x + 0.03 * s, y: 0.1 * s, z: z + 0.02 * s }, 1); }
export function lanterne(m, x, z, h = 0.16) {
  if (ERE === 'ancien') { m.body.cyl(0.005, 0.007, h, 4, BRUN, { x, z }); m.body.box(0.04, 0.005, 0.005, BRUN, { x: x + 0.02, y: h, z }); m.win.box(0.014, 0.02, 0.014, 0xffc070, { x: x + 0.036, y: h - 0.024, z }); return; }               // lanterne pendue à une potence de bois
  if (ERE === 'industrie') { m.body.cyl(0.005, 0.009, h + 0.03, 6, 0x2a3a2e, { x, z }); m.body.box(0.06, 0.004, 0.004, 0x2a3a2e, { x, y: h + 0.02, z }); for (const s of [-1, 1]) { m.win.box(0.014, 0.02, 0.014, 0xfff0c0, { x: x + s * 0.03, y: h, z }); m.body.box(0.018, 0.004, 0.018, 0x2a3a2e, { x: x + s * 0.03, y: h + 0.02, z }); } return; } // bec de gaz en fonte à deux branches
  m.body.cyl(0.004, 0.006, h, 4, FER, { x, z }); m.body.box(0.02, 0.004, 0.02, FER, { x, y: h + 0.022, z }); m.win.box(0.014, 0.02, 0.014, VITRE, { x, y: h, z });
}
export function tonneaux(m, x, z, n = 3) { for (let k = 0; k < n; k++) { const X = x + (k % 2) * 0.034, Z = z + (k > 1 ? 0.032 : 0); m.body.cyl(0.014, 0.014, 0.04, 8, BOIS, { x: X, z: Z }); m.body.cyl(0.0155, 0.0155, 0.005, 8, NOIR, { x: X, y: 0.008, z: Z }); m.body.cyl(0.0155, 0.0155, 0.005, 8, NOIR, { x: X, y: 0.028, z: Z }); } }
export function caisses(m, x, z, n = 3) { for (let k = 0; k < n; k++) m.body.box(0.04, 0.035, 0.04, k % 2 ? 0x9a6a42 : 0xb08a5a, { x: x + (k % 2) * 0.045, y: k > 1 ? 0.035 : 0, z: z + (k === 1 ? 0.01 : 0), ry: k * 0.3 }); }
export function sacs(m, x, z, n = 4) { for (let k = 0; k < n; k++) m.body.ball(0.018, 0xd8c9a0, { x: x + (k % 2) * 0.03, y: 0.012 + (k > 1 ? 0.02 : 0), z: z + (k % 3) * 0.012, sy: 0.7 }, 1); }
export function banc(m, x, z, ry = 0) { m.body.box(0.07, 0.006, 0.022, BOIS, { x, y: 0.02, z, ry }); m.body.box(0.06, 0.02, 0.006, PIERRE, { x, z, ry }); }
export function haie(m, x0, z0, x1, z1, h = 0.03, c = BUIS) { const L = Math.hypot(x1 - x0, z1 - z0); m.body.box(L, h, 0.03, c, { x: (x0 + x1) / 2, z: (z0 + z1) / 2, ry: -Math.atan2(z1 - z0, x1 - x0) }); }
export function pave(m, w, d, x = 0, z = 0, ry = 0, c = PAVE) { m.body.box(w, 0.006, d, c, { x, z, ry }); }
export function puitsP(m, x, z) { m.body.cyl(0.04, 0.045, 0.045, 10, PIERRE, { x, z }); m.body.cyl(0.03, 0.03, 0.004, 10, 0x2a3a4a, { x, y: 0.043, z }); for (const s of [-1, 1]) m.body.box(0.006, 0.07, 0.006, BOIS, { x: x + s * 0.04, y: 0.04, z }); m.body.roof(0.11, 0.07, 0.03, ARDOISE[0], { x, y: 0.11, z }); m.body.box(0.09, 0.006, 0.006, BOIS, { x, y: 0.09, z }); }
export function etal(m, x, z, ry, c) { const F = cadre(m, x, z, ry); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) F.b(0.005, 0.06, 0.005, BOIS, a * 0.045, b * 0.03); F.b(0.1, 0.02, 0.06, BOIS, 0, 0, 0.012); for (let k = 0; k < 5; k++) F.b(0.022, 0.004, 0.08, k % 2 ? BLANC : c, -0.044 + k * 0.022, 0, 0.062, { rx: 0.25 }); for (let k = 0; k < 4; k++) F.ball(0.009, [0xe2504a, 0xf2c94c, 0x7fb23c, 0xe98a5a][k], -0.03 + k * 0.02, 0.005, 0.036); }
export function grille(m, x0, z0, x1, z1, h = 0.04) { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(2, Math.round(L / 0.03)), ry = -Math.atan2(z1 - z0, x1 - x0); m.body.box(L, 0.004, 0.004, FER, { x: (x0 + x1) / 2, y: h, z: (z0 + z1) / 2, ry }); for (let k = 0; k <= n; k++) m.body.box(0.004, h + 0.01, 0.004, FER, { x: x0 + (x1 - x0) * k / n, z: z0 + (z1 - z0) * k / n }); }
export function colonnade(F, n, w, h, lx, lz, y = 0, c = BLANC) { for (let k = 0; k < n; k++) F.cyl(0.011, 0.013, h, 8, c, lx - w / 2 + (n === 1 ? w / 2 : k * w / (n - 1)), lz, y); F.b(w + 0.03, 0.014, 0.034, c, lx, lz, y + h); }
export function fronton(F, w, h, lx, lz, y, c = BLANC) { F.toit(w, 0.03, h, c, lx, lz, y); }
export function clocher(F, w, h, c, toit, lx, lz, y = 0, fleche = 0.16) { F.b(w, h, w, c, lx, lz, y).b(w + 0.012, 0.01, w + 0.012, BLANC, lx, lz, y + h - 0.01); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) F.b(a ? 0.004 : w * 0.4, 0.04, a ? w * 0.4 : 0.004, NOIR, lx + a * (w / 2 + 0.001), lz + b * (w / 2 + 0.001), y + h - 0.065); F.tronc(w + 0.016, w + 0.016, fleche, 0.02, toit, lx, lz, y + h); F.b(0.004, 0.03, 0.004, OR, lx, lz, y + h + fleche).b(0.016, 0.004, 0.004, OR, lx, lz, y + h + fleche + 0.018); F.m.height = Math.max(F.m.height, F.y0 + y + h + fleche + 0.04); }
/** Le drapeau du royaume (tricolore par défaut) qui bat au vent, sur sa hampe. */
export function drapeau(m, x, y, z, couleur = ROY, h = 0.16) {
  m.body.cyl(0.003, 0.004, h, 4, BLANC, { x, y, z });
  const tri = couleur === ROY;
  A(m, 'drapeau' + m.parts.length, geoDe(g => { for (let k = 0; k < 3; k++) g.box(0.026, 0.05, 0.004, tri ? DRAPEAU[k] : k === 1 ? BLANC : new THREE.Color(couleur).getHex(), { x: 0.013 + k * 0.026, y: -0.05 }); }), (t, o) => o.makeRotationY(Math.sin(t * 2.4) * 0.45).setPosition(x, y + h, z));
}
// ── Personnages et attelages (pièces animées)
export const perso = (habit, coiffe = NOIR, bas = BLANC) => geoDe(g => { g.box(0.011, 0.013, 0.008, bas); g.box(0.013, 0.018, 0.009, habit, { y: 0.013 }); g.ball(0.007, 0xf0c8a0, { y: 0.037 }); g.box(0.016, 0.004, 0.008, coiffe, { y: 0.042 }); });
export const dame = (robe) => geoDe(g => { g.cone(0.012, 0.026, 6, robe); g.box(0.01, 0.012, 0.008, robe, { y: 0.022 }); g.ball(0.007, 0xf0c8a0, { y: 0.04 }); g.ball(0.006, BLANC, { y: 0.046, sy: 0.6 }); });
export const soldat = () => perso(BLEU, NOIR, BLANC);
export const enfant = (c) => geoDe(g => { g.box(0.008, 0.016, 0.006, c); g.ball(0.0055, 0xf0c8a0, { y: 0.022 }); });
export const charrette = (charge = 0xd8c9a0) => geoDe(g => { g.box(0.016, 0.022, 0.05, 0x7a5236, { y: 0.016, z: 0.06 }); g.box(0.012, 0.016, 0.016, 0x7a5236, { y: 0.034, z: 0.085 }); for (const [a, b] of [[-1, 0.045], [1, 0.045], [-1, 0.078], [1, 0.078]]) g.box(0.004, 0.018, 0.004, 0x5b3a1e, { x: a * 0.006, z: b }); g.box(0.04, 0.008, 0.07, BOIS, { y: 0.018, z: -0.02 }); g.box(0.034, 0.02, 0.06, charge, { y: 0.026, z: -0.02 }); for (const s of [-1, 1]) g.cyl(0.016, 0.016, 0.004, 8, BRUN, { x: s * 0.022, y: 0.016, z: -0.02, rz: Math.PI / 2 }); });
export const carrosse = (c = NOIR) => geoDe(g => { for (const s of [-1, 1]) { g.box(0.012, 0.02, 0.045, 0x7a5236, { x: s * 0.009, y: 0.016, z: 0.07 }); g.cyl(0.014, 0.014, 0.004, 8, OR, { x: s * 0.022, y: 0.014, z: -0.03, rz: Math.PI / 2 }); g.cyl(0.011, 0.011, 0.004, 8, OR, { x: s * 0.022, y: 0.011, z: 0.02, rz: Math.PI / 2 }); } g.box(0.036, 0.034, 0.05, c, { y: 0.02, z: -0.012 }); g.box(0.038, 0.006, 0.054, OR, { y: 0.054, z: -0.012 }); g.box(0.012, 0.02, 0.008, BLEU, { y: 0.04, z: 0.03 }); });
export const oiseaux = (c = 0x8a8f99, r = 0.2) => geoDe(g => { for (const [a, yy] of [[0, 0], [1.2, 0.03], [2.6, -0.02], [4, 0.02]]) { const x = Math.cos(a) * r, z = Math.sin(a) * r; g.box(0.02, 0.002, 0.006, c, { x, y: yy, z, rz: 0.3 }); g.box(0.02, 0.002, 0.006, c, { x: x + 0.017, y: yy, z, rz: -0.3 }); } });
export const poules = () => geoDe(g => { for (const [x, z] of [[0, 0], [0.03, 0.02], [-0.02, 0.035]]) { g.ball(0.008, BLANC, { x, y: 0.008, z }, 0); g.box(0.004, 0.004, 0.004, ROUGE, { x, y: 0.016, z: z + 0.006 }); } });
export const jet = (h = 0.08, r = 0.012) => geoDe(g => { g.cone(r, h, 6, 0xcfeaf6); g.cyl(r * 2.4, r * 0.6, h * 0.25, 6, 0xcfeaf6, { y: h * 0.75 }); });
export const pulse = (x, y, z, w = 5, a = 0.25) => (t, o) => o.makeScale(1, 1 + Math.sin(t * w) * a, 1).setPosition(x, y, z);
export const linge = () => geoDe(g => { g.box(0.14, 0.002, 0.002, 0xd8d2c8); for (let k = 0; k < 5; k++) g.box(0.02, 0.028, 0.002, [BLANC, 0xd8a8a0, BLANC, 0xa8c0d8, 0xe8dca0][k], { x: -0.056 + k * 0.028, y: -0.03 }); });
/** La vie d'une rue : deux passants en sens inverse, et une charrette (ou un carrosse) qui fait le tour. */
export function rue(m, r = 0.78, o = {}) {
  A(m, 'bourgeois', perso(o.habit || 0x6a4a3a), trajet(tour6(r), 0.03, 0, { loop: true })); A(m, 'dame', dame(o.robe || 0xb05a7a), trajet(tour6(r - 0.05, -1), 0.025, 0, { loop: true }));
  if (o.attelage !== false) A(m, 'attelage', o.carrosse ? carrosse() : charrette(o.charge), trajet(tour6(r + 0.04), o.carrosse ? 0.07 : 0.045, 0, { loop: true }));
}

// ── Habitat : des quartiers de plusieurs maisons, toutes différentes
export const PLACES = [[0, 0], [0.42, 0.2], [-0.4, 0.26], [0.1, -0.46], [-0.34, -0.3], [0.4, -0.28], [-0.04, 0.5]];
export function quartier(m, rng, n, maison, ecart = 0.06) {
  const P = PLACES.slice(0, n);
  P.forEach(([x, z], i) => maison(cadre(m, x + (rng() - 0.5) * ecart, z + (rng() - 0.5) * ecart, rng.int(0, 5) * Math.PI / 3 + (rng() - 0.5) * 0.3), i));
}
export const chaumiere = (rng) => (F, i) => {
  const w = 0.17 + rng() * 0.06, d = 0.13 + rng() * 0.03, k = rng.int(0, 3);
  logis(F, rng, w, d, 0.075, { forme: 'chaume', toit: rng.pick(CHAUME), mur: rng.pick([0xefe7d6, 0xe6d2b0, 0xd9c9a8]), etages: 1, cols: 2, volet: rng.pick([BRUN, 0x6f8f6a, null]), colombage: k === 1, porteX: -w * 0.25, fumee: i === 0 ? 0.4 : 0 });
  if (k === 2) logis(F, rng, w * 0.5, d * 0.8, 0.055, { forme: 'chaume', toit: CHAUME[1], lx: w * 0.72, etages: 1, fen: false, porte: false, cheminees: 0 });          // étable accolée
  if (k === 3) { F.b(w * 0.5, 0.004, 0.08, 0x7a5a3a, w * 0.2, d / 2 + 0.07); for (let q = 0; q < 4; q++) F.ball(0.01, VERT, w * 0.05 + q * 0.03, d / 2 + 0.07, 0.008); }   // potager
  if (rng() < 0.5) F.b(0.05, 0.03, 0.03, BOIS, -w / 2 - 0.035, 0, 0).b(0.05, 0.03, 0.03, 0x9a6a42, -w / 2 - 0.035, 0.032, 0);                                           // tas de bois
};
export const colombage = (rng) => (F, i) => {
  const w = 0.17 + rng() * 0.07, d = 0.13 + rng() * 0.04, k = rng.int(0, 3), h = k === 0 ? 0.1 : 0.15;
  const top = logis(F, rng, w, d, h, { forme: 'pignon', toit: rng.pick(TUILE), colombage: true, mur: rng.pick([0xefe7d6, 0xf2e6cc, 0xe6d2b0]), volet: rng.pick(VOLETS), porteX: -w * 0.28, fumee: i === 1 ? 0.4 : 0 });
  if (k === 1) F.b(w + 0.012, 0.008, d + 0.03, BRUN, 0, 0, h * 0.5);                                                                                                   // étage en encorbellement
  if (k === 2) { F.b(w * 0.5, 0.006, 0.05, rng.pick(TUILE), w * 0.2, d / 2 + 0.025, 0.07, { rx: 0.3 }); F.b(w * 0.4, 0.02, 0.03, BOIS, w * 0.2, d / 2 + 0.03); }          // échoppe : auvent et étal
  if (k === 3) { F.b(0.05, top - 0.02, 0.05, PIERRE, w / 2 + 0.02, -d * 0.2); F.cone(0.04, 0.06, 6, ARDOISE[0], w / 2 + 0.02, -d * 0.2, top - 0.02); }                   // tourelle d'escalier
};
export const pierre = (rng) => (F, i) => {
  const w = 0.18 + rng() * 0.07, d = 0.14 + rng() * 0.04, k = rng.int(0, 3), h = 0.15 + rng() * 0.06;
  logis(F, rng, w, d, h, { forme: k === 2 ? 'croupe' : 'mansarde', cheminees: 2, fumee: i === 0 ? 0.4 : 0 });
  if (k === 1) { F.b(w * 0.4, 0.006, 0.03, PIERRE, 0, d / 2 + 0.015, h * 0.5); for (let q = 0; q < 5; q++) F.b(0.003, 0.022, 0.003, FER, -w * 0.2 + q * w * 0.1, d / 2 + 0.028, h * 0.5); F.b(w * 0.4, 0.003, 0.003, FER, 0, d / 2 + 0.028, h * 0.5 + 0.022); } // balcon en fer forgé
  if (k === 3) logis(F, rng, w * 0.45, d * 0.75, h * 0.6, { forme: 'croupe', lx: -w * 0.7, cheminees: 0, porte: false });                                                // aile basse
  if (rng() < 0.6) { F.b(0.03, 0.016, 0.014, 0xd8d2c8, w * 0.3, d / 2 + 0.014); F.ball(0.012, rng.pick([0xe2504a, 0xf2c94c, 0xb57ae0]), w * 0.3, d / 2 + 0.014, 0.022); } // jardinière
};
export const tangue = (x, y, z, ry = 0) => (t, o) => o.makeRotationY(ry).multiply(new THREE.Matrix4().makeRotationZ(Math.sin(t * 1.3) * 0.05)).setPosition(x, y + Math.sin(t * 1.1) * 0.006, z);

// ── Ressources, artisanat, militaire
/** Des rangs de culture dans l'hexagone (plants : boules ou cônes), sur une terre labourée. */
export function rangs(m, c, o = {}) {
  const pas = o.pas || 0.1, r = o.r || 0.014, zmin = o.zmin ?? -0.7, zmax = o.zmax ?? 0.7, xmin = o.xmin ?? -0.8, xmax = o.xmax ?? 0.8;
  for (let z = zmin; z <= zmax; z += pas) { const half = 0.8 - Math.abs(z) * 0.577, a = Math.max(xmin, -half), b = Math.min(xmax, half); if (b - a < 0.1) continue;
    m.body.box(b - a, 0.008, pas * 0.5, o.terre || 0x7a5a3a, { x: (a + b) / 2, z });
    for (let x = a + 0.03; x < b - 0.02; x += o.ecart || 0.05) { const k = Array.isArray(c) ? c[Math.abs(Math.round((x * 31 + z * 17) * 10)) % c.length] : c; if (o.cone) m.body.cone(r, o.h || 0.05, 5, k, { x, y: 0.006, z }); else m.body.ball(r, k, { x, y: 0.006 + r * 0.7, z, sy: o.sy || 1 }, 0); if (o.tige) m.body.box(0.003, o.tige, 0.003, 0x6a8a3a, { x, y: 0.004, z }); } }
}
export function enclos(m, x, z, w, d, c = BOIS) { for (const [a, b, e, f] of [[-1, -1, 1, -1], [1, -1, 1, 1], [1, 1, -1, 1], [-1, 1, -1, -1]]) { const x0 = x + a * w / 2, z0 = z + b * d / 2, x1 = x + e * w / 2, z1 = z + f * d / 2, L = Math.hypot(x1 - x0, z1 - z0), ry = -Math.atan2(z1 - z0, x1 - x0); for (const h of [0.015, 0.03]) m.body.box(L, 0.004, 0.004, c, { x: (x0 + x1) / 2, y: h, z: (z0 + z1) / 2, ry }); for (let k = 0; k <= 3; k++) m.body.box(0.006, 0.04, 0.006, c, { x: x0 + (x1 - x0) * k / 3, z: z0 + (z1 - z0) * k / 3 }); } }
export const bete = (c, tete = c, s = 1) => geoDe(g => { g.box(0.014 * s, 0.014 * s, 0.03 * s, c, { y: 0.01 * s }); g.box(0.01 * s, 0.01 * s, 0.01 * s, tete, { y: 0.018 * s, z: 0.02 * s }); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) g.box(0.003 * s, 0.01 * s, 0.003 * s, tete, { x: a * 0.005 * s, z: b * 0.01 * s }); });
export const troupeau = (c, tete, n = 4, s = 1) => geoDe(g => { for (let k = 0; k < n; k++) { const x = (k % 2) * 0.035 * s - 0.017, z = (k >> 1) * 0.045 * s; g.box(0.014 * s, 0.014 * s, 0.03 * s, c, { x, y: 0.01 * s, z }); g.box(0.01 * s, 0.01 * s, 0.01 * s, tete, { x, y: 0.018 * s, z: z + 0.02 * s }); } });
export const outil = (tete = FER) => geoDe(g => { g.box(0.004, 0.035, 0.004, BOIS, { y: 0.017 }); g.box(0.016, 0.01, 0.004, tete, { y: 0.035 }); });
export const frappe = (x, y, z, w = 4, ry = 0) => (t, o) => o.makeRotationY(ry).multiply(new THREE.Matrix4().makeRotationX(Math.abs(Math.sin(t * w)) * 1.2)).setPosition(x, y, z);
export function grumes(m, x, z, n = 5, L = 0.22, ry = 0) { for (let k = 0; k < n; k++) m.body.cyl(0.016, 0.016, L, 6, k % 2 ? 0x9a6a42 : 0x8a5a3a, { x: x + ((k % 3) - 1) * 0.034 * Math.cos(ry), y: 0.016 + (k > 2 ? 0.03 : 0), z: z + ((k % 3) - 1) * 0.034 * Math.sin(ry), rx: Math.PI / 2, ry }); }
export function cheminee(m, x, z, h, c = 0xa0583e, fum = 'dark', rate = 2) { m.body.cyl(0.03, 0.045, h, 8, c, { x, z }); m.body.cyl(0.036, 0.036, 0.012, 8, 0x6a3a2a, { x, y: h, z }); m.emitters.push({ x, y: h + 0.03, z, type: fum, rate }); m.height = Math.max(m.height, h + 0.1); }
export const usineE = (m, rng, x, z, ry, w, d, h, o = {}) => { const F = cadre(m, x, z, ry); logis(F, rng, w, d, h, { mur: o.mur || rng.pick(BRIQUE), forme: o.forme || 'pignon', toit: o.toit || rng.pick(ARDOISE), volet: null, etages: o.etages || 2, cols: Math.round(w / 0.06), cheminees: 0, porte: false, ...o }); F.b(0.07, 0.08, 0.008, BRUN, 0, d / 2 + 0.003); return F; };

export const roueAubes = (r = 0.09) => geoDe(g => { g.cyl(r, r, 0.012, 12, BOIS, { rx: Math.PI / 2, z: -0.02 }); g.cyl(r, r, 0.012, 12, BOIS, { rx: Math.PI / 2, z: 0.02 }); for (let k = 0; k < 8; k++) g.box(0.012, r * 2, 0.05, BRUN, { y: -r, rz: k * Math.PI / 8 }); }).rotateY(Math.PI / 2); // dans l'axe du bief (le long de z), essieu en x : elle roule avec le courant
export const canon = () => geoDe(g => { g.cyl(0.008, 0.011, 0.07, 6, 0x4a5a4a, { y: 0.022, rx: Math.PI / 2, z: 0.0 }); g.box(0.03, 0.01, 0.04, BOIS, { y: 0.008, z: -0.02 }); for (const s of [-1, 1]) g.cyl(0.016, 0.016, 0.004, 8, BRUN, { x: s * 0.018, y: 0.016, rz: Math.PI / 2 }); });
export const peloton = (n = 6) => geoDe(g => { for (let k = 0; k < n; k++) { const x = (k % 3) * 0.022 - 0.022, z = (k / 3 | 0) * 0.026; g.box(0.011, 0.013, 0.008, BLANC, { x, z }); g.box(0.013, 0.018, 0.009, BLEU, { x, y: 0.013, z }); g.ball(0.007, 0xf0c8a0, { x, y: 0.037, z }, 0); g.box(0.012, 0.014, 0.008, NOIR, { x, y: 0.042, z }); g.box(0.002, 0.04, 0.002, BRUN, { x: x + 0.008, y: 0.016, z }); } });
export const cavalier = (c = BLEU) => geoDe(g => { g.box(0.016, 0.022, 0.05, 0x5b3a1e, { y: 0.016 }); g.box(0.012, 0.016, 0.016, 0x5b3a1e, { y: 0.034, z: 0.03 }); for (const [a, b] of [[-1, -0.016], [1, -0.016], [-1, 0.016], [1, 0.016]]) g.box(0.004, 0.018, 0.004, 0x5b3a1e, { x: a * 0.006, z: b }); g.box(0.012, 0.022, 0.01, c, { y: 0.04 }); g.ball(0.007, 0xf0c8a0, { y: 0.07 }, 0); g.box(0.014, 0.01, 0.01, NOIR, { y: 0.074 }); });
export function rempart(m, x0, z0, x1, z1, h = 0.1, c = 0xcfc4ac) { const L = Math.hypot(x1 - x0, z1 - z0), ry = -Math.atan2(z1 - z0, x1 - x0), X = (x0 + x1) / 2, Z = (z0 + z1) / 2; m.body.box(L, h, 0.07, c, { x: X, z: Z, ry }); m.body.box(L, 0.012, 0.09, 0xb8ad94, { x: X, y: h, z: Z, ry }); m.body.box(L, 0.008, 0.05, 0x8fb63c, { x: X, y: h + 0.012, z: Z, ry }); }
export const legionnaire = () => geoDe(g => { g.box(0.011, 0.012, 0.008, 0xf0c8a0); g.box(0.013, 0.02, 0.009, ROUGE, { y: 0.012 }); g.ball(0.007, 0xf0c8a0, { y: 0.037 }, 0); g.box(0.014, 0.008, 0.012, 0xb8bcc6, { y: 0.04 }); g.box(0.004, 0.026, 0.016, ROUGE, { x: -0.009, y: 0.01 }); g.box(0.002, 0.05, 0.002, BOIS, { x: 0.009, y: 0.005 }); });
export const centurie = (n = 9) => geoDe(g => { for (let k = 0; k < n; k++) { const x = (k % 3) * 0.022 - 0.022, z = (k / 3 | 0) * 0.026; g.box(0.013, 0.032, 0.009, ROUGE, { x, z }); g.ball(0.007, 0xf0c8a0, { x, y: 0.037, z }, 0); g.box(0.014, 0.008, 0.012, 0xb8bcc6, { x, y: 0.04, z }); g.box(0.004, 0.026, 0.016, 0xa8302a, { x: x - 0.009, y: 0.008, z }); } });
export function torche(m, x, z, h = 0.1) { m.body.cyl(0.004, 0.006, h, 4, BRUN, { x, z }); m.win.box(0.012, 0.016, 0.012, 0xffb060, { x, y: h, z }); m.neon.cone(0.008, 0.02, 5, 0xffa040, { x, y: h + 0.012, z }); }
export function feu(m, x, z, rate = 0.6) { m.body.cyl(0.03, 0.03, 0.008, 8, 0x4a4654, { x, z }); for (let k = 0; k < 3; k++) m.body.box(0.05, 0.008, 0.008, BRUN, { x, z, y: 0.008, ry: k * 1.05 }); m.neon.cone(0.014, 0.03, 5, 0xffa040, { x, y: 0.01, z }); m.emitters.push({ x, y: 0.04, z, type: 'smoke', rate }); }
/** Une hutte ronde gauloise : mur de torchis, haut toit de chaume, porte basse. */
export function hutte(m, rng, x, z, r = 0.09, fumee = 0) { const c = rng.pick(MURS), ch = rng.pick(CHAUME), a = rng() * 6.28; m.body.cyl(r, r * 1.04, r * 0.7, 10, c, { x, z }); m.body.cone(r * 1.35, r * 1.7, 10, ch, { x, y: r * 0.6, z }); m.body.cone(r * 0.3, r * 0.3, 6, 0x8a7240, { x, y: r * 2.1, z }); m.body.box(0.03, r * 0.55, 0.012, BRUN, { x: x + Math.sin(a) * r, z: z + Math.cos(a) * r, ry: a }); if (fumee) m.emitters.push({ x, y: r * 2.4, z, type: 'smoke', rate: fumee }); m.height = Math.max(m.height, r * 2.6); }
export function palissade(m, x0, z0, x1, z1, h = 0.09) { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(2, Math.round(L / 0.03)); for (let k = 0; k <= n; k++) { const x = x0 + (x1 - x0) * k / n, z = z0 + (z1 - z0) * k / n; m.body.cyl(0.012, 0.014, h + (k % 2) * 0.01, 5, k % 3 ? 0x9a6a42 : 0x8a5a3a, { x, z }); } }
export function arcades(F, n, w, h, lx, lz, y = 0, c = NOIR) { for (let k = 0; k < n; k++) { const X = lx - w / 2 + (k + 0.5) * w / n; F.b(w / n * 0.62, h, 0.008, c, X, lz, y); F.cyl(w / n * 0.31, w / n * 0.31, 0.008, 8, c, X, lz, y + h); } }

/** La version incendiée d'un bâtiment redessiné : le même modèle, noirci, le haut effondré, sans lumières ni animations, qui fume encore. */
export function ruine(m) {
  const H = m.height * 0.55, P = m.body.pos, C = m.body.col, N = m.body.nor, g = new Geo();
  for (let i = 0; i < P.length; i += 9) {
    const y = (P[i + 1] + P[i + 4] + P[i + 7]) / 3, h = Math.sin(P[i] * 37 + P[i + 2] * 53) * 0.5 + 0.5; // (bord d'effondrement irrégulier)
    if (y > H * (0.6 + 0.6 * h) && y > 0.04) continue;
    const k = 0.28 + 0.3 * Math.max(0, 1 - y / H) + 0.1 * h;
    for (let j = 0; j < 9; j++) { g.pos.push(P[i + j]); g.nor.push(N[i + j]); g.col.push(C[i + j] * k * (j % 3 === 2 ? 0.9 : 1)); }
  }
  m.body = g; m.win = new Geo(); m.neon = new Geo(); m.parts = []; m.roofs = []; m.height = H;
  m.emitters = [{ x: 0, y: 0.12, z: 0, type: 'smoke', rate: 0.8 }, { x: 0.2, y: 0.08, z: -0.2, type: 'dark', rate: 0.4 }];
  return m;
}


// ─────────────────────────────────────────────────────────────
//  Troupes, agents et défenses : des figurines sur leur socle, dessinées pour ce moteur, à l'uniforme de chaque époque.
// ─────────────────────────────────────────────────────────────
export const PEAU = 0xf0c8a0, ANTIQUE = () => ERE === 'gaulois' || ERE === 'romain';
/** Une figurine (k : taille) : o.habit, o.bas, o.coiffe ('tricorne', 'bicorne', 'shako', 'bonnet', 'turban', 'casque', 'plumes', 'nu', 'capuche'), o.arme ('fusil', 'lance', 'epee', 'arc', 'pilum'), o.bouclier, o.kilt, o.buffle (baudriers croisés). */
export function figurine(g, x, z, o = {}, k = 2.4, ry = 0) {
  const P = (lx, ly, lz) => { const r = rot(lx * k, lz * k, ry); return { x: x + r.x, y: ly * k, z: z + r.z, ry }; }, B = (w, h, d, c, lx, ly, lz, e = {}) => g.box(w * k, h * k, d * k, c, { ...P(lx, ly, lz), ...e });
  const habit = o.habit ?? BLEU, bas = o.bas ?? BLANC, c = o.coiffeC ?? NOIR;
  for (const s of [-1, 1]) B(0.005, 0.014, 0.006, bas, s * 0.003, 0, 0); o.kilt ? g.cone(0.008 * k, 0.012 * k, 6, o.kilt, P(0, 0.008, 0)) : 0; B(0.013, 0.018, 0.009, habit, 0, 0.013, 0);
  if (o.buffle !== false && !ANTIQUE()) { B(0.003, 0.02, 0.0095, BLANC, 0, 0.012, 0, { rz: 0.6 }); B(0.003, 0.02, 0.0095, BLANC, 0, 0.012, 0, { rz: -0.6 }); }
  if (o.revers) B(0.006, 0.012, 0.0096, o.revers, 0, 0.017, 0); g.ball(0.0072 * k, o.peau ?? PEAU, P(0, 0.037, 0), 0);
  switch (o.coiffe) {
    case 'tricorne': B(0.02, 0.003, 0.018, c, 0, 0.042, 0); B(0.01, 0.006, 0.01, c, 0, 0.044, 0); break;
    case 'bicorne': B(0.024, 0.008, 0.006, c, 0, 0.042, 0); B(0.006, 0.004, 0.002, ROUGE, 0.006, 0.047, 0.003); break;
    case 'shako': g.cyl(0.006 * k, 0.0065 * k, 0.014 * k, 8, c, P(0, 0.042, 0)); B(0.012, 0.002, 0.008, c, 0, 0.042, 0.005); B(0.003, 0.008, 0.003, o.plumet ?? ROUGE, 0, 0.056, 0); break;
    case 'bonnet': g.cyl(0.0075 * k, 0.007 * k, 0.022 * k, 8, o.coiffeC ?? 0x2a2018, P(0, 0.04, 0)); B(0.003, 0.01, 0.003, o.plumet ?? ROUGE, 0.006, 0.056, 0); break;
    case 'turban': g.ball(0.0085 * k, o.coiffeC ?? BLANC, { ...P(0, 0.044, 0), sy: 0.7 }, 0); break;
    case 'casque': g.ball(0.008 * k, 0xb8bcc6, { ...P(0, 0.04, 0), sy: 0.8 }, 0); B(0.003, 0.008, 0.016, o.plumet ?? ROUGE, 0, 0.046, 0); break;
    case 'plumes': B(0.016, 0.003, 0.012, 0x4a3a2a, 0, 0.042, 0); for (const s of [-1, 0, 1]) B(0.003, 0.014, 0.002, [ROUGE, BLANC, 0x3a6a8a][s + 1], s * 0.005, 0.044, -0.004); break;
    case 'capuche': g.cone(0.01 * k, 0.016 * k, 6, habit, P(0, 0.036, 0)); break;
    case 'nu': B(0.014, 0.006, 0.012, o.coiffeC ?? 0xc8a050, 0, 0.041, -0.002); break;
    case 'kepi': g.cyl(0.0062 * k, 0.007 * k, 0.008 * k, 8, o.coiffeC ?? ROUGE, P(0, 0.042, 0)); B(0.012, 0.0015, 0.007, NOIR, 0, 0.042, 0.006); break;
    default: B(0.014, 0.004, 0.012, c, 0, 0.042, 0);
  }
  if (o.arme === 'fusil') { B(0.002, 0.04, 0.002, BRUN, 0.009, 0.012, 0.002); B(0.001, 0.012, 0.001, 0xb8bcc6, 0.009, 0.052, 0.002); }
  else if (o.arme === 'lance' || o.arme === 'pilum') { B(0.0018, 0.06, 0.0018, BOIS, 0.009, 0.006, 0.002); B(0.003, 0.008, 0.002, 0xb8bcc6, 0.009, 0.066, 0.002); if (o.pennon) B(0.012, 0.007, 0.001, o.pennon, 0.016, 0.056, 0.002); }
  else if (o.arme === 'epee') B(0.002, 0.026, 0.002, 0xb8bcc6, 0.009, 0.02, 0.006, { rx: 0.5 });
  else if (o.arme === 'arc') { g.add(new THREE.TorusGeometry(0.012 * k, 0.001 * k, 3, 8, Math.PI).rotateZ(-Math.PI / 2), BOIS, P(0.01, 0.022, 0.004)); }
  if (o.bouclier) { o.rond ? g.cyl(0.011 * k, 0.011 * k, 0.002 * k, 8, o.bouclier, { ...P(-0.009, 0.018, 0.004), rz: Math.PI / 2 }) : B(0.003, 0.026, 0.016, o.bouclier, -0.009, 0.008, 0.003); }
}
export function monture(g, x, z, c = 0x5b3a1e, k = 2.4, ry = 0, selle = null) {
  const P = (lx, ly, lz) => { const r = rot(lx * k, lz * k, ry); return { x: x + r.x, y: ly * k, z: z + r.z, ry }; }, B = (w, h, d, col, lx, ly, lz, e = {}) => g.box(w * k, h * k, d * k, col, { ...P(lx, ly, lz), ...e });
  B(0.014, 0.016, 0.04, c, 0, 0.018, 0); B(0.008, 0.02, 0.012, c, 0, 0.03, 0.022, { rx: 0.5 }); B(0.008, 0.01, 0.016, c, 0, 0.046, 0.032); for (const [a, b] of [[-1, -0.014], [1, -0.014], [-1, 0.014], [1, 0.014]]) B(0.004, 0.018, 0.004, c, a * 0.005, 0, b); B(0.003, 0.014, 0.003, 0x2a2018, 0, 0.022, -0.022, { rx: -0.5 });
  if (selle) B(0.016, 0.004, 0.02, selle, 0, 0.034, -0.002);
}
/** Un cavalier : la monture et sa figurine assise dessus. */
export function cavalierF(g, x, z, o = {}, k = 2.4, ry = 0) { monture(g, x, z, o.robe ?? 0x5b3a1e, k, ry, o.selle ?? o.habit ?? BLEU); const G = new Geo(); figurine(G, 0, 0, o, k, ry); for (let i = 0; i < G.pos.length; i += 3) { G.pos[i] += x; G.pos[i + 1] += 0.03 * k; G.pos[i + 2] += z; } g.pos.push(...G.pos); g.nor.push(...G.nor); g.col.push(...G.col); }
export function piece(g, x, z, k = 2.4, ry = 0, c = 0x4a5a4a) { const r = (lx, lz) => { const q = rot(lx * k, lz * k, ry); return { x: x + q.x, z: z + q.z, ry }; }; g.cyl(0.004 * k, 0.0055 * k, 0.036 * k, 6, c, { ...r(0, 0.008), y: 0.012 * k, rx: Math.PI / 2 }); g.box(0.014 * k, 0.005 * k, 0.03 * k, BOIS, { ...r(0, -0.006), y: 0.004 * k }); for (const s of [-1, 1]) g.cyl(0.009 * k, 0.009 * k, 0.002 * k, 8, BRUN, { ...r(s * 0.009, 0), y: 0.009 * k, rz: Math.PI / 2 }); }
export const socle = (m, couleur, r = 0.5) => { m.body.cyl(r, r + 0.03, 0.02, 20, 0x8a9a5a); m.body.cyl(r + 0.035, r + 0.04, 0.008, 20, new THREE.Color(couleur).getHex()); };
export const pas = (id, m, geo, w = 5, a = 0.006) => A(m, id, geo, (t, o) => o.makeTranslation(0, 0.02 + Math.abs(Math.sin(t * w)) * a, 0));
/** L'uniforme de la ligne à chaque époque. */
export let SUR_TENUE = null; // (ce qu'un jeu change à la tenue de l'époque : coiffe, pantalon, arme de son palier militaire)
export const tenue = () => ({ ...( ERE === 'gaulois' ? { habit: 0x6a8a4a, bas: 0x8a6a4a, coiffe: 'nu', arme: 'lance', bouclier: ROUGE, rond: true } : ERE === 'romain' ? { habit: ROUGE, bas: PEAU, coiffe: 'casque', arme: 'pilum', bouclier: 0xa8302a } : { habit: BLEU, bas: BLANC, coiffe: ERE === 'empire' ? 'bicorne' : ERE === 'industrie' ? 'shako' : 'tricorne', arme: 'fusil', revers: ERE === 'ancien' ? 0x8a3a2a : ERE === 'lumieres' ? 0x3a5a8a : BLANC }), ...SUR_TENUE });
export function etendard(m, x, z, couleur, h = 0.3) { drapeau(m, x, 0.02, z, couleur, h); }
/** Une formation : rangs × files de figurines (o), qui marquent le pas. */
export function carre(m, id, o, rangs, files, x0 = 0, z0 = 0, k = 2.4, ecart = 0.075) { pas(id, m, geoDe(g => { for (let r = 0; r < rangs; r++) for (let f = 0; f < files; f++) figurine(g, x0 + (f - (files - 1) / 2) * ecart, z0 - r * ecart, typeof o === 'function' ? o(r, f) : o, k); })); }
export function escadron(m, id, o, n, x0 = 0, z0 = 0, k = 2.4) { A(m, id, geoDe(g => { for (let i = 0; i < n; i++) cavalierF(g, x0 + (i - (n - 1) / 2) * 0.13, z0 - (i % 2) * 0.1, typeof o === 'function' ? o(i) : o, k); }), (t, o) => o.makeTranslation(0, 0.02 + Math.abs(Math.sin(t * 3)) * 0.008, Math.sin(t * 1.5) * 0.01)); }
export function batterie(m, n, z0 = 0.2, k = 2.4, servants = tenue()) { for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * 0.2; A(m, 'piece' + i, geoDe(g => piece(g, 0, 0, k)), (t, o) => o.makeTranslation(x, 0.02, z0 - Math.max(0, Math.sin(t * 0.6 + i * 2)) ** 10 * 0.03)); m.emitters.push({ x, y: 0.06, z: z0 + 0.1, type: 'smoke', rate: 0.15 }); }
  pas('servants', m, geoDe(g => { for (let i = 0; i < n; i++) for (const s of [-1, 1]) figurine(g, (i - (n - 1) / 2) * 0.2 + s * 0.06, z0 - 0.08, { ...servants, arme: s > 0 ? 'lance' : null }, k); }), 3, 0.003); }

// ─────────────────────────────────────────────────────────────
//  Navires, et le kit prêté au monde vivant (Anciens.js) : personnages, attelages, ouvrages.
// ─────────────────────────────────────────────────────────────
/** Un navire posé sur sa ligne de flottaison, la proue vers +z : 'vaisseau', 'fregate', 'corvette', 'flute' (marchand), 'vapeur', 'galere', 'chaloupe'. */
export const navire = (genre = 'fregate', couleur = '#2f5fa8') => geoDe(g => {
  const N = { vaisseau: [0.36, 0.1, 3, 2], fregate: [0.3, 0.085, 3, 1], corvette: [0.22, 0.07, 2, 1], flute: [0.26, 0.1, 2, 0], vapeur: [0.3, 0.08, 1, 1], galere: [0.3, 0.06, 1, 0], chaloupe: [0.09, 0.03, 0, 0] }[genre] || [0.3, 0.085, 3, 1], [L, l, mats, ponts] = N, pav = new THREE.Color(couleur).getHex();
  const coque = genre === 'flute' ? 0x8a5a3a : genre === 'galere' ? 0x9a6a42 : 0x4a3a2a; g.box(l, 0.05, L * 0.8, coque, { y: -0.012 }); g.box(l * 0.7, 0.05, L * 0.16, coque, { y: -0.008, z: L * 0.46 }); g.box(l * 0.9, 0.04, L * 0.14, coque, { y: 0.03, z: -L * 0.36 }); g.box(l * 0.86, 0.004, L * 0.78, 0xb89a6a, { y: 0.038 });
  if (genre === 'chaloupe') { for (let k = 0; k < 4; k++) { g.box(0.008, 0.02, 0.008, 0x3a5a8a, { x: (k % 2 ? 1 : -1) * 0.008, y: 0.03, z: -0.02 + (k >> 1) * 0.03 }); g.box(0.05, 0.002, 0.004, BOIS, { x: (k % 2 ? 1 : -1) * 0.03, y: 0.03, z: -0.02 + (k >> 1) * 0.03 }); } return; }
  for (let p = 0; p < ponts; p++) { g.box(l + 0.004, 0.012, L * 0.74, p % 2 ? 0xe2c25a : 0xd8b84a, { y: 0.0 + p * 0.018 }); for (let k = 0; k < 6; k++) for (const s of [-1, 1]) g.box(0.004, 0.008, 0.012, NOIR, { x: s * (l / 2 + 0.003), y: 0.002 + p * 0.018, z: -L * 0.3 + k * L * 0.12 }); }                     // lisses et sabords
  if (genre === 'galere') { for (let k = 0; k < 7; k++) for (const s of [-1, 1]) g.box(0.07, 0.003, 0.004, BOIS, { x: s * (l / 2 + 0.03), y: 0.01, z: -L * 0.3 + k * L * 0.1, rz: -s * 0.3 }); g.cone(0.014, 0.05, 5, 0xb8bcc6, { y: -0.005, z: L * 0.56, rx: Math.PI / 2 }); }                           // rames, éperon
  if (genre === 'vapeur') { g.cyl(0.016, 0.02, 0.12, 8, NOIR, { y: 0.04, z: -0.02 }); for (const s of [-1, 1]) g.cyl(0.04, 0.04, 0.016, 10, 0x8a2a2a, { x: s * (l / 2 + 0.008), y: 0.01, rz: Math.PI / 2 }); }                                                                                     // cheminée, roues à aubes
  for (let k = 0; k < mats; k++) { const z = mats === 1 ? (genre === 'vapeur' ? 0.08 : 0) : -L * 0.26 + k * L * 0.52 / (mats - 1), h = L * (genre === 'galere' ? 0.5 : 0.78) * (k === 1 || mats < 3 ? 1 : 0.86); g.cyl(0.004, 0.006, h, 5, BOIS, { y: 0.04, z });
    g.box(l * 1.5, h * 0.3, 0.004, 0xf0ead8, { y: 0.07, z: z + 0.006 }); if (genre !== 'galere' && genre !== 'vapeur') { g.box(l * 1.2, h * 0.24, 0.004, 0xf0ead8, { y: 0.08 + h * 0.34, z: z + 0.006 }); if (genre !== 'corvette') g.box(l * 0.9, h * 0.16, 0.004, 0xf0ead8, { y: 0.09 + h * 0.62, z: z + 0.006 }); } }
  if (mats) { g.box(0.003, 0.003, L * 0.3, BOIS, { y: 0.07, z: L * 0.6, rx: -0.3 }); g.box(0.004, 0.05, 0.05, 0xf0ead8, { y: 0.08, z: L * 0.5, rx: -0.6 }); g.box(0.04, 0.026, 0.003, pav, { x: 0.02, y: 0.1, z: -L * 0.42 }); g.box(0.003, 0.08, 0.003, BOIS, { y: 0.05, z: -L * 0.42 }); }           // beaupré, foc, pavillon
});
/** Les aides du kit, pour qui dessine le monde vivant : appeler KIT.style(époque) avant de s'en servir. */
export const KIT = { surTenue: (o) => { SUR_TENUE = o || null; }, hutte, modele: M, anime: A, socle, pas, carre, escadron, batterie, etendard, linge, etal, lanterne, style, tenue, ANTIQUE, figurine, cavalierF, monture, piece, perso, dame, soldat, enfant, charrette, carrosse, peloton, cavalier, centurie, legionnaire, canon, oiseaux, navire, rempart, palissade, torche, feu, tonneaux, caisses, sacs, drapeau, couleurs: () => ({ BLEU, BLANC, ROUGE, OR, NOIR, BOIS, BRUN, PIERRE, FER, PEAU, CHAUME, MURS }) };

/** Les bâtiments redessinés, par période puis par clé : (rng, variante, couleur du royaume) → modèle. Rempli par chaque époque chargée
 *  (epoques/antiquite.js : gaulois, romain ; epoques/revolution.js : ancien, lumieres, empire, industrie). */
export const REFAITS = {};
