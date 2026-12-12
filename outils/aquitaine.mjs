// Fabrique la carte de l'ancienne Aquitaine en hexagones (src/aquitaine/donnees.js) d'après la géographie de web_conquete :
//   node outils/aquitaine.mjs <chemin de web_conquete>/game/data/geo_v2.json [geo_v1.json pour les villes] [km par case, 8 par défaut]
// Terre : les départements ; mer : ce qui est à l'ouest hors des départements (océan, estuaire de la Gironde, bassin d'Arcachon) ;
// étangs landais ; fleuves (rangs 1 et 2, et les principaux du rang 3) en chaînes de cases ; relief écrit à la main (Pyrénées,
// piémont basque, coteaux de Gascogne, Périgord, contreforts du Massif central), forêt des Landes, dunes de la côte.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { rectGrid, worldToHex, hexDistance } from '../src/engine/hex.js';
import { makeNoise2D, fbm } from '../src/engine/noise.js';

const [, , GEO2, GEO1 = GEO2?.replace('geo_v2', 'geo_v1'), KM = '8'] = process.argv;
if (!GEO2) { console.error('usage : node outils/aquitaine.mjs …/game/data/geo_v2.json [geo_v1.json] [km par case]'); process.exit(1); }
const geo = JSON.parse(readFileSync(GEO2, 'utf8')), places = JSON.parse(readFileSync(GEO1, 'utf8')).places;
const { lon0: LON0, lon1: LON1, lat0: LAT0, lat1: LAT1 } = geo.bounds;
const COS = Math.cos((LAT0 + LAT1) / 2 * Math.PI / 180), ECH = 111 / (Number(KM) / Math.sqrt(3)); // unités du monde par degré de latitude (une case : √3 unités)
const L = Math.ceil((LON1 - LON0) * COS * ECH / Math.sqrt(3)) + 1, H = Math.ceil((LAT1 - LAT0) * ECH / 1.5) + 1;
const versLonLat = (x, z) => [LON0 + x / (COS * ECH), LAT1 - z / ECH];
const versMonde = (lon, lat) => [(lon - LON0) * COS * ECH, (LAT1 - lat) * ECH];

const dans = (lon, lat, ring) => { let o = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [xi, yi] = ring[i], [xj, yj] = ring[j]; if ((yi > lat) !== (yj > lat) && lon < (xj - xi) * (lat - yi) / (yj - yi) + xi) o = !o; } return o; };
const deptDe = (lon, lat) => Object.keys(geo.depts).find(k => geo.depts[k].rings.some(r => dans(lon, lat, r))) || null;

// le relief (en « hauteur » de web_conquete : > 0,42 collines, > 0,8 montagne) : lignes de crête et massifs, en degrés
const CRETES = [[1.45, 0.30, [[43.20, -1.60], [42.80, -0.30], [42.65, 1.00], [42.45, 2.50]]]]; // Pyrénées (comme CRETES_5 de geo.rs)
const MASSIFS = [[43.25, -1.30, 0.45, 0.30], [43.05, -0.45, 0.6, 0.35], [43.6, 0.55, 0.28, 0.6], [45.05, 0.75, 0.3, 0.7], [45.45, 1.95, 0.6, 0.8], [44.55, 1.6, 0.4, 0.5]]; // (lat, lon, amplitude, rayon) : piémont basque et béarnais, Gascogne, Périgord, Limousin et Corrèze, Quercy
const dSeg = (p, a, b) => { const k = (x) => [x[0], x[1] * COS], [px, py] = k(p), [ax, ay] = k(a), [bx, by] = k(b), dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy))); return Math.hypot(px - ax - t * dx, py - ay - t * dy); };
const bruit = makeNoise2D('aquitaine');
function relief(lat, lon) {
  let e = 0;
  for (const [amp, w, P] of CRETES) { let d = Infinity; for (let i = 1; i < P.length; i++) d = Math.min(d, dSeg([lat, lon], P[i - 1], P[i])); e = Math.max(e, amp * Math.exp(-((d / w) ** 2))); }
  for (const [la, lo, amp, r] of MASSIFS) e += amp * Math.exp(-((Math.hypot(lat - la, (lon - lo) * COS) / r) ** 2));
  return e + fbm(bruit, lon * 3, lat * 3, 3) * 0.12 * (0.3 + e);
}

