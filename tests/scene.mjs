// La scène prête à l'emploi et l'API des quartiers (Ville.js) dans Chromium, depuis src/ (three par importmap) : creerVille sur une
// petite île, puis e.ville pose, change de niveau, d'état et de spécialité, retire un quartier, pose et retire une route, joue un
// événement ; on vérifie les bâtiments posés (catalogue, variante, instances dessinées) et le feuillage. Échoue à la moindre erreur.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const RACINE = fileURLToPath(new URL('..', import.meta.url));
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png' };
const PAGE = `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;height:100%}#app{width:100vw;height:100vh}</style><div id="app"></div>
<script type="importmap">{ "imports": { "three": "/node_modules/three/build/three.module.js", "three/examples/jsm/": "/node_modules/three/examples/jsm/" } }</script>
<script type="module">import * as M from '/src/engine/index.js'; window.M = M;</script>`;
const srv = createServer(async (q, r) => {
  const chemin = decodeURIComponent(new URL(q.url, 'http://x').pathname);
  if (chemin === '/scene.html') { r.writeHead(200, { 'Content-Type': 'text/html' }); return r.end(PAGE); }
  const f = normalize(join(RACINE, chemin));
  if (!f.startsWith(RACINE)) { r.writeHead(403); return r.end(); }
  try { const d = await readFile(f); r.writeHead(200, { 'Content-Type': TYPES[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); }
}).listen(0, '127.0.0.1');
await new Promise(ok => srv.once('listening', ok));
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: 800, height: 500 } }), erreurs = [];
p.on('pageerror', e => erreurs.push(e.message));
await p.goto(`http://127.0.0.1:${srv.address().port}/scene.html`);
await p.waitForFunction(() => window.M, null, { timeout: 60000 });
const R = await p.evaluate(async () => {
  const { creerVille, generateMap } = window.M, image = () => new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(ok)));
  const e = creerVille(document.getElementById('app'), generateMap({ seed: 'scene', radius: 10 }), { quality: 'basse' }), V = e.ville, B = e.buildings;
  const systemes = ['weather', 'ambiance', 'terrain', 'vegetation', 'buildings', 'roads', 'rails', 'trams', 'power', 'vehicles', 'particles', 'catastrophes', 'clouds', 'lights', 'horizon', 'ambient', 'liaisons', 'quartiersVie', 'rivers', 'pollution', 'ferries', 'ville'].filter(k => !e[k]);
  const sol = e.grid.cells.filter(c => c.h >= 0.1 && c.h <= 0.5 && !c.river && !c.building);
  const boisee = sol.find(c => e.vegetation.items.some(it => it.cell === c)), [a, c2, c3] = sol.filter(c => c !== boisee);
  const dessines = (type) => Object.values(B.meshes[type] || {}).reduce((n, m) => n + m.body.count, 0);
  const r = { systemes, demarre: e.time >= 0 };
  // poser : le quartier de base, au niveau 1 ; sur une case boisée, les arbres partent
  V.poser(a, 'residentiel'); V.poser(boisee, 'centre', { etat: 'niveau3', animer: false }); await image();
  r.pose = [a.building?.type, a.building?.variant, boisee.building?.variant, dessines('moderne_q_residentiel'), dessines('moderne_q_centre')];
  r.defriche = !e.vegetation.items.some(it => it.cell === boisee);
  r.quartier = V.quartier(a);
  // niveau, état
  V.niveau(a, 2); const n2 = a.building.variant; V.etat(a, 'ruine'); const ruine = a.building.variant; V.etat(a, 'chantier'); const chantier = a.building.variant;
  r.etats = [n2, ruine, chantier];
  // spécialités : le modèle change de type au catalogue, l'état reste
  const avant = a.building; V.niveau(a, 3); V.ajouterSpecialite(a, 'ecole'); await image();
  r.spe = [a.building.type, a.building !== avant, a.building.variant, dessines('moderne_q_residentiel'), dessines(a.building.type)];
  V.ajouterSpecialite(a, 'luxe'); r.deux = V.quartier(a).specialites.slice().sort().join(',');
  V.retirerSpecialite(a, 'ecole'); V.retirerSpecialite(a, 'luxe'); r.sansSpe = a.building.type;
  r.inconnue = V.poser(c3, 'industrie', { specialites: ['nexistepas'] }).type; // (une spécialité sans dessin : le quartier de base)
  try { V.poser(c3, 'industrie', { etat: 'niveau9' }); r.refus = false; } catch { r.refus = true; }
  // événement de vie
  r.evenement = V.evenement('cortege') === false && V.poser(c2, 'gouvernement') && V.evenement('cortege', c2);
  // routes : posée sur une case, retirée ; un quartier posé sur une route la remplace
  V.route(c2.n.find(x => x && x.h >= 0 && !x.building) || c2, true); const routes = e.grid.cells.filter(c => c.road).length;
  V.refaire(); r.route = routes === 1 && e.roads.group.children.length > 0;
  const rc = e.grid.cells.find(c => c.road); V.poser(rc, 'commerce'); r.routeRemplacee = !rc.road && rc.building?.type === 'moderne_q_commerce';
  // toits blancs contre la chaleur, puis repeints
  V.blanchir([a.i]); const blanc = a.building.blanc; V.blanchir([]); r.toits = [blanc, a.building.blanc];
  // retirer : plus de bâtiment, le feuillage peut repousser
  V.retirer(a); await image();
  r.retire = [!a.building, B.items.has(a.i), dessines('moderne_q_residentiel')];
  // panneau de diagnostic : ouvert, il répartit tous les triangles de l'image entre les étapes ; fermé, rien ne reste branché
  const D = new M.Diagnostic(e), R0 = e.renderer, f0 = R0.renderBufferDirect, o0 = R0.shadowMap.render; D.basculer(); e.setQuality('haute');
  for (let n = 0; n < 200 && !(D.mesure?.etapes.ombres?.t && D.mesure.etapes['lissage temporel']); n++) await image(); // (l'ombre n'est pas refaite à chaque image)
  const m = D.mesure, S = (o) => Object.values(o).reduce((s, x) => s + x.t, 0);
  r.diag = [S(m.objets) > 1000, Math.abs(S(m.etapes) - m.triangles * m.images) < 1, m.etapes.ombres.t > 0, !!m.etapes.ambiance, m.pire > 0, D.el.textContent.includes('scène'), D.pris.size < 90];
  D.basculer(); r.diagFerme = [R0.renderBufferDirect === f0, R0.shadowMap.render === o0, R0.info.autoReset, !D.el.isConnected, !Object.hasOwn(e.terrain, 'update'), !Object.hasOwn(e.post.fx, 'render')];
  return r;
});
await p.screenshot({ path: '/tmp/scene.png' });
await b.close(); srv.close();
const tests = [
  ['aucune erreur', !erreurs.length, erreurs.join(' | ')],
  ['tous les systèmes de la scène, moteur démarré', !R.systemes.length && R.demarre, R.systemes.join(',')],
  ['quartiers posés et dessinés (base, niveau 1 ; centre niveau 3)', R.pose.join() === 'moderne_q_residentiel,0,2,1,1', R.pose.join()],
  ['case défrichée', R.defriche],
  ['quartier(cell)', R.quartier?.base === 'residentiel' && R.quartier.etat === 'niveau1' && !R.quartier.specialites.length, JSON.stringify(R.quartier)],
  ['niveau 2, ruine, chantier', R.etats.join() === '1,4,3', R.etats.join()],
  ['spécialité : nouveau modèle, même niveau, l\'ancien n\'est plus dessiné', R.spe.join() === 'moderne_q_residentiel~ecole,true,2,0,1', R.spe.join()],
  ['toits blancs, puis repeints', R.toits.join() === 'true,false', R.toits.join()],
  ['deux spécialités', R.deux === 'ecole,luxe', R.deux],
  ['spécialités retirées : le quartier de base', R.sansSpe === 'moderne_q_residentiel', R.sansSpe],
  ['spécialité sans dessin : le quartier de base', R.inconnue === 'moderne_q_industrie', R.inconnue],
  ['état inconnu refusé', R.refus],
  ['événement (cortège au gouvernement)', R.evenement],
  ['diagnostic : triangles répartis par étape', R.diag.every(Boolean), R.diag.join()],
  ['diagnostic fermé : plus rien de branché', R.diagFerme.every(Boolean), R.diagFerme.join()],
  ['route posée et dessinée, remplacée par un quartier', R.route && R.routeRemplacee],
  ['quartier retiré', R.retire.join() === 'true,false,0', R.retire.join()],
];
let echecs = 0;
for (const [nom, ok, detail] of tests) { console.log(`${ok ? '✓' : '✗'} ${nom}${ok || !detail ? '' : ' — ' + detail}`); if (!ok) echecs++; }
console.log(echecs ? `${echecs} échec(s)` : 'scène : tout est bon');
process.exit(echecs ? 1 : 0);
