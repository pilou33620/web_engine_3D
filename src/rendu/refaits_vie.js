// Les gens, les bêtes, les attelages, les barques, les bivouacs et les chantiers que vie.js, animations.js, chantiers.js et faune.js
// (copies de web_engine) dessinaient en boîtes, redessinés avec la géométrie du moteur (Geo, figurines et montures du KIT) dans les
// conventions de ces modules : unités de 10 par case, un personnage ≈ 2,4 de haut, tout ce qui marche tourné vers +x. Leur logique
// (trajets, horaires, météo, animation) n'est pas touchée : outils/patchs/vie.mjs ne change que les endroits où une forme est construite.
// (Ce fichier n'importe que le moteur : il se charge aussi dans Node, pour vérifier chaque fabrique.)
import { Geo, geoDe } from '../engine/models.js';
import { KIT } from '../engine/Empire.js';

const QT = Math.PI / 2, PEAU = 0xf0c8a0, BOIS = 0x8a5a3a, BRUN = 0x5b3a1e, FER = 0x4a4654, ACIER = 0xb8bcc6, PAILLE = 0xd9b45a, TOILE = 0xe8e2d0, BLANC = 0xf6f2ea, NOIR = 0x2a2622, ROUGE = 0xc8102e, PIERRE = 0x9a9488;

// ── Aides
/** Une géométrie du moteur dessinée par dessin(g), tournée de ry et posée en (x, y, z) dans un lot de web_engine (déjà dans ses unités). */
const pose = (L, dessin, x = 0, y = 0, z = 0, ry = 0) => { const g = geoDe(dessin); if (ry) g.rotateY(ry); L.g.push(g.translate(x, y, z)); };
/** Les boîtes d'un sujet posé en (x, z) : b(largeur, hauteur, profondeur, couleur, lx, bas, lz, extra). */
const boites = (g, x = 0, z = 0) => (w, h, d, c, lx = 0, ly = 0, lz = 0, e) => g.box(w, h, d, c, { x: x + lx, y: ly, z: z + lz, ...e });
const pattes = (b, dx, dz, h, w, c) => { for (const a of [-1, 1]) for (const s of [-1, 1]) b(w, h, w, c, a * dx, 0, s * dz); };
/** Ce que dessine f, soulevé de dy (un pêcheur dans sa barque : les figurines du KIT se posent au sol). */
const leve = (g, dy, f) => { const G = new Geo(); f(G); for (let i = 1; i < G.pos.length; i += 3) G.pos[i] += dy; g.merge(G); };
/** Une roue d'axe z, centrée en (x, y, z), avec son moyeu. */
const roue = (g, x, y, z, r, c = NOIR, e = 0.1) => { g.cyl(r, r, e, 10, c, { x, y, z: z - e / 2, rx: QT }); g.cyl(r * 0.3, r * 0.3, e + 0.08, 6, 0x8a6a42, { x, y, z: z - e / 2 - 0.04, rx: QT }); };

// ── Les gens : la figurine du moteur en civil (k = 52 : 2,4 de haut), tournée vers +x
/** o : habit, bas, coiffe et coiffeC (voir KIT.figurine), paille (chapeau de paille), tablier (sa couleur). */
function gens(g, o = {}, x = 0, z = 0, k = 52, ry = QT) {
  KIT.figurine(g, x, z, { bas: 0x5a4632, buffle: false, arme: null, coiffe: 'nu', coiffeC: 0x4a3322, ...o, ...(o.paille ? { coiffe: 'plat', coiffeC: PAILLE } : null) }, k, ry);
  if (o.paille) g.cyl(0.0125 * k, 0.0125 * k, 0.002 * k, 8, PAILLE, { x, y: 0.0425 * k, z });
  if (o.tablier) g.box(0.011 * k, 0.017 * k, 0.002 * k, o.tablier, { x: x + Math.sin(ry) * 0.0048 * k, y: 0.008 * k, z: z + Math.cos(ry) * 0.0048 * k, ry });
}
/** Une femme en jupe longue et coiffe blanche (k = 46 : 2,2 de haut). */
function dame(g, jupe, haut = TOILE, x = 0, z = 0, k = 46, ry = QT) {
  g.cone(0.0125 * k, 0.027 * k, 8, jupe, { x, z }); g.box(0.012 * k, 0.014 * k, 0.008 * k, haut, { x, y: 0.02 * k, z, ry });
  g.box(0.008 * k, 0.012 * k, 0.002 * k, BLANC, { x: x + Math.sin(ry) * 0.0075 * k, y: 0.004 * k, z: z + Math.cos(ry) * 0.0075 * k, ry });   // tablier
  g.ball(0.0072 * k, PEAU, { x, y: 0.0395 * k, z }); g.ball(0.0068 * k, BLANC, { x, y: 0.0445 * k, z, sy: 0.6 });
}