// le bassin d'Arcachon (les limites des départements couvrent ses eaux) : un disque et sa passe vers l'océan
const BASSIN = (lon, lat) => Math.hypot((lon + 1.14) * COS, lat - 44.68) < 0.075 || (dSeg([lat, lon], [44.68, -1.14], [44.6, -1.26]) < 0.03);
// l'estuaire de la Gironde, du bec d'Ambès à la pointe de Grave (même raison) : les cases que traverse son axe, deux de large vers l'embouchure
const ESTUAIRE = [[45.03, -0.56], [45.15, -0.67], [45.3, -0.78], [45.45, -0.92], [45.58, -1.06], [45.66, -1.2]];
const grid = rectGrid(L, H, 'aquitaine'), N = grid.cells.length;
const h = new Float32Array(N), biome = new Array(N), dept = new Array(N);
for (const c of grid.cells) {
  const [lon, lat] = versLonLat(c.x, c.z); c.lon = lon; c.lat = lat; dept[c.i] = deptDe(lon, lat);
  const mer = !dept[c.i] && lon < -0.55 && lat > 43.36, etang = geo.waters.some(w => dans(lon, lat, w.ring)) || BASSIN(lon, lat);
  if (mer || etang) { h[c.i] = etang ? -0.3 : -1; continue; }
  const e = relief(lat, lon); h[c.i] = Math.max(0.14, Math.round((0.14 + Math.max(0, e) * 1.9) / 0.14) * 0.14);
}
{ const caseDe0 = (lon, lat) => { const [x, z] = versMonde(lon, lat), { q, r } = worldToHex(x, z); return grid.get(q, r) || null; };
  for (let i = 1; i < ESTUAIRE.length; i++) for (let k = 0; k <= 40; k++) {
    const [la, lo] = [0, 1].map(j => ESTUAIRE[i - 1][j] + (ESTUAIRE[i][j] - ESTUAIRE[i - 1][j]) * k / 40), c = caseDe0(lo, la); if (!c) continue;
    h[c.i] = -0.4; if (la > 45.35) for (const n of c.n) if (n && caseDe0(lo - 0.06, la + 0.03) === n) h[n.i] = -0.4;
  } }
for (const c of grid.cells) {
  const lon = c.lon, lat = c.lat, x = h[c.i];
  if (x < 0) { biome[c.i] = c.n.some(n => n && h[n.i] >= 0) || x > -0.5 ? 'shallow' : 'deep'; if (biome[c.i] === 'shallow' && x === -1) h[c.i] = -0.4; continue; }
  const cote = c.n.some(n => n && h[n.i] < 0 && h[n.i] <= -0.4), landes = dept[c.i] === '40' || (dept[c.i] === '33' && lat < 44.75 && lon < -0.4);
  const v = fbm(bruit, lon * 6 + 9, lat * 6, 2);
  biome[c.i] = x >= 3.0 ? 'snow' : x >= 2.1 ? 'rock' : cote && lon < -0.9 ? 'beach' : landes ? 'forest' : x >= 1.2 ? (v > 0 ? 'forest' : 'meadow') : v > 0.25 ? 'forest' : v > -0.1 ? 'meadow' : 'grass';
}

