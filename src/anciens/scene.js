// Remplace scene.js de web_engine : la « scène » est un groupe posé dans celle du moteur 3D, et la géométrie des cases
// est celle de sa grille (mêmes hexagones : pointe en haut, rayon 1). brancher(moteur) fait le lien, image(dt, t) joue les animations.
import * as THREE from 'three';
export { THREE };
export const SQ3 = Math.sqrt(3);
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export function hache(a, b = 0, c = 0) {
  let h = (Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263) + Math.imul(c | 0, 1442695041)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
export const qualite = { niveau: 'normal', pr: 1.5, ombres: true, part: 1, loin: 35, echelle: 1, decor: true, vie: true };
/** La mer de web_engine est à −0,15, celle du moteur à 0 : le groupe est remonté d'autant (plateau.js abaisse les hauteurs). */
export const MER = -0.15;
export const scene = new THREE.Group(); scene.name = 'anciens'; scene.position.y = -MER;
// (en attendant le moteur : quartiers.js y accroche sa lune, que l'on ne montre pas, le moteur a son ciel)
export let camera = new THREE.PerspectiveCamera(30, 1, 0.5, 1000);
/** La caméra du moteur devient celle des modules (à appeler avant la première image). */
export function prendreCamera(c) { scene.remove(camera); camera = c; }
export const cam = { x: 0, z: 0, d: 12, cible: 12, lacet: 0 };
export const pres = () => true;
/** Le soleil du moteur (reflets des panneaux : crises.js). */
export let soleil = new THREE.DirectionalLight();

// ── les cases : un rectangle de lignes décalées qui recouvre la grille du moteur (indice = ligne × largeur + colonne)
export const geo = { l: 1, h: 1 };
let CELLS = [], c0 = 0, r0 = 0, moteur = null;
const col = c => c.q + ((c.r - (c.r & 1)) >> 1);
/** L'indice d'une cellule du moteur. */
export const indice = c => (c.r + r0) * geo.l + col(c) + c0;
/** La cellule du moteur d'une case (undefined hors de la carte). */
export const cellule = i => CELLS[i];
export const leMoteur = () => moteur;
/** Lie les modules au moteur (caméra, soleil, animations), sans carte. */
export function lier(e) { moteur = e; prendreCamera(e.camera); if (e.ambiance?.sun) soleil = e.ambiance.sun; }
export function brancher(e) {
  lier(e);
  const cs = e.grid.cells, rs = cs.map(c => c.r), ks = cs.map(col);
  r0 = -Math.min(...rs); r0 += r0 & 1; c0 = -Math.min(...ks); // (r0 pair : la parité des lignes est gardée)
  geo.l = Math.max(...ks) + c0 + 1; geo.h = Math.max(...rs) + r0 + 1;
  CELLS = new Array(geo.l * geo.h); for (const c of cs) CELLS[indice(c)] = c;
}
export function posCase(i) {
  const c = i % geo.l, r = (i / geo.l) | 0, R = r - r0;
  return { x: SQ3 * (c - c0 + 0.5 * (R & 1)), z: 1.5 * R, c, r };
}
export function caseA(x, z) {
  const q = SQ3 / 3 * x - z / 3, r = 2 / 3 * z, cy = -q - r;
  let rx = Math.round(q), ry = Math.round(cy), rz = Math.round(r);
  const dx = Math.abs(rx - q), dy = Math.abs(ry - cy), dz = Math.abs(rz - r);
  if (dx > dy && dx > dz) rx = -ry - rz; else if (dy > dz) ry = -rx - rz; else rz = -rx - ry;
  const cc = rx + ((rz - (rz & 1)) >> 1) + c0, rr = rz + r0;
  if (cc < 0 || rr < 0 || cc >= geo.l || rr >= geo.h) return -1;
  return rr * geo.l + cc;
}
const DP = [[1, 0], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1]], DI = [[1, 0], [1, 1], [0, 1], [-1, 0], [0, -1], [1, -1]];
export function voisin(i, d) {
  const c = i % geo.l, r = (i / geo.l) | 0, [dc, dr] = ((r & 1) ? DI : DP)[d];
  const cc = c + dc, rr = r + dr;
  return cc < 0 || rr < 0 || cc >= geo.l || rr >= geo.h ? -1 : rr * geo.l + cc;
}
export function voisins(i) { const v = []; for (let d = 0; d < 6; d++) { const n = voisin(i, d); if (n >= 0) v.push(n); } return v; }
export function rayon(i, r) {
  const vu = new Set([i]); let bord = [i];
  for (let k = 0; k < r; k++) { const n = []; for (const c of bord) for (const v of voisins(c)) if (!vu.has(v)) { vu.add(v); n.push(v); } bord = n; }
  return vu;
}

// ── les animations de web_engine, jouées par le moteur
const IMAGES = [];
export function chaqueImage(f) { IMAGES.push(f); }
const APRES = [];
/** Après le placement de la caméra (étiquettes HTML). */
export function apresCamera(f) { APRES.push(f); }
export function image(dt, t) {
  if (!moteur) return;
  const rig = moteur.rig; cam.x = rig.target.x; cam.z = rig.target.z; cam.d = cam.cible = rig.dist; cam.lacet = rig.yaw;
  for (const f of IMAGES) f(dt, t);
  for (const f of APRES) f();
}
