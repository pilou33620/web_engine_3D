// Fabrique la carte de la France entière en hexagones (src/france/donnees.js) :
//   node outils/france.mjs <web_conquete> <dossier natural-earth> [km par case, 22 par défaut]
// Sources : les pays du théâtre d'Europe de web_conquete (game/data/europe.json : terres, lacs ; villes de places_europe.json ;
// relief CRETES_5 et MASSIFS_5 de rust/conquete/src/geo.rs) et Natural Earth 10m (v5.1.2 : ne_10m_rivers_lake_centerlines,
// ne_10m_rivers_europe, ne_10m_lakes) pour les fleuves et les lacs. L'estuaire de la Gironde est tracé à la main.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { rectGrid, worldToHex, hexDistance } from '../src/engine/hex.js';
import { makeNoise2D, fbm } from '../src/engine/noise.js';

const [, , WC, NE, KM = '22'] = process.argv;
if (!WC || !NE) { console.error('usage : node outils/france.mjs <web_conquete> <dossier natural-earth> [km]'); process.exit(1); }
const lire = f => JSON.parse(readFileSync(f, 'utf8'));
const eur = lire(join(WC, 'game/data/europe.json')), places = lire(join(WC, 'game/data/places_europe.json'));
const LON0 = -5.2, LON1 = 9.7, LAT0 = 41.3, LAT1 = 51.2; // de la pointe de Bretagne à l'Alsace, de la Corse à la mer du Nord
const COS = Math.cos((LAT0 + LAT1) / 2 * Math.PI / 180), ECH = 111 / (Number(KM) / Math.sqrt(3));
const L = Math.ceil((LON1 - LON0) * COS * ECH / Math.sqrt(3)) + 1, H = Math.ceil((LAT1 - LAT0) * ECH / 1.5) + 1;
const versLonLat = (x, z) => [LON0 + x / (COS * ECH), LAT1 - z / ECH];
const versMonde = (lon, lat) => [(lon - LON0) * COS * ECH, (LAT1 - lat) * ECH];
const dans = (lon, lat, ring) => { let o = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [xi, yi] = ring[i], [xj, yj] = ring[j]; if ((yi > lat) !== (yj > lat) && lon < (xj - xi) * (lat - yi) / (yj - yi) + xi) o = !o; } return o; };
const boite = (ring) => { let a = Infinity, b = -Infinity, c = Infinity, d = -Infinity; for (const [x, y] of ring) { a = Math.min(a, x); b = Math.max(b, x); c = Math.min(c, y); d = Math.max(d, y); } return [a, b, c, d]; };
const proche = ([a, b, c, d]) => b > LON0 - 1 && a < LON1 + 1 && d > LAT0 - 1 && c < LAT1 + 1;
const TERRES = [...Object.entries(eur.depts).flatMap(([k, p]) => p.rings.map(r => ({ pays: k, r, b: boite(r) }))), ...eur.lands.map(l => ({ pays: null, r: l.ring, b: boite(l.ring) }))].filter(t => proche(t.b));
const paysDe = (lon, lat) => TERRES.find(t => lon >= t.b[0] && lon <= t.b[1] && lat >= t.b[2] && lat <= t.b[3] && dans(lon, lat, t.r));
const lacsNE = lire(join(NE, 'ne_10m_lakes.geojson')).features.flatMap(f => (f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates).map(p => p[0]));
const LACS = [...eur.waters.map(w => w.ring), ...lacsNE].map(r => ({ r, b: boite(r) })).filter(l => proche(l.b));
const lac = (lon, lat) => LACS.some(l => lon >= l.b[0] && lon <= l.b[1] && lat >= l.b[2] && lat <= l.b[3] && dans(lon, lat, l.r));

