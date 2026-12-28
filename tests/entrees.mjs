// Chaque rue qui entre dans une zone technique, un stade ou une réserve (src/modeles/acces.js, raccords.js) aboutit : à la boucle, à la rue d'une autre entrée,
// ou à un parking ; à chaque niveau, quelles que soient les routes autour. Pas le côté mer : aucune route n'y passe.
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
{ // une piste en travers : les deux rues qu'elle arrête tournent et se rejoignent devant elle, sauf si un bâtiment y est
  const { couloirs, PLACE } = await import('../src/modeles/acces.js'), { BoxGeometry, Float32BufferAttribute } = await import('three');
  const bloc = (l, h, p, x, z, c) => { const g = new BoxGeometry(l, h, p).translate(x, 0.02 + h / 2, z).toNonIndexed(); g.setAttribute('color', new Float32BufferAttribute(new Float32Array(g.attributes.position.count * 3).fill(c), 3)); return { geo: g }; };
  const piste = bloc(1.5, 0.004, 0.14, 0, 0.36, 0.05), A = couloirs([piste], false, false, true), B = couloirs([piste, bloc(0.12, 0.2, 0.5, 0, 0.7, 0.8)], false, false, true); // (les côtés 1 et 2 donnent sur la piste)
  assert(A.fin[1] > PLACE && A.fin[2] > PLACE, 'la piste arrête les deux rues : ' + A.fin); assert(A.relie[1] >= Math.max(A.fin[1], A.fin[2]) && A.relie[1] < 0.7, 'une rue les relie : ' + A.relie); assert.equal(B.relie[1], 0, 'pas à travers un bâtiment'); assert.equal(couloirs([piste], false, false, true, false, true).relie[1], 0, 'seul : chacune la sienne');
}
const srv = createServer(async (q, r) => {
  const chemin = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (chemin === '/entrees_test.html') { r.writeHead(200, { 'Content-Type': 'text/html' }); return r.end(PAGE); }
  const f = normalize(join(RACINE, chemin)); if (!f.startsWith(RACINE)) { r.writeHead(403); return r.end(); }
  try { const d = await readFile(f); r.writeHead(200, { 'Content-Type': TYPES[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); }
}).listen(0, '127.0.0.1');
await new Promise(ok => srv.once('listening', ok));
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 400, height: 300 } }), erreurs = []; p.on('pageerror', e => erreurs.push(e.message)); p.setDefaultTimeout(110000);
await p.goto(`http://127.0.0.1:${srv.address().port}/entrees_test.html`); await p.waitForFunction(() => window.M);
const R = await p.evaluate(async () => {
  const { creerVille, generateMap, installerModeles, CATALOG } = window.M, image = () => new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(ok))), g = generateMap({ seed: 'entrees', radius: 17, shape: 'plaine' });
  const lots = ['energie', 'industrie', 'epuration', 'dessalement', 'aqueduc', 'port', 'aerodrome', 'spatioport', 'reserve', 'tourisme'].flatMap((id) => [1, 2, 3].map((n) => [id, n])), pris = new Set(), plan = [];
  for (const c of g.cells) { if (!lots.length) break; const ici = [c, ...c.n]; if (ici.some((x) => !x || x.lava || x.river || x.mont || pris.has(x))) continue; const [id, n] = lots.shift(); for (const x of ici) { pris.add(x); x.h = 0.1; x.road = x !== c; } plan.push({ c, id, n }); }
  const e = creerVille(document.getElementById('app'), g, { quality: 'basse' }), seules = {}; e.roads.setStyle('avenues'); installerModeles(e); for (const { c, id, n } of plan) { e.ville.poser(c, id, { etat: 'niveau' + n, animer: false }); if (CATALOG[c.building.type].rule === 'coast') c.building.rot = -Math.PI / 2; }
  for (const L of [[0, 1, 2, 3, 4, 5], [0, 3], [2, 4], [1, 3, 5], [0], [1], [2], [3], [4], [5]]) { for (const { c } of plan) c.n.forEach((v, k) => { v.road = L.includes(k); }); e.roads.rebuild(); await image(); await image(); seules[L] = e.modeles.ruesSeules().filter(({ k, eau }) => !(eau && k === 1)).map(({ it, k }) => `${it.type} ${it.variant + 1} côté ${k}`); }
  return { reste: lots.length, seules };
});
await b.close(); srv.close(); assert.deepEqual(erreurs, []); assert.equal(R.reste, 0); console.log(JSON.stringify(R)); assert.deepEqual(Object.values(R.seules).flat(), [], 'chaque rue aboutit'); console.log('OK  entrees');
