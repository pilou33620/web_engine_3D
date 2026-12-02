// Les pièces de la guerre redessinées par le moteur (géométries Geo de ../engine/models.js, aides KIT de ../engine/Empire.js) pour
// remparts.js et sieges.js : la logique de web_engine (tracé de l'enceinte, portes, brèche, plan du siège) reste la leur, seules
// les pièces posées changent. Chaque fonction ajoute une géométrie au lot L, dans le repère et les unités de l'appelant :
//  - remparts, échafaudages, tranchées, gabions : unités du monde (1 = une case), comme le moteur ;
//  - batterie (1 unité = 0,0625 case), camp (0,07), gravats (0,1) : unités du modèle en cache, à la taille des soldats de sieges.js.
// Le long d'un mur a → b (sens du tracé Q, polygone direct) : x local suit le mur depuis a, −z local regarde dehors.
// Ce fichier n'importe ni scene.js ni toon.js : il se charge dans Node (voir la vérification en bas de outils/patchs/guerre.mjs).
import * as THREE from '../three/three.module.js';
import { geoDe } from '../engine/models.js';
import { KIT } from '../engine/Empire.js';

/** Faux : les pièces d'origine de web_engine que ces fonctions remplacent ne sont plus dessinées (les patchs les gardent derrière ce drapeau). */
export const ORIGINE = false;

const ARDOISE = 0x5d6f80, BOIS = 0x7a5a3a, BRUN = 0x5b3a1e, PLANCHE = 0xb08a5a, FER = 0x3a3d42, NOIR = 0x2a2420, TOILE = 0xe8e2d0, TERRE = 0x9c7a4a, OSIER = 0xa8894e, BRONZE = 0xb08d57, OR = 0xe2b84a, FLAMME = 0xffa040, BRAISE = 0xffb060, BOULET = 0x3d3a44, PIERRE = 0xcfc4ac;
const _c = new THREE.Color();
const hex = c => _c.set(c).getHex(), ombre = (c, k = 0.86) => _c.set(c).multiplyScalar(k).getHex();
const kit = g => ({ body: g, win: g, neon: g, parts: [], emitters: [] }); // les aides KIT écrivent dans m.body, m.win, m.neon : ici un seul Geo
const axe = (a, b) => ({ l: Math.hypot(b[0] - a[0], b[1] - a[1]), ry: Math.atan2(-(b[1] - a[1]), b[0] - a[0]) });
const alea = (i, k = 1) => { const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); }; // tirage fixe : les modèles sont en cache

/** Une géométrie du moteur (dessin(g) sur un Geo) ajoutée au lot : agrandie de k, tournée de ry, posée en (x, y, z). */
export function piece(L, dessin, x = 0, y = 0, z = 0, ry = 0, k = 1) {
  const g = geoDe(dessin); if (k !== 1) g.scale(k, k, k); if (ry) g.rotateY(ry);
  L.g.push(g.translate(x, y, z));
}
// une torche du moteur (hampe, braise, flamme) penchée vers dehors ; un canon de rempart (tube, affût, deux roues) pointé vers (dx, dz)
const torche = (g, x, y, z, vers = -1) => { g.box(0.004, 0.03, 0.004, BRUN, { x, y, z, rx: vers * 0.5 }); g.box(0.01, 0.008, 0.01, BRAISE, { x, y: y + 0.026, z: z + vers * 0.014 }); g.cone(0.007, 0.018, 5, FLAMME, { x, y: y + 0.034, z: z + vers * 0.014 }); };
function tube(g, x, y, z, dx, dz, c) {
  const l = Math.hypot(dx, dz) || 1, ux = dx / l, uz = dz / l;
  g.seg([x - ux * 0.022, y + 0.02, z - uz * 0.022], [x + ux * 0.048, y + 0.024, z + uz * 0.048], 0.008, c, 6); g.seg([x - ux * 0.026, y + 0.02, z - uz * 0.026], [x - ux * 0.012, y + 0.021, z - uz * 0.012], 0.0105, c, 6);
  g.box(0.02, 0.01, 0.042, BOIS, { x: x - ux * 0.006, y: y + 0.006, z: z - uz * 0.006, ry: Math.atan2(ux, uz) });
  for (const s of [-1, 1]) g.seg([x + uz * s * 0.011, y + 0.013, z - ux * s * 0.011], [x + uz * s * 0.015, y + 0.013, z - ux * s * 0.015], 0.013, BRUN, 8);
}

