// Fabrique la carte de la France entière en hexagones (src/france/donnees.js) :
//   node outils/france.mjs <web_conquete> <dossier natural-earth> [km par case, 15 par défaut]
// Sources : les terres et les lacs du théâtre d'Europe de web_conquete (game/data/europe.json, villes de places_europe.json) ;
// Natural Earth 10m v5.1.2 (ne_10m_rivers_lake_centerlines, ne_10m_rivers_europe, ne_10m_lakes) pour les fleuves et les lacs.
// Le relief (sommets, crêtes et plateaux en mètres), les régions (forêts, plaines à blé, bocage, vignobles, marais) et les estuaires
// sont écrits à la main d'après la géographie réelle.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { rectGrid, worldToHex, hexDistance } from '../src/engine/hex.js';
import { makeNoise2D, fbm } from '../src/engine/noise.js';

const [, , WC, NE, KM = '15'] = process.argv;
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
const km = (lat1, lon1, lat2, lon2) => Math.hypot((lat1 - lat2) * 111, (lon1 - lon2) * 111 * COS);

// ── Le relief, en mètres : crêtes [demi-largeur km, [[lat, lon, altitude], …]] et massifs [lat, lon, altitude, rayon km] ─────
const CRETES = [
  [35, [[43.85, 7.45, 1500], [44.1, 7.2, 2700], [44.45, 6.9, 3100], [44.85, 6.6, 3500], [45.3, 6.75, 3600], [45.83, 6.86, 4600], [46.0, 7.6, 4300], [46.5, 8.1, 4000], [46.65, 9.0, 3200], [46.8, 9.8, 3000]]], // Alpes (Mercantour, Écrins, Vanoise, Mont-Blanc, Valais, Oberland, Grisons)
  [22, [[44.15, 5.75, 1600], [44.75, 5.55, 2000], [45.25, 5.85, 2000], [45.65, 6.2, 2100], [46.0, 6.45, 2400], [46.3, 6.8, 2200]]], // Préalpes (Vercors, Chartreuse, Bauges, Aravis, Chablais)
  [20, [[45.15, 6.05, 2800], [44.9, 6.3, 3900], [44.65, 6.35, 3000]]], // Belledonne, Écrins
  [28, [[43.32, -1.6, 700], [43.05, -1.0, 2000], [42.85, -0.4, 3000], [42.75, 0.1, 3200], [42.63, 0.66, 3400], [42.6, 1.45, 2950], [42.5, 2.05, 2900], [42.48, 2.5, 2750], [42.45, 3.05, 1100]]], // Pyrénées (Anie, Balaïtous, Vignemale, Aneto, Andorre, Carlit, Canigou)
  [22, [[46.2, 5.9, 1700], [46.55, 6.15, 1500], [47.0, 6.6, 1250], [47.35, 7.05, 900]]], // Jura
  [16, [[47.75, 6.95, 1250], [47.9, 7.0, 1420], [48.15, 7.1, 1300], [48.45, 7.2, 1000], [48.85, 7.3, 550]]], // Vosges
  [16, [[47.85, 8.05, 1490], [48.3, 8.25, 1100], [48.7, 8.4, 900]]], // Forêt-Noire
  [16, [[42.95, 9.35, 1300], [42.6, 9.0, 2400], [42.38, 8.95, 2700], [42.1, 9.1, 2300], [41.8, 9.2, 2100], [41.5, 9.15, 1300]]], // Corse (Cinto, Rotondo, Renoso)
  [30, [[43.15, -6.0, 1800], [43.15, -4.85, 2650], [43.05, -3.6, 1800], [42.95, -2.5, 1400]]], // monts Cantabriques
  [25, [[44.4, 8.6, 1100], [44.3, 9.6, 1700], [44.2, 10.4, 2100]]], // Apennin ligure
];
const MASSIFS = [
  [45.35, 2.9, 950, 110], [45.06, 2.7, 1850, 28], [45.53, 2.81, 1880, 22], [45.78, 2.95, 1450, 16], [44.65, 3.0, 1450, 30], [44.85, 3.45, 1500, 28], // Massif central, Cantal, monts Dore, chaîne des Puys, Aubrac, Margeride
  [44.4, 3.75, 1650, 32], [45.65, 3.8, 1600, 22], [45.35, 4.6, 1400, 16], [44.9, 4.2, 1750, 22], [43.45, 2.4, 1100, 22], [45.65, 2.0, 950, 50], [44.2, 3.2, 1000, 38], // Cévennes, Forez, Pilat, Mézenc, Montagne Noire, Millevaches, Causses
  [47.1, 4.0, 850, 28], [50.0, 4.8, 550, 45], [50.3, 6.8, 700, 45], [48.4, -3.9, 380, 30], [48.3, -2.0, 250, 80], [48.6, -0.5, 400, 35], // Morvan, Ardenne, Eifel, monts d'Arrée, Armorique, bocage normand
  [43.25, 6.3, 700, 20], [43.45, 5.7, 1000, 18], [44.17, 5.28, 1900, 14], [43.8, 5.4, 1100, 14], [44.1, 6.4, 2100, 40], [43.9, 7.0, 1800, 30], // Maures, Sainte-Baume, Ventoux, Luberon, Alpes de Haute-Provence, arrière-pays niçois
  [47.8, 5.0, 480, 45], [47.2, 4.8, 600, 18], [48.7, 6.3, 350, 60], [46.0, 4.5, 800, 25], [45.75, 4.45, 900, 18], // plateau de Langres, côte d'Or, plateau lorrain, Beaujolais, monts du Lyonnais
  [41.6, -3.5, 850, 220], [41.8, -2.2, 2000, 40], [46.8, 7.5, 900, 60], // meseta et système ibérique, plateau suisse
];
const bruit = makeNoise2D('france');
function dSeg(la, lo, a, b) { const ax = (a[1] - lo) * COS * 111, ay = (a[0] - la) * 111, bx = (b[1] - lo) * COS * 111, by = (b[0] - la) * 111, dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, -(ax * dx + ay * dy) / (dx * dx + dy * dy || 1))); return [Math.hypot(ax + t * dx, ay + t * dy), a[2] + (b[2] - a[2]) * t]; }
function altitude(lat, lon) {
  let m = 90 + fbm(bruit, lon * 3, lat * 3, 3) * 90; // (les plaines ondulent un peu)
  for (const [w, P] of CRETES) for (let i = 1; i < P.length; i++) { const [d, alt] = dSeg(lat, lon, P[i - 1], P[i]); m = Math.max(m, alt * Math.exp(-((d / w) ** 2))); }
  for (const [la, lo, alt, r] of MASSIFS) m = Math.max(m, alt * Math.exp(-((km(lat, lon, la, lo) / r) ** 2)));
  return m * (1 + fbm(bruit, lon * 5 + 3, lat * 5, 3) * 0.25 * Math.min(1, m / 800)); // (les montagnes : creusées de vallées, hérissées de sommets)
}
/** Mètres → hauteur du moteur (marches de 0,14) : plaines basses, collines, montagnes, neiges éternelles. */
const hauteur = m => { const h = m < 500 ? 0.14 + m / 500 * 0.28 : m < 1500 ? 0.42 + (m - 500) / 1000 * 0.84 : 1.26 + (m - 1500) / 1000 * 0.7; return Math.max(0.14, Math.round(h / 0.14) * 0.14); };

