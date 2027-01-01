// ─────────────────────────────────────────────────────────────
//  La maquette des voies (voies.html) : une ville entière sur l'île de Bordeaux, avec le dessin proposé pour la route, le tram et le train.
//  Pas encore les voies des jeux : le plan est écrit ici (PLAN), mais tout est calculé case par case, dans tous les cas :
//  - une avenue, le tram au milieu ; sur une case partagée avec le train, une promenade plantée les sépare ;
//  - virages, ronds-points (trois branches et plus, le tram au travers), bouts de ligne, rues vers chaque quartier ;
//  - marches du terrain en rampe, ponts sur le fleuve ;
//  - la route croise le train : passage à niveau (feux, barrières, voitures et trams qui attendent) ;
//  - deux quartiers qui se touchent : une rue pavée et ses arbres.
//  window.pret quand la scène est posée ; vues(nom), heure(h).
// ─────────────────────────────────────────────────────────────
import * as THREE from 'three';
import { creerVille } from '../engine/Ville.js';
import { makeRng } from '../engine/noise.js';
import { Geo } from '../engine/models.js';
import { catenaire, FILS } from '../engine/Buildings.js';
import { carteArchipel, ILES } from '../archipel/carte.js';
import { tracerEaux, raccorderEaux } from '../archipel/fleuves.js';
import { installerModeles } from '../modeles/index.js';
import { Diagnostic } from '../engine/Diagnostic.js';

const P = new URLSearchParams(location.search), rng = makeRng('voies'), R3 = Math.sqrt(3) / 2, SIX = Math.PI / 3;
// ── L'île : Bordeaux seule, la mer autour
const g = carteArchipel({ terrasses: true }); tracerEaux(g);
const ville = ILES.find(v => v.nom === 'Bordeaux'), O = ville.cell;
for (const c of g.cells) if (Math.hypot(c.x - O.x, c.z - O.z) > 17.5 && (c.h >= 0 || c.biome !== 'deep')) { c.h = -1.8; c.biome = 'deep'; c.mont = c.coast = false; c.owner = null; }
g.volcans = []; g.volcano = null;
/** La case à r rangées au sud du centre et k demi-cases à l'est. */
const at = (r, k) => g.at(O.x + k * R3, O.z + r * 1.5);

// ── Le plan
const PLAN = {
  // la boucle autour du centre, dans le sens où elle passe d'abord au sud
  boucle: [[0, -2], [1, -1], [2, 0], [2, 2], [2, 4], [2, 6], [1, 7], [0, 8], [-1, 7], [-1, 5], [-1, 3], [-1, 1], [-1, -1]],
  ouest: [[0, -6], [0, -4], [0, -2]], nord: [[-4, 8], [-3, 7], [-2, 6], [-1, 5]], // (les branches, du bout vers la boucle ; le tram y va)
  plage: [[2, 4], [3, 5], [4, 6]], // (une route sans tram)
  train: [[2, 8], [2, 6], [2, 4], [2, 2], [2, 0], [2, -2], [1, -3], [0, -4], [-1, -5], [-2, -4], [-3, -3], [-3, -1], [-3, 1], [-3, 3], [-3, 5], [-2, 6], [-2, 8], [-1, 9], [0, 10], [1, 11], [2, 10]],
  quartiers: [[0, 0, 'centre', 3], [0, 2, 'commerce', 3], [0, 4, 'residentiel', 3], [0, 6, 'theatre', 2], [-1, -3, 'gouvernement', 2], [-2, -2, 'transports', 2], [-2, 2, 'residentiel', 2], [-2, 4, 'commerce', 2],
    [3, -1, 'parc', 2], [3, 1, 'hopital', 3], [3, 3, 'residentiel', 2], [3, 7, 'securite', 2], [2, 8, 'gare', 3], [4, 4, 'residentiel', 1], [4, 8, 'residentiel', 2], [5, 7, 'tourisme', 3],
    [1, -5, 'dechets', 2], [-1, -7, 'industrie', 2], [0, -8, 'port', 3], [-4, 6, 'campus', 3], [-3, 9, 'divertissement', 3], [-4, 10, 'industrie', 2], [-5, 7, 'energie', 2], [-5, 9, 'reserve', 2]],
};
const cases = (l) => l.map(([r, k]) => at(r, k)), BOUCLE = cases(PLAN.boucle), OUEST = cases(PLAN.ouest), NORD = cases(PLAN.nord), PLAGE = cases(PLAN.plage), TRAIN = cases(PLAN.train), GARE = TRAIN[0];
const fleuve = new Set(g.chains.flat());
const VOIES = new Set([...BOUCLE, ...OUEST, ...NORD, ...PLAGE, ...TRAIN].filter(c => c !== GARE));
// des quartiers voisins sont de plain-pied : le groupe prend la hauteur de son premier
{ const Q = new Set(cases(PLAN.quartiers)), vu = new Set(); for (const c0 of Q) { if (vu.has(c0)) continue; const f = [c0]; vu.add(c0); for (const c of f) for (const v of c.n) if (v && Q.has(v) && !vu.has(v) && Math.abs(v.h - c0.h) < 0.06) { vu.add(v); v.h = c0.h; f.push(v); } } }
at(-1, 3).h = O.h; // (le tram en descend par la rue pavée, de plain-pied)
for (const c of VOIES) c.reserve = true; // (dessinées ici : ni banlieue ni forêt)

const e = window.hexa = creerVille(document.getElementById('app'), g, { quality: P.get('qualite') || (matchMedia('(pointer: coarse)').matches ? 'moyenne' : 'haute'), graine: 'voies' });
new Diagnostic(e); // (touche I)
raccorderEaux(e); e.ambiance.setHour(10); e.ambiance.speed = 0;
e.systems.splice(e.systems.indexOf(e.ambient), 1); // (pas d'oiseaux devant la caméra)
for (const c of VOIES) e.vegetation.clearCell(c);
const M = installerModeles(e, [ville], { graine: 'voies' });
for (const [r, k, t, n] of PLAN.quartiers) { const c = at(r, k); c.reserve = false; e.ville.poser(c, t, { etat: 'niveau' + n, animer: false }); }
e.vegetation.rebuild();

// ── Les mesures (la case a un rayon de 1)
const TRAM = 0.028, PLAT = 0.058, VOIE = 0.042, BORD = 0.006, TROT = 0.032, DEMI = PLAT + BORD + VOIE, ETROIT = 0.044, RUE = 0.028, ROND = 0.27, BOUT = 0.17, PONT = 0.075;
const Y1 = 0.0125, Y2 = 0.0185, YT = 0.0265; // la chaussée, la pelouse du tram, le ballast
const CHAUSSEE = 0x807b76, TROTTOIR = 0xe9e4d8, LIGNE = 0xf2c84a, BLANC = 0xf4f2ea, HERBE = 0x7cb04a, PAVE = 0xd9cdb8, PAVE2 = 0xc9bba4, RAIL = 0xd8dce4, BOIS = 0x8a5e3c, ROUGE = 0xd8433a, SOMBRE = 0x4a4654, PIERRE = 0xd5cbb8;
const geo = new Geo(), lum = new Geo(), halos = [];