// ════════════════════════════════════════════════════════════════ remparts (unités du monde)
/** Palissade (niveau 1) : pieux ronds épointés de deux teintes et de hauteurs inégales (planches plates à l'ère industrielle), du pied yb au sommet yt, liés par une lisse. */
export function pieux(L, a, b, w, yb, yt, st, indus) {
  const { l, ry } = axe(a, b), n = Math.max(1, Math.round(l / 0.027)), h = yt - yb, c2 = ombre(st.bois, 0.88);
  piece(L, g => {
    for (let k = 0; k <= n; k++) {
      const x = l * k / n, hh = h + (k % 2) * 0.009, c = k % 3 ? st.bois : c2;
      if (indus) g.box(0.021, hh + 0.012, w * 0.95, c, { x, z: w / 2 });
      else { g.cyl(0.012, 0.014, hh, 5, c, { x, z: w / 2 }); g.cone(0.012, 0.02, 5, c, { x, y: hh, z: w / 2 }); }
    }
    g.box(l, 0.006, 0.005, BRUN, { x: l / 2, y: h - 0.028, z: w + 0.003 }); // la lisse, côté ville
  }, a[0], yb, a[1], ry);
}
/** Cordon de pierre sous le parapet (remparts bastionnés, faces des bastions), à y. */
export function cordon(L, a, b, y, st) {
  const { l, ry } = axe(a, b); if (l < 0.01) return;
  piece(L, g => g.box(l, 0.008, 0.008, ombre(st.pierre), { x: l / 2, y: -0.014, z: -0.002 }), a[0], y, a[1], ry);
}
/** Le haut d'une courtine (niveau 2), y = le chemin de ronde : cordon, merlons sur le parapet de profondeur pw (parapet plein sous l'Empire), meurtrières. */
export function creneaux(L, a, b, y, pw, st, EPOQUE) {
  const { l, ry } = axe(a, b); if (l < 0.01) return;
  const n = Math.max(1, Math.round(l / 0.028)) | 1, c2 = ombre(st.pierre);
  piece(L, g => {
    g.box(l, 0.007, 0.008, c2, { x: l / 2, y: -0.03, z: -0.002 });
    if (EPOQUE !== 'empire') for (let k = 0; k < n; k += 2) g.box(l / n * 0.92, 0.02, pw, st.haut, { x: l * (k + 0.5) / n, y: 0.012, z: pw / 2 });
    for (let x = 0.045; x < l - 0.03; x += 0.09) g.box(0.005, 0.024, 0.003, NOIR, { x, y: -0.07, z: -0.0006 });
  }, a[0], y, a[1], ry);
}
/** Tour d'angle (niveau 2) : fût à fruit du pied yb sur la hauteur h, cordon, encorbellement ; toit conique à épi et girouette si l'époque en a un,
 *  sinon couronne de merlons sur plate-forme (et une pièce vers (ox, oz) sous l'Empire). */
