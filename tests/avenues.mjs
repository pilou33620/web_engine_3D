// Style de routes 'avenues' (Avenues.js) sur la carte de démonstration : deux cases voisines se raccordent au même point, à la même hauteur ; en dix minutes
// de circulation, une voiture ne saute jamais, aucune n'est touchée par un train ni bloquée, et les barrières s'ouvrent et se ferment ;
// une route élargie (cell.avenue) devient une avenue, sans rails, et les camions s'effacent là où on les interdit ; les secours viennent à un accident, puis s'en vont ; une caténaire surmonte les lignes des rames à pantographe, et elles seules.
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const b = await chromium.launch(), errs = [], p = await b.newPage({ viewport: { width: 800, height: 500 } });
p.on('pageerror', e => errs.push(String(e.stack || e)));
await p.goto(`${new URL('../index.html', import.meta.url)}?carte=ile&forme=plaine&epoque=moderne&contenu=quartiers`, { timeout: 180000 });
await p.waitForFunction(() => window.hexa?.grid && !document.querySelector('#splash.on'), null, { timeout: 180000 });
const R = await p.evaluate(() => {
  const e = hexa, G = e.grid, Rd = e.roads, Ve = e.vehicles; Rd.setStyle('avenues'); e.trams ||= new e.rails.constructor(e, { tram: true });
  // une ligne de tram, de proche en proche sur les routes ; elle élargit ces routes en avenue à l'image suivante
  const deb = G.cells.find(c => c.road && !c.river && c.n.filter(v => v?.road).length === 2), l = [deb]; for (let k = 0; k < 12; k++) { const v = l.at(-1).n.find(v => v?.road && !l.includes(v) && Math.abs(v.h - l.at(-1).h) <= 0.3); if (!v) break; l.push(v); }
  Ve.addTrain(e.trams.add(l), 1, 'tram').speed = 0.3; e.emit('frame'); const avenues = l.filter(c => Rd.traces.get(c)?.tram.length).length;
  let paires = 0, ecart = 0; const bout = (c, v) => { const S = Rd.traces.get(c), k = c.n.indexOf(v), o = S.sorties.get(k); return o ? o.P[0] : S.axe?.[0] === k ? S.main.P[0] : S.axe?.[1] === k ? S.main.P.at(-1) : null; };
  for (const c of G.cells) if (c.road) for (const v of c.n) if (v?.road && Rd.traces.get(c).att.has(c.n.indexOf(v))) { const a = bout(c, v), w = bout(v, c); paires++; ecart = Math.max(ecart, a && w ? Math.hypot(a[0] - w[0], a[1] - w[1], a[2] - w[2]) : 9); }
  const P = Rd.passages.liste, der = new Map(), arret = new Map(); let saut = 0, chocs = 0, bloque = 0, ferme = 0, ouvert = 0;
  for (let k = 0; k < 12000; k++) {
    Ve.update(0.05, k * 0.05); if (P.some(N => N.ferme === 1)) ferme++; if (P.some(N => N.ferme === 0)) ouvert++;
    for (const c of Ve.cars) { const q = c.g.position, a = der.get(c); if (a) { const d = Math.hypot(q.x - a[0], q.z - a[1]); saut = Math.max(saut, d); const s = d < 1e-6 ? (arret.get(c) || 0) + 0.05 : 0; arret.set(c, s); bloque = Math.max(bloque, s); } der.set(c, [q.x, q.z]); if (c.c.road) for (const t of Ve.trains) if (t.genre !== 'tram') for (const g of t.parts) if (Math.hypot(g.position.x - q.x, g.position.z - q.z) < 0.04) chocs++; }
  }
  // des rues sans tram élargies : aussi larges qu'une avenue, raccordées à leurs voisines, sans rail ni station ; puis les camions interdits partout, un moment
  const larg = {}; { const S = (c) => Rd.traces.get(c), L = G.cells.filter(c => c.road && !c.river && S(c).main && !S(c).tram.length && !S(c).main.tram).slice(0, 6); for (const c of L) c.avenue = true; Rd.rebuild(); e.emit('roads');
    larg.n = L.length; larg.larges = L.filter(c => S(c).main?.tram || S(c).rond?.tram).length; larg.tram = L.filter(c => S(c).tram.length || S(c).station).length; larg.ecart = 0; for (const c of L) for (const v of c.n) if (v?.road && S(c).att.has(c.n.indexOf(v))) { const a = bout(c, v), w = bout(v, c); larg.ecart = Math.max(larg.ecart, a && w ? Math.hypot(a[0] - w[0], a[1] - w[1], a[2] - w[2]) : 9); }
    larg.nan = Rd.group.children.some(o => o.geometry.attributes.position.array.some(x => !Number.isFinite(x)));
    for (const c of Ve.cars.slice(0, 4)) c.camion = true; const vus = () => [...Ve.lots.values()].reduce((s, l) => s + l.n, 0), avant = vus(); Ve.camions = new Map(G.cells.map(c => [c.i, 2])); for (let k = 0; k < 30; k++) Ve.update(0.05, k); larg.caches = vus() < avant; Ve.camions = null; for (let k = 0; k < 30; k++) Ve.update(0.05, k); larg.revenus = vus() === avant;
    for (const c of L) c.avenue = false; Rd.rebuild(); e.emit('roads'); larg.reste = L.filter(c => S(c).main?.tram).length; }
  // des rues piétonnes : pavées, avec leurs passants, et plus une voiture dedans ; rendues aux voitures, elles redeviennent des rues
  const pie = {}; { const L = G.cells.filter(c => c.road && !c.river && !Rd.traces.get(c).tram.length).slice(0, 40), dans = () => Ve.cars.filter(c => c.c?.pieton && !c.ligne).length; for (const c of L) c.pieton = true; Rd.rebuild(); e.emit('roads'); let pire = 0; for (let k = 0; k < 1200; k++) { Ve.update(0.05, k * 0.05); if (k > 0) pire = Math.max(pire, dans()); }
    pie.n = L.length; pie.dedans = pire; pie.larges = L.filter(c => { const S = Rd.traces.get(c); return S.large > 0.12; }).length; pie.assis = L.some(c => Rd.traces.get(c).assis?.length); pie.nan = Rd.group.children.some(o => o.geometry.attributes.position.array.some(x => !Number.isFinite(x)));
    for (const c of L) c.pieton = false; Rd.rebuild(); e.emit('roads'); pie.reste = L.filter(c => Rd.traces.get(c).main?.pieton).length; }
  // les pistes cyclables : tracées, sans trou de calcul, et plus rien quand on les retire
  const cyc = {}; { const L = G.cells.filter(c => c.road && !c.pieton && !c.river).slice(0, 40), sommets = () => Rd.group.children.reduce((s, o) => s + o.geometry.attributes.position.count, 0), av = sommets(); for (const c of L) c.cyclable = true; Rd.rebuild(); e.emit('roads'); cyc.n = L.filter(c => Rd.traces.get(c).tronçons.some(o => o.piste)).length; cyc.plus = sommets() > av; cyc.nan = Rd.group.children.some(o => o.geometry.attributes.position.array.some(x => !Number.isFinite(x)));
    for (const c of L) c.cyclable = false; Rd.rebuild(); e.emit('roads'); cyc.reste = L.filter(c => Rd.traces.get(c).tronçons.some(o => o.piste)).length + Math.abs(sommets() - av); }
  // les secours : appelés d'une case de route, ils arrivent, restent un moment, et s'en vont ; l'épave est enlevée après eux
  const sec = { envoyes: 0, venus: 0, restants: 0, epave: false };
  const bat = G.cells.filter(c => c.building && c.n.some(v => v?.road && Ve.passe(c, v))); if (bat.length > 1) { bat[0].building.type = 'moderne_q_hopital'; bat[1].building.type = 'moderne_q_securite'; }
  const ep = Ve.cars.find(c => c.c?.road && !c.ligne && Ve.secours(c.c, c).length); if (ep) { const l = Ve.cars.filter(c => c.urgence); sec.envoyes = l.length; ep.choc = { t: 0, vx: 0, vz: 0, sol: ep.g.position.y, tour: 0, secours: l }; for (let k = 0; k < 2400; k++) { Ve.update(0.05, 600 + k * 0.05); for (const v of l) if (v.fait && !v.vu) { v.vu = true; sec.venus++; } } sec.restants = Ve.cars.filter(c => c.urgence).length; sec.epave = !!ep.choc; }
  // un sinistre dans un quartier : ils y vont, s'arrêtent, rentrent à leur base ; une évacuation : des voitures partent vers un autre quartier et y disparaissent
  { const but = bat.slice(2).find(c => { const l = Ve.secours(c, { g: { position: { x: c.x, z: c.z } } }, { rentre: true }); return l.length; }), l = Ve.cars.filter(c => c.urgence), f = but ? Ve.fuir(but, bat[0], 3) : []; let base = 0;
    for (let k = 0; k < 2400; k++) { Ve.update(0.05, 720 + k * 0.05); for (const v of l) if (v.parti && !v.vu) { v.vu = true; base += v.fait && v.c === v.ligne[0]; } } sec.sinistre = l.length > 0 && base === l.length; sec.fuite = f.length === 3 && !Ve.cars.some(c => c.fuite || c.urgence); }
  // la caténaire : au-dessus de chaque ligne où roule une rame à pantographe, pas des autres ; un poteau du train n'est jamais sur une chaussée ; elle suit la ligne qu'on retire
  e.rails.cablerVues(true); e.trams.cablerVues(true); // (au jeu : seulement près de la caméra)
  const elec = (l) => Ve.trains.some(t => t.line === l && t.genre !== 'fret' && t.genre !== 'vapeur'), lignes = [...e.rails.lines, ...e.trams.lines], cat = { lignes: lignes.filter(elec).length, faux: lignes.filter(l => !!l.fils !== elec(l)).length, poteaux: 0, surRoute: 0 };
  for (const l of lignes) for (const o of l.poteaux || []) { cat.poteaux++; const S = Rd.traces.get(G.at(o.x, o.z)); if (S && e.rails.lines.includes(l) && S.tronçons.some(q => q.P.some(p => Math.hypot(p[0] - o.x, p[1] - o.z) < q.demi))) cat.surRoute++; }
  { const c = l.slice(0, 4), f = e.trams.add(c); Ve.addTrain(f, 1, 'fret'); e.trams.cablerVues(true); cat.fret = !!f.fils; e.trams.clear(); cat.reste = e.trams.group.children.length; }
  const nan = Rd.group.children.some(o => o.geometry.attributes.position.array.some(x => !Number.isFinite(x)));
  Rd.setStyle('bords'); return { tram: l.length, avenues, paires, ecart, passages: P.length, voitures: Ve.cars.length, saut, chocs, bloque, ferme, ouvert, nan, larg, pie, cyc, rendu: Rd.passages.liste.length, sec, cat };
});
await b.close();
const ko = errs.length || R.cyc.n < 5 || !R.cyc.plus || R.cyc.nan || R.cyc.reste || R.nan || R.pie.n < 5 || R.pie.dedans || R.pie.larges < 3 || !R.pie.assis || R.pie.nan || R.pie.reste || R.larg.n < 3 || R.larg.larges < R.larg.n || R.larg.tram || R.larg.ecart > 1e-6 || R.larg.nan || !R.larg.caches || !R.larg.revenus || R.larg.reste || !R.paires || R.ecart > 1e-6 || R.avenues < 3 || R.saut > 0.12 || R.chocs || R.bloque > 40 || (R.passages && !(R.ferme && R.ouvert)) || R.rendu || !R.sec.envoyes || R.sec.venus < R.sec.envoyes || R.sec.restants || !R.sec.sinistre || !R.sec.fuite || R.sec.epave || !R.cat.lignes || R.cat.faux || !R.cat.poteaux || R.cat.surRoute || R.cat.fret || R.cat.reste;
console.log((ko ? 'KO' : 'OK') + '  avenues ' + JSON.stringify(R) + errs.slice(0, 2).join('\n')); if (ko) process.exit(1);