// ── Les outils. Un tracé : des points [x, z, y (la hauteur de la voie), sol (celle du terrain dessous)]
const long = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const cotes = (pts) => pts.map((p, i) => { const q = pts[Math.max(0, i - 1)], r = pts[Math.min(pts.length - 1, i + 1)], l = long(q, r) || 1; return [-(r[1] - q[1]) / l, (r[0] - q[0]) / l]; }); // (vers la droite en avançant)
const decale = (pts, o) => { const N = cotes(pts); return pts.map((p, i) => { const d = o * (p[4] ?? 1); return [p[0] + N[i][0] * d, p[1] + N[i][1] * d, p[2], p[3]]; }); }; // (p[4], de 0 à 1 : deux voies qui n'en font plus qu'une)
const quad = (A, B, C, D, col) => geo.tris(new Float32Array([...A, ...B, ...C, ...A, ...C, ...D]), col, {});
/** Une bande le long de pts, de a à b en travers, à la hauteur y au-dessus de la voie. */
function bande(pts, a, b, y, col) {
  const N = cotes(pts), T = [], S = (i, o) => [pts[i][0] + N[i][0] * o, pts[i][2] + y, pts[i][1] + N[i][1] * o];
  for (let i = 1; i < pts.length; i++) { const A = S(i - 1, a), B = S(i - 1, b), C = S(i, b), D = S(i, a); T.push(...A, ...B, ...C, ...A, ...C, ...D); }
  geo.tris(new Float32Array(T), col, {});
}
/** Ce qui porte une voie plus haute que le terrain : un talus d'herbe, ou un pont (tablier, garde-corps, piles). */
function porter(pts, demi, y, garde = true) {
  const N = cotes(pts); let pile = 0;
  for (let i = 1; i < pts.length; i++) {
    const p = pts[i - 1], q = pts[i], h0 = p[2] - p[3], h1 = q[2] - q[3]; if (h0 < 0.002 && h1 < 0.002) continue; const pont = fleuve.has(g.at(q[0], q[1])?.i);
    for (const s of [-1, 1]) {
      const B = (j, o, h) => [pts[j][0] + N[j][0] * s * o, h, pts[j][1] + N[j][1] * s * o], bas = pont ? [Math.max(p[3], p[2] - 0.022 - 9 * Math.max(0, 0.055 - h0)), Math.max(q[3], q[2] - 0.022 - 9 * Math.max(0, 0.055 - h1))] : [p[3], q[3]], ev = pont ? 0 : 0.6;
      const A = B(i - 1, demi, p[2] + y), C = B(i, demi, q[2] + y), D = B(i, demi + h1 * ev, bas[1]), E = B(i - 1, demi + h0 * ev, bas[0]);
      if (s > 0) quad(A, E, D, C, pont ? PIERRE : 0x86a85a); else quad(A, C, D, E, pont ? PIERRE : 0x86a85a);
      if (pont && garde) { geo.seg([A[0], A[1] + 0.022, A[2]], [C[0], C[1] + 0.022, C[2]], 0.0025, TROTTOIR); if (i % 2) geo.box(0.004, 0.022, 0.004, TROTTOIR, { x: A[0], y: A[1], z: A[2] }); }
    }
    if (pont && Math.min(h0, h1) > 0.05) { const F = (j, s) => [pts[j][0] + N[j][0] * s * demi, pts[j][2] - 0.022, pts[j][1] + N[j][1] * s * demi]; quad(F(i - 1, -1), F(i, -1), F(i, 1), F(i - 1, 1), 0xa89e8c);
      pile += long(p, q); if (pile > 0.19) { pile = 0; geo.box(0.035, q[2] - q[3] + 0.03, demi * 1.7, PIERRE, { x: q[0], y: q[3] - 0.05, z: q[1], ry: Math.atan2(N[i][0], N[i][1]) }); } }
  }
}
/** Le long de pts, un point tous les `pas` : f(x, z, tx, tz, y). */
function semer(pts, pas, f, debut = pas / 2) {
  let s = 0, k = debut;
  for (let i = 1; i < pts.length; i++) { const p = pts[i - 1], q = pts[i], l = long(p, q); if (!l) continue; const tx = (q[0] - p[0]) / l, tz = (q[1] - p[1]) / l; while (k <= s + l) { const u = (k - s) / l; f(p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u, tx, tz, p[2] + (q[2] - p[2]) * u, p[3]); k += pas; } s += l; }
}
/** Le même tracé, régulier et sans angle. */
const lisse = (pts, pas = 0.03) => { const Q = pts.filter((p, i) => !i || long(p, pts[i - 1]) > 0.004), c = new THREE.CatmullRomCurve3(Q.map(p => new THREE.Vector3(p[0], p[2], p[1])), false, 'centripetal'), n = Math.max(2, Math.ceil(c.getLength() / pas)); return c.getSpacedPoints(n).map(p => [p.x, p.z, p.y]); };
const mix = (a, b, t) => a + (b - a) * t, doux = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
const proche = (pts, x, z) => pts.reduce((m, p) => (Math.hypot(p[0] - x, p[1] - z) < Math.hypot(m[0] - x, m[1] - z) ? p : m));
const arc = (c, r, a0, a1, y) => { const n = Math.max(3, Math.ceil(Math.abs(a1 - a0) * r / 0.03)); return Array.from({ length: n + 1 }, (_, i) => { const a = mix(a0, a1, i / n); return [c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r, y]; }); };
const VERTS = [0x6aa548, 0x5b9440, 0x8fbf4a];
const arbre = (x, z, k, y) => { geo.cyl(0.006 * k, 0.009 * k, 0.05 * k, 5, 0x7a5236, { x, y, z }); geo.ball(0.042 * k, rng.pick(VERTS), { x, y: y + 0.082 * k, z, ry: rng() * 6 }, 1); };
const lampe = (x, z, nx, nz, y) => {
  geo.cyl(0.0025, 0.0035, 0.115, 5, SOMBRE, { x, y, z }); geo.seg([x, y + 0.113, z], [x + nx * 0.03, y + 0.118, z + nz * 0.03], 0.002, SOMBRE);
  lum.box(0.014, 0.004, 0.008, 0xffe2a8, { x: x + nx * 0.03, y: y + 0.112, z: z + nz * 0.03, ry: Math.atan2(-nz, nx) }); halos.push({ x: x + nx * 0.03, y: y + 0.008, z: z + nz * 0.03, r: 0.16, c: new THREE.Color(1, 0.72, 0.4), k: 0.5 });
};
const banc = (x, z, ry, y) => { geo.box(0.04, 0.004, 0.012, BOIS, { x, y: y + 0.009, z, ry }); geo.box(0.04, 0.012, 0.003, BOIS, { x: x - Math.sin(ry) * 0.007, y: y + 0.011, z: z - Math.cos(ry) * 0.007, ry }); geo.box(0.03, 0.009, 0.006, SOMBRE, { x, y, z, ry }); };
const massif = (x, z, y, r = 0.02) => { geo.cyl(r, r * 1.1, 0.006, 10, 0x5b9440, { x, y, z }); for (let i = 0; i < 6; i++) geo.ball(r * 0.27, [ROUGE, LIGNE, 0xe878b0, BLANC][i % 4], { x: x + Math.cos(i * 1.05) * r * 0.6, y: y + 0.009, z: z + Math.sin(i * 1.05) * r * 0.6 }); };
const rails = (pts, y, k = 0.45) => { for (const s of [-1, 1]) bande(pts, s * 0.03 * k - 0.004 * k - 0.0006, s * 0.03 * k + 0.004 * k + 0.0006, y, RAIL); };

const RONDS = [];
// ── Les cases : par quels côtés passent la route, le tram, le train
const lien = (a, b) => (a.i < b.i ? a.i + '-' + b.i : b.i + '-' + a.i), cote = (c, v) => c.n.indexOf(v), n6 = (k) => [Math.cos(k * SIX), Math.sin(k * SIX)];
const ROUTE = new Map(), ecartRoute = new Map(), ecartTrain = new Map(), avecTram = new Set();
const joindre = (l, tram, ferme) => l.forEach((c, i) => { const v = l[i + 1] || (ferme && l[0]); if (!v) return; for (const [a, b] of [[c, v], [v, c]]) (ROUTE.get(a) || ROUTE.set(a, new Set()).get(a)).add(cote(a, b)); if (tram) avecTram.add(lien(c, v)); });
joindre(BOUCLE, true, true); joindre(OUEST, true); joindre(NORD, true); joindre(PLAGE, false);
// la station de tram (un pôle de transports) : une branche de l'avenue entre dans le quartier, par son côté sur la boucle
const STATION = { q: at(-2, -2), c: BOUCLE.at(-1) }; STATION.k = cote(STATION.c, STATION.q); ROUTE.get(STATION.c).add(STATION.k); avecTram.add(lien(STATION.c, STATION.q));
// une arête partagée : l'avenue d'un côté, le train de l'autre, à droite du train
TRAIN.forEach((c, i) => { const v = TRAIN[(i + 1) % TRAIN.length], k = lien(c, v); if (!ROUTE.get(c)?.has(cote(c, v)) || !ROUTE.has(v)) return; const n = n6(cote(c, v)), d = [-n[1], n[0]]; ecartRoute.set(k, [d[0] * 0.17, d[1] * 0.17]); ecartTrain.set(k, [-d[0] * 0.26, -d[1] * 0.26]); });
e.rivers.ponts = new Set([...VOIES].filter(c => fleuve.has(c.i))); e.rivers.decorSale = true;
const estVoie = (v) => VOIES.has(v) || v === GARE, NUL = [0, 0];
const hBord = (c, k) => { const v = c.n[k]; return v && v.h >= 0 && (estVoie(v) || v.building) ? Math.max(c.h, v.h) : c.h; };
const hMilieu = (c) => (fleuve.has(c.i) ? c.h + PONT : c.h);
const pointBord = (c, k, E) => { const n = n6(k), d = E.get(lien(c, c.n[k])) || NUL; return [c.x + n[0] * R3 + d[0], c.z + n[1] * R3 + d[1]]; };
/** Le tracé dans la case c, du côté a au côté b (E : les écarts des arêtes) : une courbe d'équerre aux deux bords, en rampe d'une hauteur à l'autre. */
function traverse(c, a, b, E = ecartRoute, n = 26) { // (sur un rond-point : par son milieu)
  const A = pointBord(c, a, E), B = pointBord(c, b, E), u = n6(a), v = n6(b), l = ROUTE.get(c)?.size > 2 && E === ecartRoute && RONDS.some(r => r.c === c && r.tram) ? 0.84 : 0.46, P1 = [A[0] - u[0] * l, A[1] - u[1] * l], P2 = [B[0] - v[0] * l, B[1] - v[1] * l], ya = hBord(c, a), yb = hBord(c, b), ym = hMilieu(c);
  return Array.from({ length: n + 1 }, (_, i) => { const t = i / n, q = 1 - t, w = [q ** 3, 3 * q * q * t, 3 * q * t * t, t ** 3]; return [w[0] * A[0] + w[1] * P1[0] + w[2] * P2[0] + w[3] * B[0], w[0] * A[1] + w[1] * P1[1] + w[2] * P2[1] + w[3] * B[1], t < 0.5 ? mix(ya, ym, doux(t / 0.3)) : mix(yb, ym, doux(q / 0.3)), c.h]; });
}
/** Le bout d'une rue du bord k de la case dans le quartier voisin, jusqu'à la rue en anneau (fin : à combien du centre). */
const dansQuartier = (c, k, fin) => { const u = n6(k), y0 = hBord(c, k); return [fin, 0.8, 0.84].map(d => [c.x + u[0] * (R3 * 2 - d), c.z + u[1] * (R3 * 2 - d), y0 + 0.0125 * Math.min(1, (R3 - d) / 0.02 + 0.3), y0]); };
/** Du bord k au centre de la case (jusqu'au rayon r). */
const branche = (c, k, r, n = 14) => { const u = n6(k), ya = hBord(c, k), A = pointBord(c, k, ecartRoute); return Array.from({ length: n + 1 }, (_, i) => { const t = i / n, d = mix(R3, r, t), f = 1 - doux(t * 1.4), e = [A[0] - c.x - u[0] * R3, A[1] - c.z - u[1] * R3]; return [c.x + u[0] * d + e[0] * f, c.z + u[1] * d + e[1] * f, mix(ya, c.h, doux(t * 1.5)), c.h]; }); };

