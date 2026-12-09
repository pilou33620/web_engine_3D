// Style de routes 'bords' (Roads.setStyle) : la chaussée longe les bords des cases. Vérifie : aucune erreur, géométrie non vide,
// tronçons de deux cases voisines raccordés au même point du côté commun, voitures sur la chaussée, et style par défaut inchangé.
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const b = await chromium.launch(), errs = [];
const p = await b.newPage({ viewport: { width: 800, height: 500 } });
p.on('pageerror', e => errs.push(String(e)));
await p.goto(`${new URL('../index.html', import.meta.url)}?carte=ile&forme=plaine&epoque=moderne&contenu=quartiers`);
await p.waitForFunction(() => window.hexa?.grid && !document.querySelector('#splash.on'), null, { timeout: 180000 });
const R = await p.evaluate(() => {
  const e = hexa, G = e.grid, Rd = e.roads;
  const sig = () => { let tri = 0, sum = 0; Rd.group.traverse(o => { if (!o.isMesh) return; const a = o.geometry.attributes.position; tri += a.count / 3 * (o.count || 1); for (let i = 0; i < a.array.length; i += 97) sum += a.array[i]; }); return `${tri}:${sum.toFixed(3)}:${Rd.lamps.length}`; };
  const defaut = Rd.style, avant = sig();
  Rd.setStyle('bords');
  const routes = G.cells.filter(c => c.road && !c.river), apres = sig(), tri = +apres.split(':')[0];
  // raccords : vu de chaque case, le chemin vers la voisine finit au même point du côté commun
  let paires = 0, ecart = 0, sansChemin = 0;
  for (const c of routes) for (const v of c.n) {
    if (!v || !v.road || v.river || !Rd.traces.get(c)?.att.has(c.n.indexOf(v))) continue;
    const a = Rd.versBord(c, v), w = Rd.versBord(v, c);
    if (!a || !w) { sansChemin++; continue; }
    paires++; ecart = Math.max(ecart, Math.hypot(a.at(-1)[0] - w.at(-1)[0], a.at(-1)[1] - w.at(-1)[1]));
  }
  // vers un quartier : la chaussée finit au milieu du côté commun, là où la rue du quartier (Vehicles.rueVers) commence — pas de saut
  let quartiers = 0, sautQ = 0;
  for (const c of routes) for (const v of c.n) {
    if (!v || v.road || !Rd.traces.get(c)?.att.has(c.n.indexOf(v))) continue;
    const a = Rd.versBord(c, v), r = e.vehicles.rueVers(v, c); if (!a || !r) continue;
    quartiers++; sautQ = Math.max(sautQ, Math.hypot(a.at(-1)[0] - r.at(-1)[0], a.at(-1)[1] - r.at(-1)[1]));
  }
  e.liaisons.dirty = true; e.liaisons.update(); e.vehicles.update(0.5, 1);
  // une voiture sur une case de route roule près de la chaussée (à moins d'une demi-largeur de l'axe, décalage à droite compris)
  const dSeg = (x, z, [x0, z0], [x1, z1]) => { const dx = x1 - x0, dz = z1 - z0, t = Math.max(0, Math.min(1, ((x - x0) * dx + (z - z0) * dz) / (dx * dx + dz * dz || 1))); return Math.hypot(x - x0 - dx * t, z - z0 - dz * t); };
  let autos = 0, horsRoute = 0;
  for (const car of e.vehicles.cars) {
    const c = G.at(car.g.position.x, car.g.position.z), T = c && Rd.traces.get(c); if (!T || !c.road) continue;
    autos++; const d = Math.min(...T.pieces.flatMap(pts => pts.slice(1).map((q, k) => dSeg(car.g.position.x, car.g.position.z, pts[k], q))));
    if (d > 0.15) horsRoute++;
  }
  const lampesSurBati = Rd.lamps.filter(l => G.at(l.x, l.z)?.building).length;
  Rd.setStyle('centre');
  return { defaut, avant, apres, tri, routes: routes.length, traces: Rd.traces.size, paires, ecart, sansChemin, quartiers, sautQ, autos, horsRoute, lampesSurBati, retour: sig() };
});
await b.close();
const tests = [
  ['aucune erreur', !errs.length, errs.join(' | ')],
  ["style par défaut : 'centre'", R.defaut === 'centre'],
  ['style bords : géométrie non vide, un tracé par case de route', R.tri > 1000 && R.routes > 10 && R.apres !== R.avant],
  ['tronçons voisins raccordés au même point du côté commun', R.paires > 10 && R.ecart < 1e-3 && !R.sansChemin, `${R.paires} paires, écart ${R.ecart}`],
  ['vers un quartier : la chaussée rejoint le bout de sa rue au milieu du côté', R.quartiers > 0 && R.sautQ < 0.05, `${R.quartiers} raccords, saut ${R.sautQ}`],
  ['voitures sur la chaussée', R.horsRoute === 0, `${R.horsRoute} / ${R.autos}`],
  ['aucun lampadaire sur un bâtiment', R.lampesSurBati === 0, R.lampesSurBati],
  ['retour au style par défaut : même géométrie', R.retour === R.avant && R.traces === 0, `${R.avant} → ${R.retour}`],
];
let ko = 0;
for (const [nom, ok, info] of tests) { console.log(`${ok ? 'OK ' : 'ÉCHEC'} ${nom}${ok || info === undefined ? '' : ' : ' + info}`); if (!ok) ko++; }
console.log(JSON.stringify(R));
process.exit(ko ? 1 : 0);