// ── Les bêtes (tête vers +x, posées au sol)
function vache(g, x = 0, z = 0, { robe = BLANC, tache = 0x2f2c2a, pis = true } = {}) {
  const b = boites(g, x, z);
  b(1.6, 0.75, 0.7, robe, 0, 0.5); b(0.5, 0.45, 0.44, robe, 0.98, 0.95); b(0.2, 0.24, 0.36, 0xe8b8a8, 1.3, 0.95);
  if (tache) { b(0.6, 0.5, 0.73, tache, -0.3, 0.76); b(0.34, 0.3, 0.73, tache, 0.42, 0.52); }
  for (const s of [-1, 1]) { b(0.06, 0.2, 0.06, 0xe8dcc0, 0.9, 1.38, s * 0.2, { rx: s * 0.4 }); b(0.08, 0.1, 0.16, robe, 0.8, 1.26, s * 0.28); }
  if (pis) b(0.3, 0.14, 0.3, 0xe8a0a0, -0.35, 0.38);
  pattes(b, 0.58, 0.22, 0.5, 0.17, tache ? 0xe8e2d6 : robe); b(0.07, 0.6, 0.07, tache || robe, -0.82, 0.62, 0, { rz: 0.15 });
}
function cochon(g, x = 0, z = 0, c = 0xe8a0a0) {
  const b = boites(g, x, z);
  g.ball(0.5, c, { x, y: 0.72, z, sx: 1.5, sy: 0.85, sz: 0.75 }, 1); b(0.4, 0.4, 0.4, c, 0.78, 0.6); b(0.14, 0.2, 0.24, 0xd98a8a, 1.02, 0.62);
  for (const s of [-1, 1]) b(0.1, 0.14, 0.1, 0xd98a8a, 0.74, 0.98, s * 0.16); pattes(b, 0.42, 0.18, 0.34, 0.14, c); b(0.06, 0.2, 0.06, c, -0.78, 0.8, 0, { rz: 0.8 });
}
function mouton(g, x = 0, z = 0) {
  const b = boites(g, x, z);
  g.ball(0.5, 0xf4f2ea, { x, y: 0.75, z, sx: 1.25, sy: 0.82, sz: 0.85 }, 1); g.ball(0.24, 0xf4f2ea, { x: x + 0.5, y: 1.02, z }, 0);
  b(0.34, 0.32, 0.3, 0x2b2b2b, 0.74, 0.7); for (const s of [-1, 1]) b(0.08, 0.08, 0.14, 0x2b2b2b, 0.66, 0.96, s * 0.2);
  pattes(b, 0.33, 0.18, 0.45, 0.11, 0x2b2b2b);
}
function chien(g, x = 0, z = 0, c = 0x6b4a2a, sombre = 0x4a3220) {
  const b = boites(g, x, z);
  b(0.8, 0.3, 0.28, c, 0, 0.36); b(0.3, 0.28, 0.26, c, 0.5, 0.56); b(0.16, 0.12, 0.14, sombre, 0.72, 0.56);
  for (const s of [-1, 1]) b(0.06, 0.14, 0.08, sombre, 0.44, 0.82, s * 0.1);
  b(0.07, 0.34, 0.07, c, -0.4, 0.52, 0, { rz: 0.7 }); pattes(b, 0.28, 0.1, 0.38, 0.08, sombre);
}
function poule(g, x = 0, z = 0, c = 0xf4f1ea) {
  const b = boites(g, x, z);
  g.ball(0.26, c, { x, y: 0.42, z, sx: 1.2 }, 1); g.ball(0.13, c, { x: x + 0.3, y: 0.72, z }, 0);
  b(0.1, 0.1, 0.05, 0xd9322a, 0.3, 0.82); b(0.12, 0.05, 0.06, 0xf2b33d, 0.44, 0.68); b(0.12, 0.26, 0.2, 0xe8e2d6, -0.3, 0.46, 0, { rz: 0.5 });
  for (const s of [-1, 1]) b(0.05, 0.2, 0.05, 0xf2b33d, 0, 0, s * 0.08);
}
function cervide(g, bois = false, x = 0, z = 0) {
  const b = boites(g, x, z), R = 0x9a6a3a;
  b(1.3, 0.55, 0.45, R, 0, 0.78); b(1, 0.1, 0.4, 0xe8dcc8, 0, 0.72); b(0.28, 0.66, 0.26, R, 0.56, 1.14, 0, { rz: -0.3 }); b(0.5, 0.28, 0.26, 0x8a5c32, 0.86, 1.66); b(0.1, 0.1, 0.16, NOIR, 1.12, 1.7);
  for (const s of [-1, 1]) b(0.1, 0.2, 0.08, 0x6b4a2a, 0.7, 1.92, s * 0.13, { rx: s * 0.3 });
  b(0.12, 0.16, 0.14, BLANC, -0.7, 1.12); pattes(b, 0.45, 0.14, 0.8, 0.12, 0x6b4a2a);
  if (bois) for (const s of [-1, 1]) { const p = (lx, y, lz) => [x + lx, y, z + s * lz]; g.seg(p(0.68, 1.92, 0.1), p(0.56, 2.5, 0.26), 0.035, 0x5a4630); g.seg(p(0.6, 2.3, 0.2), p(0.84, 2.5, 0.3), 0.03, 0x5a4630); g.seg(p(0.56, 2.5, 0.26), p(0.4, 2.72, 0.2), 0.03, 0x5a4630); }
}
function sanglier(g, x = 0, z = 0) {
  const b = boites(g, x, z);
  b(1.3, 0.7, 0.62, 0x4a3a30, 0, 0.4); b(1, 0.14, 0.22, 0x2e241e, 0, 1.08); b(0.5, 0.46, 0.46, 0x3e3029, 0.82, 0.45); b(0.2, 0.22, 0.26, 0x8a6a5a, 1.14, 0.47);
  for (const s of [-1, 1]) { b(0.06, 0.16, 0.05, BLANC, 1.1, 0.5, s * 0.15); b(0.08, 0.14, 0.1, 0x2e241e, 0.7, 0.9, s * 0.18); }
  pattes(b, 0.42, 0.18, 0.42, 0.15, 0x2e241e); b(0.05, 0.22, 0.05, 0x2e241e, -0.66, 0.8, 0, { rz: 0.5 });
}
function renard(g, x = 0, z = 0) {
  const b = boites(g, x, z), R = 0xd9622b;
  b(1, 0.38, 0.32, R, 0, 0.47); b(0.8, 0.08, 0.28, BLANC, 0, 0.43); b(0.38, 0.32, 0.3, R, 0.6, 0.66); b(0.2, 0.13, 0.15, BLANC, 0.85, 0.67); b(0.06, 0.06, 0.08, NOIR, 0.96, 0.72);
  for (const s of [-1, 1]) b(0.08, 0.2, 0.08, NOIR, 0.62, 0.96, s * 0.09);
  b(0.7, 0.22, 0.22, R, -0.8, 0.65); b(0.2, 0.24, 0.24, BLANC, -1.22, 0.64); pattes(b, 0.32, 0.1, 0.46, 0.08, NOIR);
}
function corbeau(g) {
  const b = boites(g), C = 0x1f1f24;
  b(0.6, 0.25, 0.25, C, 0, 0.12); b(0.2, 0.2, 0.2, C, 0.35, 0.28); b(0.16, 0.05, 0.06, 0x4a4a4a, 0.5, 0.33); b(0.32, 0.05, 0.2, C, -0.4, 0.28, 0, { rz: -0.2 });
  for (const s of [-1, 1]) b(0.03, 0.12, 0.03, 0x4a4a4a, 0, 0, s * 0.06);
}
/** Un oiseau en vol, centré sur son corps (y = 0), long de L, ailes selon z (le roulis de l'acteur les fait battre). */
function volatile(g, L, corps, aile, bec = 0xf2b33d) {
  const b = boites(g), h = L * 0.2;
  b(L, h, L * 0.25, corps, 0, -h / 2); b(L * 0.28, h, L * 0.2, corps, L * 0.6, -h * 0.25); b(L * 0.17, h * 0.3, L * 0.07, bec, L * 0.8, 0); b(L * 0.33, h * 0.25, L * 0.33, aile, -L * 0.63, 0);
  b(L * 0.47, h * 0.22, L * 0.9, aile, 0.03 * L, 0); for (const s of [-1, 1]) b(L * 0.33, h * 0.18, L * 0.34, aile, -0.04 * L, 0, s * L * 0.58);
}
function papillon(g, c) {
  const b = boites(g);
  b(0.36, 0.07, 0.08, 0x3a2a20, 0, -0.035);
  for (const s of [-1, 1]) { b(0.3, 0.03, 0.42, c, 0.08, 0, s * 0.25); b(0.22, 0.03, 0.3, c, -0.14, 0, s * 0.19); b(0.1, 0.035, 0.1, 0x3a2a20, 0.1, 0, s * 0.32); }
}

