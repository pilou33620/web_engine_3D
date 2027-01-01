// Les rivières (src/engine/Rivers.js) sur les fleuves de l'archipel, sans navigateur : un cours continu d'une case à l'autre (même point, même hauteur,
// même largeur), au-dessus du sol, qui descend les petites marches sans saut, resserré aux portes des villes ; ni galet ni roseau sous une route.
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { Rivers } from '../src/engine/Rivers.js';
import { carteArchipel, ILES } from '../src/archipel/carte.js';
import { tracerEaux, raccorderEaux } from '../src/archipel/fleuves.js';

const g = carteArchipel({ terrasses: true }); tracerEaux(g);
const e = { scene: new THREE.Scene(), q: {}, grid: g, on() {} }, R = e.rivers = new Rivers(e); raccorderEaux(e);
const villes = ILES.filter(v => v.eaux?.fleuves).map(v => v.cell); let joints = 0, marche = 0, large = 0, etroit = 9;
for (const ch of g.chains) ch.forEach((i, k) => {
  const c = g.cells[i], d = g.cells[ch[k + 1]], L = R.lits.get(i); if (c.h < 0) return;
  assert(c.river, 'case de fleuve'); assert(R.points().get(i).length > 8, 'son tracé'); if (villes.includes(c)) return;
  for (const [n, [x, z, y, w]] of L.entries()) { assert([x, z, y, w].every(Number.isFinite)); assert(y > c.h - 0.04 && y < c.h + 0.06, 'au ras du sol'); large = Math.max(large, w); if (n) marche = Math.max(marche, Math.abs(y - L[n - 1][2])); }
  const M = d && d.h >= 0 && R.lits.get(d.i); if (!M || villes.includes(d) || Math.abs(d.h - c.h) > 0.06 || ch.indexOf(d.i) !== k + 1 || g.chains.filter(o => o.includes(i) || o.includes(d.i)).length > 1) return;
  const a = L.at(-1), b = M[0]; assert(Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2], a[3] - b[3]) < 1e-6, 'deux cases se raccordent'); joints++;
});
for (const v of villes) for (const n of v.n) for (const [x, z, , w] of R.lits.get(n?.i) || []) if (Math.abs(Math.hypot(x - v.x, z - v.z) - 0.866) < 0.01) etroit = Math.min(etroit, w);
for (const m of R.group.children) for (const k in m.geometry.attributes) assert(!m.geometry.attributes[k].array.some(Number.isNaN), k);
// un fleuve traverse Paris (du sud-est au sud-ouest) : l'eau de la ville continue celle de dehors, au même point, à la même hauteur, avec le même courant
const P = villes[0], S3 = 0.75, [, eau] = R.traverser(P, [[[0.433, S3, 0.02, 0.08], [0, 0.3, 0.045, 0.05], [-0.433, S3, 0.02, 0.08]]]), E = eau.geometry.attributes, X = E.position, nX = X.count;
for (const [i, sens] of [[2, -1], [nX - 3, 0]]) {
  const [x, y, z] = [X.getX(i) + P.x, X.getY(i) + P.h + 0.004, X.getZ(i) + P.z], bout = P.n.filter(n => R.lits.has(n?.i)).map(n => R.lits.get(n.i).at(sens)).reduce((a, b) => (Math.hypot(a[0] - x, a[1] - z) < Math.hypot(b[0] - x, b[1] - z) ? a : b));
  assert(Math.hypot(bout[0] - x, bout[1] - z) < 0.01 && Math.abs(bout[2] - y) < 0.004 && Math.abs(bout[3] - 0.08) < 0.01, 'la ville continue le fleuve : ' + [x, y, z, ...bout]);
  assert(R.seuils.some(s => Math.abs(s[2] - E.aFlow.getX(i)) < 1e-4), 'le même courant');
}
const pont = g.cells[g.chains[0][5]]; pont.road = true; R.semer(); const m = new THREE.Matrix4(); let n = 0;
for (const o of R.decor.children) for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, m); n++; assert(g.at(m.elements[12], m.elements[14]) !== pont || Math.hypot(m.elements[12] - pont.x, m.elements[14] - pont.z) > 0.6, 'rien sous le pont'); }
// galets et roseaux par secteurs : tous là de près, moins nombreux à mi-distance, aucun au loin ; ressemés, rien ne reste des anciens ; l'eau aussi est découpée
const D = R.decor.children, L0 = R.lits.get(pont.i)[3], ici = new THREE.Vector3(L0[0], L0[2], L0[1]), proche = D.reduce((a, b) => (b.boundingBox.distanceToPoint(ici) < a.boundingBox.distanceToPoint(ici) ? b : a)), total = proche.count, vue = (d) => { e.camera = { position: ici.clone().setY(ici.y + d) }; R.update(); return proche.visible ? proche.count : 0; };
e.rig = { dist: 10 }; assert(D.length > 30 && D.every((o) => o.frustumCulled && o.boundingSphere.radius < 16)); assert.equal(vue(2), total); assert(D.some((o) => !o.visible), 'les secteurs lointains sont cachés'); assert(vue(31) > 0 && vue(31) < total); assert.equal(vue(60), 0);
let jetes = 0; for (const o of D) o.addEventListener('dispose', () => jetes++); pont.road = false; R.semer(); assert(jetes === D.length && R.decor.children !== D && R.group.children.filter((o) => o.name === 'rives').length === 1, 'les anciens sont rendus');
assert(R.group.children.filter((o) => o !== R.decor).every((o) => o.children.length > 4), 'lit et eau par secteurs');
assert.equal(R.hauteur(L0[0], L0[1], 1).toFixed(2), L0[2].toFixed(2)); assert.equal(R.hauteur(1e4, 0, 30), undefined); // (le miroir de la réflexion plane)
assert(joints > 150); assert(marche < 0.045, 'pas de marche : ' + marche); assert(large < 0.3); assert(etroit < 0.1, 'resserré aux portes : ' + etroit); assert(R.falls.length > 0); assert(n > 500);
console.log(`OK  rivières : ${joints} raccords, plus forte pente ${marche.toFixed(3)}, demi-largeur ${large.toFixed(2)} au plus, ${etroit.toFixed(2)} aux portes des villes, ${R.falls.length} chutes, ${n} galets, roseaux et touffes`);
