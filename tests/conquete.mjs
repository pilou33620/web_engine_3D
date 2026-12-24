// Ouvre la maquette de web_conquete (conquete.html) dans Chromium : échoue à la moindre erreur, si une ville n'a pas ses quartiers,
// si le fort manque à une époque, si un quartier ne se bâtit pas, si l'affichage mixte ne bascule pas ou s'il n'y a pas de train en 1816.
//   node tests/conquete.mjs [dossier des captures]   (CHROME=/chemin/de/chrome pour un Chrome installé)
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const out = process.argv[2] || '/tmp';
const b = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] } : {});
const p = await b.newPage({ viewport: { width: 1400, height: 900 } });
const errs = [];
p.on('pageerror', e => errs.push(String(e)));
p.on('console', m => { if (m.type() === 'error' && !/ERR_|Failed to load resource/.test(m.text())) errs.push(m.text()); });
await p.goto(new URL('../conquete.html', import.meta.url).href);
await p.waitForFunction(() => window.conquete, null, { timeout: 120000 });
await p.waitForTimeout(2500);
await p.screenshot({ path: `${out}/conquete-ville.png`, timeout: 180000 });
const r = await p.evaluate(async () => {
  const C = window.conquete, e = hexa, attend = ms => new Promise(f => setTimeout(f, ms)), r = {};
  r.quartiers = C.villes.map(v => v.quartiers.length);
  r.forts = ['ancien', 'lumieres', 'empire', 'industrie'].every(ep => !!e.buildings.model(`${ep}_q_fort`, 0));
  r.moulins = C.villes.flatMap(v => v.quartiers.filter(q => q.id === 'industrie').map(q => C.typeQ(q))).sort().join(','); // les deux manufactures : au moulin à vent, au fil de l'eau
  r.paliers = [3000, 9000, 26000, 72000].map(n => C.palierDe(n).places).join(',');
  // bâtir : une case possible, un chantier, puis le quartier au niveau 1
  const v = C.villes[0], c = C.placesLibres(v, 'theatre')[0];
  C.batir(v, 'theatre', c); r.chantier = c.building?.variant === 3;
  await attend(9000); r.bati = c.building?.variant === 0;
  // de loin : une case par ville ; de près : les quartiers reviennent
  C.carte(); await attend(2500); r.loin = C.loin && !c.building && !!v.centre.building;
  return r;
});
await p.screenshot({ path: `${out}/conquete-carte.png`, timeout: 180000 });
r.pres = await p.evaluate(async () => { conquete.ouvrir(conquete.villes[0]); await new Promise(f => setTimeout(f, 2500)); return !conquete.loin && conquete.villes[0].quartiers.every(q => q.cell.building); });
r.train = await p.evaluate(async () => { document.querySelector('#epoques button:last-child').click(); await new Promise(f => setTimeout(f, 1500)); return hexa.rails.lines.length === 1 && hexa.vehicles.trains.length === 1; }); // 1816 : le chemin de fer
r.loco = await p.evaluate(() => { // la locomotive à vapeur avance toujours vers son avant, ses voitures derrière elle, avant et après chaque terminus
  const V = hexa.vehicles, tr = V.trains[0], L = tr.parts[0], pas = (s) => { for (let i = 0; i < s * 20; i++) V.update(0.05, 0); }, sens = new Set();
  const droit = () => { sens.add(tr.dir); tr.wait = 0; const o = L.position.clone(); pas(0.1); const a = L.rotation.y, av = (v) => v.x * Math.sin(a) + v.z * Math.cos(a), pres = tr.parts[tr.dir > 0 ? 1 : tr.parts.length - 1]; return av(L.position.clone().sub(o)) > 0.03 && av(pres.position.clone().sub(L.position)) < -0.1; };
  tr.dir = 1; tr.u = 0.7; const ok = [droit()]; tr.u = 0.9999; pas(7); ok.push(droit()); tr.u = (tr.parts.length - 1) * 0.235 / tr.L + 1e-4; pas(7); ok.push(droit()); return ok.every(Boolean) && sens.size === 2;
});
await p.screenshot({ path: `${out}/conquete-1816.png`, timeout: 180000 });
const ok = r.moulins === 'ancien_q_industrie,ancien_q_industrie_eau' && r.train && r.loco && !errs.length && r.quartiers[0] >= 5 && r.forts && r.paliers === '2,4,6,8' && r.chantier && r.bati && r.loin && r.pres;
console.log(ok ? 'OK ' : 'ÉCHEC', 'conquête', JSON.stringify(r), errs.slice(0, 3).join(' | '));
await b.close();
process.exit(ok ? 0 : 1);
