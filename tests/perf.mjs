// Mesure, en qualité Ultra, ce que coûte une image à chaque époque : appels de dessin, triangles, temps de calcul des systèmes.
// (Chromium sans carte graphique : le temps de rendu lui-même ne veut rien dire ici, les appels et les triangles si.)
//   node tests/perf.mjs [époques, séparées par des virgules]
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const eres = (process.argv[2] || 'moderne,empire,gaulois').split(',');
const b = await chromium.launch();
for (const ep of eres) {
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  p.on('pageerror', e => console.log('ERREUR', String(e)));
  await p.goto(`${new URL('../index.html', import.meta.url)}?epoque=${ep}`);
  await p.waitForFunction(() => window.hexa?.grid && !document.querySelector('#splash.on'), null, { timeout: 120000 });
  const r = await p.evaluate(async () => {
    const e = hexa; e.autoQuality = false; e.setQuality('ultra'); e.fow.revealAll(); e.ambiance.setHour(11);
    await new Promise(f => setTimeout(f, 4000));
    const info = e.renderer.info; info.autoReset = false;
    const noms = new Map(), T = {};
    for (const s of e.systems) if (s.update) { const n = s.constructor.name, u = s.update.bind(s); noms.set(s, n); T[n] = 0; s.update = (...a) => { const t0 = performance.now(); u(...a); T[n] += performance.now() - t0; }; }
    let n = 0, calls = 0, tris = 0;
    await new Promise(fin => { const off = e.on('frame', () => { calls += info.render.calls; tris += info.render.triangles; info.reset(); if (++n >= 20) { off(); fin(); } }); info.reset(); });
    const sys = Object.entries(T).map(([k, v]) => [k, +(v / n).toFixed(2)]).filter(([, v]) => v >= 0.05).sort((a, b) => b[1] - a[1]);
    let objets = 0, visibles = 0; e.scene.traverse(o => { if (o.isMesh || o.isPoints || o.isLine) { objets++; if (o.visible && (!o.isInstancedMesh || o.count > 0)) visibles++; } });
    return { appels: Math.round(calls / n), triangles: Math.round(tris / n / 1000) + 'k', objets, visibles, calcul_ms: +sys.reduce((a, [, v]) => a + v, 0).toFixed(2), systemes: Object.fromEntries(sys) };
  });
  console.log(ep, JSON.stringify(r));
  await p.close();
}
await b.close();