export function tourAngle(L, x, yb, z, h, r, st, EPOQUE, ox = 0, oz = 1) {
  const c2 = ombre(st.pierre), ao = Math.atan2(oz, ox);
  piece(L, g => {
    g.cyl(r, r * 1.12, h, 10, st.pierre); g.cyl(r * 1.06, r * 1.06, 0.008, 10, c2, { y: h - 0.034 }); g.cyl(r * 1.14, r, 0.014, 10, st.haut, { y: h - 0.014 });
    for (const da of [-0.7, 0, 0.7]) g.box(0.005, 0.024, 0.004, NOIR, { x: Math.cos(ao + da) * r * 1.03, y: h - 0.075, z: Math.sin(ao + da) * r * 1.03, ry: -(ao + da) + Math.PI / 2 });
    if (st.toit) {
      g.cone(r * 1.26, 0.09, 10, st.toit, { y: h }); g.cyl(0.002, 0.002, 0.03, 4, FER, { y: h + 0.088 }); g.ball(0.005, OR, { y: h + 0.092 }); g.box(0.022, 0.011, 0.002, st.toit, { x: 0.012, y: h + 0.104 });
    } else {
      g.cyl(r * 0.9, r * 0.9, 0.004, 10, EPOQUE === 'industrie' ? 0x6a3020 : 0x9fb44a, { y: h });
      for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3 + 0.3; g.box(0.024, 0.018, 0.012, st.haut, { x: Math.cos(a) * r * 1.04, y: h, z: Math.sin(a) * r * 1.04, ry: -a + Math.PI / 2 }); }
      if (EPOQUE === 'empire') tube(g, 0, h + 0.004, 0, ox, oz, BRONZE);
    }
  }, x, yb, z);
}
/** Échauguette à la pointe d'un bastion : cul-de-lampe, guérite à six pans percée de fentes, toit en poivrière, boule dorée. */
export function echauguette(L, x, y, z, st) {
  const c2 = ombre(st.haut);
  piece(L, g => {
    g.cyl(0.03, 0.02, 0.014, 6, c2); g.cyl(0.028, 0.028, 0.056, 6, st.haut, { y: 0.014 }); g.cyl(0.033, 0.033, 0.006, 6, c2, { y: 0.07 });
    g.cone(0.041, 0.056, 6, st.toit || ARDOISE, { y: 0.076 }); g.ball(0.005, OR, { y: 0.134 });
    for (let k = 0; k < 6; k += 2) { const a = k * Math.PI / 3 + Math.PI / 6; g.box(0.005, 0.022, 0.004, NOIR, { x: Math.cos(a) * 0.0245, y: 0.034, z: Math.sin(a) * 0.0245, ry: -a + Math.PI / 2 }); }
  }, x, y, z);
}
/** Une pièce de rempart posée en (x, y, z), pointée vers (dx, dz) : bronze, fer à l'ère industrielle. */
export function canonRempart(L, x, y, z, dx, dz, indus) { piece(L, g => tube(g, 0, 0, 0, dx, dz, indus ? FER : BRONZE), x, y, z); }
/** Porte de palissade (niveau 1), au milieu de l'épaisseur du mur : deux gros pieux, linteau, guette de planches, vantaux ouverts, torches ;
 *  auvent de tuile ou d'ardoise aux Lumières, vantaux de fer à l'ère industrielle. */
export function porteBois(L, x, y, z, ry, larg, H, st, EPOQUE) {
  const indus = EPOQUE === 'industrie', hp = H + 0.05, xp = larg / 2 + 0.008, cv = indus ? FER : 0x6b4426;
  piece(L, g => {
    for (const s of [-1, 1]) {
      g.cyl(0.017, 0.02, hp + 0.04, 6, st.bois, { x: s * xp, y: -0.04 }); g.cone(0.017, 0.024, 6, st.bois, { x: s * xp, y: hp });
      torche(g, s * xp, H * 0.5, -0.022);
      g.box(0.007, H * 0.8, larg * 0.42, cv, { x: s * (larg / 2 - 0.012), z: 0.02 + larg * 0.21 }); // vantail ouvert vers la ville
      for (const hh of [0.2, 0.62]) g.box(0.009, 0.005, larg * 0.42, indus ? 0x6a6f76 : FER, { x: s * (larg / 2 - 0.012), y: H * 0.8 * hh, z: 0.02 + larg * 0.21 });
    }
    g.box(larg + 0.06, 0.016, 0.03, ombre(st.bois, 0.9), { y: H + 0.012 }); g.box(larg + 0.02, 0.005, 0.05, PLANCHE, { y: H + 0.028 });
    if (EPOQUE === 'lumieres') g.roof(larg + 0.08, 0.07, 0.03, st.toit || ARDOISE, { y: H + 0.05 });
    else for (const s of [-1, 1]) g.box(larg + 0.02, 0.014, 0.004, st.bois, { y: H + 0.033, z: s * 0.024 }); // garde-corps de la guette
  }, x, y, z, ry);
}
/** Porte de pierre (niveaux 2 à 4), au milieu de l'épaisseur w du mur : deux tours carrées (toits à deux pans ou merlons), corps de garde en linteau
 *  au-dessus du passage, herse levée, vantaux ouverts, torches, oriflamme ; fronton aux niveaux 3-4 quand l'époque a des toits. */