// ── La route : { pts, demi, tram, c } ; les ronds-points et les bouts à part
const ROUTES = [], tramEntre = (c, k) => avecTram.has(lien(c, c.n[k]));
for (const [c, S] of ROUTE) {
  const K = [...S], T = K.filter(k => tramEntre(c, k)), large = T.length ? DEMI : ETROIT;
  if (K.length === 1) { ROUTES.push({ pts: branche(c, K[0], T.length ? BOUT : BOUT * 0.6), demi: large, tram: !!T.length, c }); RONDS.push({ c, r: T.length ? BOUT : BOUT * 0.6, l: T.length ? VOIE * 1.7 : ETROIT * 1.4 }); }
  else if (T.length >= 3) { for (const k of K) ROUTES.push({ pts: [...(c === STATION.c && k === STATION.k ? dansQuartier(c, k, 0.752) : []), ...branche(c, k, ROND)], demi: DEMI, tram: true, c }); RONDS.push({ c, r: ROND, l: VOIE * 1.7, tram: true }); }
  else { const L = K.length === 2 ? K : T; ROUTES.push({ pts: traverse(c, L[0], L[1]), demi: large, tram: !!T.length, c }); for (const k of K) if (!L.includes(k)) ROUTES.push({ pts: null, k, demi: ETROIT, c }); }
}
/** Une rue du bord k de la case jusqu'à la route la plus proche, qu'elle rejoint d'équerre. dedans : elle continue dans le quartier voisin. */
function rejoindre(c, k, dedans) {
  const u = n6(k), y0 = hBord(c, k), L = ROUTES.filter(r => r.c === c && r.pts), rond = RONDS.find(r => r.c === c), A = [c.x + u[0] * R3, c.z + u[1] * R3]; let B = [c.x + u[0] * 0.56, c.z + u[1] * 0.56], q, r;
  if (rond) { const l = rond.r + rond.l / 2; q = [c.x + u[0] * l, c.z + u[1] * l, c.h]; r = 0; } else { let m = 9; for (const o of L) { const p = proche(o.pts, ...B); if (long(p, B) < m) { m = long(p, B); q = p; r = o.demi; } } }
  const l = long(q, B) || 1, F = [q[0] + (B[0] - q[0]) / l * (r + 0.004), q[1] + (B[1] - q[1]) / l * (r + 0.004), q[2]]; if (l < r + 0.05) B = [(A[0] + F[0]) / 2, (A[1] + F[1]) / 2];
  const pts = lisse([[...A, y0], [mix(A[0], B[0], 0.6), mix(A[1], B[1], 0.6), mix(y0, F[2], 0.5)], [mix(B[0], F[0], 0.3), mix(B[1], F[1], 0.3), F[2]], F], 0.03).map(p => [...p, c.h]);
  if (dedans) { const v = c.n[k], id = M.modeleDe(v.building) || '', fin = /^centre/.test(id) ? 0.77 : /residentiel_n|commerce_n|industrie_n|energie|dechets|port|divert/.test(id) || !id ? 0.79 : 0.728; pts.unshift(...dansQuartier(c, k, fin)); }
  return pts;
}
for (const r of ROUTES) if (!r.pts) r.pts = rejoindre(r.c, r.k);
// les rues des quartiers : deux au plus chacun, sans traverser le train quand on peut
const trainPts = TRAIN.flatMap((c, i) => { const a = cote(c, TRAIN.at(i - 1)), b = cote(c, TRAIN[(i + 1) % TRAIN.length]); return traverse(c, a, b, ecartTrain, 30).map(p => (c === GARE ? [p[0], p[1], c.h + 0.004, c.h] : p)); }).filter((p, i, l) => !i || long(p, l[i - 1]) > 0.002);
const croise = (pts) => { for (let i = 1; i < pts.length; i++) for (let j = 1; j < trainPts.length; j++) { const [a, b, c, d] = [pts[i - 1], pts[i], trainPts[j - 1], trainPts[j]]; if (Math.abs(a[0] - c[0]) > 0.2 || Math.abs(a[1] - c[1]) > 0.2) continue; const x = b[0] - a[0], z = b[1] - a[1], u = d[0] - c[0], w = d[1] - c[1], D = x * w - z * u; if (Math.abs(D) < 1e-9) continue; const s = ((c[0] - a[0]) * w - (c[1] - a[1]) * u) / D, t = ((c[0] - a[0]) * z - (c[1] - a[1]) * x) / D; if (s >= 0 && s < 1 && t >= 0 && t < 1) return { x: a[0] + x * s, z: a[1] + z * s, y: mix(a[2], b[2], s), r: [x / Math.hypot(x, z), z / Math.hypot(x, z)], v: [u / Math.hypot(u, w), w / Math.hypot(u, w)] }; } return null; };
for (const [r, k] of PLAN.quartiers) {
  const q = at(r, k); if (q === GARE || q === STATION.q) continue; const acces = q === O ? [0, 3, 2] : [0, 1, 2, 3, 4, 5]; // (le centre-ville : pas là où passe le fleuve)
  const l = acces.map(j => ({ c: q.n[j], k: (j + 3) % 6 })).filter(({ c }) => c && ROUTE.has(c) && !fleuve.has(c.i)).map(x => { const pts = rejoindre(x.c, x.k, true); return { ...x, pts, X: croise(pts) }; }).sort((a, b) => !!a.X - !!b.X);
  for (const x of l.slice(0, l[0]?.X ? 1 : 2)) if (!x.X || x === l[0]) ROUTES.push({ pts: x.pts, demi: RUE, c: x.c, rue: true });
}
{ const c = GARE.n[5], v = GARE.n[2]; for (const x of [c, v]) if (ROUTE.has(x) && !fleuve.has(x.i)) ROUTES.push({ pts: rejoindre(x, cote(x, GARE), true), demi: RUE, c: x, rue: true }); }