// ── Les attelages et ce qui roule
/** Une charrette à deux roues centrée en x, timon vers +x ; charge : la couleur de son chargement (null : vide). */
function charrette(g, x = 0, charge = 0xe3c75b) {
  const b = boites(g, x, 0);
  b(1.75, 0.1, 1.02, 0x9a6a3a, 0, 0.62); for (const s of [-1, 1]) { b(1.75, 0.34, 0.07, 0x7a4f2a, 0, 0.72, s * 0.48); for (const k of [-0.6, 0, 0.6]) b(0.07, 0.42, 0.09, BRUN, k, 0.7, s * 0.49); roue(g, x, 0.45, s * 0.62, 0.45); }
  b(0.07, 0.34, 1.02, 0x7a4f2a, -0.84, 0.72);
  if (charge != null) { g.ball(0.5, charge, { x, y: 1.05, z: 0, sx: 1.4, sy: 0.7, sz: 0.85 }, 1); g.ball(0.3, charge, { x: x - 0.3, y: 1.3, z: 0.1, sy: 0.7 }, 0); }
  for (const s of [-1, 1]) g.seg([x + 0.85, 0.68, s * 0.3], [x + 2.2, 0.9, s * 0.3], 0.035, BRUN);
}
/** La charrette des routes : un cheval dans les brancards (hors tout comme le « char » de web_power : de −1,3 à 2,4). */
function char(g, charge) { charrette(g, -0.4, charge); KIT.monture(g, 1.3, 0, 0x6b4226, 30, QT, 0x3a2a20); }
/** Le chariot à bœuf (antiques.js) : la caisse en 0, le bœuf devant. */
function chariotBoeuf(g, charge) { charrette(g, 0, charge); vache(g, 2.5, 0, { robe: 0x8a5a3a, tache: null, pis: false }); g.box(0.1, 0.1, 0.8, 0xe8dcc0, { x: 3.35, y: 1.38 }); }
function carrosse(g, c = 0x2a3a5a) {
  const b = boites(g);
  b(1.8, 1.2, 1.15, c, 0, 0.75); b(1.9, 0.14, 1.25, 0xe0b23a, 0, 1.95); b(1.5, 0.12, 0.9, c, 0, 2.09); b(0.7, 0.5, 1.17, 0xd9e8f2, 0.2, 1.3); b(0.5, 1.0, 1.17, 0x1f1f24, -0.5, 0.8);   // vitres, portières
  b(0.5, 0.3, 0.9, 0x3a2a20, 1.1, 1.1); for (const s of [-1, 1]) { roue(g, -0.6, 0.5, s * 0.66, 0.5, BRUN); roue(g, 0.7, 0.38, s * 0.66, 0.38, BRUN); g.seg([1.1, 0.7, s * 0.3], [2.4, 0.95, s * 0.3], 0.035, BRUN); }
  leve(g, 1.35, G => gens(G, { habit: 0x3a2a20, coiffe: 'tricorne', coiffeC: 0x1f1f24 }, 1.05, 0, 30));   // le cocher
  KIT.monture(g, 2.4, 0, 0x2f2c2a, 40, QT, c);
}
function wagonnet(g, minerai = 0x6a5a4a, x = 0) {
  const b = boites(g, x, 0);
  b(1.3, 0.62, 0.86, 0x6b4a2b, 0, 0.26); for (const k of [-0.5, 0.5]) b(0.07, 0.66, 0.9, FER, k, 0.26); b(1.2, 0.06, 0.76, minerai, 0, 0.88);
  for (const [dx, dz, r] of [[-0.3, 0.1, 0.24], [0.2, -0.1, 0.28], [0.35, 0.2, 0.18]]) g.ball(r, minerai, { x: x + dx, y: 0.94, z: dz, sy: 0.7 }, 0);
  for (const dx of [-0.42, 0.42]) for (const s of [-1, 1]) roue(g, x + dx, 0.22, s * 0.42, 0.22, FER, 0.08);
}
function loco(g) {
  const b = boites(g), N = 0x2b2b30;
  b(3.4, 0.3, 1, 0x3a3a40, -0.1, 0.4); g.cyl(0.5, 0.5, 2.2, 12, N, { x: -0.7, y: 1.25, rz: -QT }); for (const x of [-0.26, 0.94]) g.cyl(0.53, 0.53, 0.12, 12, 0xb8322a, { x, y: 1.25, rz: -QT });
  b(1, 1.4, 1.15, 0x8a2a24, -1.15, 0.7); b(1.3, 0.12, 1.35, N, -1.15, 2.1); b(0.5, 0.4, 1.17, 0xf2d27a, -1.15, 1.45);
  g.cyl(0.16, 0.16, 0.45, 8, N, { x: 1.1, y: 1.7 }); g.cyl(0.3, 0.18, 0.35, 8, N, { x: 1.1, y: 2.1 }); g.ball(0.22, 0xc9a24a, { x: 0.2, y: 1.8 }, 1); g.ball(0.12, 0xf2d27a, { x: 1.52, y: 1.25 }, 0);
  g.cone(0.45, 0.6, 4, 0xb8322a, { x: 1.5, y: 0.5, rz: -QT });
  for (const s of [-1, 1]) { roue(g, -1.1, 0.42, s * 0.55, 0.42, N); roue(g, 0.1, 0.42, s * 0.55, 0.42, N); roue(g, 1, 0.3, s * 0.55, 0.3, N); b(1.4, 0.07, 0.05, ACIER, -0.5, 0.38, s * 0.64); }
}
function wagon(g) {
  const b = boites(g);
  b(2.4, 0.25, 1, 0x3a3a40, 0, 0.38); b(2.2, 0.8, 1.1, 0x6b4a2a, 0, 0.55); for (const k of [-0.6, 0, 0.6]) b(0.07, 0.8, 1.14, BRUN, k, 0.55); b(2, 0.12, 0.95, 0x2b2b2b, 0, 1.33);
  for (const [dx, dz] of [[-0.6, 0.1], [0, -0.15], [0.55, 0.12]]) g.ball(0.3, 0x2b2b2b, { x: dx, y: 1.42, z: dz, sy: 0.6 }, 0);
  for (const dx of [-0.7, 0.7]) for (const s of [-1, 1]) roue(g, dx, 0.35, s * 0.55, 0.35, 0x2b2b30);
}
/** Le petit train de la gare (animations.js) : la locomotive en tête (vers +x), deux voitures derrière, jusqu'à −7,8. */
function train(g) {
  loco(g); const b = boites(g);
  for (const [x, c] of [[-4, 0x6a2a2a], [-6.6, 0x2f4f6a]]) {
    b(2.4, 0.25, 1, 0x3a3a40, x, 0.38); b(2.4, 1.1, 1.1, c, x, 0.6); b(2.5, 0.12, 1.2, 0x2b2b30, x, 1.7); b(1.9, 0.36, 1.12, 0xf2d27a, x, 1.15); b(0.3, 0.1, 0.3, FER, x + 1.3, 0.5);
    for (const dx of [-0.7, 0.7]) for (const s of [-1, 1]) roue(g, x + dx, 0.32, s * 0.55, 0.32, 0x2b2b30);
  }
}

