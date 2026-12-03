// Ouvre la maquette des quartiers (quartiers.html) dans Chromium : échoue à la moindre erreur ou si un quartier n'est pas posé.
//   node tests/quartiers.mjs [dossier des captures] [vues : tout, et les numéros d'époque 0 à 6, séparés par des virgules]
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const out = process.argv[2] || '/tmp', vues = (process.argv[3] || 'tout').split(',');
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
const errs = [];
p.on('pageerror', e => errs.push(String(e)));
p.on('console', m => { if (m.type() === 'error' && !/ERR_|Failed to load resource/.test(m.text())) errs.push(m.text()); });
await p.goto(new URL('../quartiers.html', import.meta.url).href);
await p.waitForFunction(() => window.quartiers, null, { timeout: 120000 });
const n = await p.evaluate(() => window.quartiers);
for (const v of vues) {
  await p.evaluate((v) => { if (v === 'tout') hexa.rig.focus(hexa.grid.cx, hexa.grid.cz, 95); else if (v.includes('.')) voir(...v.split('.').map(Number)); else document.querySelectorAll('#epoques button')[Number(v) + 1].click(); }, v);
  await p.waitForTimeout(1500);
  await p.screenshot({ path: `${out}/quartiers-${v}.png` });
}
const ok = !errs.length && n.poses === n.attendus && n.poses > 100;
console.log(ok ? 'OK ' : 'ÉCHEC', 'quartiers', JSON.stringify(n), errs.slice(0, 3).join(' | '));
await b.close();
process.exit(ok ? 0 : 1);