// ── Dessiner la route
for (const r of ROUTES) {
  const { pts, demi } = r, trot = r.rue ? 0.01 : TROT; r.bord = demi + trot;
  porter(pts, demi + trot, Y1); bande(pts, -demi - trot, demi + trot, Y1 + (r.rue ? 0.003 : 0.0035), TROTTOIR); bande(pts, -demi, demi, Y1 + (r.rue ? 0.0052 : 0.005), CHAUSSEE);
  if (r.tram) { bande(pts, -PLAT - BORD, PLAT + BORD, Y2 - 0.0005, TROTTOIR); bande(pts, -PLAT, PLAT, Y2, pts.some(p => p[2] - p[3] > 0.045) ? PAVE2 : HERBE); }
}
for (const o of RONDS) { // l'anneau, son trottoir, l'îlot planté
  const { c, r, l } = o, y = c.h, e0 = r + l / 2; geo.cyl(e0 + TROT, e0 + TROT, Y1 + 0.004, 32, TROTTOIR, { x: c.x, y, z: c.z }); geo.cyl(e0, e0, Y1 + 0.0056, 32, CHAUSSEE, { x: c.x, y, z: c.z });
  const i0 = r - l / 2; geo.cyl(i0, i0, Y2 - 0.0005, 28, TROTTOIR, { x: c.x, y, z: c.z }); geo.cyl(i0 - 0.008, i0 - 0.008, Y2, 28, HERBE, { x: c.x, y, z: c.z });
}
// le tram quitte l'avenue par la rue pavée entre deux quartiers, jusqu'à une petite place au bord du fleuve
const COEUR = (() => {
  const c = BOUCLE[10], x = c.x, z = c.z, q = at(0, 2), b = at(1, 3), R = 0.17, zq = z + 1, hq = q.h + 0.0096, av = traverse(c, 0, 3).filter(p => p[0] > x + R + 0.01);
  const h = (Z) => (Z < zq ? mix(c.h, hq, doux((Z - z - 0.5) / 0.46)) : mix(hq, b.h + 0.004, doux((Z - zq - 1) / 0.2)));
  const pts = [...av, ...arc([x + R, z + R], R, -Math.PI / 2, -Math.PI, c.h), ...Array.from({ length: 71 }, (_, i) => { const Z = z + R + 0.03 * (i + 1); return [x, Z, h(Z)]; })].map(p => [p[0], p[1], p[2], Math.min(p[2], (g.at(p[0], p[1]) || c).h)]);
  const sortie = pts.filter(p => p[1] > z + DEMI - 0.004 && p[1] < zq + 0.02), place = pts.filter(p => p[1] > zq + 0.98);
  porter(sortie, PLAT + 0.045, Y1); bande(sortie, -PLAT - 0.045, PLAT + 0.045, Y1 + 0.0042, PAVE); bande(sortie, -PLAT - 0.004, PLAT + 0.004, Y1 + 0.0049, PAVE2);
  bande(pts.filter(p => p[1] > z + PLAT && p[1] < z + DEMI + 0.02), -PLAT, PLAT, Y1 + 0.0056, PAVE2);
  const f = pts.at(-1); geo.cyl(0.24, 0.25, 0.021, 30, TROTTOIR, { x, y: b.h, z: f[1] }); geo.cyl(0.228, 0.228, 0.0216, 30, PAVE, { x, y: b.h, z: f[1] }); porter(place, PLAT + 0.045, Y1); bande(place, -PLAT - 0.045, PLAT + 0.045, Y1 + 0.0042, PAVE);
  return { c, pts, f, h: b.h };
})();
// dans la station : de son quai à la rue en anneau, qu'il suit sur une seule voie, puis vers l'avenue, où la voie se dédouble
STATION.pts = (() => {
  const { q, c, k } = STATION, P = M.parRue(q, null, c), m = P.length - 1, y = q.h + 0.0125, L = [P[0]];
  for (let i = 1; i < m; i++) { const [a, b, d] = [P[i - 1], P[i], P[i + 1]], la = long(a, b), ld = long(b, d); if (Math.min(la, ld) < 0.03) continue; const r = Math.min(0.1, la * 0.49, ld * 0.49), A = [b[0] + (a[0] - b[0]) * r / la, b[1] + (a[1] - b[1]) * r / la], B = [b[0] + (d[0] - b[0]) * r / ld, b[1] + (d[1] - b[1]) * r / ld]; for (let j = 0; j <= 6; j++) { const t = j / 6, w = [(1 - t) ** 2, 2 * t * (1 - t), t * t]; L.push([0, 1].map(e => w[0] * A[e] + w[1] * b[e] + w[2] * B[e])); } }
  const E = pointBord(c, k, ecartRoute); L.push(E); const l = lisse(L.map(p => [...p, y]), 0.02), n = l.length - 1; return l.map((p, i) => { const d = long(p, E); return [p[0], p[1], mix(q.h, y, doux((d - 0.02) / 0.06)), q.h, doux((0.3 - (n - i) * 0.02) / 0.2)]; });
})();
// le tram : ses voies dans chaque case, au travers des ronds-points
const TRAMS = { boucle: { cases: BOUCLE, ferme: true }, ouest: { cases: [...OUEST, BOUCLE.at(-1), BOUCLE.at(-2), BOUCLE.at(-3)] }, nord: { cases: [...NORD, COEUR.c], fin: COEUR.pts }, station: { cases: [STATION.q, STATION.c, ...BOUCLE.slice(0, 4)] } };
const vuTram = new Set(), axeCase = (l, i, ferme) => {
  if (l === TRAMS.nord.cases && i === l.length - 1) return TRAMS.nord.fin; if (l[i] === STATION.q) return STATION.pts;
  const c = l[i], a = l[i - 1] || (ferme && l.at(-1)), b = l[i + 1] || (ferme && l[0]), seul = a || b, bout = ROUTE.get(c).size === 1;
  if (a && b) return traverse(c, cote(c, a), cote(c, b)); const k = cote(c, seul), pts = bout ? branche(c, k, 0.02) : traverse(c, k, [...ROUTE.get(c)].find(j => j !== k && tramEntre(c, j))).slice(0, 16); return a ? pts : [...pts].reverse(); // (un terminus)
};
for (const T of Object.values(TRAMS)) {
  T.axe = T.cases.flatMap((c, i) => axeCase(T.cases, i, T.ferme)).filter((p, i, l) => !i || long(p, l[i - 1]) > 0.004);
  T.cases.forEach((c, i) => { const a = T.cases[i - 1] || (T.ferme && T.cases.at(-1)), b = T.cases[i + 1] || (T.ferme && T.cases[0]), k = c.i + ':' + [a?.i ?? '', b?.i ?? ''].sort(); if (vuTram.has(k)) return; vuTram.add(k);
    const pts = axeCase(T.cases, i, T.ferme), rond = RONDS.find(r => r.c === c); if (rond?.tram) { const d = pts.filter(p => Math.hypot(p[0] - c.x, p[1] - c.z) < ROND + VOIE); bande(d, -PLAT, PLAT, Y2 + 0.0006, PAVE2); }
    if (c === STATION.q) { const d = pts.filter(p => long(p, pts.at(-1)) < 0.13); bande(d, -PLAT, PLAT, Y2 + 0.0006, PAVE2); }
    const vus = c === STATION.q ? pts.filter(p => Math.abs(p[0] - c.x) > 0.64 || Math.abs(p[1] - c.z) > 0.1) : pts; // (dans la station : les voies du modèle)
    for (const o of [-TRAM, TRAM]) rails(decale(vus, o), Y2 + 0.0022); });
}

const etapes = { route: geo.pos.length / 3 }; // (la maquette se dessine dans l'ordre : film.js la montre peu à peu)
// ── Le train : ballast, traverses, rails ; les ponts à arches d'acier
{ const L = [...trainPts, trainPts[0]], hors = L.map(p => Math.hypot(p[0] - GARE.x, p[1] - GARE.z) > 0.6); let seg = []; const segs = []; L.forEach((p, i) => { if (hors[i]) seg.push(p); else if (seg.length) { segs.push(seg); seg = []; } }); if (seg.length) segs.push(seg);
  for (const s of segs) {
    porter(s, 0.08, 0.012); bande(s, -0.08, 0.08, 0.012, 0x7e746a); bande(s, -0.055, 0.055, YT - 0.004, 0x9a8f84);
    for (const q of [-1, 1]) { const a = decale(s, q * 0.055), b = decale(s, q * 0.075); for (let i = 1; i < a.length; i++) { const A = [a[i - 1][0], a[i - 1][2] + YT - 0.004, a[i - 1][1]], B = [b[i - 1][0], b[i - 1][2] + 0.012, b[i - 1][1]], C = [b[i][0], b[i][2] + 0.012, b[i][1]], D = [a[i][0], a[i][2] + YT - 0.004, a[i][1]]; if (q > 0) quad(A, B, C, D, 0x8c8176); else quad(A, D, C, B, 0x8c8176); } }
    semer(s, 0.045, (x, z, tx, tz, y) => geo.box(0.012, 0.004, 0.092, 0x6a4a36, { x, y: y + YT - 0.004, z, ry: Math.atan2(-tz, tx) }));
    for (const q of [-1, 1]) bande(s, q * 0.03 - 0.0045, q * 0.03 + 0.0045, YT + 0.003, RAIL);
  }
  for (const c of TRAIN) if (fleuve.has(c.i)) { const d = trainPts.filter(p => Math.hypot(p[0] - c.x, p[1] - c.z) < 0.5 && p[2] - p[3] > 0.05), n = d.length - 1; for (const s of [-1, 1]) { const b = decale(d, s * 0.088), H = (i) => 0.02 + Math.sin(Math.PI * i / n) * 0.13; for (let i = 1; i <= n; i++) { geo.seg([b[i - 1][0], b[i - 1][2] + H(i - 1), b[i - 1][1]], [b[i][0], b[i][2] + H(i), b[i][1]], 0.006, 0x4a7a9a); if (i % 2 === 0 && i < n) geo.seg([b[i][0], b[i][2], b[i][1]], [b[i][0], b[i][2] + H(i), b[i][1]], 0.0025, 0x4a7a9a); } } }
}

// ── Les passages à niveau
const NIVEAUX = [], mat = e.buildings.bodyMat, pieces = new THREE.Group(); e.scene.add(pieces);
for (const o of ROUTES) {
  const X = croise(o.pts); if (!X) continue; const [rx, rz] = X.r, [vx, vz] = X.v, sin = Math.abs(rx * vz - rz * vx), cos = Math.abs(rx * vx + rz * vz), d = 0.085 / sin + o.demi * cos / sin + 0.012, y = X.y;
  // le plancher : la chaussée au niveau des rails, un peu plus loin que le ballast
  const u = d * 0.96, haut = [[-u - 0.09, 0.0135], [-u, 0.0282], [u, 0.0282], [u + 0.09, 0.0135]].map(([s, h]) => [X.x + rx * s, X.z + rz * s, y + h, y]); bande(haut, -o.demi, o.demi, 0.0012, 0x6d6862);
  if (o.tram) for (const q of [-TRAM, TRAM]) rails(decale(haut, q), 0.0026);
  for (const q of [-1, 1]) bande([[X.x - vx * o.demi / sin, X.z - vz * o.demi / sin, y], [X.x + vx * o.demi / sin, X.z + vz * o.demi / sin, y]], q * 0.03 - 0.0045, q * 0.03 + 0.0045, 0.0302, RAIL);
  const N = { x: X.x, z: X.z, d, bras: [], feux: [], ferme: 0 }, t = [-rz, rx], larg = o.demi + 0.016;
  for (const s of [-1, 1]) { // une barrière de chaque côté, à droite de qui arrive
    const bx = X.x + rx * s * d + t[0] * s * larg, bz = X.z + rz * s * d + t[1] * s * larg, dir = [-t[0] * s, -t[1] * s], ry = Math.atan2(rx * s, rz * s);
    geo.box(0.014, 0.03, 0.014, 0xd8d6d0, { x: bx, y: y + 0.012, z: bz }); geo.cyl(0.003, 0.003, 0.085, 6, 0xd8d6d0, { x: bx, y: y + 0.012, z: bz }); geo.box(0.03, 0.018, 0.004, SOMBRE, { x: bx, y: y + 0.075, z: bz, ry });
    for (const q of [-1, 1]) geo.box(0.04, 0.006, 0.003, q > 0 ? BLANC : ROUGE, { x: bx, y: y + 0.099, z: bz, ry, rz: q * 0.6 });
    const b = new Geo(), n = Math.max(4, Math.round((o.tram ? larg * 2 : larg * 1.3) / 0.0185)); for (let i = 0; i < n; i++) b.box(0.0175, 0.006, 0.005, i % 2 ? BLANC : ROUGE, { x: 0.012 + i * 0.0175, y: -0.003 }); b.box(0.022, 0.012, 0.009, SOMBRE, { x: -0.012, y: -0.006 });
    const m = new THREE.Mesh(b.build(), mat); m.castShadow = true; m.position.set(bx, y + 0.038, bz); m.rotation.y = Math.atan2(-dir[1], dir[0]); pieces.add(m); N.bras.push(m);
    for (const q of [-1, 1]) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.0055, 10, 8), new THREE.MeshBasicMaterial({ color: 0x551a16, toneMapped: false })); f.position.set(bx + rx * s * 0.004 + t[0] * q * 0.008, y + 0.084, bz + rz * s * 0.004 + t[1] * q * 0.008); pieces.add(f); N.feux.push([f, q]); }
  }
  o.croisement = N; NIVEAUX.push(N);
}