// ── Sur l'eau
/** Une coque de bois longue de L, proue en pointe vers +x. */
function coque(g, L, l, h, c = 0x8a5a34) {
  const b = boites(g);
  b(L * 0.72, h, l, c, -L * 0.1, 0); b(l * 0.7, h, l * 0.7, c, L * 0.26, 0, 0, { ry: QT / 2 }); b(L * 0.08, h * 1.2, l * 0.85, c, -L * 0.48, 0);
  for (const s of [-1, 1]) b(L * 0.74, h * 0.22, l * 0.09, 0x6b4426, -L * 0.1, h, s * l * 0.46); b(L * 0.68, 0.02, l * 0.8, 0x6b4426, -L * 0.1, h);
}
function bateau(g) {
  const b = boites(g);
  coque(g, 3.3, 1.2, 0.62); b(1.9, 0.05, 0.9, 0xb08a5a, -0.3, 0.64); b(0.7, 0.3, 0.6, 0x7a4f2a, -1, 0.66);
  g.cyl(0.07, 0.09, 3.3, 6, BRUN, { x: 0.1, y: 0.5 }); b(0.08, 0.08, 1.7, BRUN, 0.1, 3.35); b(0.06, 2, 1.5, BLANC, 0.2, 1.35); b(0.06, 1.4, 1.1, BLANC, 0.3, 1.65); b(0.4, 0.14, 0.03, ROUGE, -0.12, 3.62);
  g.seg([0.1, 3.7, 0], [1.25, 0.7, 0], 0.012, TOILE); g.seg([0.1, 3.7, 0], [-1.5, 0.7, 0], 0.012, TOILE);   // étais
}
function barque(g) {
  coque(g, 3.1, 1.1, 0.45); const b = boites(g);
  for (const k of [-0.9, 0.3]) b(0.2, 0.06, 0.94, 0xb08a5a, k, 0.42);
  leve(g, 0.45, G => gens(G, { habit: 0x4a6a8a, paille: true }, -0.6, 0));
  g.seg([-0.35, 1.5, 0.2], [1.6, 2.5, 0.5], 0.03, BRUN); g.seg([1.6, 2.5, 0.5], [1.6, 0.15, 0.5], 0.012, TOILE); g.ball(0.07, ROUGE, { x: 1.6, y: 0.12, z: 0.5 }, 0);   // la ligne et son bouchon
  b(0.5, 0.3, 0.4, 0xb08a3e, 0.6, 0.47, -0.2);   // le panier
}
function poissonG(g, col = 0x9ab8c8) {
  g.ball(0.3, col, { sx: 2, sy: 0.6, sz: 0.5 }, 1); g.cone(0.24, 0.36, 4, col, { x: -0.92, rz: -QT, sz: 0.25 }); g.box(0.26, 0.12, 0.04, col, { x: -0.05, y: 0.15 }); g.ball(0.035, NOIR, { x: 0.42, y: 0.04, z: 0.1 }, 0);
}

// ── Bivouacs
/** Une tente de toile (faîtage selon z, ouverture vers +z) : w de large, d de long, h de haut. */
function tente(g, x = 0, z = 0, toile = 0xeee6d2, w = 2.4, d = 2.8, h = 1.9) {
  g.roof(d, w, h, toile, { x, z, ry: QT }); g.box(w * 0.2, h * 0.5, 0.05, 0x3a3024, { x, z: z + d / 2 });
  for (const s of [-1, 1]) { g.box(0.08, h + 0.25, 0.08, BRUN, { x, z: z + s * (d / 2 + 0.03) }); for (const k of [-1, 1]) g.seg([x + k * w / 2, 0.1, z + s * d * 0.3], [x + k * (w / 2 + 0.4), 0, z + s * d * 0.3], 0.02, TOILE); }
}
/** Le foyer d'un feu de camp : cercle de pierres, bûches croisées, braises (la flamme et la fumée restent animées par le module). */
function foyer(g, x = 0, z = 0, s = 1) {
  for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2; g.ball(0.2 * s, k % 2 ? PIERRE : 0x827c72, { x: x + Math.cos(a) * 0.7 * s, y: 0.12, z: z + Math.sin(a) * 0.7 * s, sy: 0.75 }, 0); }
  g.cyl(0.5 * s, 0.55 * s, 0.06, 8, 0x3a3024, { x, z }); g.cyl(0.25 * s, 0.3 * s, 0.05, 6, 0xd96a2a, { x, y: 0.06, z });
  for (let k = 0; k < 3; k++) g.box(1.1 * s, 0.14, 0.14, BRUN, { x, y: 0.08, z, ry: k * 1.05, rz: 0.12 });
}
/** Trois fusils en faisceau, hauts de h. */
function faisceau(g, x = 0, z = 0, h = 2.2) {
  for (const a of [0, 2.1, 4.2]) { const c = Math.cos(a), s = Math.sin(a); g.seg([x + c * 0.4, 0, z + s * 0.4], [x - c * 0.06, h * 0.8, z - s * 0.06], 0.045, BRUN); g.seg([x - c * 0.06, h * 0.8, z - s * 0.06], [x - c * 0.12, h, z - s * 0.12], 0.018, ACIER); }
}
/** Une marmite pendue à son trépied au-dessus des braises (le fond à y). */
function marmite(g, x = 0, z = 0, y = 1.05) {
  for (const a of [0, 2.1, 4.2]) g.seg([x + Math.cos(a) * 0.75, 0.2, z + Math.sin(a) * 0.75], [x, y + 1.1, z], 0.04, BRUN);
  g.seg([x, y + 1.1, z], [x, y + 0.5, z], 0.015, FER); g.cyl(0.45, 0.35, 0.5, 10, 0x3a3a3a, { x, y, z }); g.cyl(0.48, 0.48, 0.05, 10, FER, { x, y: y + 0.47, z }); g.cyl(0.4, 0.4, 0.03, 10, 0xc9a06a, { x, y: y + 0.5, z });
}
/** Une caisse de tambour posée au sol (la table des joueurs de cartes), aux couleurs du royaume. */
function caisseTambour(g, x, y, z, roy) {
  g.cyl(0.45, 0.45, 0.6, 10, roy, { x, y, z }); for (const dy of [0, 0.54]) g.cyl(0.47, 0.47, 0.06, 10, 0xe0b23a, { x, y: y + dy, z }); g.cyl(0.42, 0.42, 0.02, 10, BLANC, { x, y: y + 0.6, z });
  for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; g.seg([x + Math.cos(a) * 0.46, y + 0.04, z + Math.sin(a) * 0.46], [x + Math.cos(a + 0.5) * 0.46, y + 0.56, z + Math.sin(a + 0.5) * 0.46], 0.012, BLANC); }
}

// ── Chantiers
/** Les poteaux, planchers, garde-corps, croix de contreventement et échelle d'un échafaudage (emprise w × d, hauteur h) : bois ou tubes d'acier.
 *  Les planchers sont où le module fait marcher ses ouvriers : devant (z = d/2 + 0,25) et à droite (x = w/2 + 0,25). */
