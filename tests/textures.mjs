// Textures procédurales (Textures.js, engine.q.textures) : à 0, aucun programme ne les lit et l'image est la même qu'au chargement, aller-retour
// compris ; à 2048, le tableau a ses onze couches et ses mipmaps, et le sol, les bâtiments et les routes le lisent (l'image change).
//   node tests/textures.mjs [dossier des captures]
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const out = process.argv[2];
const b = await chromium.launch(), errs = [];
const p = await b.newPage({ viewport: { width: 640, height: 400 } });
p.on('pageerror', e => errs.push(String(e)));
p.on('console', m => { if (m.type() === 'error' && !/ERR_|Failed to load resource/.test(m.text())) errs.push(m.text()); });
await p.goto(`${new URL('../index.html', import.meta.url)}?carte=ile&forme=plaine&epoque=moderne&contenu=quartiers`, { timeout: 180000 });
await p.waitForFunction(() => window.hexa?.grid && !document.querySelector('#splash.on'), null, { timeout: 180000 });
// une image figée : temps arrêté, caméra posée sur la ville
await p.evaluate(() => { const e = hexa, c = e.grid.cells.find(c => c.building); e.timeScale = 0; e.setReglages({ taa: false }); e.rig.focus(c.x, c.z, 8); }); // (taa : chaque image garde un peu des précédentes, donc jamais la même au pixel près ; tests/postfx.mjs)
const image = async (t, nom) => {
  const r = await p.evaluate((t) => { const e = hexa; e.q.textures = t; e.emit('quality', e.qualityId); return { size: e.tex.size, ms: Math.round(e.tex.ms) }; }, t);
  await p.waitForTimeout(1500);
  return { ...r, png: await p.screenshot(out ? { path: `${out}/textures-${nom}.png` } : {}) };
};
const etat = () => p.evaluate(() => {
  const e = hexa, T = e.tex, mats = [e.terrain.material, e.buildings.bodyMat, e.roads.mat];
  return {
    tx: mats.filter(m => e.renderer.properties.get(m).currentProgram?.cacheKey.includes('-tx')).length,
    lus: mats.filter(m => e.renderer.properties.get(m).uniforms?.uTexArr?.value === T.rt?.texture && T.rt).length,
    couches: T.rt?.texture.image.depth ?? 0, mip: !!T.rt?.texture.generateMipmaps,
  };
});
const a = await image(0, '0'), ea = await etat();
const c = await image(2048, '2048'), ec = await etat();
const d = await image(0, '0-retour'), ed = await etat();
const ok0 = a.size === 0 && ea.tx === 0 && ea.lus === 0 && d.size === 0 && ed.lus === 0 && a.png.equals(d.png);
const ok2 = c.size === 2048 && ec.tx === 3 && ec.lus === 3 && ec.couches === 11 && ec.mip && !c.png.equals(a.png);
console.log(ok0 ? 'OK ' : 'ÉCHEC', 'textures 0', JSON.stringify({ ...ea, retour: ed, meme_image: a.png.equals(d.png) }));
console.log(ok2 ? 'OK ' : 'ÉCHEC', 'textures 2048', JSON.stringify({ ...ec, ms: c.ms }), errs.slice(0, 3).join(' | '));
await b.close();
process.exit(ok0 && ok2 && !errs.length ? 0 : 1);
