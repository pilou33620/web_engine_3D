// Remplace plateau.js de web_engine : le terrain est celui du moteur 3D. Reste de web_engine ce que la vie (vie0.js, faune.js,
// eau.js) et un jeu demandent au plateau : la carte (celle du jeu si elle est donnée, au format de web_engine), le point de passage
// des routes, le parcellaire des champs cultivés (sillons, épouvantails, meules et gerbes l'été), les rivières en courbes, les
// routes avec leurs ponts et leurs arbres d'alignement.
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

// ------------------------------------------------------------------ rubans : rivières et routes, à plat sur les cases
/** Une bande de demi-largeur w le long de pts ([x, y, z]), un hexagone à chaque point (coudes pleins), versée dans le lot L. */
function bande(L, pts, w, col, nus = []) {   // nus : les points sans leur rond (un bout coupé net)
  const P = [], k = new THREE.Color(col), tri = (a, b, c) => P.push(...a, ...b, ...c);
  pts.forEach(([x, y, z], i) => {
    if (!nus.includes(i)) for (let d = 0; d < 6; d++) { const a0 = Math.PI / 3 * d, a1 = a0 + Math.PI / 3; tri([x, y, z], [x + Math.cos(a1) * w, y, z + Math.sin(a1) * w], [x + Math.cos(a0) * w, y, z + Math.sin(a0) * w]); }
    const b = pts[i + 1]; if (!b) return;
    const dx = b[0] - x, dz = b[2] - z, l = Math.hypot(dx, dz) || 1, nx = -dz / l * w, nz = dx / l * w;
    tri([x + nx, y, z + nz], [b[0] + nx, b[1], b[2] + nz], [b[0] - nx, b[1], b[2] - nz]); tri([x + nx, y, z + nz], [b[0] - nx, b[1], b[2] - nz], [x - nx, y, z - nz]);   // (tournés vers le haut)
  });
  const g = new THREE.BufferGeometry(), n = P.length / 3, N = new Float32Array(n * 3), C = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { N[i * 3 + 1] = 1; C[i * 3] = k.r; C[i * 3 + 1] = k.g; C[i * 3 + 2] = k.b; }
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('color', new THREE.BufferAttribute(C, 3));
  L.g.push(g);
}
/** La courbe d'une rivière dans ses cases, comme celle des barques de vie0.js : du milieu du bord d'amont au milieu du bord
 *  d'aval, tirée vers un point un peu décalé du centre. */
function courbe(ch) {
  const pts = [];
  ch.forEach((i, n) => {
    const kk = posCase(i), mil = q => { const o = posCase(q); return [(kk.x + o.x) / 2, (kk.z + o.z) / 2]; }, y = dessus(i) + 0.008;
    const A0 = n ? mil(ch[n - 1]) : [kk.x, kk.z], B0 = n < ch.length - 1 ? mil(ch[n + 1]) : [kk.x, kk.z], M = [kk.x + (hache(kk.c, kk.r, 5) - 0.5) * 0.4, kk.z + (hache(kk.c, kk.r, 6) - 0.5) * 0.4];
    for (let s = n ? 1 : 0; s <= 4; s++) { const u = s / 4; pts.push([(1 - u) ** 2 * A0[0] + 2 * u * (1 - u) * M[0] + u * u * B0[0], y, (1 - u) ** 2 * A0[1] + 2 * u * (1 - u) * M[1] + u * u * B0[1]]); }
  });
  return pts;
}
let RIVIERES = null;
/** Les rivières (rubans d'eau courbes) et les bras de mer (plus larges) de la carte. */
export function majRivieres() {
  jeter(RIVIERES); RIVIERES = null;
  if (!C) return;
  const L = lot();
  // (sur terre seulement : un ruban posé au fond de la mer se voyait à travers l'eau)
  const t = i => i !== undefined && TERRE(C.terrain[i]);
  for (const [chaines, large] of [[C.rivieres, 0.15], [C.bras, 0.38]]) for (const ch of chaines || []) {
    const pts = courbe(ch); let n = 0, bout = [], nus = [];
    ch.forEach((i, k) => {
      const case_ = pts.slice(n, n += k ? 4 : 5);
      if (t(i)) { if (!bout.length && k) { nus.push(0); bout.push([pts[n - 5][0], case_[0][1], pts[n - 5][2]]); } bout.push(...case_); }
      if ((!t(i) || k === ch.length - 1) && bout.length) { if (!t(i)) nus.push(bout.length - 1); bande(L, bout, large, 0x4c95c8, nus); bout = []; nus = []; }
    });
  }
  if (L.g.length) RIVIERES = fige(L, scene);
}