etapes.train = geo.pos.length / 3;
// ── Ce qui est pris : [x, z, demi-largeur] de chaque voie, pour poser arbres, bancs et maisons à côté
const PRIS = [...ROUTES.flatMap(r => r.pts.map(p => [p[0], p[1], r.bord])), ...trainPts.map(p => [p[0], p[1], 0.085]), ...RONDS.map(({ c, r, l }) => [c.x, c.z, r + l / 2 + TROT]), ...NIVEAUX.map(N => [N.x, N.z, N.d + 0.03]), ...COEUR.pts.map(p => [p[0], p[1], PLAT + 0.05]), [COEUR.f[0], COEUR.f[1], 0.25]];
const grille = new Map(), cle = (x, z) => Math.floor(x) + ',' + Math.floor(z); for (const p of PRIS) (grille.get(cle(p[0], p[1])) || grille.set(cle(p[0], p[1]), []).get(cle(p[0], p[1]))).push(p);
const prendre = (x, z, r) => { const p = [x, z, r]; (grille.get(cle(x, z)) || grille.set(cle(x, z), []).get(cle(x, z))).push(p); };
const libre = (x, z, m) => { for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (const p of grille.get(Math.floor(x + i) + ',' + Math.floor(z + j)) || []) if (Math.hypot(p[0] - x, p[1] - z) < p[2] + m) return false; return true; };
// les caténaires : au bord de la voie du train, au milieu de celles des trams ; ni sur une route, ni sur un passage à niveau, ni sous la gare, ni dans les arches du pont
{ const v = [], poses = [], loinRoutes = (x, z, m, tram) => ROUTES.every(q => (tram && q.tram) || q.pts.every(p => Math.hypot(p[0] - x, p[1] - z) > q.demi + m)) && NIVEAUX.every(N => Math.hypot(N.x - x, N.z - z) > N.d + 0.02) && RONDS.every(({ c, r, l }) => Math.abs(Math.hypot(c.x - x, c.z - z) - r) > l / 2 + m);
  const poser = (pts, dy, k, f, place) => { const s = [0]; for (let i = 1; i < pts.length; i++) s.push(s[i - 1] + long(pts[i - 1], pts[i])); const L = s.at(-1);
    const lieu = (d) => { let i = 1; while (i < s.length - 1 && s[i] < d) i++; const a = pts[i - 1], b = pts[i], l = s[i] - s[i - 1] || 1, u = Math.max(0, Math.min(1, (d - s[i - 1]) / l)); return { d, p: { x: mix(a[0], b[0], u), y: mix(a[2], b[2], u) + dy, z: mix(a[1], b[1], u) }, nx: -(b[1] - a[1]) / l, nz: (b[0] - a[0]) / l, f, haut: a[2] - a[3] }; };
    const c = catenaire(geo, { L, lieu, poteau: place, k, deux: f > 0, centre: f > 0 }); for (const o of c.P) { prendre(o.x, o.z, 0.02); poses.push(o); } for (const q of c.v) v.push(q); };
  poser([...trainPts, trainPts[0]], 0.024, 1, 0, (o) => { if (o.haut > 0.05 || Math.hypot(o.p.x - GARE.x, o.p.z - GARE.z) < 0.95) return null; for (const s of [1, -1]) { const x = o.p.x + o.nx * s * 0.085, z = o.p.z + o.nz * s * 0.085; if (loinRoutes(x, z, 0.03)) return { ...o, x, z, sol: o.p.y - 0.024 - o.haut }; } return null; });
  for (const T of Object.values(TRAMS)) poser(T.ferme ? [...T.axe, T.axe[0]] : T.axe, 0.0205, 0.62, TRAM, (o) => (loinRoutes(o.p.x, o.p.z, 0.012, true) && poses.every(q => Math.hypot(q.x - o.p.x, q.z - o.p.z) > 0.3) ? { ...o, x: o.p.x, z: o.p.z, sol: o.p.y - 0.0205 } : null));
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); const o = new THREE.LineSegments(g, FILS); o.frustumCulled = false; pieces.add(o);
}
const sol = (x, z) => { const c = g.at(x, z); return c && VOIES.has(c) && !fleuve.has(c.i) ? c.h : null; };

