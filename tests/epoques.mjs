// Ouvre la démo à chaque époque : échoue à la moindre erreur, vérifie que la ville est posée, prend une capture.
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const out = (process.argv[2] || '/tmp'), eres = (process.argv[3] || 'gaulois,romain,ancien,lumieres,empire,industrie,moderne').split(',');
const b = await chromium.launch();
let echec = 0;
for (const ep of eres) {
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  const errs = [];
  p.on('pageerror', e => errs.push(String(e)));
  p.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_|Failed to load resource/.test(m.text())) errs.push(m.text()); });
  await p.goto(`${new URL('../index.html', import.meta.url)}?epoque=${ep}`);
  await p.waitForFunction(() => window.hexa?.grid && !document.querySelector('#splash.on'), null, { timeout: 120000 });
  await p.evaluate(() => { hexa.setQuality?.('basse'); hexa.fow.revealAll(); hexa.ambiance.setHour(11); });
  await p.waitForTimeout(6000);
  const n = await p.evaluate(() => ({ bat: hexa.buildings.items.size, types: new Set([...hexa.buildings.items.values()].map(i => i.type)).size, ere: document.querySelector('#ere').textContent }));
  await p.screenshot({ path: `${out}/${ep}.png` });
  if (process.argv[4]) {
    await p.evaluate(() => { const T = [...hexa.buildings.items.values()][0].cell; hexa.rig.focus(T.x, T.z, 8); });
    await p.keyboard.press('2'); await p.waitForTimeout(2500);
    await p.screenshot({ path: `${out}/${ep}-pres.png` });
    await p.evaluate(() => hexa.ambiance.setHour(22.5)); await p.keyboard.press('1'); await p.waitForTimeout(2500);
    await p.screenshot({ path: `${out}/${ep}-nuit.png` });
  }
  const attendu = { gaulois: 20, romain: 20, ancien: 71, lumieres: 71, empire: 71, industrie: 71, moderne: 10 }[ep];
  const ok = !errs.length && n.types >= attendu - 6;
  if (!ok) echec = 1;
  console.log(ok ? 'OK ' : 'ÉCHEC', ep, JSON.stringify(n), errs.slice(0, 3).join(' | '));
  await p.close();
}
await b.close();
process.exit(echec);
