// Remplace plateau.js de web_engine : le terrain est celui du moteur 3D. Reste de web_engine ce que la vie (vie0.js, faune.js,
// eau.js) et un jeu demandent au plateau : la carte (celle du jeu si elle est donnée, au format de web_engine), le point de passage
// des routes, le parcellaire des champs cultivés (sillons, épouvantails, meules et gerbes l'été) et les ponts.
import { THREE, scene, caseA, cellule, geo, MER, posCase, hache } from './scene.js';
import { lot, put, fige, jeter, boite, cyl, cone, sphere } from './toon.js';

/** Hauteur d'une case dans le repère de web_engine (sa mer est à MER, celle du moteur à 0). */
export const hauteur = i => { const c = cellule(i); return c ? (c.h < 0 ? Math.min(MER, c.h + MER) : c.h + MER) : -0.55; };
export const dessus = i => Math.max(hauteur(i), MER + 0.02);
export const hauteurEn = (x, z) => { const i = caseA(x, z); return i < 0 ? -0.55 : hauteur(i); };
export const solEn = (x, z) => Math.max(hauteurEn(x, z), MER);
/** Terrain de web_engine : moins de 3, c'est de l'eau (0 mer, 1 haut-fond, 2 lac) ; 3 sable, 4 plaine, 5 colline, 6 montagne. */
export const TERRE = t => t >= 3;
let C = null;
/** La carte des modules de web_engine, sur la grille du moteur (brancher d'abord). donnee : celle du jeu, au format de web_engine
 *  (terrain, fertile, foret, arbres, riviere, rivieres…), aux indices de case de la grille ; sinon tirée des cellules du moteur. */
export function nouvelleCarte(donnee = null) {
  const n = geo.l * geo.h, vide = () => new Uint8Array(n);
  if (donnee) { C = { fertile: vide(), foret: vide(), arbres: vide(), riviere: vide(), rivieres: [], ...donnee, l: geo.l, h: geo.h }; return; }
  const terrain = new Int8Array(n), foret = vide();
  for (let i = 0; i < n; i++) { const c = cellule(i); terrain[i] = !c || c.h < -0.3 ? 0 : c.h < 0 ? 1 : c.lava || c.h > 1.4 ? 6 : 4; foret[i] = c?.biome === 'forest' ? 1 : 0; }
  C = { l: geo.l, h: geo.h, terrain, fertile: vide(), foret, arbres: foret, riviere: vide(), rivieres: [] };
}
export const carte = () => C;
export const presRiviere = () => false;
export const pointsRiviere = () => [];
export const piedsCascades = () => [];
export const secher = () => {};

/** Le point de passage des routes dans une case (un peu décalé du centre ; au centre sur une rivière, là où passe le pont). */
export const passage = i => { const q = posCase(i); return C?.riviere[i] ? [q.x, q.z] : [q.x + (hache(q.c, q.r, 17) - 0.5) * 0.3, q.z + (hache(q.c, q.r, 19) - 0.5) * 0.3]; };

// ------------------------------------------------------------------ champs : le parcellaire de web_engine
const W = 0.46, D = 0.24, JEU = 0.04;   // trois bandes de deux parcelles
const E = { bati: new Set(), routes: new Set(), degages: new Set(), actif: false };
export const casesBaties = () => E.bati;
const cultivee = i => C.terrain[i] === 4 && C.fertile[i] && !C.foret[i] && !C.arbres[i] && !C.riviere[i];
const champ = i => E.actif && cultivee(i) && !E.bati.has(i) && !E.routes.has(i) && !E.degages.has(i);
/** Centres monde des six parcelles d'une case cultivée (même tracé que majChamps), ou null. */
export function parcelles(i) {
  if (!C || !champ(i)) return null;
  const { x, z, c, r } = posCase(i), an = (hache(c, r, 7) * 3 | 0) * Math.PI / 3, ca = Math.cos(an), sa = Math.sin(an), centres = [];
  for (let b = -1; b <= 1; b++) for (const cote of [-1, 1]) {
    const lx = cote * (W + JEU) / 2, lz = b * (D + JEU);
    centres.push({ x: x + lx * ca + lz * sa, z: z - lx * sa + lz * ca, b, cote });
  }
  return { an, W, D, centres };
}
let CHAMPS = null;
/** Les champs des cases cultivées, hors cases bâties, routes et cases dégagées ([indices]) ; aux couleurs de la saison
 *  (0 hiver… 3 automne), blancs sous la neige. Rend les cases devenues des champs. Sans argument : plus de champs. */