// la promenade, entre l'avenue et le train d'une même case
for (const r of ROUTES) if (r.tram && TRAIN.includes(r.c) && r.pts.length > 20) for (const s of [-1, 1]) {
  const l = decale(r.pts, s * 0.262).filter(p => { const q = proche(trainPts, p[0], p[1]); return long(p, q) > 0.155 && long(p, q) < 0.2 && libre(p[0], p[1], -0.02); }); if (l.length < 6) continue;
  bande(l, -0.076, 0.076, 0.0135, 0x86b54e); bande(l, -0.02, 0.02, 0.0145, PAVE);
  semer(l, 0.2, (x, z, tx, tz, y) => { const N = [-tz, tx]; for (const [o, f] of [[0.05, 0], [-0.05, 1]]) { const a = x + N[0] * o + tx * f * 0.1, b = z + N[1] * o + tz * f * 0.1; if (!libre(a, b, 0.02)) continue; if (f) massif(a, b, y + 0.0135); else arbre(a, b, 0.62 + rng() * 0.12, y + 0.0135); } });
  semer(l, 0.4, (x, z, tx, tz, y) => { if (libre(x, z, 0.03)) banc(x - tz * 0.03, z + tx * 0.03, Math.atan2(tz, -tx) + Math.PI, y + 0.0145); }, 0.25);
  for (const p of l) prendre(p[0], p[1], 0.076);
}
// le long des avenues : lampadaires sur le trottoir, arbres derrière ; tirets et bordures
const ARRETS = [];
for (const r of ROUTES) {
  if (r.rue) { semer(r.pts, 0.06, (x, z, tx, tz, y) => { if (NIVEAUX.every(N => Math.hypot(N.x - x, N.z - z) > N.d + 0.02)) bande([[x - tx * 0.013, z - tz * 0.013, y], [x + tx * 0.013, z + tz * 0.013, y]], -0.002, 0.002, Y1 + 0.0062, LIGNE); }, 0.05); continue; }
  const pont = (x, z) => { const p = proche(r.pts, x, z); return p[2] - p[3] > 0.004; };
  if (r.tram) for (const s of [-1, 1]) semer(r.pts, 0.075, (x, z, tx, tz, y) => { const o = s * (DEMI - 0.0045); if (ROUTES.every(q => q === r || !q.rue || q.c !== r.c || q.pts.every(p => Math.hypot(p[0] - x + tz * o, p[1] - z - tx * o) > 0.05))) bande([[x - tx * 0.016, z - tz * 0.016, y], [x + tx * 0.016, z + tz * 0.016, y]], o - 0.0012, o + 0.0012, Y1 + 0.006, BLANC); });
  else semer(r.pts, 0.075, (x, z, tx, tz, y) => bande([[x - tx * 0.016, z - tz * 0.016, y], [x + tx * 0.016, z + tz * 0.016, y]], -0.002, 0.002, Y1 + 0.006, LIGNE));
  for (const s of [-1, 1]) {
    const loinRues = (x, z) => ROUTES.every(q => q === r || q.pts.every(p => Math.hypot(p[0] - x, p[1] - z) > q.demi + 0.03)) && NIVEAUX.every(N => Math.hypot(N.x - x, N.z - z) > N.d + 0.05);
    semer(r.pts, 0.4, (x, z, tx, tz, y) => { const o = s * (r.demi + TROT * 0.75), a = x - tz * o, b = z + tx * o; if (loinRues(a, b)) lampe(a, b, tz * s, -tx * s, y + Y1 + 0.0035); }, s > 0 ? 0.1 : 0.3);
    semer(r.pts, 0.2, (x, z, tx, tz) => { const o = s * (r.bord + 0.034), a = x - tz * o, b = z + tx * o, h = sol(a, b); if (h != null && !pont(x, z) && libre(a, b, 0.024)) { arbre(a, b, 0.7 + rng() * 0.12, h); prendre(a, b, 0.03); } }, 0.1);
  }
}
// les stations de tram, là où rien ne croise
function station(x, z, tx, tz, y) {
  for (const s of [-1, 1]) {
    const nx = -tz * s, nz = tx * s, ry = Math.atan2(-tz, tx), w = PLAT + 0.003, px = x + nx * w, pz = z + nz * w, h = y + Y2 - 0.002; geo.box(0.3, 0.008, 0.018, 0xf2ede2, { x: px, y: h, z: pz, ry }); geo.box(0.3, 0.0085, 0.003, LIGNE, { x: px - nx * 0.0075, y: h, z: pz - nz * 0.0075, ry });
    for (const u of [-0.05, 0.05]) geo.box(0.003, 0.045, 0.003, SOMBRE, { x: px + tx * u + nx * 0.006, y: h + 0.008, z: pz + tz * u + nz * 0.006, ry });
    geo.box(0.12, 0.004, 0.02, 0x2f8fd0, { x: px, y: h + 0.052, z: pz, ry }); lum.box(0.1, 0.002, 0.004, 0xffe2a8, { x: px, y: h + 0.05, z: pz, ry }); geo.box(0.06, 0.004, 0.008, BOIS, { x: px + nx * 0.003, y: h + 0.017, z: pz + nz * 0.003, ry }); halos.push({ x: px, y: h + 0.01, z: pz, r: 0.18, c: new THREE.Color(1, 0.8, 0.5), k: 0.5 });
    for (const dx of [-0.19, 0.19]) for (let i = 1; i <= 4; i++) { const o = s * (PLAT + BORD + i * 0.0095 - 0.003); bande([[x + tx * dx - tx * 0.014 - tz * o, z + tz * dx - tz * 0.014 + tx * o, y], [x + tx * dx + tx * 0.014 - tz * o, z + tz * dx + tz * 0.014 + tx * o, y]], -0.0028, 0.0028, Y1 + 0.0066, BLANC); }
  }
  ARRETS.push([x, z]);
}
{ const { f, h } = COEUR; ARRETS.push([f[0], f[1] - 0.05]); for (let i = 0; i < 7; i++) { const a = Math.PI * i / 6, x = f[0] + Math.cos(a) * 0.19, z = f[1] + Math.sin(a) * 0.19; if (i % 2) arbre(x, z, 0.8, h + 0.021); else banc(x, z, Math.atan2(-Math.cos(a), -Math.sin(a)), h + 0.0216); } lampe(f[0] + 0.12, f[1] - 0.12, -1, 0, h + 0.021); lampe(f[0] - 0.12, f[1] - 0.12, 1, 0, h + 0.021); } // la place au bord du fleuve
for (const c of [BOUCLE[1], BOUCLE[3], NORD[1], OUEST[0], BOUCLE[8]]) {
  const r = ROUTES.find(q => q.c === c && q.tram), l = r.pts; let m = null; for (let i = 5; i < l.length - 5; i++) { const d = Math.min(...ROUTES.filter(q => q !== r).flatMap(q => q.pts.map(p => long(p, l[i]) - q.demi)), ...NIVEAUX.map(N => Math.hypot(N.x - l[i][0], N.z - l[i][1]) - N.d)), note = Math.min(d, 0.3) - Math.abs(l[i][2] - l[i][3]) * 9; if (!m || note > m.note) m = { note, i }; }
  if (m && m.note > 0.12) { const p = l[m.i], a = l[m.i - 1], b = l[m.i + 1], d = long(a, b); station(p[0], p[1], (b[0] - a[0]) / d, (b[1] - a[1]) / d, p[2]); }
}
// les ronds-points : un grand massif, des arbres hors des voies du tram
for (const { c, r, l, tram } of RONDS) for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283, d = r - l / 2 - 0.045, x = c.x + Math.cos(a) * d, z = c.z + Math.sin(a) * d, loin = Object.values(TRAMS).every(T => T.axe.every(p => Math.hypot(p[0] - x, p[1] - z) > PLAT + 0.03)); if (d > 0 && (loin || !tram && d < 0.1 && i % 3 === 0)) (i % 2 ? massif : (x, z, y) => arbre(x, z, 0.8, y))(x, z, c.h + Y2); }

// ── La rue pavée entre deux quartiers qui se touchent, et les places à leurs angles
function ruePavee(c, k, tram) {
  const n = n6(k), t = [-n[1], n[0]], mx = c.x + n[0] * R3, mz = c.z + n[1] * R3, h = Math.max(c.h, c.n[k].h), l = 0.47, y = 0.0275, pts = [-1, -0.5, 0, 0.5, 1].map(u => [mx + t[0] * l * u, mz + t[1] * l * u, h, Math.min(c.h, c.n[k].h)]);
  porter(pts, 0.122, y, false); bande(pts, -0.122, 0.122, y, TROTTOIR); bande(pts, -0.114, 0.114, y + 0.0006, PAVE); bande(pts, -0.05, 0.05, y + 0.0012, tram ? PAVE2 : 0xcfc3ad);
  semer(pts, 0.047, (x, z) => bande([[x, z, h], [x + t[0] * 0.003, z + t[1] * 0.003, h]], -0.114, 0.114, y + 0.0016, PAVE2), 0.02);
  bande([[mx - n[0] * 0.13, mz - n[1] * 0.13, h], [mx + n[0] * 0.13, mz + n[1] * 0.13, h]], -RUE, RUE, y + 0.0019, CHAUSSEE);
  for (const s of [-1, 1]) for (let i = -2; i <= 2; i++) bande([0.085, 0.107].map(d => [mx + n[0] * s * d + t[0] * i * 0.0105, mz + n[1] * s * d + t[1] * i * 0.0105, h]), -0.003, 0.003, y + 0.0024, BLANC);
  for (const s of [-1, 1]) {
    for (const u of [-0.4, -0.26, -0.12, 0.12, 0.26, 0.4]) { const x = mx + t[0] * u + n[0] * s * 0.088, z = mz + t[1] * u + n[1] * s * 0.088; geo.box(0.03, 0.002, 0.03, 0x6f9a48, { x, y: h + y + 0.0006, z, ry: -k * SIX }); arbre(x, z, 0.8, h + y + 0.002); }
    for (const u of [-0.33, 0.19]) banc(mx + t[0] * u + n[0] * s * 0.092, mz + t[1] * u + n[1] * s * 0.092, Math.atan2(-n[0] * s, -n[1] * s), h + y); for (const u of [-0.19, 0.33]) lampe(mx + t[0] * u + n[0] * s * 0.074, mz + t[1] * u + n[1] * s * 0.074, -n[0] * s, -n[1] * s, h + y);
  }
  if (!tram) for (const u of [-0.3, 0.3]) { const x = mx + t[0] * u, z = mz + t[1] * u; geo.cyl(0.03, 0.032, 0.008, 12, TROTTOIR, { x, y: h + y, z }); massif(x, z, h + y + 0.004, 0.024); }
}
const places = new Map(), pave = (v) => v?.building && v !== GARE && v !== O;
for (const [r, q] of PLAN.quartiers) { const c = at(r, q); for (let k = 0; k < 3; k++) { const v = c.n[k]; if (!pave(c) || !pave(v) || Math.abs(c.h - v.h) > 0.05 || c.mer || v.mer) continue; ruePavee(c, k, c === at(0, 2) && v === at(0, 4)); for (const j of [k, k + 1]) { const a = (j * 60 - 30) * Math.PI / 180, p = [c.x + Math.cos(a), c.z + Math.sin(a), Math.max(c.h, v.h)]; places.set([p[0], p[1]].map(u => Math.round(u * 50)).join(), p); } } }
for (const [x, z, h] of places.values()) if (libre(x, z, 0.12)) { geo.cyl(0.145, 0.145, 0.0274, 6, TROTTOIR, { x, y: h, z }); geo.cyl(0.135, 0.135, 0.028, 6, PAVE, { x, y: h, z }); geo.cyl(0.045, 0.048, 0.034, 14, TROTTOIR, { x, y: h, z }); geo.cyl(0.04, 0.04, 0.0355, 14, 0x6f9a48, { x, y: h, z }); arbre(x, z, 1.2, h + 0.035); prendre(x, z, 0.15); }

