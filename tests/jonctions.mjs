// Les jonctions entre une route et chaque quartier (src/modeles/raccords.js, src/engine/Avenues.js), vues d'en haut : la chaussée est visible sans trou,
// de la case de route jusque dans le quartier, qu'il soit de plain-pied, plus haut ou plus bas qu'elle ; le sol mouillé ne brille pas.
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const RACINE = fileURLToPath(new URL('..', import.meta.url)), TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png' };
const PAGE = `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;height:100%}#app{width:100vw;height:100vh}</style><div id="app"></div>
<script type="importmap">{ "imports": { "three": "/node_modules/three/build/three.module.js", "three/examples/jsm/": "/node_modules/three/examples/jsm/" } }</script>
<script type="module">import * as T from 'three'; import * as M from '/src/engine/index.js'; import * as Q from '/src/modeles/index.js'; window.M = { T, ...M, ...Q };</script>`;
const srv = createServer(async (q, r) => {
  const chemin = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (chemin === '/jonctions_test.html') { r.writeHead(200, { 'Content-Type': 'text/html' }); return r.end(PAGE); }
  const f = normalize(join(RACINE, chemin)); if (!f.startsWith(RACINE)) { r.writeHead(403); return r.end(); }
  try { const d = await readFile(f); r.writeHead(200, { 'Content-Type': TYPES[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); }
}).listen(0, '127.0.0.1');
await new Promise(ok => srv.once('listening', ok));
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 400, height: 300 } }), erreurs = []; p.on('pageerror', e => erreurs.push(e.message)); p.setDefaultTimeout(110000);
await p.goto(`http://127.0.0.1:${srv.address().port}/jonctions_test.html`); await p.waitForFunction(() => window.M);
const R = await p.evaluate(async () => {
  const { T, creerVille, generateMap, installerModeles, QUARTIERS } = window.M, image = () => new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(ok)));
  const g = generateMap({ seed: 'jonctions', radius: 31, shape: 'plaine' }), plan = [], pris = new Set(), H = [0, 0.044, -0.044];
  const terre = (c) => c && c.h >= 0 && !c.lava && !c.river && !c.building && !c.mont, lots = QUARTIERS.filter(q => q.par.moderne).flatMap((q, i) => [0, 1].map(k => [q.id, H[(i + k) % 3]]));
  for (const c of g.cells) { // (un quartier, sa route à l'est ; rien autour)
    if (!lots.length) break; const v = c.n[0], ici = [c, v, ...c.n, ...(v?.n || [])]; if (ici.some(x => !terre(x) || pris.has(x))) continue;
    const [id, d] = lots.shift(), h = Math.max(0.1, c.h); for (const x of ici) { pris.add(x); x.h = h; x.road = false; } v.h = h + d; v.road = true; const w = v.n[0]; w.h = v.h; w.road = true; plan.push({ c, v, id, d });
  }
  const e = creerVille(document.getElementById('app'), g, { quality: 'basse' }); e.roads.setStyle('avenues'); const m = installerModeles(e);
  plan.forEach(({ c, id }, i) => e.ville.poser(c, id, { etat: 'niveau' + (i % 3 + 1), animer: false })); e.roads.rebuild(); await image(); await image(); await image();
  e.scene.updateMatrixWorld(true); const rayon = new T.Raycaster(), bas = new T.Vector3(0, -1, 0), trous = [], monde = [m.monde, e.roads.group, e.terrain.group ?? e.terrain.mesh];
  for (const { c, v, id, d } of plan) for (let r = 0.74; r < 1.1; r += 0.03) {
    const [a, b] = e.modeles.place(c, v) ? [] : e.vehicles.rueVers(c, v)?.slice(-2) || [], biais = b && b[0] - a[0] > 0.2 ? (b[1] - a[1]) / (b[0] - a[0]) : 0; // (une rue du moteur arrive parfois en biais)
    rayon.set(new T.Vector3(c.x + r, 5, c.z + 0.012 + Math.min(0, r - 0.866) * biais), bas); const t = rayon.intersectObjects(monde, true).find(k => k.object.visible && k.point.y < c.h + 0.1); if (/^(sols|lisiere|pillars|talus)$/.test(t ? t.object.name : 'pillars')) { trous.push(`${id} ${d} r=${r.toFixed(2)} ${t?.object.name} niveau ${c.building.variant + 1}`); }
  }
  return { jonctions: plan.length, reste: lots.length, trous };
});
await b.close(); srv.close();
assert.deepEqual(erreurs, []); assert.equal(R.reste, 0, JSON.stringify(R)); assert(R.jonctions > 50); assert.deepEqual(R.trous, []);
const sol = await readFile(join(RACINE, 'src/engine/shared.js'), 'utf8'); assert(!/roughnessFactor[^\n]*uWet/.test(sol), 'mouillé, le sol ne devient pas plus lisse : le soleil y ferait des taches blanches');
console.log('OK  jonctions', JSON.stringify(R));