// ── Les régions : [biome ou paysage, lat, lon, rayon km] ; paysages : 'ble' (plaine à blé), 'bocage', 'vigne', 'marais'
const REGIONS = [
  ['forest', 44.25, -0.85, 75], ['forest', 47.55, 1.9, 35], ['forest', 47.95, 2.1, 18], ['forest', 48.4, 2.65, 14], ['forest', 48.65, 1.8, 14], ['forest', 49.35, 2.9, 14],
  ['forest', 49.1, 4.95, 18], ['forest', 48.4, 4.6, 18], ['forest', 47.0, 5.5, 25], ['forest', 49.6, 4.6, 30], ['forest', 48.0, 6.8, 40], // Landes, Sologne, Orléans, Fontainebleau, Rambouillet, Compiègne, Argonne, Orient, Chaux, Ardenne, Vosges
  ['ble', 48.25, 1.6, 50], ['ble', 48.65, 3.1, 40], ['ble', 48.9, 4.25, 45], ['ble', 49.8, 2.6, 60], ['ble', 49.1, -0.3, 25], ['ble', 50.6, 3.0, 40], ['ble', 48.3, 7.55, 25],
  ['ble', 45.9, 3.3, 20], ['ble', 43.5, 1.8, 30], ['ble', 46.55, 0.2, 35], ['ble', 46.95, 2.25, 30], ['ble', 49.5, 1.0, 35], // Beauce, Brie, Champagne crayeuse, Picardie, plaine de Caen, Flandres, Alsace, Limagne, Lauragais, Poitou, Champagne berrichonne, pays de Caux
  ['bocage', 48.2, -3.0, 140], ['bocage', 48.7, -0.9, 60], ['bocage', 46.7, -1.3, 55], ['bocage', 47.5, -0.7, 50], ['bocage', 45.8, 1.4, 70], ['bocage', 46.4, 4.2, 40], ['bocage', 43.3, -1.3, 30], ['bocage', 49.6, -1.2, 30], // Bretagne, Normandie, Vendée, Anjou, Limousin, Charolais, Pays basque, Cotentin
  ['vigne', 44.95, -0.4, 35], ['vigne', 47.1, 4.85, 15], ['vigne', 49.05, 4.0, 18], ['vigne', 47.3, 0.4, 30], ['vigne', 43.35, 3.2, 45], ['vigne', 44.3, 4.8, 25], ['vigne', 48.15, 7.3, 10], ['vigne', 45.7, -0.3, 22], ['vigne', 46.1, 4.7, 15], // Bordelais, Bourgogne, Champagne, Val de Loire, Languedoc, Côtes du Rhône, Alsace, Cognac, Beaujolais
  ['marais', 43.55, 4.55, 18], ['marais', 46.35, -1.0, 15], ['marais', 47.35, -2.2, 8], ['marais', 46.0, 5.0, 12], // Camargue, Marais poitevin, Brière, Dombes
];
const regionDe = (lat, lon) => { let best = null, bd = Infinity; for (const R of REGIONS) { const d = km(lat, lon, R[1], R[2]) / R[3]; if (d < 1 && d < bd) { bd = d; best = R[0]; } } return best; };