// ── La place qui reste : des arbres et des petites maisons
{ const TOITS = [0xc4553f, 0xb34a3a, 0x5a6472, 0x8a5a3c], MURS = [0xf4ead8, 0xefe0c4, 0xe8e4da], berge = (x, z) => [...(e.rivers.points().values())].every(l => l.every(p => Math.hypot(p[0] - x, p[1] - z) > 0.36));
  for (const c of VOIES) for (let i = 0, n = 0; i < 300; i++) {
    const x = c.x + (rng() - 0.5) * 1.7, z = c.z + (rng() - 0.5) * 1.95, maison = n < 6 && i < 90 && !fleuve.has(c.i) && c.biome !== 'beach', r = maison ? 0.068 : 0.035;
    if (![0, 1, 2, 3, 4, 5].every(k => (x - c.x) * n6(k)[0] + (z - c.z) * n6(k)[1] < R3 - r - 0.02) || !libre(x, z, r + 0.012) || (fleuve.has(c.i) && !berge(x, z))) continue; prendre(x, z, r);
    if (!maison) { arbre(x, z, 0.62 + rng() * 0.4, c.h); continue; } n++;
    const w = 0.066, d = 0.05, h = 0.034 + rng() * 0.01, y = c.h; geo.box(0.115, 0.003, 0.1, 0x8fc05a, { x, y, z }); geo.box(w, h, d, rng.pick(MURS), { x, y: y + 0.002, z }); geo.roof(w + 0.01, d + 0.012, 0.026, rng.pick(TOITS), { x, y: y + h + 0.002, z });
    lum.box(w * 0.55, 0.009, d + 0.003, 0xfff0c0, { x, y: y + h * 0.45, z }); geo.box(0.012, 0.0035, 0.03, PAVE, { x, y, z: z + 0.04 }); geo.box(0.115, 0.012, 0.006, 0x4f7a32, { x, y, z: z - 0.048 }); arbre(x + 0.045, z - 0.02, 0.55, y);
  }
}
const poser = (G, m, ombre) => { const o = new THREE.Mesh(G.build(), m); o.castShadow = ombre; o.receiveShadow = true; o.frustumCulled = false; e.scene.add(o); return o; };
etapes.fin = geo.pos.length / 3; const dessin = poser(geo, e.roads.decorMat, true), lueurs = poser(lum, e.buildings.winMat, false); e.lights.setExtra(halos);

// ── Ce qui roule : des boucles fermées [x, z, y] suivies à distance constante
const suivi = (pts) => { const P = [...pts, pts[0]], s = [0]; for (let i = 1; i < P.length; i++) s.push(s[i - 1] + long(P[i - 1], P[i])); return { pts: P, s, L: s.at(-1) }; };
const point = (T, d) => { const { pts, s, L } = T; d = ((d % L) + L) % L; let a = 0, b = s.length - 1; while (b - a > 1) { const m = (a + b) >> 1; if (s[m] <= d) a = m; else b = m; } const p = pts[a], q = pts[b], u = (d - s[a]) / (s[b] - s[a] || 1); return [mix(p[0], q[0], u), mix(p[2], q[2], u), mix(p[1], q[1], u), Math.atan2(q[0] - p[0], q[1] - p[1]), Math.atan2(q[2] - p[2], long(p, q) || 1)]; };
const abscisse = (T, x, z) => { let m = null, d = 9; T.pts.forEach((p, i) => { const q = Math.hypot(p[0] - x, p[1] - z); if (q < d) { d = q; m = T.s[i]; } }); return [m, d]; };
// les trams : l'aller et le retour de chaque ligne, à droite ; la boucle dans les deux sens
const demiTour = (pts, o, rebrousse) => { const n = pts.length, A = decale(pts, o), B = decale([...pts].reverse(), o), tour = (p, q, c) => { const a0 = Math.atan2(p[1] - c[1], p[0] - c[0]), a1 = Math.atan2(q[1] - c[1], q[0] - c[0]); return arc(c, o, a0, a0 - ((a0 - a1 + 12.566) % 6.283), c[2]).slice(1, -1); }; return rebrousse ? [...B, ...tour(B[n - 1], A[0], pts[0]), ...A] : [...A, ...tour(A[n - 1], B[0], pts[n - 1]), ...B, ...tour(B[n - 1], A[0], pts[0])]; }; // (rebrousse : au bout de pts, il repart en marche arrière ; le tracé commence là)
const V = e.vehicles, rame = (n, genre) => { const t = V.addTrain({ curve: new THREE.CatmullRomCurve3([new THREE.Vector3(0, -9, 0), new THREE.Vector3(1, -9, 0)]) }, n, genre); t.speed = 0; t.wait = 1e9; t.fumee = false; return t; };
const LIGNES = [suivi(decale(TRAMS.boucle.axe, TRAM)), suivi(decale([...TRAMS.boucle.axe].reverse(), TRAM)), suivi(demiTour(TRAMS.ouest.axe, TRAM)), suivi(demiTour(TRAMS.nord.axe, TRAM)), suivi(demiTour([...TRAMS.station.axe].reverse(), TRAM, true))];
const attentes = (T, demi, longueur) => NIVEAUX.map(N => ({ N, s: abscisse(T, N.x, N.z) })).filter(({ s }) => s[1] < demi).flatMap(({ N }) => { const l = []; T.pts.forEach((p, i) => { const a = Math.hypot(p[0] - N.x, p[1] - N.z), q = T.pts[i + 1]; if (q && a >= N.d + 0.03 && Math.hypot(q[0] - N.x, q[1] - N.z) < N.d + 0.03) l.push([T.s[i] - longueur, N]); }); return l; });
const trams = [[0, 0.1], [0, 0.6], [1, 0.3], [1, 0.8], [2, 0.2], [3, 0.1], [4, 0.02]].map(([i, u]) => { const T = LIGNES[i]; return { rebrousse: i === 4, T, d: T.L * u, v: 0, r: rame(2, 'tram'), attente: 0, feux: attentes(T, 0.12, 0.02), stops: ARRETS.flatMap(([x, z]) => { const l = []; let der = -9; T.pts.forEach((p, k) => { if (Math.hypot(p[0] - x, p[1] - z) < 0.034 && T.s[k] - der > 0.5) { der = T.s[k]; l.push(T.s[k] + 0.12); } }); return l; }).concat(i === 4 ? [T.L - 0.004] : []) }; });
// le train, en boucle ; il s'arrête à la gare
const VT = suivi(trainPts), sGare = abscisse(VT, GARE.x, GARE.z)[0] + 0.5, trains = [0.35, 0.85].map((u, i) => ({ T: VT, d: VT.L * u, v: 0, r: rame(5, i ? 'fret' : 'voyageurs'), attente: 0, stops: i ? [] : [sGare], feux: [] }));
// les voitures : la voie de droite de chaque case, et les ronds-points dans le bon sens
const D = PLAT + BORD + VOIE / 2, DN = ETROIT / 2;
function trajet(l, ferme) { // l : des cases qui se suivent (fermées en boucle)
  const out = [];
  l.forEach((c, i) => {
    const a = l[i - 1] || (ferme && l.at(-1)), b = l[i + 1] || (ferme && l[0]), ka = cote(c, a), kb = cote(c, b), rond = RONDS.find(r => r.c === c), o = (k) => (tramEntre(c, k) ? D : DN);
    if (rond) { const { r } = rond, da = Math.asin(Math.min(0.9, o(ka) / r)), db = Math.asin(Math.min(0.9, o(kb) / r)), a0 = ka * SIX - da, a1 = kb * SIX + db; let t = (a0 - a1) % 6.2832; if (t <= 0.05) t += 6.2832; out.push(...decale(branche(c, ka, r + 0.05), o(ka)), ...arc([c.x, c.z], r, a0, a0 - t, c.h).slice(1, -1), ...decale([...branche(c, kb, r + 0.05)].reverse(), o(kb))); }
    else { const sec = ROUTES.find(r => r.c === c && r.k != null && (r.k === ka || r.k === kb)); if (!sec) { out.push(...decale(traverse(c, ka, kb), o(ka))); return; }
      // un croisement en T : la petite route, puis la file de droite de l'avenue
      const S = [...ROUTE.get(c)].filter(k => k !== sec.k), k = sec.k === ka ? kb : ka, av = decale(traverse(c, S.find(x => x !== k), k), D), pt = sec.k === ka ? decale(sec.pts, DN) : decale([...sec.pts].reverse(), DN);
      if (sec.k === ka) { const f = pt.at(-1), j = av.findIndex(p => long(p, f) < 0.09); out.push(...pt.slice(0, -1), ...av.slice(Math.max(0, j) + 4)); } else { const av2 = decale(traverse(c, k, S.find(x => x !== k)), D), f = pt[0], j = av2.findIndex(p => long(p, f) < 0.09); out.push(...av2.slice(0, Math.max(1, j - 1)), ...pt.slice(1)); } }
  });
  return suivi(lisse(out.map(p => [p[0], p[1], p[2]]), 0.03));
}
const inv = [...BOUCLE].reverse(), ar = (l) => [...l, ...[...l].reverse().slice(1, -1)], i0 = BOUCLE.indexOf(OUEST.at(-1)), depuis = (l, c) => { const i = l.indexOf(c); return [...l.slice(i), ...l.slice(0, i)]; };
const CIRCUITS = [trajet(BOUCLE, true), trajet(inv, true),
  trajet([...OUEST.slice(0, -1), ...depuis(BOUCLE, OUEST.at(-1)), OUEST.at(-1), OUEST[1]], true), // (du port, le tour de la ville, et retour)
  trajet([...NORD.slice(0, -1), ...depuis(inv, NORD.at(-1)), NORD.at(-1), NORD[2], NORD[1]], true),
  trajet([PLAGE[2], PLAGE[1], ...depuis(BOUCLE, PLAGE[0]), PLAGE[0], PLAGE[1]], true)];
