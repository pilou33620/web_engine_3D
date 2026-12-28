// Pièces animées et lots des bâtiments (Buildings.update, Lot), sans navigateur :
//   node tests/lots.mjs
// 1. Cadence : une pièce d'une case dans le champ est reposée à chaque image jusqu'à PROCHE (10), une image sur deux jusqu'à 30, sur quatre
//    au-delà ; jamais hors du champ ; toutes après un rebuild (m.tout).
// 2. La liste des pièces à dessiner gardée par caméra (Lot : _updateDrawParameters) est toujours celle que three.js recalcule : quand la caméra
//    bouge, quand des pièces sont cachées, quand une pièce sort du champ. Allégée au loin (FINESSE.k), elle reste celle d'un calcul neuf, ne contient
//    que des pièces de la liste de three.js, et tout ce qui est près est entier.
// 3. Le format compact des géométries (compacter) garde les formes et les couleurs.
import * as THREE from 'three';
import { Buildings } from '../src/engine/Buildings.js';
import { rectGrid } from '../src/engine/hex.js';
import { Geo } from '../src/engine/models.js';
import { compacter, FINESSE } from '../src/engine/shared.js';
import '../src/engine/Quartiers.js';

const erreurs = [], N = 40;
const e = { scene: new THREE.Scene(), time: 0, grid: rectGrid(N, N), camera: new THREE.PerspectiveCamera(40, 1.6, 0.5, 1000), on: () => {}, emit: () => {} };
const B = new Buildings(e), types = ['residentiel', 'commerce', 'industrie', 'centre'].map(t => 'moderne_q_' + t);
for (let j = 0, k = 0; j < N; j += 2) for (let i = 0; i < N; i += 2) B.add(e.grid.cells[j * N + i], types[k++ % 4], { force: true, rot: 0, animate: false });
const c0 = e.grid.cells[2 * N + 2];
e.camera.position.set(c0.x - 2, 3, c0.z - 2); e.camera.lookAt(c0.x + 20, 0, c0.z + 20); e.camera.updateMatrixWorld();
const vus = new Map(), image = () => { vus.clear(); B.update(0.016, e.time += 0.016); };
image(); // (rebuild, puis tout placé)
for (const t in B.meshes) for (const m of B.meshes[t]) for (const p of m?.parts || []) { const f = p.inst.setMatrixAt; p.inst.setMatrixAt = (i, x) => { vus.set(m.list[i], (vus.get(m.list[i]) || 0) + 1); return f(i, x); }; }
const fr = new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(e.camera.projectionMatrix, e.camera.matrixWorldInverse));
const compte = new Map();
for (let k = 0; k < 4; k++) { image(); for (const it of B.items.values()) compte.set(it, (compte.get(it) || 0) + (vus.has(it) ? 1 : 0)); }
let nb = [0, 0, 0];
for (const it of B.items.values()) {
  const c = it.cell, d = e.camera.position.distanceTo(new THREE.Vector3(c.x, c.h, c.z)), champ = fr.intersectsSphere(new THREE.Sphere(new THREE.Vector3(c.x, c.h, c.z), 2));
  const attendu = !champ ? 0 : d < 10 ? 4 : d < 30 ? 2 : 1, n = compte.get(it);
  if (n !== attendu) erreurs.push(`case à ${d.toFixed(1)} (${champ ? 'dans le champ' : 'hors champ'}) : pièces reposées ${n} fois en 4 images au lieu de ${attendu}`);
  if (champ) nb[d < 10 ? 0 : d < 30 ? 1 : 2]++;
}
if (nb.some(n => !n)) erreurs.push(`carte mal vue : ${nb} cases dans le champ à moins de 10, de 10 à 30, au-delà`);
for (const t in B.meshes) for (const m of B.meshes[t]) if (m) m.tout = true;
image(); for (const it of B.items.values()) if (!vus.has(it)) { erreurs.push('après un rebuild, des pièces non placées'); break; }

