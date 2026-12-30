// Les bugs trouvés à la revue de décembre 2026, rejoués sans navigateur :   node tests/revue.mjs
import assert from 'assert/strict'; import * as THREE from 'three';
const ctx = new Proxy({}, { get: (t, k) => (/Gradient/.test(k) ? () => ({ addColorStop() {} }) : /ImageData/.test(k) ? (a, b, c, d) => ({ data: new Uint8ClampedArray(4 * (c || a) * (d || b)) }) : () => ({ width: 1 })), set: () => true }), W = {}, D = {};
globalThis.document = { createElement: () => ({ getContext: () => ctx, width: 1, height: 1 }), body: {} }; globalThis.window = { addEventListener: (k, f) => { W[k] = f; }, matchMedia: () => ({ matches: false }) };
const [{ CameraRig }, { Weather }, { Vehicles }, { Prevoyance }, { Roads }, { Ville }, { rectGrid }, { carteArchipel }] = await Promise.all(['CameraRig', 'Weather', 'Vehicles', 'Prevoyance', 'Buildings', 'Ville', 'hex', '../archipel/carte'].map(f => import(`../src/engine/${f}.js`)));
{ // un raccourci (Cmd+Z : macOS ne dit pas que Z est relâchée) ne fait pas glisser la carte ; de trois doigts à deux, la vue ne saute pas
  const dom = { style: {}, addEventListener: (k, f) => { D[k] = f; }, setPointerCapture() {}, getBoundingClientRect: () => ({ left: 0, top: 0, width: 1000, height: 700 }) }, cam = new THREE.PerspectiveCamera(40, 10 / 7, 0.2, 1000), rig = new CameraRig({ grid: null, camera: cam, emit() {}, on() {}, canvas: dom, renderer: { domElement: dom } }, cam, dom);
  rig.focus(0, 0, 40); const t = (key, metaKey) => ({ key, metaKey, target: { closest: () => null } }), z = rig.target.z; W.keydown(t('Meta', true)); W.keydown(t('z', true)); W.keyup(t('Meta', false)); for (let i = 0; i < 60; i++) rig.update(1 / 60); assert.equal(rig.target.z, z, 'Cmd+Z');
  W.keydown(t('z', false)); for (let i = 0; i < 30; i++) rig.update(1 / 60); assert.notEqual(rig.target.z, z, 'Z seule déplace toujours'); W.keyup(t('z', false)); rig.focus(0, 0, 40);
  const p = (pointerId, clientX, clientY) => ({ pointerId, clientX, clientY, button: 0, pointerType: 'touch' }); D.pointerdown(p(1, 300, 300)); D.pointerdown(p(2, 500, 300)); D.pointerdown(p(3, 900, 650)); const d = rig.dist, y = rig.yaw, x = rig.target.x; D.pointerup(p(2, 500, 300)); D.pointermove(p(1, 301, 300));
  assert.ok(Math.abs(rig.dist - d) < 0.3 && Math.abs(rig.yaw - y) < 0.01 && Math.abs(rig.target.x - x) < 0.3, `paume : ${d} → ${rig.dist}`);
}
{ // sous la pluie, la mer de l'archipel reste plus basse que ses terres (creerVille règle crue)
  const crue = +(await import('fs')).readFileSync(new URL('../src/engine/Ville.js', import.meta.url), 'utf8').match(/weather\.crue = ([\d.]+)/)[1], bas = Math.min(...carteArchipel({ terrasses: true }).cells.filter(c => c.h >= 0).map(c => c.h)), w = Object.create(Weather.prototype), e = { terrain: { water: { position: { y: 0 } } } };
  Object.assign(w, { e, crue, current: 'orage', windBase: 0.4, s: { cloud: 0, fog: 0, rain: 0, snow: 0, storm: 0, hail: 0, dust: 0, heat: 0, frost: 0, leaves: 0, wind: 0.4, temp: 0, windDir: 0.6, rainbow: 0, aurora: 0, level: 0, ice: 0 } }); for (let i = 0; i < 2400; i++) try { w.update(1 / 60, i / 60); } catch { /* (la suite dessine le ciel : pas ici) */ }
  assert.ok(e.waterLevel > 0.01 && e.waterLevel < bas, `mer ${e.waterLevel}, terre ${bas}`);
}
{ // une rue démolie : ses voitures repartent d'ailleurs, et la levée du champ inondable s'ouvre pour une rue neuve
  const g = rectGrid(9, 9); for (const c of g.cells) { c.h = 0.05; c.biome = 'grass'; } const [m, r] = g.cells.filter(c => c.n.every(v => v?.n.every(Boolean))).filter((c, k, L) => !k || Math.abs(c.x - L[0].x) > 3), roads = { traces: new Map() };
  const trace = (...L) => { roads.traces = new Map(); for (const c of g.cells) c.road = L.includes(c); for (const c of L) roads.traces.set(c, { att: new Map(c.n.flatMap((v, k) => (v?.road ? [[k, {}]] : []))) }); }, V = Object.create(Vehicles.prototype);
  Object.assign(V, { e: { roads, modeles: null, grid: g }, parCase: new Map(), inscrire() {}, chemin: (c, a, b) => { const n = b === c ? 0.02 : 1.7; return { P: [[c.x, c.z, 0.05], [c.x + 0.01 * (b === c), c.z, 0.05]], s: [0, n], L: n }; } }); trace(m, m.n[0], r, r.n[0]);
  const v = { a: m, b: m.n[0], t: 0, speed: 0.3, acc: 0, g: { position: new THREE.Vector3(), rotation: new THREE.Euler() } }, roule = (n) => { for (let i = 0; i < n; i++) V.rouler(v, 1 / 60, () => 0); }; roule(30); trace(r, r.n[0]); roule(600); assert.ok(v.c.road, 'une voiture reste dans l’herbe');
  const B = Object.assign(new THREE.MeshBasicMaterial(), { userData: {} }), P = new Prevoyance({ scene: new THREE.Scene(), grid: g, buildings: { bodyMat: B }, littoral: { angle: (c, k) => k * Math.PI / 3 }, roads, time: 0 }), n = (k) => P.group.children.find(o => o.geometry === P.geos[k])?.count || 0;
  trace(); P.set({ inondables: [m.i] }); const avant = n('levee'); trace(m.n[0]); P.update(0.016, 1); assert.deepEqual([n('levee'), n('leveeRue')], [avant - 1, 1]);
}
{ // une rue posée : les tracés sont refaits une fois, pas deux
  let n = 0; const e = { emit: (k) => { n += k === 'roads'; }, grid: { cells: [] } }; e.roads = Object.assign(Object.create(Roads.prototype), { e, group: new THREE.Group(), style: 'centre', traces: new Map(), lampadaires() {} }); try { Ville.prototype.refaire.call(Object.assign(Object.create(Ville.prototype), { e, routes: true, arbres: false })); } catch { /* (la suite touche au décor) */ } assert.equal(n, 1);
}
console.log('revue : caméra, pluie, voitures, levées, routes : ok');
