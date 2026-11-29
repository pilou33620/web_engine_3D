// Audit des superpositions : sur plusieurs cartes et à chaque époque, rien ne doit être posé là où il ne faut pas
// (bâtiment sur une route, pylône ou arbre sur une chaussée, ouvrage sur un bâtiment, navire à terre, pont sur le passage d'un cargo…).
// Liste chaque défaut trouvé ; échoue s'il y en a.   node tests/audit.mjs [graines] [époques] [forme de carte]
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const graines = (process.argv[2] || 'pilou,baie-7,fjord-42').split(','), eres = (process.argv[3] || 'moderne,empire,ancien,industrie,gaulois,romain').split(',');
const b = await chromium.launch();
let total = 0;
for (const graine of graines) for (const ep of eres) {
  const p = await b.newPage({ viewport: { width: 900, height: 600 } });
  p.on('pageerror', e => { console.log('ERREUR', String(e)); total++; });
  await p.addInitScript(([g, f]) => { try { localStorage.setItem('hexa3d:seed', JSON.stringify(g)); if (f) localStorage.setItem('hexa3d:shape', JSON.stringify(f)); } catch { /* sans stockage */ } }, [graine, process.argv[4]]);
  await p.goto(`${new URL('../index.html', import.meta.url)}?epoque=${ep}`);
  await p.waitForFunction(() => window.hexa?.grid && !document.querySelector('#splash.on'), null, { timeout: 120000 });
  await p.evaluate(() => { hexa.autoQuality = false; hexa.post.render = () => {}; });
  await p.waitForTimeout(1500);
  const defauts = await p.evaluate(() => {
    const e = hexa, G = e.grid, D = {}, note = (quoi, c) => { (D[quoi] ||= []).push(c ? `${c.q},${c.r}` : '?'); };
    const en = (x, z) => G.at(x, z), eau = c => !c || c.h < 0;
    for (const c of G.cells) {
      if (c.building && c.road) note('bâtiment sur une route', c);
      if (c.building && c.rail) note('bâtiment sur une voie ferrée', c);
      if (c.building && c.h < 0 && hexa.buildings.constructor.name && !/offshore/.test(c.building.type)) note('bâtiment dans l’eau', c);
      if (c.building?.type === 'offshore' && c.chenal) note('éolienne en mer sur le passage d’un cargo', c);
      if (c.road && c.h < 0) note('route dans l’eau', c);
      if (c.building && c.lava) note('bâtiment sur la lave', c);
      if (c.building && c.river && !/^(barrage|fil)$/.test(c.building.type)) note('bâtiment sur une rivière', c);
      if (/^(barrage|fil)$/.test(c.building?.type) && !c.river) note('barrage ou usine au fil de l’eau hors d’une rivière', c);
    }
    // végétation : rien sur une case bâtie (sauf le blé des champs), une route, une voie ou une case gardée
    const vus = new Set();
    for (const it of e.vegetation.items) {
      const c = it.cell; if (vus.has(c)) continue;
      const pb = c.building && !/champ/.test(c.building.type) ? 'arbres sur un bâtiment' : c.river ? 'arbres dans une rivière' : c.road ? 'arbres sur une route' : c.rail ? 'arbres sur une voie ferrée' : c.reserve ? 'arbres sur un ouvrage ou un pylône' : null;
      if (pb) { vus.add(c); note(pb, c); }
    }
    for (const q of e.power.pylons) { const c = en(q.x, q.z); if (!c || c.road || c.rail) note('pylône sur une route ou une voie', c); else if (c.h < 0) note('pylône dans l’eau', c); else if (c.building && !q.bout) note('pylône sur un bâtiment traversé', c); }
    for (const c of e.bridge || []) if (c.building) note('pont qui arrive sur un bâtiment', c);
    for (const l of e.roads.lamps) { const c = en(l.x, l.z); if (c?.building) note('lampadaire sur un bâtiment', c); }
    // ouvrages des époques passées : tours, agents, fort et camp de siège hors des bâtiments et des routes ; navires en mer
    const A = e.anciens, E = A.etat, cel = i => { const q = A.constructor.pos(i); return en(q.x, q.z); };
    for (const m of A.tours) { const c = en(m.groupe.position.x, m.groupe.position.z); if (c?.building || c?.road) note('tour de défense sur un bâtiment ou une route', c); }
    if (A.place && (A.place.building || A.place.road)) note('agents sur un bâtiment ou une route', A.place);
    for (const f of E?.forts || []) { const c = cel(f.case); if (!c || c.building || c.road || eau(c)) note('fort sur un bâtiment, une route ou l’eau', c); }
    for (const f of E?.flottes || []) { const c = cel(f.case); if (!eau(c)) note('flotte à terre', c); }
    for (const s of E?.sorties || []) { const c = cel(s.case); if (!eau(c)) note('balise de mer à terre', c); }
    if (A.large && !eau(A.large)) note('bataille navale à terre', A.large);
    for (const c of G.cells) if (c.reserve && (c.building || c.road) && !(e.bridge || []).includes(c)) note('case gardée (ouvrage, camp, pylône) occupée par un bâtiment ou une route', c);
    // navires et barques du moteur : sur l'eau ; les cargos ne passent pas sous le tablier d'un pont
    const ponts = []; e.props.traverse(o => { if (o.isMesh) { o.geometry.computeBoundingBox(); ponts.push(new e.THREE.Box3().copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld)); } });
    for (const s of e.vehicles.ships) for (let k = 0; k <= 40; k++) {
      const q = s.curve.getPointAt(k / 40), c = en(q.x, q.z);
      if (c && c.h >= 0) { note('trajet de cargo sur la terre', c); break; }
      if (ponts.some(B => q.x > B.min.x && q.x < B.max.x && q.z > B.min.z && q.z < B.max.z)) { note('cargo qui traverse un pont', c); break; }
    }
    for (const bt of e.vehicles.boats) for (let k = 0; k < 12; k++) { const a = k / 12 * 6.28, c = en(bt.cx + Math.cos(a) * bt.r, bt.cz + Math.sin(a) * bt.r); if (c && c.h >= 0) { note('voilier qui passe sur la terre', c); break; } }
    for (const l of e.rails.lines) l.cells.forEach((c, i) => { if (c.road && l.cells[i + 1]?.road) note('voie ferrée qui longe une route', c); }); // (un passage à niveau d'une case est voulu)
    return D;
  });
  const n = Object.values(defauts).reduce((a, l) => a + l.length, 0); total += n;
  console.log(n ? 'DÉFAUTS' : 'OK     ', graine.padEnd(9), ep.padEnd(9), n ? Object.entries(defauts).map(([k, l]) => `${k} ×${l.length} (${l.slice(0, 3).join(' ; ')})`).join(' | ') : '');
  await p.close();
}
await b.close();
console.log(total ? `${total} défaut(s)` : 'Aucun défaut');
process.exit(total ? 1 : 0);
