// Les modèles des quartiers (src/modeles) et l'eau dans les centres-villes (src/archipel/fleuves.js), depuis src/ :
//  - sans navigateur : chaque fleuve de l'archipel entre et sort de sa ville, le terrain reste relié (une marche se monte), la mer entre dans les ports ;
//  - dans Chromium : sur une petite île sans villes, chaque quartier moderne posé est dessiné par le modèle que dit choix.js, ses bords sont
//    ouverts (son sol va jusqu'au bord), ses côtés reliés ont leur accès ; retiré, son modèle s'en va. Échoue à la moindre erreur.
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'module';
import { carteArchipel, ILES } from '../src/archipel/carte.js';
import { tracerEaux } from '../src/archipel/fleuves.js';
import { carteDepuisGrille, creerMonde } from '../src/ville/simulation.js';
import { notesCases } from '../src/ville/ia/urbaniste.js';

for (let k = 0; k < 2; k++) { // (deux cartes de suite dans la même page)
  const g = carteArchipel({ terrasses: true }); tracerEaux(g); tracerEaux(g);
  const ville = (nom) => ILES.find(v => v.nom === nom).cell, passe = (c) => g.chains.some(ch => ch.includes(c.i));
  for (const nom of ['Paris', 'Lyon', 'Toulouse', 'Nantes', 'Strasbourg', 'Bordeaux', 'Bayonne']) assert(passe(ville(nom)), nom + ' : son fleuve la traverse');
  for (const nom of ['Marseille', 'Nice']) { assert(ville(nom).mer, nom + ' : la mer entre'); assert(ville(nom).n.some(n => n.h < 0), nom + ' : sur la côte'); }
  for (const ch of g.chains) ch.forEach((i, k) => k && assert(g.cells[i].n.includes(g.cells[ch[k - 1]]), 'un fleuve ne saute pas de case'));
  for (const c of g.cells) if (c.h >= 0 && !c.mont) for (const n of c.n) if (n && n.h >= 0 && !n.mont) assert(Math.abs(n.h - c.h) < 0.05, 'deux terres voisines se relient');
  for (const ch of g.chains) for (const i of ch) g.cells[i].river = true; // (ce que fait Rivers.build)
  const carte = carteDepuisGrille(g, ILES), m = creerMonde(carte, 0, 12345, { difficulte: 'normal' });
  for (const ile of m.iles) assert(notesCases(m, ile, 'residentiel').length, ile.nom + ' : même un dirigeant prudent trouve où bâtir près du fleuve');
}

