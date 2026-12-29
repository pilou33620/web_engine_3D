// Niveau de détail des bâtiments (qualité `details`, couches m.d1 et m.d2 de models.js, Buildings.detailler), sans navigateur :
//   node tests/details.mjs            (node tests/details.mjs reference : imprime l'empreinte des modèles, à reporter dans EMPREINTE)
// 1. Les modèles eux-mêmes ne changent pas avec les détails : mêmes triangles et mêmes sommets que l'empreinte (de tout le
//    catalogue, quartiers modernes en mode normal et dense) ; les quartiers résidentiel, commerce, industrie et centre ont leurs deux couches.
// 2. Sur une petite carte : en details 0, on dessine exactement les triangles des modèles posés ; en details 2, les détails des cases proches
//    de la caméra en plus, et rien de plus quand la caméra est loin ; jamais plus de cases détaillées que la limite.
import * as THREE from 'three';
import { CATALOG, Buildings } from '../src/engine/Buildings.js';
import { rectGrid } from '../src/engine/hex.js';
import { MODELS, STYLE } from '../src/engine/models.js';
import '../src/engine/Quartiers.js';
import '../src/engine/Specialites.js';
import { makeRng } from '../src/engine/noise.js';
import { ombrager } from '../src/engine/ombrage.js';

const EMPREINTE = { triangles: 11174571, somme: 32363.327 }; // { triangles, somme } : à remesurer (node tests/details.mjs reference) quand des modèles changent exprès ; ici, après les merveilles, les rues d’entrée et les cours d’attelage, la géothermie, les batteries et les trois technologies du réseau électrique
const nTri = g => (g.index ? g.index.count : g.attributes.position.count) / 3;
const neuf = (t, v) => MODELS[t](makeRng(t + v), v); // (un modèle affiché a vidé ses tableaux : Buildings._ensure)
const tri = m => ['body', 'win', 'neon'].reduce((n, k) => n + m[k].pos.length / 9, 0) + m.parts.reduce((n, p) => n + nTri(p.geo), 0);
const coupes = m => { const g = m.body.build(), n = nTri(g); ombrager([g]); return nTri(g) - n; }; // (les triangles de sol coupés pour y dessiner l'ombre : ombrage.js)
const erreurs = [];

// ── 1. Les modèles
let triangles = 0, somme = 0;
for (const mode of ['normal', 'dense']) {
  STYLE.quartiers = mode;
  for (const id of Object.keys(CATALOG)) {
    if (mode === 'dense' && !id.startsWith('moderne_q_')) continue;
    if (id.startsWith('moderne_q_militaire')) continue; // (quartier ajouté après la mesure de l'empreinte : tests/militaire.mjs le couvre)
    const v = Math.min(2, (CATALOG[id].variants || 1) - 1), m = MODELS[id](makeRng(id + v), v);
    triangles += tri(m); for (const k of ['body', 'win', 'neon']) for (let i = 0; i < m[k].pos.length; i += 97) somme += m[k].pos[i];
    if (mode === 'normal' && ['residentiel', 'commerce', 'industrie', 'centre'].some(q => id === 'moderne_q_' + q) && !(m.d1?.body.pos.length && m.d2?.body.pos.length)) erreurs.push(`${id} : pas de détails de près`);
  }
}
STYLE.quartiers = 'normal';
const emp = { triangles: Math.round(triangles), somme: Number(somme.toFixed(3)) };
if (process.argv[2] === 'reference') { console.log(JSON.stringify(emp)); process.exit(0); }
if (EMPREINTE && (emp.triangles !== EMPREINTE.triangles || emp.somme !== EMPREINTE.somme)) erreurs.push(`les modèles ont changé : ${JSON.stringify(emp)} au lieu de ${JSON.stringify(EMPREINTE)}`);

