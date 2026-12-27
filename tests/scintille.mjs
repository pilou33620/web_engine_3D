// Des surfaces à la même hauteur, l'une sur l'autre, scintillent dès que la caméra bouge : sur chaque quartier moderne dense et chaque
// modèle de src/modeles, vus de dessus, la surface visible n'a pas de concurrente d'une autre couleur à moins de 0,6 mm (rayon de case : 1 m).
// (150 cases de 6 mm : au-dessous, des recoins qu'on ne voit pas : 54 cm² sur une case de 2,6 m²)
//   node tests/scintille.mjs [début du nom : le détail]
import * as THREE from 'three';
import { MODELS, STYLE } from '../src/engine/models.js';
import { makeRng } from '../src/engine/noise.js';
import '../src/engine/Specialites.js';
import { createCatalogue } from '../src/modeles/quartiers/catalogue.js';
import { creerMerveilles } from '../src/modeles/merveilles_jeu.js';
import { creerUsines } from '../src/modeles/usines.js';

const PAS = 0.006, ECART = 0.0006, N = Math.ceil(2.1 / PAS), voulu = process.argv[2] || '';
const hex = (c) => '0x' + new THREE.Color(...c).getHexString(); // (pour retrouver la pièce dans le code)
/** La part (en cases de PAS) des surfaces vues de dessus qui se disputent la même hauteur ; ou : où, [x, z, y] du pire. */
function disputes(tris) { // [positions, couleurs] sans index
  const haut = new Float32Array(N * N).fill(-9), coul = new Array(N * N), rival = new Uint8Array(N * N), paires = new Map(); let ou = null;
  for (const [P, C] of tris) for (let i = 0; i < P.length; i += 9) {
    const [ax, ay, az, bx, by, bz, cx, cy, cz] = P.subarray ? P.subarray(i, i + 9) : P.slice(i, i + 9), D = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz); if (Math.abs(D) < 1e-7 || (bz - az) * (cx - ax) - (bx - ax) * (cz - az) <= 0) continue; // (tournées vers le haut)
    if (Math.max(ay, by, cy) < 0.05) continue; const plat = Math.max(ay, by, cy) - Math.min(ay, by, cy) < 0.0003; // (les toits et les terrasses à plat se jugent ; un toit en pente couvre ce qu'il y a dessous)
    const x0 = Math.max(0, Math.ceil((Math.min(ax, bx, cx) + 1.05) / PAS)), x1 = Math.min(N - 1, Math.floor((Math.max(ax, bx, cx) + 1.05) / PAS)), z0 = Math.max(0, Math.ceil((Math.min(az, bz, cz) + 1.05) / PAS)), z1 = Math.min(N - 1, Math.floor((Math.max(az, bz, cz) + 1.05) / PAS)), col = [C[i], C[i + 1], C[i + 2]];
    for (let v = z0; v <= z1; v++) for (let u = x0; u <= x1; u++) {
      const x = u * PAS - 1.05, z = v * PAS - 1.05, a = ((bz - cz) * (x - cx) + (cx - bx) * (z - cz)) / D, b = ((cz - az) * (x - cx) + (ax - cx) * (z - cz)) / D; if (a < 0.01 || b < 0.01 || a + b > 0.99) continue;
      const y = a * ay + b * by + (1 - a - b) * cy, k = v * N + u, autre = coul[k] && Math.abs(coul[k][0] - col[0]) + Math.abs(coul[k][1] - col[1]) + Math.abs(coul[k][2] - col[2]) > 0.04;
      if (y > haut[k] + ECART) { haut[k] = y; coul[k] = col; rival[k] = 0; } else if (plat && y > haut[k] - ECART && autre) { rival[k] = 1; const cle = [hex(coul[k]), hex(col)].sort().join(' sur '); paires.set(cle, (paires.get(cle) || 0) + 1); ou = [x, z, y].map(t => +t.toFixed(3)); if (y > haut[k]) { haut[k] = y; coul[k] = col; } }
    }
  }
  return { n: rival.reduce((s, x) => s + x, 0), ou: [...(ou || []), [...paires].sort((a, b) => b[1] - a[1])[0]?.[0]] };
}
const pire = [], juger = (nom, tris) => { const d = disputes(tris); if (d.n > 150) pire.push([nom, d.n, d.ou]); }; let vus = 0;
STYLE.quartiers = 'dense'; STYLE.plots = 'herbe'; STYLE.roads = 'goudron';
for (const id of Object.keys(MODELS)) if (/^moderne_q_/.test(id) && !/~.*~/.test(id) && id.includes(voulu)) for (const v of [0, 1, 2]) for (const g of [0, 1]) { const m = MODELS[id](makeRng(id + v + (g || '')), v, 63); juger(`${id} niveau ${v + 1}`, [[new Float32Array(m.body.pos), m.body.col]]); vus++; }
const cat = createCatalogue(THREE);
const usines = creerUsines(cat); Object.assign(cat.builders, usines); for (const id in usines) cat.CATALOG.push({ id });
const merveilles = creerMerveilles(cat); for (const id in merveilles) for (const niveau of [4, 1, 2, 6, 3]) { cat.builders[`merveille_${id}_n${niveau}`] = (g, o) => merveilles[id](g, { ...o, niveau }); cat.CATALOG.push({ id: `merveille_${id}_n${niveau}` }); } // (les quatre étapes du chantier, puis achevée)
for (const { id } of cat.CATALOG) if (/_n\d$|^(centre_ville|residentiel|commerce|industrie|securite|campus|energie|dechets|agricole)_/.test(id) && id.includes(voulu)) for (const g of [7, 138]) {
  const o = cat.createById(id, g, { includeBase: false }); o.updateMatrixWorld(true); const tris = [];
  o.traverse((x) => { if (!x.isMesh || x.material.transparent) return; const q = (x.geometry.index ? x.geometry.toNonIndexed() : x.geometry.clone()).applyMatrix4(x.matrixWorld), n = q.attributes.position.count; tris.push([q.attributes.position.array, q.attributes.color?.itemSize === 3 ? q.attributes.color.array : new Float32Array(n * 3).fill(x.material.color?.r ?? 1)]); });
  juger(id, tris); vus++;
}
pire.sort((a, b) => b[1] - a[1]);
if (pire.length) { console.log(`ÉCHEC : ${pire.length} dessins sur ${vus} ont des surfaces qui scintillent`); const parNom = new Map(); for (const p of pire) { const k = p[0].replace(/ niveau.*/, ""); if (!parNom.has(k)) parNom.set(k, p); } for (const p of [...parNom.values()].slice(0, 70)) console.log('  ', ...p.slice(0, 2), p[2].join(' ')); process.exit(1); }
console.log(`OK  aucune surface qui scintille sur ${vus} dessins`);