const { chromium } = createRequire(import.meta.url)('playwright');
const RACINE = fileURLToPath(new URL('..', import.meta.url));
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png' };
const PAGE = `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;height:100%}#app{width:100vw;height:100vh}</style><div id="app"></div>
<script type="importmap">{ "imports": { "three": "/node_modules/three/build/three.module.js", "three/examples/jsm/": "/node_modules/three/examples/jsm/" } }</script>
<script type="module">import * as M from '/src/engine/index.js'; import * as Q from '/src/modeles/index.js'; import { CHOIX } from '/src/modeles/choix.js'; window.M = { ...M, ...Q, CHOIX };</script>`;
const srv = createServer(async (q, r) => {
  const chemin = decodeURIComponent(new URL(q.url, 'http://x').pathname);
  if (chemin === '/modeles_test.html') { r.writeHead(200, { 'Content-Type': 'text/html' }); return r.end(PAGE); }
  const f = normalize(join(RACINE, chemin));
  if (!f.startsWith(RACINE)) { r.writeHead(403); return r.end(); }
  try { const d = await readFile(f); r.writeHead(200, { 'Content-Type': TYPES[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); }
}).listen(0, '127.0.0.1');
await new Promise(ok => srv.once('listening', ok));
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: 800, height: 500 } }), erreurs = [];
p.on('pageerror', e => erreurs.push(e.message));
await p.goto(`http://127.0.0.1:${srv.address().port}/modeles_test.html`);
await p.waitForFunction(() => window.M, null, { timeout: 60000 });
const R = await p.evaluate(async () => {
  const { creerVille, generateMap, installerModeles, lignesDeBus, QUARTIERS, CHOIX } = window.M, image = () => new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(ok)));
  const e = creerVille(document.getElementById('app'), generateMap({ seed: 'modeles', radius: 14, shape: 'plaine' }), { quality: 'basse' }), m = installerModeles(e), V = e.ville, faux = [];
  const libres = e.grid.cells.filter(c => c.h >= 0 && !c.lava && !c.building), poses = [];
  for (const q of QUARTIERS) if (q.par.moderne) for (const n of [1, 2, 3]) { const c = libres.shift(); V.poser(c, q.id, { etat: 'niveau' + n, animer: false }); poses.push(c); }
  await image(); await image();
  for (const c of poses) { // escamoté si et seulement si un modèle le dessine ; jamais par un modèle que choix.js laisse au moteur
    const id = m.modeleDe(c.building), cache = e.buildings.baseMatrix(c.building).elements[13] < -10;
    if (!!id !== cache || CHOIX[id] === 'moteur') faux.push([c.building.type, id, cache]);
  }
  // les gens : du monde dans chaque quartier, debout au sol, dans leur case et hors des voies ; personne dans une ruine
  const vides = [], dehors = []; e.ambiance.setHour(10); e.ambiance.speed = 0;
  for (const c of poses.filter((c, i) => i % 3 === 1)) {
    e.rig.focus(c.x, c.z, 4, c.h); let v = null; for (let k = 0; k < 40 && !v; k++) { await image(); v = [...m.gens.villages].find(([k]) => k.startsWith(c.i + ':'))?.[1]; }
    if (!v || v.gens.length < 5) vides.push(c.building.type + ' ' + (v?.gens.length ?? 'rien')); for (const p of v?.gens || []) for (const [x, z, y] of p.trajet?.pts || [[p.x, p.z, p.y]]) if (Math.hypot(x, z) > 0.9 || y > 0.1 || (/_(gare|transports)/.test(c.building.type) && c.building.variant > 0 && z > -0.15 && z < 0.01)) dehors.push([c.building.type, x, z, y]);
  }
  const ruine = poses[4]; V.etat(ruine, 'ruine'); await image(); await image(); const fantomes = [...m.gens.villages.keys()].filter(k => k.startsWith(ruine.i + ':')).length;
  const raccords = m.monde.getObjectByName('raccords').geometry.attributes.position.count, avant = m.poses(), n = poses.filter(c => m.modeleDe(c.building)).length;
  // les bords : le sol de chaque quartier va jusqu'au bord de sa case (sauf vers l'eau d'un port ou d'une plage), et une voiture ressort d'une impasse par où elle est entrée, sans saut
  const loin = new Map(); for (const nom of ['sols', 'raccords']) for (let S = m.monde.getObjectByName(nom).geometry.attributes.position, i = 0; i < S.count; i++) { const x = S.getX(i), z = S.getZ(i), y = S.getY(i); if (![x, y, z].every(Number.isFinite)) faux.push('sol NaN'); for (const c of poses) { const d = Math.max(...[0, 1, 2, 3, 4, 5].map(k => (x - c.x) * Math.cos(k * Math.PI / 3) + (z - c.z) * Math.sin(k * Math.PI / 3))); if (d < 0.868) loin.set(c, Math.max(loin.get(c) || 0, d)); } }
  const courts = poses.filter(c => c !== ruine && !(loin.get(c) > 0.86) && !/plage|tourisme|dessalement/.test(m.modeleDe(c.building) || c.building.type)).map(c => c.building.type + c.building.variant); let sauts = 0, tours = 0;
  for (const c of poses) for (const v of c.n) if (v && e.modeles.place(c, v)) { const { P } = e.vehicles.chemin(c, v, v); tours++; if (P.some((p, i) => i && Math.hypot(p[0] - P[i - 1][0], p[1] - P[i - 1][1]) > 0.12) || Math.hypot(P[0][0] - P.at(-1)[0], P[0][1] - P.at(-1)[1]) > 0.03) sauts++; }
  // un bus entre dans un quartier de transports par n'importe quelle rue, s'arrête au quai et ressort par une autre, sans saut ; les lignes de décor passent par le pôle, chacune par d'autres rues ; un second bus attend derrière le premier
  const poles = poses.filter(c => /_q_transports/.test(c.building.type)), bus = { poles: poles.length, trajets: 0, faux: 0, lignes: [], dist: 9, arrets: 0 };
  for (const c of poles) for (const a of c.n) for (const v of c.n) if (a && v) { const ch = e.vehicles.chemin(c, a, v, true), L = ch.P.length; bus.trajets++; if (!(ch.halte > 0.5 && ch.halte < ch.L) || Math.hypot(ch.P[0][0] - (c.x + a.x) / 2, ch.P[0][1] - (c.z + a.z) / 2) > 0.1 || Math.hypot(ch.P[L - 1][0] - (c.x + v.x) / 2, ch.P[L - 1][1] - (c.z + v.z) / 2) > 0.1 || ch.P.some((p, i) => Math.hypot(p[0] - c.x, p[1] - c.z) > 0.95 || (i && Math.hypot(p[0] - ch.P[i - 1][0], p[1] - ch.P[i - 1][1]) > 0.85))) bus.faux++; }
  { const c = poles[0], bouts = [0, 2, 3].map(k => c.n[k]).filter(v => v?.building), ile = { routes: bouts.map(v => v.i), quartiers: [c, ...bouts].map((q, i) => ({ c: q.i, type: i ? 'commerce' : 'transports', etat: 'actif', niveau: 3 })) }, L = lignesDeBus(e, ile); bus.lignes = [bouts.length, L.flat().filter(i => bouts.some(b => b.i === i)).length, L.every(l => l.includes(c.i))]; bus.vide = lignesDeBus(e, { ...ile, quartiers: ile.quartiers.slice(0, 1) }).length;
    const style = e.roads.style; e.roads.setStyle('avenues'); e.vehicles.setBus(L.map(l => l.map(i => e.grid.cells[i])), L.map(() => ({ n: 2 }))); const B = e.vehicles.cars.filter(x => x.bus), en = new Set(), q = (x) => x.g.position; for (let i = 0; i < 4000; i++) { e.vehicles.update(1 / 30, i / 30); for (const x of B) { if (x.halte > 0) { if (!en.has(x)) bus.arrets++; en.add(x); } else en.delete(x); for (const y of B) if (y !== x && x.halte > 0 && y.c === c && y.ch.halte > y.d) bus.dist = Math.min(bus.dist, Math.hypot(q(x).x - q(y).x, q(x).z - q(y).z)); } } e.vehicles.setBus([]); e.roads.setStyle(style); }
  // les bêtes des forêts : plus petites qu'une maison, jamais sur une case bâtie, ni à côté
  const A = e.ambient, F = e.grid.cells.filter(c => c.h >= 0); for (const c of F) c.biome = 'forest'; let betes = 0, enVille = 0; for (const c of [...poses, F.at(-1)]) { e.rig.target.set(c.x, 0, c.z); A.seedFaune(); for (const b of A.betes) for (const o of b.liste) { const v = e.grid.at(o.x, o.z); betes++; if ([v, ...v.n].some(x => x && (x.building || x.road))) enVille++; } } A.betes[2].m.geometry.computeBoundingSphere(); const sanglier = A.betes[2].m.geometry.boundingSphere.radius * 4.4 * A.echelleFaune;
  // un vieux quartier se ternit, le reste quand on le redessine, et retrouve ses couleurs une fois rénové
  const ternes = () => m.monde.children.reduce((n, b) => n + (b._colorsTexture ? b._instanceInfo.filter((x, i) => x.active && b._colorsTexture.image.data[i * 4] < 0.9).length : 0), 0), vieux = poses.findLast(c => m.modeleDe(c.building)), terni = [ternes()];
  m.ternir(vieux, 1); terni.push(ternes()); V.etat(vieux, 'chantier'); await image(); await image(); terni.push(ternes()); V.etat(vieux, 'niveau2'); await image(); await image(); terni.push(ternes()); m.ternir(vieux, 0); terni.push(ternes());
  // les murs où peindre une fresque : dans la case, face au dehors ; un champ à sec change de teinte (alpha 2), puis reverdit
  const logements = poses.filter(c => /_q_residentiel/.test(c.building.type)), murs = logements.map(c => m.murs(c, 4)?.L || []), hors = murs.flatMap((L, k) => L.filter(w => Math.hypot(w.x - logements[k].x, w.z - logements[k].z) > 0.9 || Math.abs(Math.hypot(w.nx, w.nz) - 1) > 0.01 || !(w.l > 0.05)).map(w => [w.x, w.y, w.z]));
  const secs = () => m.monde.children.reduce((n, b) => n + (b._colorsTexture ? b._instanceInfo.filter((x, i) => x.active && b._colorsTexture.image.data[i * 4 + 3] > 1.5).length : 0), 0), ferme = poses.find(c => /_q_agricole/.test(c.building.type)), sec = [secs()]; V.assecher([ferme.i]); sec.push(secs()); V.assecher([]); sec.push(secs());
  const c = poses.find(c => m.modeleDe(c.building)); V.retirer(c); await image(); await image();
  const ancien = m.modeleDe({ type: 'empire_q_residentiel', variant: 2, cell: c }) ?? null; // (les autres époques restent au moteur)
  return { poses: poses.length, modeles: n, raccords, faux, avant, ancien, vides, dehors, fantomes, courts, tours, sauts, terni, bus, betes, enVille, sanglier, murs: murs.map(L => L.length), hors, sec };
});
await b.close(); srv.close();
assert.deepEqual(erreurs, []); assert.deepEqual(R.faux, []); assert(R.modeles > 40, JSON.stringify(R)); assert(R.raccords > 0); assert.deepEqual(R.vides, []); assert.deepEqual(R.dehors, []); assert.equal(R.fantomes, 0); assert.deepEqual(R.courts, []); assert(R.tours > 0); assert.equal(R.sauts, 0); assert.equal(R.ancien, null); assert.deepEqual(R.terni.map(n => n > 0), [false, true, false, true, false], String(R.terni));
assert(R.murs.some(n => n > 1), 'des murs à peindre'); assert.deepEqual(R.hors, []); assert.deepEqual(R.sec.map(n => n > 0), [false, true, false], String(R.sec));
assert.equal(R.bus.poles, 3); assert(R.bus.trajets > 60); assert.equal(R.bus.faux, 0, 'les bus au quai ' + JSON.stringify(R.bus)); assert(R.bus.lignes[0] > 0); assert.equal(R.bus.lignes[1], R.bus.lignes[0], 'une rue par ligne'); assert(R.bus.lignes[2]); assert.equal(R.bus.vide, 0); assert(R.bus.arrets > 3, 'ils s’arrêtent'); assert(R.bus.dist > 0.06, 'sans se chevaucher ' + R.bus.dist);
assert(R.betes > 0); assert.equal(R.enVille, 0, 'aucune bête en ville'); assert(R.sanglier < 0.06, 'une bête plus petite qu’une maison ' + R.sanglier);
console.log('OK  modèles', JSON.stringify(R));