const grid = rectGrid(L, H, 'france'), N = grid.cells.length, h = new Float32Array(N), biome = new Array(N), pays = new Array(N), paysage = new Array(N).fill('.');
const caseDe = (lon, lat) => { const [x, z] = versMonde(lon, lat), { q, r } = worldToHex(x, z); return grid.get(q, r) || null; };
for (const c of grid.cells) {
  const [lon, lat] = versLonLat(c.x, c.z); c.lon = lon; c.lat = lat;
  const t = paysDe(lon, lat); pays[c.i] = t?.pays || null;
  if (!t) { h[c.i] = -1; continue; }
  if (lac(lon, lat)) { h[c.i] = -0.3; continue; }
  c.m = altitude(lat, lon); h[c.i] = hauteur(c.m);
}
// les estuaires que les terres du théâtre couvrent : la Gironde (deux cases de large vers la mer), la Seine, la Loire
for (const [P, large] of [[[[45.03, -0.56], [45.3, -0.78], [45.58, -1.06], [45.66, -1.2]], 1], [[[49.43, 0.35], [49.45, 0.1]], 0], [[[47.25, -1.85], [47.27, -2.2]], 0]])
  for (let i = 1; i < P.length; i++) for (let k = 0; k <= 30; k++) { const la = P[i - 1][0] + (P[i][0] - P[i - 1][0]) * k / 30, lo = P[i - 1][1] + (P[i][1] - P[i - 1][1]) * k / 30, c = caseDe(lo, la); if (c) h[c.i] = -0.4; if (large && la > 45.35) { const d = caseDe(lo - 0.08, la + 0.04); if (d && d.m < 300) h[d.i] = -0.4; } }