export function porte(L, x, y, z, ry, larg, w, H, st, niveau, EPOQUE) {
  const indus = EPOQUE === 'industrie', tw = 0.046, d = w + 0.03, th = H + (niveau === 2 ? 0.07 : 0.045), tx = larg / 2 + tw / 2 - 0.008, hp = H * 0.72, c2 = ombre(st.pierre), top = H + 0.03;
  piece(L, g => {
    for (const s of [-1, 1]) {
      g.box(tw, th + 0.06, d, st.pierre, { x: s * tx, y: -0.06 }); g.box(tw + 0.008, 0.008, d + 0.008, c2, { x: s * tx, y: th - 0.03 });
      for (const zz of [-1, 1]) g.box(0.005, 0.024, 0.003, NOIR, { x: s * tx, y: th * 0.58, z: zz * (d / 2 + 0.0006) });
      if (st.toit) { g.roof(d + 0.014, tw + 0.014, 0.05, st.toit, { x: s * tx, y: th, ry: Math.PI / 2 }); g.ball(0.004, OR, { x: s * tx, y: th + 0.05 }); } // toit à deux pans, pignon vers la campagne
      else for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, -1], [0, 1]]) g.box(0.013, 0.014, 0.013, st.haut, { x: s * tx + a * (tw / 2 - 0.0065), y: th, z: b * (d / 2 - 0.0065) });
      torche(g, s * tx, H * 0.45, -d / 2 - 0.003);
      g.box(0.006, hp * 0.9, larg * 0.4, indus ? FER : 0x6b4426, { x: s * (larg / 2 - 0.014), z: d / 2 + larg * 0.2 }); // vantail ouvert vers la ville
      g.box(0.008, 0.005, larg * 0.4, FER, { x: s * (larg / 2 - 0.014), y: hp * 0.6, z: d / 2 + larg * 0.2 });
    }
    g.box(larg, top - hp, w + 0.012, st.pierre, { y: hp }); g.box(larg, 0.007, w + 0.02, c2, { y: top - 0.022 }); g.box(0.022, 0.02, 0.006, st.haut, { y: hp + 0.003, z: -w / 2 - 0.006 }); // linteau, cordon, clef
    for (let xx = -larg / 2 + 0.02; xx < larg / 2 - 0.012; xx += 0.022) g.box(0.003, 0.034, 0.003, FER, { x: xx, y: hp - 0.034, z: -w / 2 + 0.008 }); // la herse levée
    g.box(larg - 0.016, 0.003, 0.004, FER, { y: hp - 0.02, z: -w / 2 + 0.008 });
    if (st.toit && niveau >= 3) g.roof(larg + 0.004, w + 0.03, 0.03, st.toit, { y: top });
    else for (let k = 0; k < 5; k += 2) g.box(larg / 5, 0.016, 0.014, st.haut, { x: (k - 2) * larg / 5, y: top, z: -w / 2 + 0.001 });
    const ym = top + (st.toit && niveau >= 3 ? 0.03 : 0); g.box(0.003, 0.07, 0.003, BRUN, { y: ym }); g.box(0.034, 0.02, 0.002, st.toit || 0xb3302a, { x: 0.018, y: ym + 0.048 }); // oriflamme
  }, x, y, z, ry);
}
/** L'échafaudage d'un côté a → b du tracé (déjà écarté du mur), au sol y : deux files de perches, lisses, deux planchers, croisillons, une échelle ;
 *  selon le côté j, un tas de pierres de taille et une auge, ou une chèvre de levage avec sa charge. */