// le relief : lignes de crête et massifs du théâtre d'Europe (geo.rs), en « hauteur » de web_conquete (> 0,8 montagne)
const rs = readFileSync(join(WC, 'rust/conquete/src/geo.rs'), 'utf8'), bloc = (nom) => rs.slice(rs.indexOf(`pub const ${nom}`), rs.indexOf('];', rs.indexOf(`pub const ${nom}`)));
const nombres = s => [...s.matchAll(/-?\d+\.\d+/g)].map(m => +m[0]);
const CRETES = bloc('CRETES_5').split('\n').slice(1).filter(l => l.includes('&[')).map(l => { const [a, w] = nombres(l.slice(0, l.indexOf('&['))), p = nombres(l.slice(l.indexOf('&['), l.indexOf('])'))); return [a, w, p.reduce((o, x, i) => (i % 2 ? o[o.length - 1].push(x) : o.push([x]), o), [])]; });
const MASSIFS = nombres(bloc('MASSIFS_5').split('\n').slice(1).map(l => l.split('//')[0]).join(' ')).reduce((o, x, i) => (i % 4 ? o[o.length - 1].push(x) : o.push([x]), o), []);
const dSeg = (p, a, b) => { const k = (x) => [x[0], x[1] * COS], [px, py] = k(p), [ax, ay] = k(a), [bx, by] = k(b), dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(px - ax - t * dx, py - ay - t * dy); };
const bruit = makeNoise2D('france');
function relief(lat, lon) {
  let e = 0;
  for (const [amp, w, P] of CRETES) { let d = Infinity; for (let i = 1; i < P.length; i++) d = Math.min(d, dSeg([lat, lon], P[i - 1], P[i])); e = Math.max(e, amp * Math.exp(-((d / w) ** 2))); }
  for (const [la, lo, amp, r] of MASSIFS) e += amp * Math.exp(-((Math.hypot(lat - la, (lon - lo) * COS) / r) ** 2));
  return e + fbm(bruit, lon * 2, lat * 2, 3) * 0.12 * (0.3 + e);
}

const grid = rectGrid(L, H, 'france'), N = grid.cells.length, h = new Float32Array(N), biome = new Array(N), pays = new Array(N);
const caseDe = (lon, lat) => { const [x, z] = versMonde(lon, lat), { q, r } = worldToHex(x, z); return grid.get(q, r) || null; };
for (const c of grid.cells) {
  const [lon, lat] = versLonLat(c.x, c.z); c.lon = lon; c.lat = lat;
  const t = paysDe(lon, lat); pays[c.i] = t?.pays || null;
  if (!t) { h[c.i] = -1; continue; }
  if (lac(lon, lat)) { h[c.i] = -0.3; continue; }
  h[c.i] = Math.max(0.14, Math.round((0.14 + Math.max(0, relief(lat, lon)) * 1.9) / 0.14) * 0.14);
}
// l'estuaire de la Gironde (les terres du théâtre le couvrent) : les cases que traverse son axe
const ESTUAIRE = [[45.03, -0.56], [45.3, -0.78], [45.58, -1.06], [45.66, -1.2]];
for (let i = 1; i < ESTUAIRE.length; i++) for (let k = 0; k <= 30; k++) { const c = caseDe(...[1, 0].map(j => ESTUAIRE[i - 1][j] + (ESTUAIRE[i][j] - ESTUAIRE[i - 1][j]) * k / 30)); if (c) h[c.i] = -0.4; }

// les fleuves : Natural Earth (lignes de grands fleuves, puis les rivières d'Europe), en chaînes de cases, d'amont en aval
const RANG = { ne_10m_rivers_lake_centerlines: 9, ne_10m_rivers_europe: 11 };
const lignes = Object.entries(RANG).flatMap(([f, max]) => lire(join(NE, f + '.geojson')).features.filter(x => x.properties.scalerank <= max && (x.properties.featurecla || '').startsWith('River'))
  .flatMap(x => (x.geometry.type === 'MultiLineString' ? x.geometry.coordinates : [x.geometry.coordinates]).map(pts => ({ nom: x.properties.name, rang: x.properties.scalerank, pts }))))
  .filter(l => l.pts.some(([x, y]) => x > LON0 && x < LON1 && y > LAT0 && y < LAT1))
  .filter(l => l.rang <= 6 || l.pts.filter((p, i) => i % 5 === 0).some(([x, y]) => paysDe(x, y)?.pays === 'FR')); // (hors de France : les seuls grands fleuves, Rhin, Èbre, Pô…)
