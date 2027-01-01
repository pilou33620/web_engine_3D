// Mode dense des quartiers modernes (STYLE.quartiers = 'dense', Quartiers.js), sans navigateur :
//   node tests/denses.mjs
// Assemble chaque quartier moderne et chaque spécialité (seule et par paire) dans ses six états, en mode normal puis dense ;
// échoue à la moindre erreur, si un quartier traversable (CATALOG.traverse, le même dans les deux modes) n'a pas en dense ses six rues
// pour les voitures (m.rues, du carrefour au milieu de chaque côté, à 1 cm près), ou s'il dépasse 3 fois les triangles du mode normal.
// Puis les côtés reliés (Buildings.liensDe) : un modèle par liens n'a de rues que vers ses côtés reliés ; sur une petite carte sans
// navigateur, les liens suivent les routes et les quartiers voisins posés puis enlevés, et les voitures ne quittent jamais les chaussées.
// Pour le rendu (et les captures) : node tests/specialites.mjs tout <dossier> non dense
import * as THREE from 'three';
import { CATALOG, Buildings, voie, demiLargeurRoute, BORDURE_ROUTE } from '../src/engine/Buildings.js';
import { Vehicles } from '../src/engine/Vehicles.js';
import { rectGrid } from '../src/engine/hex.js';
import { MODELS, STYLE } from '../src/engine/models.js';
import { ETATS } from '../src/engine/Quartiers.js';
import '../src/engine/Specialites.js';
import { makeRng } from '../src/engine/noise.js';

const tri = m => ['body', 'win', 'neon'].reduce((n, k) => n + m[k].pos.length / 9, 0) + m.parts.reduce((n, p) => n + (p.geo.index ? p.geo.index.count : p.geo.attributes.position.count) / 3, 0);
const ids = Object.keys(CATALOG).filter(id => id.startsWith('moderne_q_'));
const erreurs = [], somme = { normal: 0, dense: 0 };
let pire = { r: 0 }, traversables = 0;
for (const id of ids) {
  const n3 = {}, trav = {};
  for (const mode of ['normal', 'dense']) {
    STYLE.quartiers = mode;
    ETATS.forEach((etat, v) => {
      try {
        const m = MODELS[id](makeRng(id + v), v);
        if (!Number.isFinite(m.height) || m.body.pos.some(x => !Number.isFinite(x))) throw new Error('géométrie invalide');
        if (mode === 'dense' && etat !== 'chantier' && CATALOG[id].traverse) {
          if (m.rues?.length !== 6) throw new Error(`${m.rues?.length ?? 0} rues pour les voitures au lieu de 6`);
          for (let k = 0; k < 6; k++) { const a = (k + 0.5) * Math.PI / 3, x = Math.sin(a) * 0.866, z = Math.cos(a) * 0.866; if (!m.rues.some(r => Math.hypot(r.at(-1)[0] - x, r.at(-1)[1] - z) < 0.01)) throw new Error(`pas de rue au milieu du côté ${k}`); }
        }
        if (v === 2) { n3[mode] = tri(m); somme[mode] += n3[mode]; }
      } catch (e) { erreurs.push(`${id} ${mode} ${etat} : ${e.message}`); }
    });
    trav[mode] = CATALOG[id].traverse;
  }
  if (trav.dense !== trav.normal) erreurs.push(`${id} : traverse ${trav.normal} en normal, ${trav.dense} en dense`);
  if (trav.dense) traversables++;
  const r = n3.dense / n3.normal;
  if (r > pire.r) pire = { r, id };
  if (r > 3) erreurs.push(`${id} : ${n3.dense} triangles au niveau 3 en mode dense, ${n3.normal} en normal (×${r.toFixed(2)})`);
}