export function echafaudage(L, a, b, y, H, j = 0) {
  const { l, ry } = axe(a, b); if (l < 0.06) return;
  const h = H + 0.05, n = Math.max(1, Math.round((l - 0.04) / 0.075));
  piece(L, g => {
    for (let k = 0; k <= n; k++) { const x = 0.02 + (l - 0.04) * k / n; for (const z of [-0.018, -0.05]) g.box(0.005, h, 0.005, BOIS, { x, z }); if (k < n) g.seg([x, h * 0.45, -0.051], [x + (l - 0.04) / n, k % 2 ? h * 0.9 : 0.01, -0.051], 0.002, BRUN); }
    for (const hh of [0.45, 0.9]) { g.box(l - 0.02, 0.005, 0.005, BOIS, { x: l / 2, y: h * hh - 0.006, z: -0.052 }); g.box(l - 0.03, 0.003, 0.034, PLANCHE, { x: l / 2, y: h * hh, z: -0.034 }); }
    if (l > 0.2) { const x = l * 0.3; for (const s of [-1, 1]) g.seg([x + s * 0.008, 0, -0.085], [x + s * 0.008, h * 0.47, -0.054], 0.0017, BRUN); for (let k = 1; k < 5; k++) g.seg([x - 0.008, h * 0.094 * k, -0.085 + 0.0062 * k], [x + 0.008, h * 0.094 * k, -0.085 + 0.0062 * k], 0.0014, BRUN); } // l'échelle
    if (j % 3 === 0 && l > 0.45) { for (let k = 0; k < 5; k++) g.box(0.03, 0.02, 0.025, k % 2 ? PIERRE : 0xdcd3bf, { x: l * 0.62 + (k % 3) * 0.034, y: k > 2 ? 0.02 : 0, z: -0.1, ry: k * 0.2 }); g.box(0.05, 0.012, 0.03, BOIS, { x: l * 0.62 - 0.06, z: -0.1 }); g.box(0.042, 0.004, 0.022, 0xd8d2c4, { x: l * 0.62 - 0.06, y: 0.01, z: -0.1 }); }
    if (j % 3 === 1 && l > 0.45) { const x = l * 0.7; g.seg([x, h, -0.034], [x, h + 0.05, -0.034], 0.003, BOIS); g.seg([x, h + 0.048, -0.034], [x, h + 0.048, -0.1], 0.0025, BOIS); g.seg([x, h + 0.01, -0.034], [x, h + 0.046, -0.07], 0.002, BRUN); g.box(0.001, h * 0.5, 0.001, NOIR, { x, y: h * 0.5 + 0.046, z: -0.096 }); g.box(0.026, 0.018, 0.022, PIERRE, { x, y: h * 0.5 + 0.03, z: -0.096 }); }
  }, a[0], y, a[1], ry);
}

// ════════════════════════════════════════════════════════════════ travaux de siège (unités du monde, grossis de E)
/** Un tronçon de tranchée centré en (x, z), long de len, tourné de cap, le parapet du côté (nx, nz) (la place) : terre foulée, fossé, parapet en dos
 *  d'âne ; d'un tronçon s à l'autre, une fascine sur la crête, un caillebotis au fond, une pelle plantée. */
export function tranchee(L, x, y, z, cap, len, nx, nz, s = 0, E = 1) {
  const sz = nx * Math.sin(cap) + nz * Math.cos(cap) >= 0 ? 1 : -1;
  piece(L, g => {
    g.box(len + 0.05 * E, 0.0015 * E, 0.062 * E, 0xb59c68, { z: sz * 0.008 * E });
    g.box(len + 0.026 * E, 0.003 * E, 0.026 * E, 0x4a3522, { z: -sz * 0.004 * E });
    g.roof(len + 0.03 * E, 0.03 * E, 0.011 * E, TERRE, { y: 0.001 * E, z: sz * 0.024 * E });
    if (s % 2 === 0) { g.cyl(0.0045 * E, 0.0045 * E, len * 0.8, 6, OSIER, { x: len * 0.4, y: 0.0145 * E, z: sz * 0.024 * E, rz: Math.PI / 2 }); for (const k of [-0.25, 0.25]) g.box(0.003 * E, 0.0096 * E, 0.0096 * E, BRUN, { x: len * k, y: 0.0097 * E, z: sz * 0.024 * E }); }
    if (s % 3 === 1) for (const k of [-0.2, 0, 0.2]) g.box(len * 0.16, 0.0012 * E, 0.016 * E, PLANCHE, { x: len * k, y: 0.003 * E, z: -sz * 0.004 * E });
    if (s % 4 === 2) { g.box(0.002 * E, 0.028 * E, 0.002 * E, BOIS, { x: len * 0.3, y: 0.006 * E, z: sz * 0.016 * E, rz: 0.2 }); g.box(0.007 * E, 0.008 * E, 0.0015 * E, 0x9a9a9a, { x: len * 0.3 + 0.0012 * E, y: 0.004 * E, z: sz * 0.016 * E, rz: 0.2 }); }
  }, x, y, z, cap);
}
// un gabion dans un Geo : panier d'osier cerclé, piquets qui dépassent, plein de terre
function panier(g, x, z, r, h) {
  g.cyl(r, r, h, 8, OSIER, { x, z }); for (const k of [0.22, 0.66]) g.cyl(r * 1.06, r * 1.06, h * 0.1, 8, 0x8a6a3a, { x, y: h * k, z });
  for (let k = 0; k < 6; k++) g.box(r * 0.13, h * 1.2, r * 0.13, BRUN, { x: x + Math.cos(k * 1.047) * r * 0.96, z: z + Math.sin(k * 1.047) * r * 0.96 });
  g.cyl(r * 0.6, r * 0.9, h * 0.1, 8, TERRE, { x, y: h, z });
}
/** Un gabion de la deuxième parallèle. */
export function gabion(L, x, y, z, E = 1) { piece(L, g => panier(g, 0, 0, 0.014 * E, 0.034 * E), x, y, z); }
/** Le canon rayé de l'ère industrielle (unités de la batterie : tube vers +z, bouche en (x, 1,12, 2,05) comme le lit sieges.js). */
export function canonFer(L, x) {
  piece(L, g => {
    g.seg([0, 0.98, -1], [0, 1.12, 2.05], 0.19, FER, 8); g.seg([0, 0.97, -1.15], [0, 1.02, -0.1], 0.27, FER, 8); g.seg([0, 1.115, 1.9], [0, 1.12, 2.05], 0.23, 0x2b2b30, 8);
    g.box(0.6, 0.4, 2.1, 0x5a5f66, { y: 0.42, z: -0.25 }); g.box(0.24, 0.2, 1.6, 0x5a5f66, { y: 0.22, z: -1.6, rx: -0.22 }); // affût et flèche de fer
    for (const s of [-1, 1]) { g.seg([s * 0.48, 0.6, 0], [s * 0.62, 0.6, 0], 0.6, 0x2b2b30, 12); g.seg([s * 0.62, 0.6, 0], [s * 0.68, 0.6, 0], 0.14, 0x6a6f76, 8); }
  }, x, 0, 0);
}
/** Ce qui entoure les deux pièces d'une batterie (unités de la batterie ; pièces en x = ±1,25, tube vers +z) : plates-formes de madriers, épaulement
 *  de gabions ouvert de deux embrasures, barils de poudre, caisses, pile de boulets, écouvillon. */
