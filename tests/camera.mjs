// La caméra ne doit pas sauter : on zoome et dézoome à la molette en plusieurs points de l'écran, on glisse, et on mesure à chaque
// geste de combien bougent le point visé (rapporté à la distance) et l'inclinaison. Échoue au-delà des seuils.
//   node tests/camera.mjs [époque]
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1280, height: 800 } });
p.on('pageerror', e => console.log('ERREUR', String(e)));
await p.goto(`${new URL('../index.html', import.meta.url)}?epoque=${process.argv[2] || 'empire'}`);
await p.waitForFunction(() => window.hexa?.grid && !document.querySelector('#splash.on'), null, { timeout: 120000 });
// (le rendu est coupé : seule la logique de la caméra est mesurée, et l'essai reste rapide sans carte graphique)
await p.evaluate(() => { hexa.autoQuality = false; hexa.post.render = () => {}; });
const etat = () => p.evaluate(() => { const R = hexa.rig, c = hexa.camera, d = c.getWorldDirection(new hexa.THREE.Vector3()); return { x: R.target.x, z: R.target.z, dist: R.dist, incl: Math.asin(-d.y), cy: c.position.y }; });
let pire = { cible: 0, incl: 0 }, n = 0, avant = await etat();
const mesurer = async (quoi) => {
  const a = await etat(), cible = Math.hypot(a.x - avant.x, a.z - avant.z) / Math.max(a.dist, avant.dist), incl = Math.abs(a.incl - avant.incl);
  if (!Number.isFinite(cible + incl)) throw new Error('caméra invalide : ' + JSON.stringify(a));
  if (cible > pire.cible) pire = { ...pire, cible, ou: quoi }; if (incl > pire.incl) pire = { ...pire, incl, ouIncl: quoi };
  avant = a; n++;
};
// zoom avant puis arrière, curseur au centre, près de l'horizon, dans un coin et en bas
for (const [x, y] of [[640, 400], [640, 120], [1150, 150], [200, 700], [640, 60]]) {
  await p.mouse.move(x, y);
  for (const pas of [-120, 120]) for (let k = 0; k < 22; k++) { await p.mouse.wheel(0, pas); await p.waitForTimeout(25); await mesurer(`molette ${pas} en ${x},${y}`); }
}
// glisser de près (caméra rasante), y compris depuis le haut de l'écran
for (let k = 0; k < 30; k++) { await p.mouse.wheel(0, -120); await p.waitForTimeout(20); }
avant = await etat();
for (const [x, y] of [[640, 500], [640, 150], [300, 90]]) {
  await p.mouse.move(x, y); await p.mouse.down(); avant = await etat();
  for (let k = 1; k <= 12; k++) { await p.mouse.move(x + k * 12, y + k * 5); await p.waitForTimeout(30); await mesurer(`glisser depuis ${x},${y}`); }
  await p.mouse.up(); await p.waitForTimeout(400); avant = await etat();
}
// (un cran de molette change la distance de 15 % : le point visé ne doit pas bouger de plus ; l'inclinaison se rattrape en douceur)
// (ici les images sont espacées de près de 0,1 s : sur un vrai écran le rattrapage de l'inclinaison est trois à six fois plus fin)
const ok = pire.cible < 0.2 && pire.incl < 0.3;
console.log(ok ? 'OK ' : 'ÉCHEC', `${n} gestes ; plus grand saut du point visé : ${(pire.cible * 100).toFixed(0)} % de la distance (${pire.ou}) ; de l'inclinaison : ${(pire.incl * 57.3).toFixed(1)}° (${pire.ouIncl})`);
await b.close();
process.exit(ok ? 0 : 1);