// ── Les fleuves : les principaux, d'un seul tenant, sans zigzag, jusqu'à la mer ou à leur confluent ─────────
const NOMS = { Rhein: 'Rhin', Rhine: 'Rhin', Rhne: 'Rhône', Sane: 'Saône', Mosel: 'Moselle', Maas: 'Meuse', Schelde: 'Escaut', Ebro: 'Èbre', Po: 'Pô', Donau: 'Danube', 'Le gave de Pau': 'Gave de Pau' };
const LARGEUR = { Loire: 2.8, Seine: 2.6, Rhône: 2.8, Garonne: 2.6, Rhin: 2.8, Dordogne: 2.0, Meuse: 1.9, Moselle: 1.9, Saône: 2.0, Marne: 1.7, Allier: 1.7, Lot: 1.6, Tarn: 1.6, Charente: 1.6, Adour: 1.7, Vienne: 1.7, Cher: 1.5,
  Durance: 1.6, Doubs: 1.5, Escaut: 1.6, Pô: 2.4, Èbre: 2.2, Yonne: 1.4, Aube: 1.3, Somme: 1.4, Vilaine: 1.4, Aude: 1.3, Creuse: 1.3, Sarthe: 1.3, Eure: 1.2, Aveyron: 1.2, Ariège: 1.3, Sarre: 1.2, Ill: 1.2, 'Gave de Pau': 1.3, Aare: 1.4 };
// un fleuve : d'une seule source, celle qui le trace le plus long dans la carte (les deux fichiers coupent parfois le cours supérieur)
const parSource = ['ne_10m_rivers_lake_centerlines', 'ne_10m_rivers_europe'].map(f => {
  const m = {};
  for (const x of lire(join(NE, f + '.geojson')).features) {
    const nom = NOMS[x.properties.name] || x.properties.name; if (!LARGEUR[nom] || !(x.properties.featurecla || '').startsWith('River')) continue;
    for (const pts of x.geometry.type === 'MultiLineString' ? x.geometry.coordinates : [x.geometry.coordinates]) if (pts.some(([a, b]) => a > LON0 && a < LON1 && b > LAT0 && b < LAT1)) (m[nom] ||= []).push({ nom, pts });
  }
  return m;
});
const longueur = ls => (ls || []).reduce((s, l) => s + l.pts.reduce((t, p, i) => i ? t + Math.hypot(p[0] - l.pts[i - 1][0], p[1] - l.pts[i - 1][1]) : t, 0), 0);
const lignes = Object.keys(LARGEUR).flatMap(nom => { const [a, b] = parSource.map(m => m[nom]); return (longueur(a) >= longueur(b) ? a : b) || []; });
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
  for (let fait = true; fait;) { fait = false; for (let k = 1; k + 1 < ch.length; k++) if (hexDistance(ch[k - 1], ch[k + 1]) === 1) { ch.splice(k, 1); fait = true; } } // (sans zigzag : une case de trop entre deux voisines)
  const terre = ch.filter(c => h[c.i] >= 0);
  if (terre.length < 3) continue;
  if (h[ch[0].i] < 0 || h[terre[0].i] < h[terre[terre.length - 1].i]) ch.reverse(); // (vers la mer, vers le bas)
  while (ch.length && h[ch[0].i] < 0) ch.shift(); // (la source sur la terre)
  const k = ch.findIndex(c => h[c.i] < 0); if (k > 0) ch.length = k + 1; // (s'arrête à la première eau : la mer, un lac, un estuaire)
  rivieres.push(ch); larges.push(LARGEUR[R.nom]); noms.push(R.nom);
}
// l'embouchure : un fleuve qui finit sur la terre sans confluent rejoint la mer la plus proche (à 3 cases au plus)
for (const ch of rivieres) {
  const fin = ch[ch.length - 1]; if (h[fin.i] < 0 || rivieres.some(o => o !== ch && o.slice(0, -1).includes(fin))) continue;
  const mer = grid.within(fin, 3).filter(c => h[c.i] < 0).sort((a, b) => hexDistance(a, fin) - hexDistance(b, fin))[0];
  const p = mer && grid.path(fin, mer, (a, b) => h[b.i] < 0 && b !== mer ? Infinity : 1); if (p) ch.push(...p.slice(1));
}
const fleuve = new Set(rivieres.flatMap(ch => ch.map(c => c.i)));
for (const i of fleuve) { const rives = grid.cells[i].n.filter(n => n && !fleuve.has(n.i) && h[n.i] >= 0); if (rives.length && h[i] >= 0) h[i] = Math.max(0.14, Math.min(h[i], ...rives.map(n => h[n.i]))); }
for (const ch of rivieres) for (let k = 1; k < ch.length; k++) if (h[ch[k].i] > h[ch[k - 1].i] && h[ch[k - 1].i] >= 0) h[ch[k].i] = h[ch[k - 1].i];

