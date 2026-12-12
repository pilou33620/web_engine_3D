// Ouvre la maquette des batailles et des sièges (bataille.html) dans Chromium : échoue à la moindre erreur, si une bataille jouée en
// automatique ne frappe personne, ou si le siège n'ouvre pas sa brèche.
//   node tests/bataille.mjs [dossier des captures]   (CHROME=/chemin/de/chrome pour un Chrome installé)
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const out = process.argv[2] || '/tmp';
const b = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] } : {});
const p = await b.newPage({ viewport: { width: 1400, height: 900 } });
const errs = [];
p.on('pageerror', e => errs.push(String(e)));
p.on('console', m => { if (m.type() === 'error' && !/ERR_|Failed to load resource/.test(m.text())) errs.push(m.text()); });
await p.goto(new URL('../bataille.html', import.meta.url).href);
await p.waitForFunction(() => window.bataille, null, { timeout: 120000 });
await p.waitForTimeout(2500);
await p.screenshot({ path: `${out}/bataille-debut.png`, timeout: 180000 });
const r = await p.evaluate(async () => {
  const B = window.bataille, r = {};
  r.pont = !!B.pont;
  const plein = () => B.unites.reduce((s, u) => s + u.eff, 0), avant = plein();
  for (let k = 0; k < 4; k++) await B.tourSuivant();
  r.pertes = avant - plein();
  return r;
});
await p.screenshot({ path: `${out}/bataille-combat.png`, timeout: 180000 });
r.breche = await p.evaluate(async () => {
  const B = window.bataille; B.scenario('siege');
  for (let k = 0; k < 6 && !B.breche; k++) await B.tourSuivant();
  await new Promise(f => setTimeout(f, 1500)); return B.breche;
});
await p.screenshot({ path: `${out}/bataille-siege.png`, timeout: 180000 });
const ok = r.pont && r.pertes > 0 && r.breche && !errs.length;
console.log(ok ? 'OK ' : 'ÉCHEC', 'bataille', JSON.stringify(r), errs.slice(0, 3).join(' | '));
await b.close();
process.exit(ok ? 0 : 1);