// ── Les rues seulement vers les côtés reliés ──
STYLE.quartiers = 'dense';
const MILIEU = k => { const a = (k + 0.5) * Math.PI / 3; return [Math.sin(a) * 0.866, Math.cos(a) * 0.866]; };
let nLiens = 0;
for (const id of ids.filter(i => CATALOG[i].traverse && !i.includes('~'))) for (const l of [0, 1, 9, 22, 62]) {
  try {
    const m = MODELS[id](makeRng(id + 2), 2, l), n = [0, 1, 2, 3, 4, 5].filter(k => l >> k & 1);
    if ((m.rues?.length ?? 0) !== n.length) throw new Error(`${m.rues?.length ?? 0} rues au lieu de ${n.length}`);
    for (const r of m.rues || []) { const k = n.find(k => Math.hypot(r.at(-1)[0] - MILIEU(k)[0], r.at(-1)[1] - MILIEU(k)[1]) < 0.01); if (k == null) throw new Error(`une rue vers un côté non relié (${r.at(-1).map(x => x.toFixed(2))})`); }
    nLiens++;
  } catch (e) { erreurs.push(`${id} liens ${l} : ${e.message}`); }
}
// ── Tous les types (combinaisons comprises) : rues et chaussées dans la case (rayon 0,87, liserés compris), et seulement vers les côtés
// reliés ; un modèle à rues en mode dense doit être au catalogue traversable à liens, sinon Buildings ne lui passe pas ses côtés reliés
// et ses six chaussées partent sur l'herbe (le pôle déchets, dont baseModerne posait la couronne après l'inscription au catalogue).
let nRayon = 0; const plots0 = STYLE.plots;
for (const plots of ['herbe', 'socle']) {
  STYLE.plots = plots; const W = demiLargeurRoute() + BORDURE_ROUTE; // (chaussees() pose l'asphalte et ses liserés le long de m.rues)
  for (const id of ids) for (const l of [undefined, 9]) {
    const m = MODELS[id](makeRng(id + 2), 2, l), n = [0, 1, 2, 3, 4, 5].filter(k => (l ?? 63) >> k & 1);
    if (m.rues?.length && !(CATALOG[id].traverse && CATALOG[id].liens)) erreurs.push(`${id} : ${m.rues.length} rues en mode dense, mais au catalogue traverse ${CATALOG[id].traverse}, liens ${CATALOG[id].liens}`);
    for (const r of m.rues || []) {
      const p = r.find(([x, z]) => Math.hypot(Math.hypot(x, z), W) > 0.87); if (p) erreurs.push(`${id} liens ${l} : une rue ou sa chaussée sort de la case (${p.map(x => x.toFixed(2))})`);
      if (l != null && !n.some(k => Math.hypot(r.at(-1)[0] - MILIEU(k)[0], r.at(-1)[1] - MILIEU(k)[1]) < 0.01)) erreurs.push(`${id} liens ${l} : une rue vers un côté non relié (${r.at(-1).map(x => x.toFixed(2))})`);
    }
    nRayon++;
  }
}
STYLE.plots = plots0;
// une petite carte, sans navigateur : un quartier au milieu, des routes et des quartiers voisins qui vont et viennent
const ecoute = {}, e = { scene: new THREE.Scene(), time: 0, grid: rectGrid(9, 9), on: (t, f) => (ecoute[t] ||= []).push(f), emit: (t, d) => (ecoute[t] || []).forEach(f => f(d)) };
const B = e.buildings = new Buildings(e), V = e.vehicles = new Vehicles(e, B.bodyMat, B.winMat), G = e.grid;
const X = G.cells[4 * 9 + 4], RES = 'moderne_q_residentiel', it = B.add(X, RES, { rot: Math.PI / 3, force: true });
const verifier = (quand, attendu) => {
  B.update(0.016, e.time += 0.016);
  // les rues du quartier du milieu (dans la carte) finissent au milieu des côtés communs avec les voisins attendus, et seulement là
  const co = Math.cos(it.rot), si = Math.sin(it.rot), fins = (B.model(RES, it.variant, it.liens).rues || []).map(r => { const [x, z] = r.at(-1); return [X.x + x * co + z * si, X.z - x * si + z * co]; });
  const cotes = X.n.map((nb, j) => j).filter(j => fins.some(([x, z]) => Math.hypot(x - (X.x + X.n[j].x) / 2, z - (X.z + X.n[j].z) / 2) < 0.01));
  if (String(cotes) !== String(attendu) || fins.length !== attendu.length) erreurs.push(`${quand} : ${fins.length} rues, vers les voisins ${cotes} au lieu de ${attendu}`);
  // chaque passage possible d'une voiture (voie, dans les deux sens, depuis un quartier où elle peut être) a sa rue, qui finit au milieu du côté commun
  for (const it2 of B.items.values()) for (const nb of it2.cell.n) {
    const c = it2.cell; if (!CATALOG[it2.type].traverse || !nb || !(voie(c, nb) || voie(nb, c))) continue;
    const r = V.rueVers(c, nb), mx = (c.x + nb.x) / 2, mz = (c.z + nb.z) / 2;
    if (!r || Math.hypot(r.at(-1)[0] - mx, r.at(-1)[1] - mz) > 0.01) erreurs.push(`${quand} : pas de rue de ${c.i} vers ${nb.i}`);
  }
  const k = Object.keys(B.meshes[RES] || {}); if (k.length !== new Set([...B.items.values()].filter(i => i.type === RES).map(i => `${i.variant}:${i.liens}`)).size) erreurs.push(`${quand} : modèles gardés ${k}`);
};
verifier('seul', []);
X.n[0].road = true; X.n[0].n[0].road = true; e.emit('roads'); verifier('une route à l\'est', [0]);
B.add(X.n[2], 'moderne_q_commerce', { force: true }); verifier('un quartier voisin', [0, 2]);
B.add(X.n[4], ids.find(i => !CATALOG[i].traverse && !CATALOG[i].rule), { force: true }); verifier('un quartier voisin non traversable', [0, 2]);
X.n[3].road = true; X.n[3].h = 0.6; e.emit('roads'); verifier('une route deux paliers plus bas', [0, 2]); // (un palier : routeLiee la relie, voie aussi)
X.n[3].h = 0; e.emit('roads'); verifier('la même de plain-pied', [0, 2, 3]);
B.remove(X.n[2]); X.n[0].road = false; e.emit('roads'); verifier('quartier et route enlevés', [3]);
// des voitures sur un réseau qui traverse des quartiers : jamais hors des chaussées
for (const [i, t] of [[2, 'moderne_q_commerce'], [5, 'moderne_q_centre']]) B.add(X.n[i], t, { force: true, rot: i * Math.PI / 3 });
for (const c of [X.n[0], X.n[0].n[0], X.n[0].n[1], X.n[3].n[3], X.n[3].n[4], X.n[5].n[5]]) if (c && !c.building) c.road = true;
e.emit('roads'); verifier('réseau', X.n.map((nb, j) => j).filter(j => X.n[j].road || [2, 5].includes(j)));
V.addCars(12, makeRng('autos'));
const dSeg = (x, z, [x0, z0], [x1, z1]) => { const dx = x1 - x0, dz = z1 - z0, t = Math.max(0, Math.min(1, ((x - x0) * dx + (z - z0) * dz) / (dx * dx + dz * dz || 1))); return Math.hypot(x - x0 - dx * t, z - z0 - dz * t); };
let ecart = 0, dedans = 0;
for (let k = 0; k < 4000; k++) {
  V.update(0.05, k * 0.05);
  for (const c of V.cars) {
    const ici = c.t < 0.5 ? c.a : c.b; if (ici.road || !ici.building) continue; dedans++;
    const rues = ici.n.filter(Boolean).map(nb => V.rueVers(ici, nb)).filter(Boolean), { x, z } = c.g.position;
    ecart = Math.max(ecart, Math.min(...rues.flatMap(r => r.slice(1).map((q, j) => dSeg(x, z, r[j], q))))); // (la plus proche des rues existantes)
  }
}
if (!dedans || ecart > demiLargeurRoute()) erreurs.push(`voitures dans les quartiers : ${dedans} positions, jusqu'à ${ecart.toFixed(3)} de l'axe d'une chaussée (demi-largeur ${demiLargeurRoute()})`); // (sur l'asphalte, quelle que soit la largeur des routes)
// voitures instanciées (un maillage par variante) : chaque voiture a son instance à sa matrice (en float32) ; les bus remplacés libèrent la leur ;
// les modèles d'époque, refaits à chaque voiture, n'en font qu'un maillage par modèle
const ligne = [X.n[0], X.n[0].n[0]];
V.setBus([ligne, [...ligne, ligne[1].n[0], ligne[1].n[0].n[0]]], [{}, { modele: 'benne', debut: 0.99 }]); // (un camion-poubelle, parti du bout de sa ligne)
{ const [bus, benne] = V.cars.filter(c => c.ligne); if (!bus.bus || bus.k !== 1 || benne.bus || benne.k !== 2 || benne.b !== benne.ligne[2] || benne.g.userData.lots[0] !== V.lots.get(V.geos.benne.body)) erreurs.push('lignes de camions : modèle ou départ'); }
V.setBus([ligne, ligne]); V.setBus([ligne]);
V.addCars(9, makeRng('epoque'), k => new THREE.BoxGeometry(0.05, 0.04, 0.1 + (k % 3) * 0.02));
V.update(0.05, 1);
const mI = new THREE.Matrix4(), mF = new THREE.Matrix4(), lots = [...V.lots.values()];
const malPlacees = V.cars.filter(c => !c.g.userData.lots.every(L => [...Array(L.m.count)].some((_, i) => L.m.getMatrixAt(i, mI).equals(mF.fromArray(Float32Array.from(c.g.matrix.elements)))))).length;
const inscrites = lots.reduce((n, L) => n + L.k, 0), dessinees = lots.reduce((n, L) => n + L.m.count, 0), parVoiture = V.cars.reduce((n, c) => n + c.g.userData.lots.length, 0);
const epoque = new Set(V.cars.slice(-9).map(c => c.g.userData.lots[0])).size;
if (malPlacees || inscrites !== parVoiture || dessinees !== parVoiture || epoque !== 3) erreurs.push(`voitures instanciées : ${malPlacees} mal placées, ${inscrites} inscrites et ${dessinees} dessinées pour ${parVoiture}, ${epoque} maillages pour 3 modèles d'époque`);
STYLE.quartiers = 'normal';
const ok = !erreurs.length;
console.log(ok ? 'OK ' : 'ÉCHEC', 'quartiers denses', `${ids.length} types × ${ETATS.length} états, ${traversables} traversables à six rues`, `triangles au niveau 3 : ${somme.normal} → ${somme.dense} (×${(somme.dense / somme.normal).toFixed(2)}, au pire ×${pire.r.toFixed(2)} : ${pire.id})`, `; ${nLiens} modèles à liens, ${nRayon} dans la case, voitures dans les quartiers : ${dedans} positions, au plus ${ecart.toFixed(3)} d'une chaussée`);
erreurs.slice(0, 10).forEach(e => console.log('  ' + e));
process.exit(ok ? 0 : 1);