export function batterieRefaite(L) {
  piece(L, g => {
    for (const x of [-1.25, 1.25]) { g.box(1.7, 0.05, 3.2, PLANCHE, { x, z: 0.1 }); for (let k = -2; k <= 2; k++) g.box(1.72, 0.055, 0.05, BOIS, { x, z: 0.1 + k * 0.64 }); }
    for (const x of [-2.45, -1.95, -0.3, 0.3, 1.95, 2.45]) panier(g, x, 2.5, 0.26, 0.72);
    g.roof(5.4, 0.9, 0.3, TERRE, { z: 3.05 });                                          // la terre rejetée devant l'épaulement
    for (let k = 0; k < 10; k++) g.ball(0.13, BOULET, { x: 0.75 + (k % 3) * 0.26 + (k > 5 ? 0.13 : 0) + (k === 9 ? 0.13 : 0), y: 0.12 + (k > 5 ? 0.2 : 0) + (k === 9 ? 0.2 : 0), z: -2.1 + ((k / 3 | 0) % 2) * 0.26 }, 0);
    g.seg([2.3, 0, -1.2], [2.3, 2.1, -0.9], 0.04, BOIS); g.cyl(0.1, 0.1, 0.3, 6, TOILE, { x: 2.3, y: 2.05, z: -0.91 }); // l'écouvillon
  });
  piece(L, g => KIT.tonneaux(kit(g), 0, 0, 3), -0.5, 0, -2.4, 0, 20);
  piece(L, g => KIT.caisses(kit(g), 0, 0, 3), -2.3, 0, -2.3, 0.3, 20);
}
/** Les gravats d'une brèche (unités ×10, agrandis par sieges.js à mesure que la brèche s'ouvre) : talus d'éboulis, blocs culbutés, un merlon tombé, deux poutres. */
export function gravats(L, pierre) {
  const c2 = ombre(pierre, 0.82), c3 = ombre(pierre, 0.93);
  piece(L, g => {
    g.ball(1.5, c2, { x: -0.3, sx: 1.3, sy: 0.55, sz: 1.9 }, 1);
    for (let k = 0; k < 16; k++) { const a = alea(k) * 6.283, r = 0.5 + alea(k, 2) * 1.9, s = 0.3 + alea(k, 3) * 0.5; g.box(s * 1.3, s * 0.7, s, k % 3 ? pierre : c3, { x: -0.3 + Math.cos(a) * r * 0.8, y: Math.max(0, 0.75 - r * 0.38), z: Math.sin(a) * r * 1.15, rx: alea(k, 4) - 0.5, ry: a, rz: alea(k, 5) - 0.5 }); }
    g.box(0.9, 0.6, 0.5, pierre, { x: 1.3, y: 0.05, z: 0.4, rz: 0.5, ry: 0.4 });
    for (const [x, z, ry] of [[0.6, -1.2, 0.5], [-0.2, 1.4, -0.9]]) g.box(2, 0.14, 0.14, BRUN, { x, y: 0.5, z, ry, rz: 0.3 });
  });
}
/** Le camp des assiégeants (unités du camp ; mât du drapeau à l'origine, feu en (−1, 0), sentinelles en (1,5, ±1,6) posées par sieges.js) : tentes à
 *  deux pans sur leurs mâts, fanions aux couleurs du royaume, tente ronde de l'état-major, mât, foyer et marmite, faisceau de fusils, vivres, charrette. */
