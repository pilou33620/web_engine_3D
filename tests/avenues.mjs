// Style de routes 'avenues' (Avenues.js) sur la carte de démonstration : deux cases voisines se raccordent au même point, à la même hauteur ; en dix minutes
// de circulation, une voiture ne saute jamais, aucune n'est touchée par un train ni bloquée, et les barrières s'ouvrent et se ferment.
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
  const nan = Rd.group.children.some(o => o.geometry.attributes.position.array.some(x => !Number.isFinite(x)));
  Rd.setStyle('bords'); return { tram: l.length, avenues, paires, ecart, passages: P.length, voitures: Ve.cars.length, saut, chocs, bloque, ferme, ouvert, nan, rendu: Rd.passages.liste.length };
});
await b.close();
const ko = errs.length || R.nan || !R.paires || R.ecart > 1e-6 || R.avenues < 3 || R.saut > 0.12 || R.chocs || R.bloque > 40 || (R.passages && !(R.ferme && R.ouvert)) || R.rendu;
console.log((ko ? 'KO' : 'OK') + '  avenues ' + JSON.stringify(R) + errs.slice(0, 2).join('\n')); if (ko) process.exit(1);