const autos = [], auto = (T, d, i, v) => { const G = V.variante(i % 6 === 3 ? 'bus' : 'van', i), g = new THREE.Group(), m = new THREE.Mesh(G.body, mat); m.castShadow = true; g.add(m); if (G.win) g.add(new THREE.Mesh(G.win, e.buildings.winMat)); g.scale.setScalar(0.32); e.scene.add(g); autos.push({ T, d, g, v: 0, v0: v, stops: attentes(T, 0.2, 0.03) }); };
[8, 8, 6, 6, 5].forEach((n, k) => { for (let i = 0; i < n; i++) auto(CIRCUITS[k], CIRCUITS[k].L * (i + 0.3 * rng()) / n, k * 9 + i, 0.3 + rng() * 0.05); });

const wagons = (r, T, d, ecart, y, k, envers) => r.parts.forEach((g, i) => { const [x, h, z, a, p] = point(T, d - (envers ? r.parts.length - 1 - i : i) * ecart); g.position.set(x, h + y, z); g.rotation.set(envers ? p : -p, envers ? a + Math.PI : a, 0, 'YXZ'); if (k) g.scale.setScalar(k); });
/** Avance d'arrêt en arrêt ; gene(o) : on attend. */
function rouler(o, dt, vmax, pause, gene) {
  if (o.attente > 0) { o.attente -= dt; o.v = 0; return; } if (gene?.(o) && (o.patience = (o.patience || 0) + dt) < 12) { o.v = 0; return; } if (o.patience >= 12) { o.v = 0.15; o.patience += dt; if (o.patience > 14) o.patience = 0; } else o.patience = 0; // (douze secondes au plus : personne ne reste coincé)
  const L = o.T.L, devant = (s) => ((s - o.d) % L + L) % L; let reste = 9, but = null; for (const s of o.stops) if (s !== o.fait && devant(s) < reste) { reste = devant(s); but = s; }
  for (const [s, N] of o.feux) if ((N.clos || N.ferme > 0.3) && devant(s) < 0.06) { o.v = 0; return; }
  o.v = Math.min(vmax, o.v + dt * vmax * 0.5, Math.max(0.03, Math.sqrt(reste * vmax * 1.2))); if (reste <= o.v * dt + 0.002) { o.d += reste + 1e-4; o.fait = but; o.attente = pause; } else o.d += o.v * dt;
  if (o.fait != null && ((o.d - o.fait) % L + L) % L > 0.4) o.fait = null;
}
/** Quelqu'un juste devant, dans le même sens et sur la même file. */
const devantMoi = (o, autres, portee, large) => { const [x, , z, a] = point(o.T, o.d), dx = Math.sin(a), dz = Math.cos(a); let m = 9; for (const q of autres) if (q !== o) { const [u, , w, b] = point(q.T, q.d), ax = (u - x) * dx + (w - z) * dz; if (ax > 0.015 && ax < portee && Math.abs((u - x) * dz - (w - z) * dx) < large && Math.cos(a - b) > 0.2) m = Math.min(m, ax); } return m; };
/** Le tram o a-t-il devant lui, sur sa voie, une voiture d'un autre ? S'ils se gênent l'un l'autre (un aiguillage), le premier de la liste passe. */
const surMaVoie = (o, q) => [0.09, 0.15, 0.21].some(k => { const [x, , z] = point(o.T, o.d + k); return [0, 0.072, 0.144, 0.216, 0.288, 0.35].some(j => { const [u, , w] = point(q.T, q.d - j); return Math.hypot(u - x, w - z) < 0.045; }); });
const tramGene = (o) => trams.some((q, i) => q !== o && surMaVoie(o, q) && !(trams.indexOf(o) < i && surMaVoie(q, o)));
e.add({ update(dt, t) {
  dt = Math.min(dt, 0.05);
  for (const o of trains) { rouler(o, dt, 0.7, 5, (o) => trains.some(q => q !== o && ((q.d - o.d) % VT.L + VT.L) % VT.L < 2.2)); wagons(o.r, VT, o.d, 0.235, 0.024); }
  for (const o of trams) { rouler(o, dt, 0.26, 2.5, tramGene);
    if (o.rebrousse && o.attente > 0 && o.d % o.T.L > o.T.L - 0.02) { o.d += o.T.L - o.d % o.T.L + (o.r.parts.length - 1) * 0.144 + 0.004; o.envers = !o.envers; o.attente = 5; } // (au fond de la station : la queue devient la tête)
    wagons(o.r, o.T, o.d, 0.144, 0.0205, 0.62, o.envers); }
  for (const N of NIVEAUX) {
    N.s ??= abscisse(VT, N.x, N.z)[0]; N.clos = trains.some(o => { const r = ((N.s - o.d) % VT.L + VT.L) % VT.L; return r < 1.4 || r > VT.L - 1.55; /* (jusqu'à ce que la dernière voiture soit passée) */ }); const but = N.clos ? 1 : 0; N.ferme += Math.sign(but - N.ferme) * Math.min(dt * 0.9, Math.abs(but - N.ferme));
    for (const b of N.bras) b.rotation.z = (1 - N.ferme) * 1.35; for (const [f, q] of N.feux) f.material.color.setHex(N.clos && Math.sin(t * 7) * q > 0 ? 0xff3a2a : 0x551a16);
  }
  for (const c of autos) {
    let v = c.v0, reste = 9; for (const [s, N] of c.stops) if (N.clos || N.ferme > 0.3) { const r = ((s - c.d) % c.T.L + c.T.L) % c.T.L; if (r < 0.3) { reste = Math.min(reste, r); v = Math.min(v, Math.sqrt(Math.max(0, r - 0.004)) * 0.55); } } // (fermé : elle freine jusqu'à la ligne)
    const m = devantMoi(c, autos, 0.16, 0.022); if (m < 9) v = Math.min(v, Math.max(0, (m - 0.1) * 8)); if (v < 0.01) c.bloque = (c.bloque || 0) + dt; else c.bloque = 0;
    if (c.bloque > 9 && !c.stops.some(([s, N]) => N.clos)) v = 0.1; // (deux files qui s'attendent)
    c.v = v < c.v ? v : c.v + (v - c.v) * Math.min(1, dt * 2.5); c.d += Math.min(c.v * dt, Math.max(0, reste - 0.002)); // (jamais au-delà de la ligne)
    const [x, h, z, a, p] = point(c.T, c.d); c.g.position.set(x, h + 0.0185, z); c.g.rotation.set(-p, a, 0, 'YXZ');
  }
  if (suivre) { const o = suivre(), [x, h, z] = point(o.T, o.d - 0.3); e.rig.target.set(x, h, z); e.rig.apply(true); }
} });

// ── Les vues
let suivre = null; const X = (c) => [c.x, c.z, c.h];
const VUES = { ensemble: [O.x + 1.4, O.z - 0.2, O.h, 13.5, 0.32, 0], centre: [...X(O), 4.2, 0.35, 0.3], carrefour: [...X(BOUCLE[9]), 2.4, 0.4, 0.3], pont: [...X(BOUCLE[6]), 2.6, 0.2, 0.9], niveau: [NIVEAUX[0].x, NIVEAUX[0].z, 0.1, 2, 0.3, 0.5], quartiers: [O.x + 3 * R3, O.z + 0.15, O.h, 2.9, 0.5, 0.35], gare: [...X(GARE), 3.2, 0.3, -0.5], port: [...X(at(0, -7)), 4, 0.35, -0.6], plage: [...X(at(5, 7)), 3.6, 0.3, 0.2], usine: [...X(at(-1, -7)), 1.5, 0.05, 0.3], parc: [...X(at(3, -1)), 1.5, 0.05, 0.2], pompiers: [...X(at(3, 7)), 1.3, 0.05, 0.3], campus: [...X(at(-4, 6)), 1.6, 0.05, 0.3], station: [STATION.q.x + 0.15, STATION.q.z + 0.15, STATION.q.h, 2.4, 0.05, 0.2] };
{ const N = NIVEAUX.find(N => Math.hypot(N.x - OUEST[1].x, N.z - OUEST[1].z) < 0.9) || NIVEAUX[0]; VUES.niveau = [N.x, N.z, OUEST[1].h, 2.1, 0.12, 0.5]; }
const cadre = (d, t, a) => { e.rig.goalYaw = e.rig.yaw = a; e.rig.tilt = e.rig.goalTilt = t; return d; };
window.vues = (nom) => { suivre = null; if (nom === 'tram') { suivre = () => trams[5]; e.rig.dist = e.rig.goalDist = cadre(1.9, -0.05, 0.7); return; } if (nom === 'train') { suivre = () => trains[0]; e.rig.dist = e.rig.goalDist = cadre(2.6, -0.05, 0.4); return; } const [x, z, y, d, t, a] = VUES[nom]; cadre(d, t, a); e.rig.focus(x, z, d, y); };
window.heure = (h) => e.ambiance.setHour(h);
window.voies = { e, PLAN, etapes, dessin, lueurs, pieces, halos, VT, trains, trams, autos, NIVEAUX, ROUTES, RONDS, trainPts, CIRCUITS, LIGNES, ARRETS, at };
e.rig.maxDist = 60; e.rig.bulle(); vues(P.get('vue') || 'ensemble');
const marquer = (quoi, b) => { for (const x of document.querySelectorAll(`[data-${quoi}]`)) x.setAttribute('aria-pressed', x === b); };
for (const b of document.querySelectorAll('[data-vue]')) b.onclick = () => { vues(b.dataset.vue); marquer('vue', b); };
for (const b of document.querySelectorAll('[data-heure]')) b.onclick = () => { heure(+b.dataset.heure); marquer('heure', b); };
window.pret = true; document.querySelector('#attente')?.remove();
