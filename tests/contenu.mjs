// Le réglage engine.contenu (?contenu=) : « quartiers » ne pose aucun bâtiment seul, « batiments » aucun quartier, « tous » les deux
// (les unités, troupes et agents, vont partout). Sur l'île moderne, une île d'époque et l'archipel.
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const b = await chromium.launch(), errs = [];
let ok = true;
for (const carte of (process.argv[2] ? [process.argv[2]] : ['epoque=moderne', 'epoque=gaulois', 'carte=archipel&epoque=lumieres']))
  for (const contenu of ['quartiers', 'batiments', 'tous']) {
    const p = await b.newPage({ viewport: { width: 800, height: 500 } });
    p.on('pageerror', e => errs.push(String(e)));
    await p.goto(`${new URL('../index.html', import.meta.url)}?${carte}&contenu=${contenu}`, { timeout: 180000 });
    await p.waitForFunction(() => window.hexa?.grid && !document.querySelector('#splash.on'), null, { timeout: 180000 });
    const n = await p.evaluate(() => { const n = { quartier: 0, batiment: 0, unite: 0 }; for (const it of hexa.buildings.items.values()) n[genre(it.type)]++; return n; });
    const bon = contenu === 'quartiers' ? n.quartier > 0 && !n.batiment : contenu === 'batiments' ? n.batiment > 0 && !n.quartier : n.quartier > 0 && n.batiment > 0;
    ok &&= bon;
    console.log(bon ? 'ok ' : 'NON', carte, contenu, JSON.stringify(n));
    await p.close();
  }
await b.close();
ok &&= !errs.length;
console.log(ok ? 'OK ' : 'ÉCHEC', 'contenu', errs.slice(0, 3).join(' | '));
process.exit(ok ? 0 : 1);