// ── Biomes et paysages ─────────
for (const c of grid.cells) {
  const x = h[c.i];
  if (x < 0) { biome[c.i] = c.n.some(n => n && h[n.i] >= 0) || x > -0.5 ? 'shallow' : 'deep'; if (biome[c.i] === 'shallow' && x === -1) h[c.i] = -0.4; continue; }
  const m = c.m ?? 0, reg = regionDe(c.lat, c.lon), cote = c.n.some(n => n && h[n.i] <= -0.4), v = fbm(bruit, c.lon * 4 + 9, c.lat * 4, 2);
  const med = (c.lat < 44.2 && c.lon > 3 && m < 600) || (pays[c.i] === 'ES' && m < 2000); // (le Midi méditerranéen et l'Espagne : garrigue, champs, peu de forêts)
  biome[c.i] = m > 3200 ? 'snow' : m > 2400 ? 'rock' : m > 1900 ? 'meadow' : fleuve.has(c.i) ? 'grass' : cote && (v < 0 || med) && m < 200 ? 'beach'
    : reg === 'marais' ? 'marsh' : reg === 'forest' ? 'forest' : reg === 'ble' || reg === 'vigne' ? 'grass' : m > 700 && !med ? (v > -0.2 ? 'forest' : 'meadow')
    : reg === 'bocage' ? (v > 0.15 ? 'forest' : 'meadow') : med ? (v > 0.3 ? 'forest' : 'grass') : v > 0.25 ? 'forest' : v > -0.1 ? 'meadow' : 'grass';
  if (biome[c.i] === 'marsh') h[c.i] = 0.14;
  paysage[c.i] = { ble: 'b', bocage: 'o', vigne: 'v', marais: 'm', forest: 'f' }[reg] || (m > 1200 ? 'M' : '.');
}

const villes = Object.fromEntries(places.filter(p => p[2] > LON0 && p[2] < LON1 && p[1] > LAT0 && p[1] < LAT1).map(p => [p[0], [p[1], p[2]]]));
const BIOMES = ['deep', 'shallow', 'beach', 'grass', 'meadow', 'forest', 'rock', 'snow', 'marsh'];
const code = (x) => '0123456789abcdefghijklmnopqrstuvwxyz'[Math.round((x + 1) / 0.14)];
const sortie = join(resolve(dirname(fileURLToPath(import.meta.url)), '..'), 'src/france/donnees.js');
mkdirSync(dirname(sortie), { recursive: true });
writeFileSync(sortie, `// Fabriqué par outils/france.mjs (théâtre d'Europe de web_conquete, fleuves et lacs de Natural Earth 10m, relief et régions écrits à la main) : ne pas modifier à la main.
// ${L} × ${H} cases de ${KM} km (rectGrid) ; h : hauteur codée (chiffre base 36 × 0,14 − 1) ; b : biome (indice de BIOMES) ; pays : code de pays par case ('..' : mer) ;
// paysage : b plaine à blé, o bocage, v vignoble, m marais, f grande forêt, M montagne, . autre ; rivieres : chaînes d'indices de cases, d'amont en aval (larges, noms).
export const FRANCE = ${JSON.stringify({ L, H, km: Number(KM), LON0, LAT1, COS, ECH, BIOMES, h: Array.from(h, code).join(''), b: biome.map(x => BIOMES.indexOf(x)).join(''), pays: pays.map(p => p || '..').join(''), paysage: paysage.join(''), rivieres: rivieres.map(ch => ch.map(c => c.i)), larges, noms, villes })};
`);
console.log(`${sortie} : ${L} × ${H} cases, ${h.filter(x => x >= 0).length} de terre, ${rivieres.length} fleuves (${noms.join(', ')}), ${Object.keys(villes).length} villes`);