function echafaudage(g, w, d, h, etages, ancien) {
  const c = ancien ? 0x8a6a42 : 0x9aa3ad, r = ancien ? 0.07 : 0.045, PL = 0xb08a58, X = w / 2, Z = d / 2;
  const poteau = (x, z) => ancien ? g.cyl(r, r * 1.2, h + 0.3, 6, c, { x, z }) : g.box(r * 2, h + 0.3, r * 2, c, { x, z });
  for (const [x, z] of [[-X, -Z], [X, -Z], [-X, Z], [X, Z], [0, Z], [0, -Z], [-X, Z + 0.5], [0, Z + 0.5], [X + 0.5, Z + 0.5], [X + 0.5, 0], [X + 0.5, -Z]]) poteau(x, z);
  for (let e = 1; e <= etages; e++) {
    const y = Math.min(h, e * 1.6), y0 = Math.min(h, (e - 1) * 1.6);
    for (const k of [-0.16, 0, 0.16]) { g.box(w + 0.3, 0.06, 0.15, PL, { y: y - 0.04, z: Z + 0.25 + k }); g.box(0.15, 0.06, d + 0.3, PL, { x: X + 0.25 + k, y: y - 0.04 }); }
    g.seg([-X, y + 0.75, Z + 0.5], [X + 0.5, y + 0.75, Z + 0.5], r * 0.6, c); g.seg([X + 0.5, y + 0.75, Z + 0.5], [X + 0.5, y + 0.75, -Z], r * 0.6, c);   // garde-corps
    if (y - y0 > 0.5) { g.seg([-X, y0, Z + 0.5], [0, y, Z + 0.5], r * 0.5, c); g.seg([0, y0, Z + 0.5], [X + 0.5, y, Z + 0.5], r * 0.5, c); g.seg([X + 0.5, y0, 0], [X + 0.5, y, -Z], r * 0.5, c); }
  }
  for (const s of [-1, 1]) g.seg([-X - 0.2 + s * 0.2, 0, Z + 0.95], [-X + s * 0.2 - 0.2, Math.min(h, 1.6), Z + 0.55], 0.03, BOIS);   // l'échelle
  for (let k = 1; k < 5; k++) { const u = k / 5; g.box(0.4, 0.04, 0.04, BOIS, { x: -X - 0.2, y: Math.min(h, 1.6) * u, z: Z + 0.95 - 0.4 * u }); }
}
/** Les matériaux au pied : pierres de taille ou parpaings empilés en (x, z), rondins ou tubes couchés derrière (z + 1). */
function tasMateriaux(g, x, z, ancien) {
  const c = ancien ? 0xcdbb8e : 0xb5b0a4, c2 = ancien ? 0xbfae84 : 0xa39e92;
  for (let k = 0; k < 5; k++) g.box(0.38, 0.24, 0.42, k % 2 ? c2 : c, { x: x + (k < 3 ? (k - 1) * 0.4 : (k - 3.5) * 0.4), y: k < 3 ? 0 : 0.24, z: z + (k % 2) * 0.03, ry: 0.3 });
  g.box(1.3, 0.05, 1, BOIS, { x, y: -0.02, z, ry: 0.3 });
  for (const [dz, y] of [[-0.25, 0], [0.25, 0], [0, 0.4]]) g.cyl(0.22, 0.22, 1.6, 7, ancien ? 0x8a6a42 : 0x9aa3ad, { x: x - 0.7, y: y + 0.22, z: z + 1 + dz, rz: -QT, ry: 0.2 });
}
/** La chèvre de levage : trois perches liées en tête à la hauteur mat, la poulie, le treuil. */
function chevre(g, x, z, mat) {
  const tete = [x, mat * 1.05, z], B = 0x8a6a42;
  for (const a of [0, 2.1, 4.2]) g.seg([x + Math.cos(a) * 0.9, 0, z + Math.sin(a) * 0.9], tete, 0.06, B);
  g.seg([x + 0.9, 0, z], [x + Math.cos(2.1) * 0.9, 0, z + Math.sin(2.1) * 0.9], 0.04, B); g.cyl(0.14, 0.14, 0.5, 8, BRUN, { x: x + 0.2, y: 0.5, z: z + 0.15, rx: QT });   // treuil
  g.ball(0.12, TOILE, { x, y: mat * 1.05, z }, 0); g.box(0.16, 0.2, 0.08, FER, { x, y: mat * 1.05 - 0.3, z });
}
/** Ce que la chèvre lève : la corde (de 0 à −1,2) et une pierre de taille élinguée. */
function chargeLevee(g) {
  g.box(0.03, 1.2, 0.03, 0xc9b27a, { y: -1.2 }); g.box(0.55, 0.38, 0.5, 0xcdbb8e, { y: -1.58 });
  for (const s of [-1, 1]) g.seg([0, -1.15, 0], [s * 0.28, -1.2, 0], 0.012, 0xc9b27a); g.box(0.58, 0.04, 0.06, 0xc9b27a, { y: -1.4 });
}
/** Le mât en treillis de la grue jaune, sur son lest. */
function matGrue(g, x, z, mat) { g.box(1.5, 0.25, 1.5, 0x8d8996, { x, z }); g.truss([x, 0.25, z], [x, mat, z], 0.55, 0xf2c94c, 0.03); g.box(0.6, 0.12, 0.6, FER, { x, y: mat, z }); }
/** La flèche de la grue (pivot en 0) : treillis de −2 à 7, contrepoids, cabine, tirants, câble et palette en bout. */
function flecheGrue(g) {
  const J = 0xf2c94c;
  g.truss([-2, 0, 0], [7, 0, 0], 0.45, J, 0.028); g.box(1.3, 1, 1, 0x6b6f75, { x: -2.4, y: -0.9 }); g.box(0.7, 0.7, 0.6, BLANC, { x: 0.55, y: -0.8, z: 0.4 }); g.box(0.5, 0.3, 0.02, 0x9fdcea, { x: 0.55, y: -0.5, z: 0.71 });
  g.seg([0, 0.2, 0], [0, 1.5, 0], 0.07, J); g.seg([0, 1.5, 0], [5.5, 0.25, 0], 0.02, FER); g.seg([0, 1.5, 0], [-2.3, 0.25, 0], 0.02, FER);
  g.box(0.3, 0.14, 0.3, FER, { x: 5.5, y: -0.3 }); g.box(0.04, 2.3, 0.04, 0x3a3a3a, { x: 5.5, y: -2.55 }); g.box(0.9, 0.06, 0.7, BOIS, { x: 5.5, y: -2.95 }); g.box(0.8, 0.36, 0.6, 0xb5b0a4, { x: 5.5, y: -2.89 });
}
/** Un fourgon de police (l'avant vers +z), centré en (x, z). */
function fourgonG(g, x, z) {
  const b = boites(g, x, z);
  b(1.3, 1.15, 2.4, 0x2f4a7a, 0, 0.25); b(1.32, 0.12, 2.42, BLANC, 0, 0.7); b(1.2, 0.4, 0.9, 0xd9e8f2, 0, 0.95, 0.76); b(1.34, 0.3, 0.9, 0xd9e8f2, 0, 0.98, -0.3);
  for (const s of [-1, 1]) for (const dz of [-0.75, 0.75]) g.cyl(0.26, 0.26, 0.14, 10, NOIR, { x: x + s * 0.66 - 0.07, y: 0.26, z: z + dz, rz: -QT });
  b(0.5, 0.1, 0.2, 0x3f8fff, 0, 1.4, 0.4);
}