// les fleuves : des chaînes de cases voisines, d'amont en aval
const caseDe = (lon, lat) => { const [x, z] = versMonde(lon, lat), { q, r } = worldToHex(x, z); return grid.get(q, r) || null; };
const GARDES = new Set(['Nive', 'Leyre', 'Dronne', 'Dropt', 'Baïse', 'Gers', 'Ciron']);
const rivieres = [], larges = []; // (la largeur du ruban de chaque fleuve : selon son rang)
for (const R of geo.rivers) {
  if (R.rank > 2 && !GARDES.has(R.name)) continue;
  const ch = [];
  for (let i = 1; i < R.pts.length; i++) {
    const [a, b] = [R.pts[i - 1], R.pts[i]], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) * ECH * 4));
    for (let k = 0; k <= n; k++) {
      const c = caseDe(a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n); if (!c || ch[ch.length - 1] === c) continue;
      const j = ch.indexOf(c); if (j >= 0) { ch.length = j + 1; continue; } // (une boucle : coupée)
      if (ch.length && hexDistance(ch[ch.length - 1], c) > 1) { const p = ch[ch.length - 1]; const pont = p.n.find(m => m && hexDistance(m, c) === 1); if (pont && !ch.includes(pont)) ch.push(pont); }
      ch.push(c);
    }
  }
  const terre = ch.filter(c => h[c.i] >= 0);
  if (terre.length < 3) continue;
  if (h[ch[0].i] < 0 || h[terre[0].i] < h[terre[terre.length - 1].i]) ch.reverse(); // (vers la mer, vers le bas)
  rivieres.push(ch.map(c => c.i)); larges.push(R.rank === 1 ? 2.4 : R.rank === 2 ? 1.6 : 1.1);
}
// les vallées : une case de fleuve n'est pas plus haute que ses rives ni que la case d'amont
const fleuve = new Set(rivieres.flat());
for (const i of fleuve) { const rives = grid.cells[i].n.filter(n => n && !fleuve.has(n.i) && h[n.i] >= 0); if (rives.length && h[i] >= 0) h[i] = Math.max(0.14, Math.min(h[i], ...rives.map(n => h[n.i]))); }
for (const ch of rivieres) for (let k = 1; k < ch.length; k++) if (h[ch[k]] > h[ch[k - 1]] && h[ch[k - 1]] >= 0) h[ch[k]] = h[ch[k - 1]];

for (const i of fleuve) if (h[i] >= 0 && h[i] < 2.1) biome[i] = 'grass'; // (pas de forêt sur le fleuve : il se voit)
const villes = Object.fromEntries(Object.entries(places).map(([nom, [lat, lon]]) => [nom, [Math.round(lat * 1e4) / 1e4, Math.round(lon * 1e4) / 1e4]]));
const BIOMES = ['deep', 'shallow', 'beach', 'grass', 'meadow', 'forest', 'rock', 'snow'];
const code = (x) => '0123456789abcdefghijklmnopqrstuvwxyz'[Math.round((x + 1) / 0.14)];
const sortie = join(resolve(dirname(fileURLToPath(import.meta.url)), '..'), 'src/aquitaine/donnees.js');
mkdirSync(dirname(sortie), { recursive: true });
writeFileSync(sortie, `// Fabriqué par outils/aquitaine.mjs d'après la géographie de web_conquete (game/data/geo_v2.json, villes de geo_v1.json) : ne pas modifier à la main.
// ${L} × ${H} cases de ${KM} km (rectGrid) ; h : hauteur codée (chiffre base 36 × 0,14 − 1) ; b : biome (indice de BIOMES) ; rivieres : chaînes d'indices de cases, d'amont en aval.
export const AQUITAINE = ${JSON.stringify({ L, H, km: Number(KM), LON0, LAT1, COS, ECH, BIOMES, h: Array.from(h, code).join(''), b: biome.map(x => BIOMES.indexOf(x)).join(''), rivieres, larges, villes })};
`);
console.log(`${sortie} : ${L} × ${H} cases, ${h.filter(x => x >= 0).length} de terre, ${rivieres.length} fleuves, ${Object.keys(villes).length} villes`);