// ── 2. Sur une carte : les triangles dessinés (instances visibles des lots), caméra près d'un quartier, puis loin
const visibles = B => { let n = 0; for (const k in B.lots) { const M = B.lots[k].mesh; M._instanceInfo.forEach((x, i) => { if (x.active && x.visible) n += M.getGeometryRangeAt(M.getGeometryIdAt(i)).count / 3; }); } return n; };
const carte = (details, types = ['residentiel', 'commerce', 'industrie', 'centre'].map(t => 'moderne_q_' + t)) => {
  const e = { scene: new THREE.Scene(), time: 0, grid: rectGrid(24, 24), q: { details }, camera: new THREE.PerspectiveCamera(30, 1.6, 0.5, 1000), on: () => {}, emit: () => {},
    ambiance: { hour: 8 }, weather: { s: { rain: 1, snow: 0, hail: 0, storm: 0, wind: 0.4 } } }; // (heure de pointe sous la pluie : tous les passants dehors, tous les parapluies ouverts, donc rien de caché)
  const B = new Buildings(e), poses = [];
  for (let j = 0, k = 0; j < 24; j += 2) for (let i = 0; i < 24; i += 2) poses.push(B.add(e.grid.cells[j * 24 + i], types[k++ % types.length], { force: true, rot: 0, animate: false }));
  const voir = (c, d) => { e.camera.position.set(c.x + d * 0.5, d * 0.6, c.z + d * 0.6); e.camera.lookAt(c.x, 0, c.z); e.camera.updateMatrixWorld(); B.update(0.016, e.time += 0.016); return { tri: visibles(B), proches: B.proches.size, liste: [...B.proches] }; };
  return { B, poses, voir };
};
const base = carte(0), c0 = base.poses[0].cell, ajout = base.poses.reduce((n, it) => n + coupes(base.B.model(it.type, it.variant)), 0), attendu = base.poses.reduce((n, it) => n + tri(base.B.model(it.type, it.variant)), 0) + ajout;
const p0 = base.voir(c0, 3), l0 = base.voir(c0, 60);
if (p0.tri !== attendu || l0.tri !== attendu) erreurs.push(`details 0 : ${p0.tri} triangles de près, ${l0.tri} de loin, au lieu de ${attendu} (ceux des modèles)`);
if (!ajout || ajout > 0.03 * attendu) erreurs.push(`ombrage : ${ajout} triangles de sol en plus sur ${attendu} (attendu : quelques-uns, 3 % au plus)`);
const det = carte(2), p2 = det.voir(c0, 3), l2 = det.voir(c0, 60), plus = p2.liste.reduce((n, it) => { const m = neuf(it.type, it.variant); return n + [m.d1, m.d2].reduce((k, d) => k + (d ? (d.body.pos.length + d.win.pos.length) / 9 : 0), 0); }, 0);
if (!p2.liste.includes(det.poses[0]) || p2.tri !== attendu + plus || !plus) erreurs.push(`details 2 de près : ${p2.tri} triangles, ${p2.proches} cases détaillées (attendu ${attendu} + ${plus}, dont le quartier visé)`);
if (l2.tri !== attendu || l2.proches) erreurs.push(`details 2 de loin : ${l2.tri} triangles au lieu de ${attendu}, ${l2.proches} cases détaillées`);
const centre = det.poses[Math.floor(det.poses.length / 2) + 6].cell, pc = det.voir(centre, 2);
if (pc.proches > 20 || pc.proches < 4) erreurs.push(`details 2 au milieu de la carte : ${pc.proches} cases détaillées (limite 20)`);
// en mode dense, tous les quartiers modernes de base, détaillés de près (leurs couches de détails sont les plus grandes) : sans erreur
STYLE.quartiers = 'dense';
try { const d = carte(2, Object.keys(CATALOG).filter(id => /^moderne_q_[a-z]+$/.test(id))), p = d.voir(d.poses[0].cell, 3); if (!p.proches) erreurs.push('mode dense : aucune case détaillée'); } catch (x) { erreurs.push(`mode dense : ${x.message}`); }
STYLE.quartiers = 'normal';
const parCase = pc.liste.map(it => it.type.slice(10)).filter((t, i, l) => l.indexOf(t) === i).map(t => { const m = neuf('moderne_q_' + t, 2), d = n => m['d' + n] ? (m['d' + n].body.pos.length + m['d' + n].win.pos.length) / 9 : 0; return `${t} ${tri(m)} +${d(1)} +${d(2)}`; });

const ok = !erreurs.length;
console.log(ok ? 'OK ' : 'ÉCHEC', 'détails de près', `modèles ${JSON.stringify(emp)}`, `; carte : ${attendu} triangles en details 0 ; en details 2 de près +${plus} (${p2.proches} cases détaillées), de loin +${l2.tri - attendu} ; au milieu ${pc.proches} cases détaillées`);
console.log('  triangles par quartier (modèle, couche 1, couche 2) :', parCase.join(' · '));
erreurs.slice(0, 10).forEach(e => console.log('  ' + e));
process.exit(ok ? 0 : 1);