// ══ vie.js : la table des acteurs (noms et conventions de MODELES : cases de 10, tête vers +x) ; une entrée = une seule pièce sans
// couleur, que troupe() ajoute telle quelle à son lot (put() de toon.js réécrirait les couleurs par sommet).
const un = dessin => [[geoDe(dessin)]];
const paysan = (habit, f) => un(g => { gens(g, { habit, paille: true }); f?.(g, boites(g)); });
const femme = (jupe, haut) => un(g => dame(g, jupe, haut));
export const MODELES_VIE = {
  char: un(g => char(g, 0xe3c75b)), vache: un(g => vache(g)), biche: un(g => cervide(g)), cerf: un(g => cervide(g, true)), sanglier: un(g => sanglier(g)), renard: un(g => renard(g)),
  loco: un(loco), wagon: un(wagon), poule: un(g => poule(g)), mouton: un(g => mouton(g)), corbeau: un(corbeau), bateau: un(bateau), barque: un(barque), chien: un(g => chien(g)),
  oiseau: un(g => volatile(g, 1.5, 0xf4f1ea, 0xd9d6cf)), pigeon: un(g => volatile(g, 0.6, 0x9aa0a8, 0x8a9098, 0x4a4a4a)),
  paysan: paysan(0xe9e2d0), client: un(g => gens(g, { habit: 0x6a8aa4, coiffe: 'tricorne', coiffeC: 0x2a2622 })), danseur: un(g => gens(g, { habit: 0x3a6aa8, bas: BLANC, revers: ROUGE })),
  faucheur: paysan(0xd9cfb0, (g, b) => { g.seg([0.25, 1.0, 0.35], [1.3, 2.0, 0.35], 0.04, BOIS); g.seg([0.25, 1.0, 0.35], [-0.2, 0.55, 0.35], 0.04, BOIS); b(0.1, 0.04, 1, 0xd9d9d9, -0.2, 0.5, 0.85); }),
  semeur: paysan(0xc9d4e0, (g, b) => { b(0.34, 0.42, 0.4, 0xc9b27a, 0.28, 0.9, 0.4); g.seg([0.3, 1.3, 0.4], [-0.1, 1.6, -0.3], 0.02, 0xc9b27a); }),
  vendangeur: paysan(0xe0d0c0, g => { g.cyl(0.36, 0.26, 0.8, 8, 0x8a6a4a, { x: -0.45, y: 1.1 }); g.ball(0.3, 0x6a2a5a, { x: -0.45, y: 1.9, sy: 0.6 }, 1); }),
  charrue: un(g => { vache(g, 1.6, 0, { robe: 0x8a5a32, tache: null, pis: false }); g.seg([0.8, 0.75, 0], [-0.6, 0.5, 0], 0.06, BOIS); g.box(0.24, 0.5, 0.45, FER, { x: -0.6, rz: 0.4 }); for (const s of [-1, 1]) g.seg([-0.6, 0.5, 0], [-1.4, 1.25, s * 0.25], 0.04, BOIS); gens(g, { habit: 0xd9cfb0, paille: true }, -1.7); }),
  lavandiere: femme(0x4a6a9a), cliente: femme(0x8a4a7a, 0xf2e6c8), cliente2: femme(0x5a7a4a), danseuse: femme(0xd9322a, BLANC), danseuse2: femme(0xe0a020, BLANC),
  marchand: un(g => gens(g, { habit: 0xc0504a, paille: true, tablier: BLANC })),
  musicien: paysan(0x7a3a6a, (g, b) => { b(0.5, 0.12, 0.22, 0x8b5a2b, 0.3, 1.65, 0.25); b(0.3, 0.05, 0.06, BRUN, 0.65, 1.68, 0.25); g.seg([0.2, 1.75, -0.2], [0.55, 1.95, 0.4], 0.015, TOILE); }),
  enfant0: un(g => gens(g, { habit: 0xd9533a })), enfant1: un(g => gens(g, { habit: 0x3a8ad9, coiffeC: 0xc8a050 })), enfant2: un(g => gens(g, { habit: 0xe0c040, coiffeC: 0x8a5a2a })),
  forgeron: un(g => { gens(g, { habit: 0x4a3a30, tablier: 0x3a2a20 }); const b = boites(g); b(0.08, 0.7, 0.08, BRUN, 0.45, 1.65, 0.3); b(0.3, 0.2, 0.2, FER, 0.45, 2.3, 0.3); }),
  bucheron: paysan(0x8a3a2a, (g, b) => { g.seg([0.3, 1.05, 0.3], [0.95, 2.15, 0.3], 0.04, BRUN); b(0.1, 0.3, 0.3, ACIER, 0.98, 1.95, 0.3, { rz: -0.5 }); }),
  sapin: un(g => { g.cyl(0.3, 0.4, 1.4, 5, 0x7a5233); g.cone(1.9, 2.2, 7, 0x2f5a58, { y: 1.1 }); g.cone(1.5, 2, 7, 0x356a5c, { y: 2.3 }); g.cone(1, 1.9, 7, 0x2f5a58, { y: 3.4 }); }),
  meunier: un(g => { gens(g, { habit: 0xf0ebe0, coiffe: 'plat', coiffeC: BLANC, tablier: BLANC }); g.ball(0.36, TOILE, { x: -0.05, y: 2.75, sx: 1.1, sy: 0.75 }, 1); }),
  cavalier: un(g => KIT.cavalierF(g, 0, 0, { habit: 0x3a4a6a, bas: 0x2e2a26, coiffe: 'tricorne', buffle: false, arme: null, robe: 0x7a4a2a, selle: 0x2e2a26 }, 42, QT)),
  voyageur: un(g => { gens(g, { habit: 0x8a6a4a, coiffe: 'tricorne', coiffeC: 0x3a2a20 }); const b = boites(g); b(0.36, 0.5, 0.44, 0x7a5a3a, -0.4, 1.05); b(0.4, 0.14, 0.4, 0xb8322a, -0.4, 1.55); b(0.07, 2.2, 0.07, BRUN, 0.4, 0, 0.4); }),
  berger: un(g => { gens(g, { habit: 0x6a5a40, coiffe: 'capuche' }); const b = boites(g); b(0.07, 2.6, 0.07, BRUN, 0.4, 0, 0.4); b(0.3, 0.07, 0.07, BRUN, 0.5, 2.55, 0.4); b(0.07, 0.2, 0.07, BRUN, 0.62, 2.38, 0.4); }),
  wagonnet: un(g => { wagonnet(g); gens(g, { habit: 0x5a5a6a, coiffe: 'plat', coiffeC: 0x3a3a40 }, -1.3); }),
  allumeur: un(g => { gens(g, { habit: 0x3a3a4a, coiffe: 'plat', coiffeC: 0x1f1f24 }); const b = boites(g); b(0.06, 2.2, 0.06, BRUN, 0.38, 0.9, 0.3); b(0.14, 0.14, 0.14, 0xffd36a, 0.38, 3.05, 0.3); }),
  patineur: un(g => { gens(g, { habit: 0x7a3a3a, coiffe: 'plat', coiffeC: 0xd9533a }); const b = boites(g); b(0.3, 0.14, 0.72, 0xd9533a, 0, 1.6); b(0.12, 0.5, 0.12, 0xd9533a, -0.3, 1.15, 0.2); for (const s of [-1, 1]) b(0.5, 0.04, 0.05, ACIER, 0.05, -0.02, s * 0.16); }),
  ...Object.fromEntries([0xffd34d, 0xff8ad8, 0x9fd0ff, 0xffffff].map((c, i) => [`papillon${i}`, un(g => papillon(g, c))])),
};
/** Le bivouac d'une armée de la carte (repère de l'armée, cases de 10) : quatre tentes dont deux à sa couleur, le foyer en (1,6 ; 1,6) où
 *  vie.js pose sa flamme, le faisceau de fusils, la marmite, une sentinelle face à +z. */
export function bivouacVie(roy) {
  return geoDe(g => {
    [[-3, -2, roy], [0.2, -3.4, 0xe9e2d0], [3.2, -2, roy], [-2.6, 2.2, 0xe9e2d0]].forEach(([x, z, c]) => tente(g, x, z, c, 2.1, 2.4, 1.8));
    foyer(g, 1.6, 1.6, 0.8); faisceau(g, 4.4, 1.2, 2); KIT.figurine(g, -4.6, 0.4, { habit: roy, arme: 'fusil', coiffe: 'tricorne' }, 52);
    for (const [x, z] of [[3.2, 3], [3.7, 3.3]]) { g.cyl(0.26, 0.26, 0.7, 8, BOIS, { x, z }); g.cyl(0.275, 0.275, 0.08, 8, NOIR, { x, y: 0.15, z }); g.cyl(0.275, 0.275, 0.08, 8, NOIR, { x, y: 0.48, z }); }
  });
}
/** Le tambour qui marche en tête de l'armée (cases de 10, vers +x) : la caisse sur la hanche, les baguettes. */
export function tambourVie(roy) {
  return geoDe(g => {
    KIT.figurine(g, 0, 0, { habit: roy, arme: null, coiffe: 'tricorne' }, 52, QT);
    g.cyl(0.34, 0.34, 0.45, 10, BLANC, { x: 0.52, y: 0.85, rz: -0.25 }); for (const dy of [0, 0.4]) g.cyl(0.36, 0.36, 0.07, 10, ROUGE, { x: 0.52 + dy * 0.25, y: 0.85 + dy, rz: -0.25 });
    for (const s of [-1, 1]) g.seg([0.3, 1.5, s * 0.3], [0.62, 1.34, s * 0.12], 0.025, BRUN);
  });
}
/** Les piquets, les haubans et la corde d'une corde à linge (unités du plateau : 1 par case ; les draps restent des pièces animées de vie.js). */
export function cordeVie() {
  return geoDe(g => {
    for (const s of [-1, 1]) { g.cyl(0.004, 0.005, 0.122, 5, BRUN, { x: s * 0.13 }); g.box(0.03, 0.004, 0.004, BRUN, { x: s * 0.13, y: 0.112 }); g.seg([s * 0.13, 0.1, 0], [s * 0.16, 0, 0], 0.0012, TOILE); }
    g.box(0.26, 0.003, 0.003, TOILE, { y: 0.115 });
  });
}

