// Les jonctions entre une route et chaque quartier (src/modeles/raccords.js, src/engine/Avenues.js), vues d'en haut : la chaussée est visible sans trou,
// de la case de route jusque dans le quartier, qu'il soit de plain-pied, plus haut ou plus bas qu'elle ; elle entre dans le quartier sans rien traverser ; le sol mouillé ne brille pas.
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
  for (const c of g.cells) { // (un quartier, sa grande route à l'est)
    if (!lots.length) break; const v = c.n[0], ici = [c, v, ...c.n, ...(v?.n || [])]; if (ici.some(x => !terre(x) || pris.has(x))) continue;
    const [id, d] = lots.shift(), h = Math.max(0.1, c.h); for (const x of ici) { pris.add(x); x.h = h; x.road = false; } v.h = h + d; v.road = true; const w = v.n[0]; w.h = v.h; w.road = true; for (const x of c.n) x.road = true; /* (la rue entre des six côtés) */ plan.push({ c, v, id, d });
  }
  const e = creerVille(document.getElementById('app'), g, { quality: 'basse' }); e.roads.setStyle('avenues'); const m = installerModeles(e);
  plan.forEach(({ c, id }, i) => { e.ville.poser(c, id, { etat: 'niveau' + (i % 3 + 1), animer: false }); if (window.M.CATALOG[c.building.type].rule === 'coast') c.building.rot = -Math.PI / 2; }); /* (l'eau à l'ouest) */ e.roads.rebuild(); await image(); await image(); await image();
  e.scene.updateMatrixWorld(true); const rayon = new T.Raycaster(), bas = new T.Vector3(0, -1, 0), trous = [], monde = [m.monde, e.roads.group, e.terrain.group ?? e.terrain.mesh];
  for (const { c, v, id, d } of plan) for (let r = 0.74; r < 1.1; r += 0.03) {
    const [a, b] = e.modeles.place(c, v) ? [] : e.vehicles.rueVers(c, v)?.slice(-2) || [], biais = b && b[0] - a[0] > 0.2 ? (b[1] - a[1]) / (b[0] - a[0]) : 0; // (une rue du moteur arrive parfois en biais)
    rayon.set(new T.Vector3(c.x + r, 5, c.z + 0.012 + Math.min(0, r - 0.866) * biais), bas); const t = rayon.intersectObjects(monde, true).find(k => k.object.visible && k.point.y < c.h + 0.1); if (/^(sols|lisiere|pillars|talus)$/.test(t ? t.object.name : 'pillars')) { trous.push(`${id} ${d} r=${r.toFixed(2)} ${t?.object.name} niveau ${c.building.variant + 1}`); }
  }
  // la rue entre : là où elle finit (places), la chaussée est visible et rien n'est posé dessus ; pas de rond au bout ; autour d'une place centrale, elle en fait le tour
  const barres = [], ronds = [], entrees = {}, boucles = {}, coupees = []; for (const { c, id } of plan) for (const [k, v] of c.n.entries()) {
    const co = Math.cos(k * Math.PI / 3), si = Math.sin(k * Math.PI / 3), q = e.modeles.place(c, v), t = e.modeles.modeleDe(c.building); if (!q || !t || id === 'centre' || id === 'agricole') continue; const [r0, R] = q; entrees[t] = Math.min(entrees[t] ?? 9, +r0.toFixed(2)); /* (0 : elle atteint la rue qui fait le tour du milieu) */ if (R > 0.013 && r0) ronds.push(t);
    for (let r = (r0 || R) + 0.03; r < 0.74; r += 0.03) { rayon.set(new T.Vector3(c.x + co * r - si * 0.012, 5, c.z + si * r + co * 0.012), bas); const x = rayon.intersectObjects(monde, true).find(k => k.object.visible && k.point.y < c.h + 0.1); if (x?.object.name !== 'raccords') barres.push(`${t} côté ${k} r=${r.toFixed(2)} ${x?.object.name || x?.object.material?.name || "lot"} à ${((x?.point.y ?? c.h) - c.h).toFixed(3)}`); }
  }
  // cette boucle est entière, et rien n'est posé dessus
  for (const { c, id } of plan) {
    const q = id !== 'centre' && id !== 'agricole' && c.n.map((v) => e.modeles.place(c, v)).find((q) => q && !q[0] && q[1] > 0.2), t = q && e.modeles.modeleDe(c.building); if (!t || boucles[t]) continue; boucles[t] = q[1];
    for (let u = 1; u < 48; u += 2) { const a = u * Math.PI / 24, d = (q[1] + 0.012) / Math.cos(a - Math.round(u / 8) * Math.PI / 3); rayon.set(new T.Vector3(c.x + Math.cos(a) * d, 5, c.z + Math.sin(a) * d), bas); const x = rayon.intersectObjects(monde, true).find(k => k.object.visible && k.point.y < c.h + 0.1); if (x?.object.name !== 'raccords') coupees.push(`${t} à ${u * 7.5}° : ${x?.object.name || x?.object.material?.name || 'lot'}`); }
  }
  // autour d'une ferme, le chemin de terre relie chaque route au sien
  const isolees = []; for (const { c, id } of plan) if (id === 'agricole') for (let u = 1; u < 48; u += 2) if (Math.abs(Math.sin(u * Math.PI / 24)) < 0.86) { /* (de chaque route au bout le plus proche du chemin) */ const a = u * Math.PI / 24, d = 0.785 / Math.cos(a - Math.round(u / 8) * Math.PI / 3); rayon.set(new T.Vector3(c.x + Math.cos(a) * d, 5, c.z + Math.sin(a) * d), bas); const x = rayon.intersectObjects(monde, true).find(k => k.object.visible && k.point.y < c.h + 0.06); if (x?.object.name !== 'raccords') isolees.push(`${u * 7.5}° : ${x?.object.name || 'lot'}`); }
  // des arbres bordent ces rues et ces chemins, sans jamais être sur la chaussée
  const A = e.modeles.alignements(), rues = m.monde.getObjectByName('raccords'), surRue = A.filter(({ x, z }) => { rayon.set(new T.Vector3(x, 5, z), bas); return rayon.intersectObject(rues).length; }).map(({ nom, x, z }) => [nom, +x.toFixed(2), +z.toFixed(2)]);
  const plantes = {}; for (const { c, id } of plan) plantes[id] = Math.max(plantes[id] || 0, A.filter((a) => Math.hypot(a.x - c.x, a.z - c.z) < 0.95).length);
  // autour d'une place centrale, le plus gros bâtiment seul peut fermer un côté
  const fermes = plan.flatMap(({ c, id }) => { const q = id === 'centre' || id === 'agricole' ? [] : c.n.map((v) => e.modeles.place(c, v)).filter(Boolean), n = q.filter(([r]) => r > 0.5).length; return q.some(([r, R]) => !r && R > 0.2) && n > 1 ? [`${e.modeles.modeleDe(c.building)} : ${n} côtés`] : []; });
  // et il se tourne : avec deux routes seulement, quelle que soit son orientation de départ, aucune ne bute sur lui
  const butes = [], places = plan.filter(({ c, id }) => id !== 'centre' && id !== 'agricole' && c.n.some((v) => { const q = e.modeles.place(c, v); return q && !q[0] && q[1] > 0.2; }));
  for (const { c } of places) for (const k of [1, 2, 4, 5]) c.n[k].road = false;
  for (let r = 0; r < 2; r++) { for (const { c } of places) c.building.rot = r * Math.PI; e.roads.rebuild(); await image(); await image(); while (!e.modeles.pret) await image(); /* (en cours de partie, le travail s'étale) */ for (const { c } of places) for (const k of [0, 3]) { const q = e.modeles.place(c, c.n[k]); if (!q || q[0] > 0.5) butes.push(`${e.modeles.modeleDe(c.building)} côté ${k}`); } }
  // deux quartiers côte à côte, sans route entre eux : une rue les relie, d'un bout à l'autre de leur bord commun, et leurs grands bâtiments ne la ferment pas
  const suites = { V: [], F: null }, voisins = []; for (const [a, b] of [['energie', 'aqueduc'], ['residentiel', 'residentiel'], ['aqueduc', 'agricole']]) {
    const { c } = plan.find((x) => x.id === a && !x.vu && (x.vu = true)), v = c.n[2]; if (b === 'agricole') suites.F = [c, v]; else suites.V.push([c, v]); for (const x of c.n) x.road = x === c.n[0] || x === c.n[1]; /* (chacun a déjà sa route) */ for (const [x, id] of [[c, a], [v, b]]) e.ville.poser(x, id, { etat: 'niveau1', animer: false }); e.roads.rebuild(); do await image(); while (!e.modeles.pret); await image();
    for (const t of [0.46, 0.499, 0.501, 0.54]) { /* (0,5 : l’arête commune, entre deux triangles) */ rayon.set(new T.Vector3(c.x + (v.x - c.x) * t, 5, c.z + (v.z - c.z) * t), bas); const x = rayon.intersectObjects(monde, true).find((k) => k.object.visible && k.point.y < c.h + 0.1); if (x?.object.name !== 'raccords') voisins.push(`${a} contre ${b} à ${t} : ${x?.object.name || 'lot'}`); }
  }
  // ... et les voitures la prennent : de la route au premier quartier, au second, puis à l'autre route, sans saut ni quitter la chaussée ; à la ferme, demi-tour
  const { V: [x1, x2], F: [f1, f2] } = suites, Ve = e.vehicles, trajets = []; for (const [a, b, nom] of [[...x1, 'énergie'], [...x2, 'logements']]) {
    const ra = a.n[0], rb = b.n[0] === a.n[1] ? b.n[0] : a.n[1], pas = Array.from({ length: 60 }, () => Ve.suivante({ c: a, p: ra }, () => 0)); if (!Ve.passe(a, b) || !pas.includes(b) || pas.includes(ra)) trajets.push(`${nom} : pas de passage`);
    const P = Ve.chemin(a, ra, b).P, Q = Ve.chemin(b, a, rb).P, saut = Math.hypot(P.at(-1)[0] - Q[0][0], P.at(-1)[1] - Q[0][1]); if (saut > 0.03) trajets.push(`${nom} : saut de ${saut.toFixed(3)}`);
    for (const L of [P, Q]) for (let i = 1; i < L.length; i++) for (let t = 0.1; t < 1; t += 0.2) { rayon.set(new T.Vector3(L[i - 1][0] + (L[i][0] - L[i - 1][0]) * t, 5, L[i - 1][1] + (L[i][1] - L[i - 1][1]) * t), bas); const x = rayon.intersectObjects(monde, true).find((k) => k.object.visible && k.point.y < a.h + 0.1); if (!/^raccords$/.test(x?.object.name)) trajets.push(`${nom} : hors de la rue (${x?.object.name || 'lot'})`); }
  }
  if (Ve.suivante({ c: f2, p: f1 }, () => 0) !== f1) trajets.push('ferme : pas de demi-tour');
  // étalé sur plusieurs images ou fait d'un coup, le dessin est le même (terrain, banlieue)
  const empreinte = (o) => { let n = 0, s = 0; o.traverse((x) => { if (x.isMesh && x.geometry.index) { const { start, count } = x.geometry.drawRange, P = x.geometry.attributes.position, I = x.geometry.index; const fin = Math.min(I.count, start + count); for (let i = start; i < fin; i++) { const k = I.getX(i); n++; s += Math.abs(P.getX(k)) + 2 * P.getY(k) + 3 * Math.abs(P.getZ(k)); } } }); return `${n} ${s.toFixed(1)}`; };
  const etales = []; for (const [nom, o, etapes, dUnCoup] of [['terrain', e.terrain.group, () => e.terrain.piliers(), () => e.terrain.rebuildPillars()], ['banlieue', e.liaisons.group, () => e.liaisons.etapes(), () => e.liaisons.rebuild()]]) {
    dUnCoup(); const a = empreinte(o); let n = 0; for (const _ of etapes()) { n++; if (n % 5 === 0) await image(); } etales.push([nom, n, a === empreinte(o)]);
  }
  return { trajets: [...new Set(trajets)], voisins, etales, jonctions: plan.length, reste: lots.length, trous, barres, ronds, fermes, places: places.length, butes, entrees, boucles, coupees, isolees, surRue, plantes };
});
await b.close(); srv.close();
assert.deepEqual(erreurs, []); assert.equal(R.reste, 0, JSON.stringify(R)); assert(R.jonctions > 50); for (const [nom, n, pareil] of R.etales) assert(n > 1 && pareil, `${nom} étalé : ${n} étapes, pareil : ${pareil}`); assert.deepEqual(R.trous, []); assert.deepEqual(R.trajets, [], 'les voitures passent d’un quartier à l’autre'); assert.deepEqual(R.voisins, [], 'une rue entre deux quartiers voisins'); assert.deepEqual(R.ronds, [], 'pas de petite place ronde au bout'); assert.deepEqual(R.fermes, [], 'la rue entre par cinq côtés au moins'); assert(R.places > 5); assert.deepEqual(R.butes, [], 'le quartier se tourne vers ses routes'); assert.deepEqual(R.barres, [], 'rien sur la rue qui entre'); assert.deepEqual(R.coupees, [], 'la rue fait tout le tour'); assert(Object.keys(R.boucles).length >= 12, 'presque chaque quartier a la sienne : ' + JSON.stringify(R.boucles)); assert.deepEqual(R.isolees, [], 'le chemin autour de la ferme'); assert(Object.values(R.entrees).every(r => r < 0.5), 'la rue entre : ' + JSON.stringify(R.entrees));
const sol = await readFile(join(RACINE, 'src/engine/shared.js'), 'utf8'); assert(/clamp\( vColor/.test(sol), 'couleurs bornées : sinon des éclats de lumière sur les îles vues de loin'); assert(!/roughnessFactor[^\n]*uWet/.test(sol), 'mouillé, le sol ne devient pas plus lisse : le soleil y ferait des taches blanches');
assert.deepEqual(R.surRue, [], 'pas d’arbre sur une rue'); assert(R.plantes.agricole >= 12 && Object.values(R.plantes).filter((n) => n >= 6).length >= 14, JSON.stringify(R.plantes));
console.log('OK  jonctions', JSON.stringify(R));
