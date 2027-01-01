// L'eau et le ciel selon la qualité (engine.q.eau, engine.q.ciel) : au niveau 0, rien ne change (mêmes shaders, pas de réflexion, mêmes
// appels de dessin, même image après un aller-retour 0 → 2 → 0) ; au niveau 2, la réflexion plane existe, se met à jour (à chaque image où la caméra bouge, une sur deux sinon)
// et suit la caméra. Affiche le coût (appels de dessin, définition de la réflexion). Échoue sinon.
//   node tests/eau.mjs
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const b = await chromium.launch(), errs = [];
const p = await b.newPage({ viewport: { width: 640, height: 400 } });
p.on('pageerror', e => errs.push(String(e)));
await p.goto(`${new URL('../index.html', import.meta.url)}?carte=archipel&epoque=moderne&contenu=quartiers`, { timeout: 180000 });
await p.waitForFunction(() => window.hexa?.grid && !document.querySelector('#splash.on'), null, { timeout: 180000 });
const attendre = (ms) => p.evaluate((ms) => new Promise(r => setTimeout(r, ms)), ms);
// image figée : temps arrêté, midi, temps clair, caméra au bord de l'eau
await p.evaluate(() => {
  const e = hexa, g = e.grid, c = g.cells.find(c => c.h >= 0 && c.building && c.n.some(n => n && n.h < 0)), w = c.n.find(n => n && n.h < 0);
  e.setReglages({ taa: false }); // (il mêle chaque image aux précédentes : tests/postfx.mjs)
  e.timeScale = 0; e.ambiance.setHour(13); e.ambiance.speed = 0; e.weather.set('clair'); Object.assign(e.weather.s, { ...e.weathers.clair, name: undefined });
  e.rig.focus(c.x, c.z, 14); e.rig.yaw = e.rig.goalYaw = Math.atan2(w.x - c.x, w.z - c.z); e.rig.tilt = e.rig.goalTilt = -0.3; e.rig.apply(true);
  e.q.eau = 0; e.q.ciel = 0;
});
const pixels = async () => { const png = await p.screenshot(); return p.evaluate(async (s) => { const im = new Image(); im.src = 'data:image/png;base64,' + s; await im.decode(); const cv = document.createElement('canvas'); cv.width = im.width; cv.height = im.height; const x = cv.getContext('2d'); x.drawImage(im, 0, 0); return Array.from(x.getImageData(0, 0, cv.width, cv.height).data); }, png.toString('base64')); };
const ecart = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += Math.abs(a[i] - b[i]); return s / a.length; };
const etat = () => p.evaluate(async () => {
  const e = hexa, info = e.renderer.info, sm = e.renderer.shadowMap, ombre = sm.render; info.autoReset = false; sm.render = () => {}; // (appels comptés sans l'ombre : son décor fixe n'est redessiné que de temps en temps)
  const appels = await new Promise(fin => { let n = 0, c = 0; info.reset(); const off = e.on('frame', () => { c += info.render.calls; info.reset(); if (++n >= 5) { off(); info.autoReset = true; sm.render = ombre; fin(c / n); } }); });
  const T = e.terrain, rt = T.reflet?.getRenderTarget();
  return { appels: Math.round(appels), eau: T.water.material.defines.EAU, ciel: e.ambiance.sky.material.defines.CIEL, nuages: e.clouds.geo.instanceCount, cumulus: !!e.clouds.volume?.visible, riviere: e.rivers.waterMat.defines.EAU,
    reflet: rt ? [rt.width, rt.height] : null, image: e.renderer.getDrawingBufferSize(new e.THREE.Vector2()).toArray(), rendus: T.reflets || 0, rive: !!T.waterUniforms.uShoreTex.value };
});
await attendre(2500);
const a0 = await etat(), img0 = await pixels();
await p.evaluate(() => { hexa.q.eau = 2; hexa.q.ciel = 2; });
await attendre(2500);
const a2 = await etat();
// la réflexion suit la caméra : son contenu change quand on tourne
const somme = () => p.evaluate(() => { const e = hexa, rt = e.terrain.reflet.getRenderTarget(), W = rt.width, H = rt.height, px = new Uint16Array(W * H * 4); e.renderer.readRenderTargetPixels(rt, 0, 0, W, H, px); let s = 0; for (let i = 0; i < px.length; i += 37) s += px[i]; return s; });
const s1 = await somme(), r1 = (await etat()).rendus;
await p.evaluate(() => { hexa.rig.yaw = hexa.rig.goalYaw = hexa.rig.yaw + 0.8; hexa.rig.apply(true); });
await attendre(1500);
const s2 = await somme(), r2 = (await etat()).rendus;
// devant un fleuve, le miroir monte à la hauteur de son eau (il y reflète la ville), et revient à celle de la mer
const miroir = await p.evaluate(async () => { const e = hexa, T = e.rig.target.clone(), d = e.rig.dist, attendre = (n) => new Promise(ok => { const o = e.on('frame', () => { if (!--n) { o(); ok(); } }); }), l = [...e.rivers.lits.values()].map(l => l[l.length >> 1]).filter(Boolean).sort((a, b) => b[2] - a[2])[0];
  e.rig.focus(l[0], l[1], 10); await attendre(40); const r = [+Math.abs(e.terrain.miroir - l[2]).toFixed(3), e.rivers.waterMat.visible]; e.rig.focus(T.x, T.z, d); return r; });
await p.evaluate(() => { hexa.rig.yaw = hexa.rig.goalYaw = hexa.rig.yaw - 0.8; hexa.rig.apply(true); hexa.q.eau = 0; hexa.q.ciel = 0; });
await attendre(2500);
const b0 = await etat(), img1 = await pixels(), d = ecart(img0, img1);
await b.close();
const ok = !errs.length && a0.eau === 0 && a0.ciel === 0 && a0.riviere === 0 && !a0.reflet && a0.nuages === 188 && !a0.cumulus // (la texture d’écume, faite une fois, reste : la page démarre en Haute, eau 1)
  && a2.eau === 2 && a2.ciel === 2 && a2.riviere === 2 && a2.nuages === 80 && a2.cumulus && !b0.cumulus && b0.nuages === 188 && a2.reflet?.[0] === Math.round(a2.image[0] / 2) && a2.rive && r2 > r1 && s1 !== s2 && miroir[0] < 0.05 && miroir[1]
  && !b0.reflet && b0.eau === 0 && b0.appels === a0.appels && d < 0.05;
console.log(ok ? 'OK ' : 'ÉCHEC', JSON.stringify({ niveau0: a0, niveau2: a2, retour0: b0, refletRendus: [r1, r2], refletBouge: s1 !== s2, miroir, ecartImage0: +d.toFixed(4), erreurs: errs }));
process.exit(ok ? 0 : 1);