// ══ animations.js (les bâtiments anciens hors partie) : les mêmes appels que les aides d'antiques.js, sur un lot P (personnage ≈ 1,9 de haut)
/** Un personnage debout en (x, z), tourné vers +x ; o : tunique, jambes, cheveux, casque, y. */
export function homme(P, x, z, o = {}) { pose(P, g => gens(g, { habit: o.tunique ?? 0x8a6a3a, bas: o.jambes ?? 0x5a4a3a, coiffe: o.casque ? 'plat' : 'nu', coiffeC: o.casque ?? o.cheveux ?? 0x4a3322 }, 0, 0, 40), x, o.y ?? 0, z); }
/** Un cheval en (x, z), tête vers +x. */
export function cheval(P, x, z, robe = 0x7a5233) { pose(P, g => KIT.monture(g, 0, 0, robe, 45, QT), x, 0, z); }
/** Un âne gris : une petite monture aux longues oreilles. */
export function ane(P, x, z) { pose(P, g => { KIT.monture(g, 0, 0, 0x8d8f96, 28, QT); for (const s of [-1, 1]) g.box(0.07, 0.4, 0.1, 0x6b6f75, { x: 0.82, y: 1.52, z: s * 0.1 }); g.box(0.5, 0.3, 0.6, 0xc9b27a, { x: -0.1, y: 0.95 }); }, x, 0, z); }
/** Un chariot tiré par un bœuf, tourné vers +x. */
export function chariot(P, charge = 0x8a6a42) { pose(P, g => chariotBoeuf(g, charge)); }
/** Un poisson couché selon x ; rz l'incline. */
export function poisson(P, x, y, z, rz = 0, col = 0x9ab8c8) { P.g.push(geoDe(g => poissonG(g, col)).rotateZ(rz).translate(x, y, z)); }
/** Un personnage en robe longue (étudiant, religieux) en (x, 0) ; coiffe : 'carre', 'capuche' ou rien (les cheveux). */
export function robe(P, x, couleur, coiffe, cheveux = 0x4a3322) {
  pose(P, g => {
    g.cyl(0.28, 0.5, 1.4, 8, couleur, { y: 0.02 }); g.cyl(0.33, 0.35, 0.07, 8, 0xc9b27a, { y: 0.72 }); g.box(0.24, 0.5, 0.8, couleur, { y: 0.85 }); g.ball(0.24, PEAU, { y: 1.62 }, 1);
    if (coiffe === 'carre') { g.cyl(0.21, 0.21, 0.14, 8, 0x1f1f1f, { y: 1.76 }); g.box(0.54, 0.05, 0.54, 0x1f1f1f, { y: 1.88, ry: QT / 2 }); }
    else if (coiffe === 'capuche') g.cone(0.34, 0.55, 6, couleur, { x: -0.05, y: 1.52 });
    else g.ball(0.25, cheveux, { x: -0.04, y: 1.71, sy: 0.7 }, 1);
  }, x);
}
/** Un soldat assis par terre en (x, z), tourné de ry (face à +z avant rotation) ; P0 : son palier (capote, pantalon). */
export function assis(L, P0, x, z, ry, roy) {
  const habit = P0.habit === 'capote' ? 0x5a6a86 : roy, pant = P0.pantalon || 0xf2efe6;
  pose(L, g => {
    const b = boites(g);
    b(0.7, 0.9, 0.45, habit, 0, 0.5); b(0.1, 0.9, 0.47, BLANC, 0, 0.5, 0, { rz: 0.5 }); g.ball(0.27, PEAU, { y: 1.68 }, 1); b(0.66, 0.18, 0.4, 0x1f1f1f, 0, 1.86);
    for (const s of [-1, 1]) { b(0.24, 0.24, 0.8, pant, s * 0.16, 0.28, 0.4); b(0.24, 0.5, 0.24, pant, s * 0.16, 0, 0.8); b(0.16, 0.5, 0.16, habit, s * 0.44, 0.8, 0.14, { rx: 0.7 }); }
  }, x, 0, z, ry);
}
/** La couche d'un dormeur en (x, z) : la couverture roulée, la tête, la coiffe posée à côté (la poitrine qui se soulève reste une pièce du module). */
export function couche(L, x, z) { pose(L, g => { const b = boites(g); b(0.56, 0.3, 1.5, 0x7a6a52, 0, 0.15); b(0.6, 0.2, 0.3, 0xb0a080, 0, 0.15, -0.95); g.ball(0.26, PEAU, { y: 0.5, z: -0.9 }, 1); b(0.5, 0.16, 0.3, 0x1f1f1f, 0.5, 0.15, -0.9); }, x, 0, z); }
/** Le bras et l'outil d'un artisan (hache, marteau, houe) : le manche part de l'épaule vers +x. */
export function outilP(P, fer = 0x3a3a3a) { pose(P, g => { g.box(0.2, 0.14, 0.14, PEAU, { x: 0.1, y: -0.07 }); g.box(0.75, 0.08, 0.08, BRUN, { x: 0.5, y: -0.04 }); g.box(0.2, 0.34, 0.24, fer, { x: 0.84, y: -0.17 }); }); }
/** Ce qu'un porteur tient devant lui ou sur l'épaule : 'sac', 'tonneau', 'caisse', 'panier', 'seau', 'poisson', 'bois', 'pierre', 'pain', 'ballot', 'minerai'. */
export function chargeP(P, quoi, c = 0x6e4a2c) {
  if (quoi === 'poisson') return poisson(P, 0.45, 1.2, 0, 0);
  pose(P, g => {
    const b = boites(g);
    switch (quoi) {
      case 'sac': g.ball(0.42, 0xe0c070, { x: -0.05, y: 2.2, sy: 0.8 }, 1); g.cone(0.12, 0.2, 5, 0xc9a85a, { x: -0.05, y: 2.5 }); break;
      case 'tonneau': g.cyl(0.36, 0.36, 0.7, 10, c, { x: 0.45, y: 0.75 }); for (const y of [0.86, 1.28]) g.cyl(0.38, 0.38, 0.06, 10, NOIR, { x: 0.45, y }); break;
      case 'caisse': b(0.7, 0.6, 0.6, c, 0.45, 0.8); for (const s of [-1, 1]) b(0.72, 0.08, 0.06, BRUN, 0.45, 1.06, s * 0.28); b(0.08, 0.62, 0.62, BRUN, 0.45, 0.8); break;
      case 'panier': g.cyl(0.32, 0.25, 0.4, 8, 0xb08a3e, { x: 0.4, y: 0.93 }); g.ball(0.26, 0x8a3a2a, { x: 0.4, y: 1.32, sy: 0.5 }, 0); break;
      case 'seau': g.cyl(0.22, 0.18, 0.4, 8, 0x7a6a5a, { x: 0.4, y: 0.8 }); g.cyl(0.2, 0.2, 0.02, 8, 0x6fa8d0, { x: 0.4, y: 1.16 }); g.box(0.02, 0.2, 0.02, FER, { x: 0.4, y: 1.2 }); break;
      case 'bois': for (const [dy, dz] of [[0, -0.14], [0, 0.14], [0.26, 0]]) g.cyl(0.14, 0.14, 1.1, 6, c, { x: 0.35, y: 1.15 + dy, z: dz - 0.55, rx: QT }); break;
      case 'pierre': b(0.6, 0.45, 0.5, PIERRE, 0.45, 0.88); b(0.3, 0.2, 0.3, 0x827c72, 0.4, 1.33, 0.05); break;
      case 'pain': g.ball(0.25, 0xb87a3a, { x: 0.4, y: 1.15, sy: 0.55 }, 1); g.ball(0.2, 0xc98a4a, { x: 0.42, y: 1.32, z: 0.1, sy: 0.5 }, 0); break;
      case 'ballot': b(0.6, 0.5, 0.5, c, 0.45, 0.9); for (const k of [-0.15, 0.15]) b(0.04, 0.52, 0.52, 0xc9b27a, 0.45 + k, 0.9); break;
      default: g.ball(0.3, c, { x: 0.4, y: 1.15 }, 0); g.ball(0.18, c, { x: 0.5, y: 1.36, z: 0.12 }, 0);   // minerai
    }
  });
}
export const carrosseP = (P, couleur) => pose(P, g => carrosse(g, couleur));
/** Une vache (ou un cochon, tout autre genre). */
export const betailP = (P, genre) => pose(P, g => genre === 'vache' ? vache(g, 0, 0, { robe: 0xf3efe2 }) : cochon(g));
export const chienP = P => pose(P, g => chien(g, 0, 0, 0x8a5a2a, 0x5a3a1e));
export const moutonP = P => pose(P, g => mouton(g));
export const pouleP = P => pose(P, g => poule(g));
/** Le wagonnet de minerai et celui qui le pousse (habit, cheveux). */
export const wagonnetP = (P, minerai, habit, cheveux) => pose(P, g => { wagonnet(g, minerai); gens(g, { habit, bas: 0x5a4a3a, coiffeC: cheveux }, -1.4, 0, 40); });
export const trainP = P => pose(P, train);
/** Le chapeau de paille et le panier au côté des travailleurs des plantations (sur un homme de 1,9). */
export const recolteP = P => pose(P, g => { g.cone(0.55, 0.3, 8, 0xe0c070, { y: 1.83 }); g.cyl(0.3, 0.22, 0.45, 8, 0xb08a3e, { x: -0.35, y: 0.78, z: 0.1 }); g.cyl(0.26, 0.26, 0.04, 8, 0x5fae3e, { x: -0.35, y: 1.2, z: 0.1 }); });
export const tenteP = (L, x, y, z) => pose(L, g => tente(g), x, y, z);
export const foyerP = (L, x, z, s = 1) => pose(L, g => foyer(g, 0, 0, s), x, 0.2, z);
export const faisceauP = (L, x, z) => pose(L, g => faisceau(g, 0, 0, 2.3), x, 0.25, z);
export const marmiteP = (L, x, z) => pose(L, g => marmite(g), x, 0, z);
export const tambourP = (L, x, z, roy) => pose(L, g => caisseTambour(g, 0, 0.25, 0, roy), x, 0, z);