export function campRefait(L, roy) {
  const col = hex(roy);
  piece(L, g => {
    [[-1.5, -4.5], [2.5, -4], [-5, -3], [-1.5, 4.6], [2.5, 4]].forEach(([x, z], i) => {
      const toile = i % 2 ? 0xdcd3bf : TOILE;
      g.roof(2.7, 2.3, 1.6, toile, { x, z }); g.box(0.04, 0.95, 0.55, NOIR, { x: x + 1.34, z }); if (i % 2 === 0) g.roof(0.5, 2.36, 1.63, col, { x: x - 0.6, z }); // toile, entrée, bande du régiment
      for (const s of [-1, 1]) g.box(0.07, 1.95, 0.07, BOIS, { x: x + s * 1.36, z }); g.box(0.5, 0.26, 0.03, col, { x: x + 1.36 + 0.25, y: 1.66, z });
      for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) g.seg([x + a * 1.1, 0.75, z + b * 0.6], [x + a * 1.25, 0, z + b * 1.45], 0.02, 0x8a7a5a); // haubans
    });
    g.cyl(1.45, 1.45, 0.95, 8, TOILE, { x: -5, z: 3.2 }); g.cone(1.8, 1.5, 8, col, { x: -5, y: 0.95, z: 3.2 }); g.ball(0.14, OR, { x: -5, y: 2.5, z: 3.2 }); g.box(0.04, 0.8, 0.6, NOIR, { x: -3.55, z: 3.2 }); // l'état-major
    g.cyl(0.07, 0.1, 5.4, 5, BOIS); g.cyl(0.32, 0.4, 0.2, 6, PIERRE);                                                                                          // le mât du drapeau
    for (let k = 0; k < 7; k++) g.box(0.22, 0.14, 0.2, k % 2 ? 0x8a8478 : 0x9a9488, { x: -1 + Math.cos(k * 0.9) * 0.62, z: Math.sin(k * 0.9) * 0.62, ry: -k * 0.9 }); // le foyer
    for (const a of [0, 1.2, 2.4]) g.box(1, 0.14, 0.14, BRUN, { x: -1, y: 0.04, ry: a });
    for (const a of [0.5, 2.6, 4.7]) g.seg([-1 + Math.cos(a) * 0.75, 0, Math.sin(a) * 0.75], [-1, 1.7, 0], 0.03, FER); g.cyl(0.26, 0.2, 0.3, 8, 0x2a2730, { x: -1, y: 0.7 }); // la marmite sur son trépied
    g.box(1.3, 0.2, 0.26, BOIS, { x: -1, z: 1.25 }); g.box(1.3, 0.2, 0.26, BOIS, { x: -1, z: -1.25 });                                                          // deux bancs
    for (const a of [0, 2.1, 4.2]) g.seg([3.4 + Math.cos(a) * 0.4, 0, Math.sin(a) * 0.4], [3.4 - Math.cos(a) * 0.08, 2, -Math.sin(a) * 0.08], 0.035, BRUN);       // le faisceau de fusils
  });
  piece(L, g => KIT.tonneaux(kit(g), 0, 0, 3), -3.4, 0, 0.9, 0, 20);
  piece(L, g => KIT.caisses(kit(g), 0, 0, 3), -3.6, 0, -1.3, 0.4, 20);
  piece(L, g => KIT.sacs(kit(g), 0, 0, 5), 0.4, 0, 2.5, 0, 22);
  L.g.push(KIT.charrette(PLANCHE).scale(26, 26, 26).rotateY(-0.5).translate(5.2, 0, -0.3));
}