// ── 2. La liste gardée par caméra : comparée au calcul de three.js, image après image, deux caméras, la caméra qui bouge, des pièces cachées
const ombre = new THREE.OrthographicCamera(-30, 30, 30, -30, 0.5, 200); ombre.position.set(c0.x + 20, 60, c0.z); ombre.lookAt(c0.x + 20, 0, c0.z + 20); ombre.updateMatrixWorld();
const liste = M => [...M._indirectTexture.image.data.subarray(0, M._multiDrawCount)].join() + '|' + [...M._multiDrawStarts.subarray(0, M._multiDrawCount)].join();
const ref = (M, cam) => { const s = { v: M._visibilityChanged }; THREE.BatchedMesh.prototype._updateDrawParameters.call(M, cam, M.geometry, M.material); const l = liste(M); M._visibilityChanged = s.v; return l; };
const K = FINESSE.k, comptes = M => [...M._multiDrawCounts.subarray(0, M._multiDrawCount)].join(), poses = M => new Map([...M._indirectTexture.image.data.subarray(0, M._multiDrawCount)].map((i, v) => [i, [M._multiDrawStarts[v], M._multiDrawCounts[v]]])); let alleges = 0;
for (const fin of [0, K]) for (let k = (FINESSE.k = fin, 0); k < 12; k++) { // (deux passages entiers : sans allègement, puis avec)
  if (k === 5) { e.camera.position.x += 3; e.camera.updateMatrixWorld(); } // (sans image : seule la caméra change, ou seule la visibilité)
  else if (k === 8) { for (const m of Object.values(B.meshes).flat()) if (m?.parts.length) for (let i = 0; i < m.list.length; i++) m.parts[0].inst.setVisibleAt(i, !!fin); }
  else if (k === 10) for (const n in B.lots) { const M = B.lots[n].mesh; M.setMatrixAt(M._indirectTexture.image.data[0], new THREE.Matrix4().makeTranslation(1e4, 0, 0)); } // (une pièce dessinée part hors champ)
  else image();
  for (const n in B.lots) for (const cam of [ombre, e.camera, ombre, e.camera]) {
    const M = B.lots[n].mesh, attendu = ref(M, cam), entier = poses(M);
    if (!fin) M._updateDrawParameters(cam, M.geometry, M.material);
    if (!fin && liste(M) !== attendu) { erreurs.push(`image ${k}, lot ${n}, caméra ${cam.type} : la liste gardée n'est pas celle de three.js`); break; }
    if (!fin) continue;
    const neuve = cam.clone(); M._updateDrawParameters(neuve, M.geometry, M.material); const frais = liste(M) + '|' + comptes(M), P = poses(M);
    M._updateDrawParameters(cam, M.geometry, M.material);
    if (liste(M) + '|' + comptes(M) !== frais) { erreurs.push(`image ${k}, lot ${n}, caméra ${cam.type} : la liste allégée gardée n'est pas celle d'un calcul neuf`); break; }
    for (const [i, [d, c]] of P) if (entier.get(i)?.[0] !== d || c > entier.get(i)[1] || c <= 0) { erreurs.push(`image ${k}, lot ${n} : une pièce allégée n'est pas le début de la pièce entière`); break; }
    for (const [i, [, c]] of entier) { const reste = P.get(i)?.[1] || 0, D = M._matricesTexture.image.data, o = 16 * i; if (reste < c) alleges++; if (reste < c && !cam.isOrthographicCamera && Math.hypot(D[o + 12] - cam.position.x, D[o + 13] - cam.position.y, D[o + 14] - cam.position.z) < 7.5 * Math.hypot(D[o], D[o + 1], D[o + 2])) { erreurs.push(`image ${k}, lot ${n} : une pièce à moins de 7,5 fois son échelle est allégée`); break; } }
  }
}
if (!alleges) erreurs.push('au loin, aucune pièce n\'est allégée');
// ── 3. Le format compact : mêmes positions, normales et couleurs à l'arrondi près, et le modèle garde ses couleurs en flottants
{ const g = new Geo().box(1, 2, 3, 0x3a6fd8, { ry: 0.7 }).box(1, 1, 1, 0x4a4654, { x: 2 }).build(), c = compacter(g), pire = (nom) => { const a = g.attributes[nom], b = c.attributes[nom]; let m = 0; for (let i = 0; i < a.count; i++) for (const f of ['getX', 'getY', 'getZ']) m = Math.max(m, Math.abs(a[f](i) - b[f](i))); return m; };
  if (pire('position') || pire('normal') > 0.51 / 127 || pire('color') > 0.51 / 255 || c.attributes.color.getW(0) !== 1) erreurs.push(`format compact : écarts ${['position', 'normal', 'color'].map(pire)}`);
  if (!(g.attributes.color.array instanceof Float32Array) || compacter(c).attributes.normal !== c.attributes.normal) erreurs.push('format compact : le modèle a perdu ses couleurs, ou ses normales sont compactées deux fois'); }
console.log(erreurs.length ? 'ÉCHEC\n  ' + erreurs.slice(0, 10).join('\n  ') : `OK lots : cadence (${nb.join(' / ')} cases dans le champ à < 10, < 30, au-delà) et liste gardée par caméra, ${alleges} pièces allégées au loin`);
process.exit(erreurs.length ? 1 : 0);