// ══ chantiers.js
/** Un ouvrier debout (face à +z, 1,8 de haut) : casque jaune et gilet orange à bandes (moderne), ou bonnet et blouse (ancien) ; porte : une charge sur l'épaule.
 *  blouse : une autre couleur de blouse ; x : décalé (le second porteur d'une banderole). */
export function ouvrier(P, ancien, porte = false, blouse = ancien ? 0x8a7a5a : 0xff8a3a, x = 0) {
  pose(P, g => {
    const k = 38;
    gens(g, { habit: blouse, bas: ancien ? 0x4a4038 : 0x3a4a6a, coiffe: 'plat', coiffeC: ancien ? 0x5a4a3a : 0xf2c94c }, 0, 0, k, 0);
    if (ancien) g.cyl(0.006 * k, 0.0075 * k, 0.006 * k, 8, 0x5a4a3a, { y: 0.043 * k });
    else { g.ball(0.0082 * k, 0xf2c94c, { y: 0.042 * k, sy: 0.7 }, 1); for (const y of [0.016, 0.024]) g.box(0.0135 * k, 0.002 * k, 0.0095 * k, 0xe8e8d8, { y: y * k }); }
    if (porte) { g.box(0.5, 0.35, 0.4, ancien ? 0xb0a080 : 0xc9c2b2, { y: 1.72 }); if (!ancien) g.box(0.52, 0.03, 0.42, 0x8d8996, { y: 1.88 }); }
  }, x);
}
/** Le second porteur d'une banderole, 2,2 plus loin. */
export const porteur2 = P => ouvrier(P, true, false, 0x5a7aa0, 2.2);
export const echafaudageP = (L, w, d, h, etages, ancien) => pose(L, g => { echafaudage(g, w, d, h, etages, ancien); tasMateriaux(g, -w / 2 - 1.2, d / 2 + 1, ancien); });
export const chevreP = (L, x, z, mat) => pose(L, g => chevre(g, x, z, mat));
export const chargeLeveeP = P => pose(P, chargeLevee);
export const matGrueP = (L, x, z, mat) => pose(L, g => matGrue(g, x, z, mat));
export const flecheGrueP = P => pose(P, flecheGrue);
export const fourgon = (L, x, z) => pose(L, g => fourgonG(g, x, z));

// ══ faune.js (matériaux d'une seule couleur : seule la forme compte)
/** Une aile d'oiseau migrateur, de −0,08 à 0,08 selon x (le module la décale d'un côté ou de l'autre du corps) : le bras et ses rémiges en arrière. */
export const aileFaune = () => geoDe(g => { g.box(0.16, 0.012, 0.026, 0, { y: -0.006, z: 0.008 }); g.box(0.13, 0.008, 0.024, 0, { y: -0.004, z: -0.014 }); g.box(0.07, 0.006, 0.02, 0, { y: -0.003, z: -0.03 }); });
/** L'ombre d'un poisson sous l'eau, à plat (rayon 1, la tête vers +z : le sens où le banc tourne). */
export const ombrePoisson = () => geoDe(g => { g.cyl(1, 1, 0.002, 8, 0, { z: 0.15, sx: 0.36, sz: 0.8 }); g.cyl(0.45, 0.45, 0.002, 3, 0, { z: -0.9, sx: 0.9 }); });
/** Le poisson qui saute (rayon 1, la tête vers +x). */
export const poissonSaut = () => geoDe(g => { g.ball(1, 0, { sy: 0.4, sz: 0.3 }, 1); g.cone(0.45, 0.6, 4, 0, { x: -1.45, rz: -QT, sz: 0.2 }); g.box(0.5, 0.22, 0.06, 0, { x: -0.1, y: 0.3 }); });