const rivieres = [], larges = [], noms = [];
for (const R of lignes) {
  const ch = [];
  for (let i = 1; i < R.pts.length; i++) {
    const [a, b] = [R.pts[i - 1], R.pts[i]], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) * ECH * 4));
    for (let k = 0; k <= n; k++) {
      const c = caseDe(a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n); if (!c || ch[ch.length - 1] === c) continue;
      const j = ch.indexOf(c); if (j >= 0) { ch.length = j + 1; continue; }
      if (ch.length && hexDistance(ch[ch.length - 1], c) > 1) { const p = ch[ch.length - 1], pont = p.n.find(m => m && hexDistance(m, c) === 1); if (pont && !ch.includes(pont)) ch.push(pont); }
      ch.push(c);
    }
  }
  const terre = ch.filter(c => h[c.i] >= 0);
  if (terre.length < 3) continue;
  if (h[ch[0].i] < 0 || h[terre[0].i] < h[terre[terre.length - 1].i]) ch.reverse();
  rivieres.push(ch.map(c => c.i)); larges.push(R.rang <= 5 ? 2.4 : R.rang <= 8 ? 1.8 : 1.2); noms.push(R.nom);
}
const fleuve = new Set(rivieres.flat());
for (const i of fleuve) { const rives = grid.cells[i].n.filter(n => n && !fleuve.has(n.i) && h[n.i] >= 0); if (rives.length && h[i] >= 0) h[i] = Math.max(0.14, Math.min(h[i], ...rives.map(n => h[n.i]))); }
for (const ch of rivieres) for (let k = 1; k < ch.length; k++) if (h[ch[k]] > h[ch[k - 1]] && h[ch[k - 1]] >= 0) h[ch[k]] = h[ch[k - 1]];

for (const c of grid.cells) {
  const lon = c.lon, lat = c.lat, x = h[c.i];
  if (x < 0) { biome[c.i] = c.n.some(n => n && h[n.i] >= 0) || x > -0.5 ? 'shallow' : 'deep'; if (biome[c.i] === 'shallow' && x === -1) h[c.i] = -0.4; continue; }
  const cote = c.n.some(n => n && h[n.i] <= -0.4), landes = lat > 43.8 && lat < 44.8 && lon > -1.3 && lon < -0.4, v = fbm(bruit, lon * 4 + 9, lat * 4, 2);
  biome[c.i] = x >= 3.0 ? 'snow' : x >= 2.1 ? 'rock' : fleuve.has(c.i) ? 'grass' : cote && v < 0 ? 'beach' : landes ? 'forest' : x >= 1.2 ? (v > 0 ? 'forest' : 'meadow') : v > 0.25 ? 'forest' : v > -0.1 ? 'meadow' : 'grass';
}

const villes = Object.fromEntries(places.filter(p => p[2] > LON0 && p[2] < LON1 && p[1] > LAT0 && p[1] < LAT1).map(p => [p[0], [p[1], p[2]]]));
const BIOMES = ['deep', 'shallow', 'beach', 'grass', 'meadow', 'forest', 'rock', 'snow'];
const code = (x) => '0123456789abcdefghijklmnopqrstuvwxyz'[Math.round((x + 1) / 0.14)];
const sortie = join(resolve(dirname(fileURLToPath(import.meta.url)), '..'), 'src/france/donnees.js');
mkdirSync(dirname(sortie), { recursive: true });
writeFileSync(sortie, `// Fabriqué par outils/france.mjs (théâtre d'Europe de web_conquete, fleuves et lacs de Natural Earth 10m) : ne pas modifier à la main.
// ${L} × ${H} cases de ${KM} km (rectGrid) ; h : hauteur codée (chiffre base 36 × 0,14 − 1) ; b : biome (indice de BIOMES) ; pays : code de pays du théâtre par case
// ('.' : mer) ; rivieres : chaînes d'indices de cases, d'amont en aval (larges : leur largeur, noms : leurs noms).
export const FRANCE = ${JSON.stringify({ L, H, km: Number(KM), LON0, LAT1, COS, ECH, BIOMES, h: Array.from(h, code).join(''), b: biome.map(x => BIOMES.indexOf(x)).join(''), pays: pays.map(p => p || '..').join(''), rivieres, larges, noms, villes })};
`);
console.log(`${sortie} : ${L} × ${H} cases, ${h.filter(x => x >= 0).length} de terre, ${rivieres.length} fleuves (${[...new Set(noms)].join(', ')}), ${Object.keys(villes).length} villes`);
