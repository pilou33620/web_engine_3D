// Le coût du post-traitement (PostFX, Ambiance) dans Chromium, depuis src/ : en Ultra, une seule cible multiéchantillonnée (la chaîne
// sans MSAA ni profondeur), l'ombre calculée au plus une fois par image et pas à chaque image quand
// rien ne tourne, l'éclairage d'environnement recuit dans la même cible ; en Basse, pas de cibles pour le halo coupé.
//   node tests/postfx.mjs
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const RACINE = fileURLToPath(new URL('..', import.meta.url));
const PAGE = `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;height:100%}#app{width:100vw;height:100vh}</style><div id="app"></div>
<script type="importmap">{ "imports": { "three": "/node_modules/three/build/three.module.js", "three/examples/jsm/": "/node_modules/three/examples/jsm/" } }</script>
<script type="module">import * as M from '/src/engine/index.js'; window.M = M;</script>`;
const srv = createServer(async (q, r) => {
  const chemin = decodeURIComponent(new URL(q.url, 'http://x').pathname);
  if (chemin === '/postfx.html') { r.writeHead(200, { 'Content-Type': 'text/html' }); return r.end(PAGE); }
  const f = normalize(join(RACINE, chemin));
  if (!f.startsWith(RACINE)) { r.writeHead(403); return r.end(); }
  try { const d = await readFile(f); r.writeHead(200, { 'Content-Type': extname(f) === '.js' ? 'text/javascript' : 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); }
}).listen(0, '127.0.0.1');
await new Promise(ok => srv.once('listening', ok));
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: 640, height: 400 } }), erreurs = [];
p.on('pageerror', e => erreurs.push(e.message));
await p.goto(`http://127.0.0.1:${srv.address().port}/postfx.html`);
await p.waitForFunction(() => window.M, null, { timeout: 60000 });
const R = await p.evaluate(async () => {
  const { creerVille, generateMap } = window.M, images = (n) => new Promise(ok => { const f = () => (--n ? requestAnimationFrame(f) : ok()); requestAnimationFrame(f); });
  const e = creerVille(document.getElementById('app'), generateMap({ seed: 'postfx', radius: 8 }), { quality: 'ultra' }), P = e.post, R = e.renderer;
  await images(3);
  const co = P.composer, r = {};
  r.cibles = [co.renderTarget1.samples, co.renderTarget2.samples, co.renderTarget1.depthBuffer, co.passes[0].ms?.samples];
  // ombres : calculs (l'ombre dessinée) par image, caméra et soleil immobiles
  let ombres = 0, img = 0; const sm = R.shadowMap.render, I = R.info.render;
  R.shadowMap.render = function (...a) { const c = I.calls; sm.apply(this, a); if (I.calls > c) ombres++; };
  const fin = e.on('frame', () => img++);
  await images(12); fin(); R.shadowMap.render = sm;
  r.ombres = [ombres, img];
  // éclairage d'environnement : recuit (autre heure) dans la même texture
  const A = e.ambiance, t0 = e.scene.environment; A.setHour(A.hour + 3); A.envT = -1e9; A.update(0);
  r.env = [!!t0, e.scene.environment === t0];
  e.setQuality('basse'); await images(2);
  r.basse = [P.bloom === null, co !== P.composer, P.composer.renderTarget1.depthBuffer, P.composer.passes.some(x => x.constructor.name === 'UnrealBloomPass')];
  return r;
});
await b.close(); srv.close();
const tests = [
  ['aucune erreur', !erreurs.length, erreurs.join(' | ')],
  ['Ultra : chaîne sans MSAA ni profondeur, une seule cible MSAA (rendu de la scène)', R.cibles.join() === '0,0,false,4', R.cibles.join()],
  ['ombre : au plus une fois par image, pas à chaque image quand rien ne bouge', R.ombres[1] >= 8 && R.ombres[0] <= Math.ceil(R.ombres[1] / 2) && R.ombres[0] >= 1, R.ombres.join(' ombres en ') + ' images'],
  ['éclairage d\'environnement recuit dans la même cible', R.env.join() === 'true,true', R.env.join()],
  ['Basse : pas de halo (ni ses cibles), chaîne avec profondeur', R.basse.join() === 'true,true,true,false', R.basse.join()],
];
let echecs = 0;
for (const [nom, ok, detail] of tests) { console.log(`${ok ? '✓' : '✗'} ${nom}${ok || !detail ? '' : ' — ' + detail}`); if (!ok) echecs++; }
console.log(echecs ? `${echecs} échec(s)` : 'postfx : tout est bon');
process.exit(echecs ? 1 : 0);