export function majChamps(o = null) {
  jeter(CHAMPS); CHAMPS = null;
  const { bati = [], routes = [], degages = [], saison = 2, neige = 0 } = o || {};
  E.bati = new Set(bati); E.routes = new Set(routes); E.degages = new Set(degages); E.actif = !!o;
  const pris = [];
  if (!C || !o) return pris;
  const L = lot(), CC = saison === 0 ? (neige > 0.3 ? [0xeef2f6, 0xe4eaef] : [0xa08a5a, 0x8f7a4f]) : saison === 1 ? [0x9fd35a, 0x86c24a, 0xb5d86a] : saison === 3 ? [0xc9a35a, 0x6e4e32, 0xa8803f, 0x7a5a3a] : [0xe3c75b, 0xd6b24a, 0xa9c457, 0xc9b24a];
  for (let i = 0; i < C.terrain.length; i++) {
    if (!champ(i)) continue;
    pris.push(i);
    const { x, z, c, r } = posCase(i), y = dessus(i), an = (hache(c, r, 7) * 3 | 0) * Math.PI / 3, ca = Math.cos(an), sa = Math.sin(an);
    const poser = (w, h, d, col, lx, lz) => put(L, boite(w, h, d), col, x + lx * ca + lz * sa, y + h / 2, z - lx * sa + lz * ca, an, 0);
    if (hache(c, r, 12) < 0.35) {   // épouvantail
      const ex = x + 0.05 * sa, ez = z + 0.05 * ca;
      put(L, boite(0.008, 0.11, 0.008), 0x5b3a1e, ex, y + 0.055, ez, 0, 0);
      put(L, boite(0.075, 0.008, 0.008), 0x5b3a1e, ex, y + 0.09, ez, an, 0);
      put(L, boite(0.034, 0.034, 0.02), 0x8a5a34, ex, y + 0.083, ez, an, 0);
      put(L, cyl(0.024, 0.024, 0.007, 8), 0xd9b45a, ex, y + 0.117, ez, 0, 0);
    }
    for (let b = -1; b <= 1; b++) for (const cote of [-1, 1]) {
      const col = new THREE.Color(CC[hache(c * 7 + b, r * 5 + cote, 9) * CC.length | 0]), lx = cote * (W + JEU) / 2, lz = b * (D + JEU);
      poser(W, 0.03, D, col.getHex(), lx, lz);
      if (saison === 2 && b === 1 && cote === -1 && hache(c, r, 14) < 0.7) for (const gg of [-0.12, 0.12]) {   // meules de foin, l'été
        const gx = lx + gg;
        put(L, cone(0.06, 0.11, 8), 0xd8b45a, x + gx * ca + lz * sa, y + 0.085, z - gx * sa + lz * ca, 0, 0);
        put(L, sphere(0.025, 0), 0xc9a24a, x + gx * ca + lz * sa, y + 0.14, z - gx * sa + lz * ca, 0, 0);
      }
      if (saison === 2 && b === 0 && cote === 1) for (const gg of [-0.15, 0, 0.15]) {   // gerbes
        const gx = lx + gg;
        put(L, cone(0.03, 0.08, 6), 0xe3c75b, x + gx * ca + lz * sa, y + 0.07, z - gx * sa + lz * ca, 0, 0);
      }
      if (saison !== 0) for (const sl of [-1, 0, 1]) poser(W * 0.9, 0.034, 0.018, col.clone().multiplyScalar(0.8).getHex(), lx, lz + sl * D / 3);   // sillons
    }
  }
  if (L.g.length) CHAMPS = fige(L, scene);
  return pris;
}

// ------------------------------------------------------------------ ponts : là où une route passe une rivière, comme routes.js de web_engine
let PONTS = null;
/** Les ponts des routes ([[a, b, niveau]] : 1 chemin de terre, en planches ; au-delà, en pierre) sur les cases de rivière, sauf
 *  celles de sansPont (gués, bacs). */
export function majPonts(routes = [], sansPont = new Set()) {
  jeter(PONTS); PONTS = null;
  if (!C) return;
  const liens = new Map();
  for (const [a, b, n = 1] of routes) for (const [x, y] of [[a, b], [b, a]]) { if (!liens.has(x)) liens.set(x, []); liens.get(x).push([y, n]); }
  const L = lot();
  for (const [i, ls] of liens) {
    if (!C.riviere[i] || !TERRE(C.terrain[i]) || sansPont.has(i)) continue;
    const c = passage(i), y0 = dessus(i) + 0.012, niv = Math.max(...ls.map(l => l[1]));
    const bords = ls.map(([v]) => { const q = passage(v); return [(c[0] + q[0]) / 2, (c[1] + q[1]) / 2]; });
    const d0 = bords[0], d1 = bords[1] ?? c, dx = d1[0] - d0[0], dz = d1[1] - d0[1], l = Math.hypot(dx, dz) || 1, cap = -Math.atan2(dz, dx);
    put(L, boite(0.5, 0.03, 0.2), niv === 1 ? 0x8b5a2b : 0xb9b3a6, c[0], y0 + 0.02, c[1], cap, 0);
    for (const s of [-1, 1]) put(L, boite(0.5, 0.05, 0.025), niv === 1 ? 0x6b4423 : 0x8a8478, c[0] - dz / l * s * 0.1, y0 + 0.055, c[1] + dx / l * s * 0.1, cap, 0);
  }
  if (L.g.length) PONTS = fige(L, scene);
}
