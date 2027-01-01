// Le coût du post-traitement (PostFX, Ambiance) dans Chromium, depuis src/ : en Ultra, une seule cible multiéchantillonnée (la chaîne
// sans MSAA ni profondeur), l'ombre calculée au plus une fois par image et pas à chaque image quand
// rien ne tourne, l'éclairage d'environnement recuit dans la même cible ; en Basse, pas de cibles pour le halo coupé.
// Passes regroupées (une passe normales + profondeur pour l'occlusion et les arêtes, flou + rayons, sortie + finition), pixels plafonnés,
// rayons à demi-taille, grands décors par secteurs, lots sans tri, végétation de loin (herbes cachées, arbres en forme simple).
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
p.on('console', m => { if (m.type() === 'error') erreurs.push(m.text()); }); // (un shader qui ne compile pas)
await p.goto(`http://127.0.0.1:${srv.address().port}/postfx.html`);
await p.waitForFunction(() => window.M, null, { timeout: 60000 });
const R = await p.evaluate(async () => {
  const { creerVille, generateMap } = window.M, images = (n) => new Promise(ok => { const f = () => (--n ? requestAnimationFrame(f) : ok()); requestAnimationFrame(f); });
  const e = creerVille(document.getElementById('app'), generateMap({ seed: 'postfx', radius: 8 }), { quality: 'ultra' }), P = e.post, R = e.renderer;
  await images(3);
  const co = P.composer, r = {};
  r.passes = co.passes.map(x => x.constructor.name).join();
  r.gbuffer = [P.ao._renderGBuffer, P.ao.normalRenderTarget === undefined, P.ao.depthTexture === co.passes[1].rt.depthTexture, P.edge.gb === co.passes[1]];
  { const E = e.camera.projectionMatrix.elements; let dedans = 0; P.taa.repos = 0; const f = P.taa.render; P.taa.render = function (...a) { dedans = E[8]; f.apply(this, a); }; P.render(0.016, 1); P.taa.render = f; r.taa = [dedans !== 0, E[8] === 0 && E[9] === 0, !e.camera.userData.fixe];
    const vu = []; for (let i = 0; i < 45; i++) { P.taa.decaler(); vu.push(E[8] !== 0); P.taa.remettre(); } r.repos = vu.at(-1) === false && vu[0]; e.camera.position.x += 1; e.camera.updateMatrixWorld(); P.taa.decaler(); r.repos = r.repos && E[8] !== 0; P.taa.remettre(); e.camera.position.x -= 1; e.camera.updateMatrixWorld(); }
  { const A = e.ambiance, S = (await import('/src/engine/shared.js')).SAISON, v = S.v, h = A.hour, bleu = (x) => { A.hour = x; A.update(9); return A.s.saison.z / A.s.saison.x; }; S.v = 0; r.soir = [bleu(12), bleu(18), bleu(0)]; S.v = v; A.hour = h; A.update(9); }
  r.pixels = R.domElement.width * R.domElement.height <= 3840 * 2160;
  r.rayons = [P.fx.rayons.width, R.domElement.width >> 1];
  // terrain : ses morceaux par secteur redonnent exactement ses triangles, et de près on n'en dessine qu'une partie
  const tri = (g, a, n) => { const P = g.attributes.position.array, o = []; for (let k = a; k < a + n; k += 3) o.push([0, 1, 2].flatMap(j => { const i = g.index ? g.index.array[k + j] : k + j; return [P[3 * i], P[3 * i + 1], P[3 * i + 2]]; }).join()); return o; };
  const { parSecteurs, lotRapide } = await import('/src/engine/shared.js');
  const T = parSecteurs(new e.terrain.mesh.constructor(e.terrain.mesh.geometry, e.terrain.mesh.material), 4), tout = tri(T.geometry, 0, T.geometry.attributes.position.count).sort(), bouts = T.children.flatMap(o => tri(o.geometry, o.geometry.drawRange.start, o.geometry.drawRange.count)).sort();
  r.secteurs = [T.children.length > 4, tout.length === bouts.length && tout.every((x, i) => x === bouts[i]), !T.layers.test(e.camera.layers)];
  // lot : une place rendue sert à la pose suivante, sans trier ; deux passes de la même caméra gardent la même liste
  const L = lotRapide(new e.buildings.lots.body.mesh.constructor(8, 300, 0, e.buildings.bodyMat)), G = new M.Geo(); G.box(1, 1, 1, 0xffffff); const cube = L.addGeometry(G.build());
  const pos = (id, x) => L.setMatrixAt(id, e.camera.matrixWorld.clone().identity().setPosition(x, 0, 0)), ids = [0, 1, 2, 3, 4].map(x => { const id = L.addInstance(cube); pos(id, x); return id; });
  L.deleteInstance(ids[3]); L.deleteInstance(ids[1]); const neufs = [L.addInstance(cube), L.addInstance(cube)]; neufs.forEach(id => pos(id, 0));
  const cam = e.camera.clone(), n = () => (L._updateDrawParameters(cam, L.geometry, L.material), L._multiDrawCount), v = () => L._indirectTexture.version;
  cam.position.set(0, 0, 9); cam.lookAt(0, 0, 0); cam.updateMatrixWorld(); const n1 = n(), v1 = v(), n2 = n(), v2 = v(); L.setVisibleAt(ids[0], false); const n3 = n(); cam.lookAt(0, 0, 99); cam.updateMatrixWorld();
  r.lot = [neufs.sort().join(), n1, n2, v1 === v2, n3, n()];
  // végétation : de près tout est là, de loin les herbes sont cachées et les arbres ronds simplifiés
  const V = e.vegetation, S = Object.values(V.secteurs), herbes = S.filter(m => m.k.herbe && m.crown.count), ronds = S.filter(m => m.k.lo && m.crown.count);
  const vue = (d) => { e.camera.position.set(0, d, d); V.update(); return [herbes.every(m => m.crown.visible), ronds.every(m => m.crown.geometry === m.k.crown)]; };
  r.veg = [herbes.length > 0 && ronds.length > 0, ...vue(3), ...vue(400)]; vue(3);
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
  e.ambiance.setHour(0); P.dofEnabled = false; P.build(); await images(2); r.nuit = P.fx.enabled; // (sans flou ni rayons : pas de passe)
  // carte de lumière des lampes : là où il y a un quartier, rien quand le courant est coupé ni le jour ; redessinée seulement quand la vue s'éloigne
  const { U } = await import('/src/engine/shared.js'), Lu = e.lights, sol = e.grid.cells.filter(c => c.h >= 0.1 && !c.river && !c.building), cq = sol[0], px = new Uint16Array(4); let dessins = 0; const rc = Lu.sceneCarte; rc.onBeforeRender = () => { dessins++; };
  const clarte = () => { Lu.update(); const [x, z, h] = U.uLum.value; R.readRenderTargetPixels(Lu.rt, Math.floor(((cq.x - x) / h * 0.5 + 0.5) * 1024), Math.floor(((cq.z - z) / h * 0.5 + 0.5) * 1024), 1, 1, px); return px[0] > 0 && px[3] > 0; };
  e.ville.poser(cq, 'commerce', { animer: false }); e.ville.poser(sol.at(-1), 'commerce', { animer: false }); e.rig.focus(cq.x, cq.z, 12); await images(3); const allumee = clarte(), n0 = dessins; await images(3); const fixe = dessins === n0; e.rig.target.x += 20; Lu.update(); const suit = dessins === n0 + 1; e.rig.target.x -= 20;
  e.ville.eteindre([cq.i]); const noire = !clarte(); e.ville.eteindre([]); const force = U.uLum.value.w; e.ambiance.setHour(12); e.ambiance.update(0); Lu.update(); r.lampes = [allumee, fixe, suit, noire, force > 0, U.uLum.value.w === 0]; e.ambiance.setHour(0); e.ambiance.update(0);
  // flaques : rien au sec, elles viennent avec la pluie et sèchent après
  const We = e.weather, eau = (id, n) => { We.set(id); for (let i = 0; i < n; i++) We.update(0.1, i * 0.1); return U.uFlaque.value.x; }; r.flaques = [eau('clair', 1) === 0, eau('pluie', 150) > 0.9]; const pleine = U.uFlaque.value.x, apres = eau('clair', 100); r.flaques.push(apres > 0 && apres < pleine, eau('clair', 400) === 0); eau('pluie', 150);
  e.setQuality('basse'); await images(2); r.lampesBasse = [U.uLum.value.w === 0, U.uFlaque.value.x === 0, Lu.mesh.visible]; We.set('clair');
  r.basse = [P.bloom === null, co !== P.composer, P.composer.renderTarget1.depthBuffer, P.composer.passes.some(x => x.constructor.name === 'UnrealBloomPass')];
  return r;
});
await b.close(); srv.close();
const tests = [
  ['aucune erreur', !erreurs.length, erreurs.join(' | ')],
  ['Ultra : passes regroupées', R.passes === 'MSAARenderPass,GBufferPass,HexaAOPass,EdgePass,TAAPass,FxPass,UnrealBloomPass,FinishPass', R.passes],
  ['anticrénelage dans le temps : la caméra n\'est décalée que pendant le rendu', R.taa.join() === 'true,true,true', R.taa.join()],
  ['anticrénelage dans le temps : le décalage s\'éteint quand la vue est immobile, et revient dès qu\'elle bouge', R.repos === true],
  ['l\'hiver bleuit midi et la nuit, pas le coucher du soleil', R.soir[0] > 1.15 && R.soir[2] > 1.15 && R.soir[1] < 1.05, R.soir.map(x => x.toFixed(2)).join()],
  ['rayons de soleil calculés à demi-taille', R.rayons[0] === R.rayons[1], R.rayons.join()],
  ['terrain découpé par secteurs : les mêmes triangles', R.secteurs.join() === 'true,true,true', R.secteurs.join()],
  ['lot : places réutilisées, liste gardée tant que rien ne bouge, juste sinon', R.lot.join() === '1,3,5,5,true,4,0', R.lot.join()],
  ['occlusion et arêtes lisent la même passe normales + profondeur', R.gbuffer.join() === 'false,true,true,true', R.gbuffer.join()],
  ['pixels plafonnés à ceux d\'un écran 4K', R.pixels],
  ['nuit sans flou : la passe flou + rayons n\'est pas dessinée', R.nuit === false],
  ['végétation : tout de près, de loin herbes cachées et arbres simplifiés', R.veg.join() === 'true,true,true,false,false', R.veg.join()],
  ['Ultra : chaîne sans MSAA ni profondeur, une seule cible MSAA (rendu de la scène)', R.cibles.join() === '0,0,false,4', R.cibles.join()],
  ['ombre : au plus une fois par image, pas à chaque image quand rien ne bouge', R.ombres[1] >= 8 && R.ombres[0] <= Math.ceil(R.ombres[1] / 2) && R.ombres[0] >= 1, R.ombres.join(' ombres en ') + ' images'],
  ['éclairage d\'environnement recuit dans la même cible', R.env.join() === 'true,true', R.env.join()],
  ['lampes : la carte éclaire le quartier, pas le quartier sans courant, rien le jour ; redessinée seulement quand la vue bouge', R.lampes.join() === 'true,true,true,true,true,true', R.lampes.join()],
  ['flaques : rien au sec, pleines sous la pluie, elles sèchent après', R.flaques.join() === 'true,true,true,true', R.flaques.join()],
  ['Basse : ni carte de lumière ni flaques, les halos au sol', R.lampesBasse.join() === 'true,true,true', R.lampesBasse.join()],
  ['Basse : pas de halo (ni ses cibles), chaîne avec profondeur', R.basse.join() === 'true,true,true,false', R.basse.join()],
];
let echecs = 0;
for (const [nom, ok, detail] of tests) { console.log(`${ok ? '✓' : '✗'} ${nom}${ok || !detail ? '' : ' — ' + detail}`); if (!ok) echecs++; }
console.log(echecs ? `${echecs} échec(s)` : 'postfx : tout est bon');
process.exit(echecs ? 1 : 0);
