// Style de routes 'bords' (Roads.setStyle) : la chaussée longe les bords des cases. Vérifie : aucune erreur, géométrie non vide,
// tronçons de deux cases voisines raccordés au même point du côté commun, voitures sur la chaussée, et style par défaut inchangé.
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const b = await chromium.launch(), errs = [];
const p = await b.newPage({ viewport: { width: 800, height: 500 } });
p.on('pageerror', e => errs.push(String(e)));
await p.goto(`${new URL('../index.html', import.meta.url)}?carte=ile&forme=plaine&epoque=moderne&contenu=quartiers`, { timeout: 180000 }); // (machine chargée : le chargement peut dépasser 30 s)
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
  e.liaisons.dirty = true; e.liaisons.attente = 0; e.liaisons.update(); e.vehicles.update(0.5, 1);
  // une voiture sur une case de route roule sur la chaussée, dans sa voie : son centre à moins d'une demi-largeur de l'axe (décalage à droite : W / 2)
  const dSeg = (x, z, [x0, z0], [x1, z1]) => { const dx = x1 - x0, dz = z1 - z0, t = Math.max(0, Math.min(1, ((x - x0) * dx + (z - z0) * dz) / (dx * dx + dz * dz || 1))); return Math.hypot(x - x0 - dx * t, z - z0 - dz * t); };
  let autos = 0, horsRoute = 0, tropLarge = 0; const W = 0.025;
  for (const car of e.vehicles.cars) {
    if (car.vu === 0) continue; // (cachée à cette heure, comme un camion-poubelle le jour : jamais dessinée ni mise à l'échelle)
    const c = G.at(car.g.position.x, car.g.position.z), T = c && Rd.traces.get(c); if (!T || !c.road) continue;
    autos++; const d = Math.min(...T.pieces.flatMap(pts => pts.slice(1).map((q, k) => dSeg(car.g.position.x, car.g.position.z, pts[k], q))));
    if (d > W * 0.75) horsRoute++;
    const lv = car.g.scale.x * 0.094; if (lv > W * 0.95) tropLarge++; // (la camionnette fait 0,094 de large : elle tient dans sa voie)
  }
  // les pavillons de banlieue : ni sur la chaussée ni sur le trottoir (coins et centre à plus de W + bordure de l'axe), aucun dans l'îlot d'un rond-point
  let pavillons = 0, surRoute = 0, dansIlot = 0;
  for (const { c, coins } of e.liaisons.pavillons || []) {
    const T = Rd.traces.get(c); if (!T) continue;
    pavillons++; if (T.ferme) dansIlot++;
    const pts = [...coins, [coins.reduce((s, p) => s + p[0], 0) / 4, coins.reduce((s, p) => s + p[1], 0) / 4]];
    if (pts.some(([x, z]) => T.pieces.some(P => P.slice(1).some((q, k) => dSeg(x, z, P[k], q) < W + 0.008)))) surRoute++;
  }
  const lampesSurBati = Rd.lamps.filter(l => G.at(l.x, l.z)?.building).length;
  // décor du reste des cases de route (Roads.decorer) : rien au ras du sol sur la chaussée ni son trottoir, ni sur le ballast d'un rail ; déterministe
  const decorSig = () => { Rd.decorer(); let n = 0, sum = 0; for (const o of Rd.decor.children) { const a = o.geometry.attributes.position.array; n += a.length / 9; for (let i = 0; i < a.length; i += 31) sum += a[i]; } return `${n}:${sum.toFixed(3)}`; };
  const decor1 = decorSig(), decor2 = decorSig(), decorCases = Rd.decorCases, decorTri = +decor1.split(':')[0];
  const voies = e.rails.lines.flatMap(l => { const P = l.curve.getSpacedPoints(Math.ceil(l.curve.getLength() / 0.05)); return P.slice(1).map((q, k) => [[P[k].x, P[k].z], [q.x, q.z]]); });
  let decorSurRoute = 0, decorSurRail = 0, decorSurBati = 0, casesRail = 0; const vus = new Set();
  for (const o of Rd.decor.children) { const a = o.geometry.attributes.position.array; for (let i = 0; i < a.length; i += 3) {
    const x = a[i], y = a[i + 1], z = a[i + 2], c = G.at(x, z); if (!c || y - c.h > 0.04) continue; // (bras des réverbères, toits : au-dessus de la voie)
    if (c.building) decorSurBati++;
    const T = Rd.traces.get(c); if (T && T.pieces.some(P => P.slice(1).some((q, k) => dSeg(x, z, P[k], q) < W + 0.008 - 1e-4))) decorSurRoute++;
    if (voies.some(([p0, p1]) => dSeg(x, z, p0, p1) < 0.055)) decorSurRail++;
    if (c.rail && !vus.has(c)) { vus.add(c); casesRail++; }
  } }
  // Rails.clear : rend les cases (cell.rail = false) et prévient (événement 'rails') ; Rails.add aussi
  let evRails = 0; e.on('rails', () => evRails++);
  const ligne = e.rails.lines[0]?.cells; e.rails.clear();
  const railsRendus = !G.cells.some(c => c.rail), apresClear = evRails;
  if (ligne) e.rails.add(ligne);
  const railsRemis = !ligne || (ligne.every(c => c.rail) && evRails === apresClear + 1);
  // une voie sur trois cases de route reliées : elle longe la chaussée (proche) sans toucher ni la chaussée ni le trottoir
  let longe = null;
  for (const [c, T] of Rd.traces) {
    if (T.ferme || T.att.size !== 2 || c.building) continue;
    const [a, b] = [...T.att.keys()].map(j => c.n[j]); if (!a?.road || !b?.road || a.river || b.river || c.river) continue;
    const l = e.rails.add([a, c, b]), P = l.curve.getSpacedPoints(80).filter(p => Math.hypot(p.x - c.x, p.z - c.z) < 0.8);
    const segs = T.pieces.flatMap(pts => pts.slice(1).map((q, k) => [pts[k], q]));
    const d = P.map(p => Math.min(...segs.map(([p0, p1]) => dSeg(p.x, p.z, p0, p1))));
    longe = { min: Math.min(...d), max: Math.max(...d) }; e.rails.clear(); if (ligne) e.rails.add(ligne); break;
  }
  // le tram (Rails, opts.tram) sur trois cases de route : au ras du trottoir sans toucher la chaussée ; si une voie ferrée longe la même route, derrière elle
  // sans chevaucher son ballast ; le décor laisse sa voie libre ; ses cases portent cell.tram, pas cell.rail
  let tram = null;
  for (const [c, T] of Rd.traces) {
    if (T.ferme || T.att.size !== 2 || c.building) continue;
    const [a, b] = [...T.att.keys()].map(j => c.n[j]); if (!a?.road || !b?.road || a.river || b.river || c.river) continue;
    const Tr = e.trams = new e.rails.constructor(e, { tram: true }), segs = T.pieces.flatMap(pts => pts.slice(1).map((q, k) => [pts[k], q]));
    const pres = (l) => l.curve.getSpacedPoints(120).filter(p => Math.hypot(p.x - c.x, p.z - c.z) < 0.8), aRoute = (l) => pres(l).map(p => Math.min(...segs.map(([p0, p1]) => dSeg(p.x, p.z, p0, p1))));
    e.rails.clear(); const seul = aRoute(Tr.add([a, c, b])), drapeaux = c.tram && !c.rail;
    Rd.decorer(); const voie = Tr.lines[0].curve.getSpacedPoints(120).map(p => [p.x, p.z]); let decorSurTram = 0;
    for (const o of Rd.decor.children) { const A = o.geometry.attributes.position.array; for (let i = 0; i < A.length; i += 3) { const g = G.at(A[i], A[i + 2]); if (g && A[i + 1] - g.h <= 0.04 && voie.slice(1).some((q, k) => dSeg(A[i], A[i + 2], voie[k], q) < 0.025)) decorSurTram++; } }
    Tr.clear(); const train = e.rails.add([a, c, b]), l = Tr.add([a, c, b]), avec = aRoute(l), PT = train.curve.getSpacedPoints(160).map(p => [p.x, p.z]);
    const aTrain = Math.min(...pres(l).map(p => Math.min(...PT.slice(1).map((q, k) => dSeg(p.x, p.z, PT[k], q)))));
    tram = { seul: [Math.min(...seul), Math.max(...seul)], avec: Math.min(...avec), aTrain, decorSurTram, drapeaux };
    Tr.clear(); e.scene.remove(Tr.group); e.trams = null; e.rails.clear(); if (ligne) e.rails.add(ligne); break;
  }
  Rd.setStyle('centre'); Rd.decorer();
  return { tram, longe, defaut, avant, apres, tri, routes: routes.length, traces: Rd.traces.size, paires, ecart, sansChemin, quartiers, sautQ, autos, horsRoute, tropLarge, pavillons, surRoute, dansIlot, lampesSurBati, retour: sig(),
    decor1, decor2, decorCases, decorTri, decorSurRoute, decorSurRail, decorSurBati, casesRail, apresClear, railsRendus, railsRemis, decorCentre: Rd.decor.children.length };
});
await b.close();
const tests = [
  ['aucune erreur', !errs.length, errs.join(' | ')],
  ["style par défaut : 'centre'", R.defaut === 'centre'],
  ['style bords : géométrie non vide, un tracé par case de route', R.tri > 1000 && R.routes > 10 && R.apres !== R.avant],
  ['tronçons voisins raccordés au même point du côté commun', R.paires > 10 && R.ecart < 1e-3 && !R.sansChemin, `${R.paires} paires, écart ${R.ecart}`],
  ['vers un quartier : la chaussée rejoint le bout de sa rue au milieu du côté', R.quartiers > 0 && R.sautQ < 0.05, `${R.quartiers} raccords, saut ${R.sautQ}`],
  ['voitures sur la chaussée, chacune dans sa voie', R.horsRoute === 0 && R.tropLarge === 0 && R.autos > 0, `${R.horsRoute} hors route, ${R.tropLarge} trop larges / ${R.autos}`],
  ['pavillons de banlieue hors de la chaussée et du trottoir, aucun au milieu d\'un rond-point', R.pavillons > 0 && R.surRoute === 0 && R.dansIlot === 0, `${R.surRoute} sur la route, ${R.dansIlot} dans un îlot / ${R.pavillons}`],
  ['aucun lampadaire sur un bâtiment', R.lampesSurBati === 0, R.lampesSurBati],
  ['décor des cases de route : posé, déterministe, léger (< 2 000 triangles par case)', R.decorCases > 5 && R.decor1 === R.decor2 && R.decorTri < R.decorCases * 2000, `${R.decorCases} cases, ${R.decorTri} triangles, ${R.decor1} / ${R.decor2}`],
  ['décor hors de la chaussée, du trottoir, des bâtiments et du ballast des rails', !R.decorSurRoute && !R.decorSurRail && !R.decorSurBati, `${R.decorSurRoute} sur la route, ${R.decorSurRail} sur un rail, ${R.decorSurBati} sur un bâtiment (${R.casesRail} cases de rail décorées)`],
  ['voie le long d\'une route : à côté de la chaussée, sans la toucher', R.longe && R.longe.min > 0.025 + 0.008 + 0.05 && R.longe.max < 0.2, JSON.stringify(R.longe)],
  ['tram le long d\'une route : au ras du trottoir sans toucher la chaussée, hors du ballast de la voie ferrée et du décor', R.tram && R.tram.seul[0] > 0.025 + 0.008 + 0.024 && R.tram.seul[1] < 0.12 && R.tram.avec > 0.057 && R.tram.aTrain > 0.055 + 0.025 && !R.tram.decorSurTram && R.tram.drapeaux, JSON.stringify(R.tram)],
  ['Rails.clear rend les cases et prévient, Rails.add aussi', R.railsRendus && R.apresClear === 1 && R.railsRemis, `${R.apresClear} événements, rendues ${R.railsRendus}, remises ${R.railsRemis}`],
  ["style 'centre' : pas de décor", R.decorCentre === 0],
  ['retour au style par défaut : même géométrie', R.retour === R.avant && R.traces === 0, `${R.avant} → ${R.retour}`],
];
let ko = 0;
for (const [nom, ok, info] of tests) { console.log(`${ok ? 'OK ' : 'ÉCHEC'} ${nom}${ok || info === undefined ? '' : ' : ' + info}`); if (!ok) ko++; }
console.log(JSON.stringify(R));
process.exit(ko ? 1 : 0);