// ------------------------------------------------------------------ routes et ponts, comme routes.js de web_engine
const COULEUR = { 1: 0xc9a874, 2: 0xb9b2a2, 3: 0x8a867e, 4: 0xd8cdb4, 5: 0x5f5d5a }, LARGE = { 1: 0.07, 2: 0.075, 3: 0.085, 4: 0.1, 5: 0.095 };
let ROUTES = null;
/** Les routes ([[a, b, niveau]] : 1 chemin de terre, 2 pavé, 3 route royale, 4 impériale, 5 empierrée) par les points de passage
 *  des cases, une marche au milieu quand les hauteurs diffèrent ; arbres d'alignement le long des routes royales et impériales ;
 *  un pont sur chaque case de rivière où passe une route (planches au niveau 1, pierre à arches ensuite), sauf celles de sansPont. */
export function majRoutes(routes = [], sansPont = new Set()) {
  jeter(ROUTES); ROUTES = null;
  if (!C || !routes.length) return;
  const L = lot(), liens = new Map();
  for (const [a, b, n = 1] of routes) {
    for (const [x, y] of [[a, b], [b, a]]) { if (!liens.has(x)) liens.set(x, []); liens.get(x).push([y, n]); }
    const p = passage(a), q = passage(b), m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], ya = dessus(a) + 0.014, yb = dessus(b) + 0.014;
    bande(L, [[p[0], ya, p[1]], [m[0], ya, m[1]]], LARGE[n] || 0.07, COULEUR[n] || COULEUR[1]); bande(L, [[m[0], yb, m[1]], [q[0], yb, q[1]]], LARGE[n] || 0.07, COULEUR[n] || COULEUR[1]);
  }
  for (const [i, ls] of liens) {
    if (!TERRE(C.terrain[i])) continue;
    const c = passage(i), y = dessus(i), niv = Math.max(...ls.map(l => l[1]));
    const bords = ls.map(([v, n]) => { const q = passage(v); return { M: [(c[0] + q[0]) / 2, (c[1] + q[1]) / 2], n, v }; });
    if (C.riviere[i] && !sansPont.has(i)) {
      const d0 = bords[0].M, d1 = bords[1]?.M ?? c, dx = d1[0] - d0[0], dz = d1[1] - d0[1], l = Math.hypot(dx, dz) || 1, cap = -Math.atan2(dz, dx), y0 = y + 0.014;
      put(L, boite(0.5, 0.03, 0.2), niv === 1 ? 0x8b5a2b : 0xb9b3a6, c[0], y0 + 0.02, c[1], cap, 0);
      for (const s of [-1, 1]) put(L, boite(0.5, 0.05, 0.025), niv === 1 ? 0x6b4423 : 0x8a8478, c[0] - dz / l * s * 0.1, y0 + 0.055, c[1] + dx / l * s * 0.1, cap, 0);
      if (niv > 1) {   // pierre : deux piles et une arche sous le tablier
        const arche = new THREE.CylinderGeometry(0.11, 0.11, 0.18, 10, 1, true, -Math.PI / 2, Math.PI).rotateX(-Math.PI / 2);   // (l'axe en travers du tablier)
        put(L, arche, 0xa29b8e, c[0], y0 - 0.1, c[1], cap, 0);
        for (const s of [-1, 1]) put(L, boite(0.06, 0.12, 0.19), 0xa29b8e, c[0] + dx / l * s * 0.17, y0 - 0.05, c[1] + dz / l * s * 0.17, cap, 0);
      } else for (const s of [-1, 1]) put(L, cyl(0.012, 0.012, 0.1, 5), 0x5b3a1e, c[0] + dx / l * s * 0.15, y0 - 0.03, c[1] + dz / l * s * 0.15, 0, 0);   // pieux
    }
    if (niv === 3 || niv === 4) for (const b of bords) {
      // routes royale et impériale : arbres d'alignement des deux côtés (l'impériale, plus serrés : des peupliers)
      if (hache(i, b.v, 3) > (niv === 4 ? 0.85 : 0.6)) continue;
      const dx = b.M[0] - c[0], dz = b.M[1] - c[1], l = Math.hypot(dx, dz) || 1;
      for (const s of [-1, 1]) {
        const x = c[0] + dx * 0.55 - dz / l * s * 0.2, z = c[1] + dz * 0.55 + dx / l * s * 0.2;
        put(L, cyl(0.018, 0.024, 0.12, 5), 0x6b4a2a, x, y + 0.06, z, 0, 0);
        if (niv === 4) put(L, cone(0.04, 0.2, 6), 0x3f7f34, x, y + 0.2, z, 0, 0); else put(L, sphere(0.07, 0), 0x4c8f3a, x, y + 0.16, z, 0, 0);
      }
    }
  }
  if (L.g.length) ROUTES = fige(L, scene);
}
