// Lot « divers » : espions, chroniques, rail, routes et marine dessinés avec la géométrie du moteur (src/rendu/refaits_divers.js).
// La plupart des patchs font rendre la main à l'ancien dessin dès sa première ligne (le reste de la fonction n'est plus atteint).
export default {
  'espions.js': [
    ["import { solEn, dessus } from './plateau.js';", "import { solEn, dessus } from './plateau.js';\nimport { espionRefait, longueVueRefaite, plansRefaits, cageRefaite } from './refaits_divers.js';"],
    ['function modeleEspion(L, roy, epoque) {\n', 'function modeleEspion(L, roy, epoque) {\n  if (espionRefait(L, roy, epoque)) return; // (la figurine du moteur)\n'],
    ['const longueVue = L => { const lv', 'const longueVue = L => { if (longueVueRefaite(L)) return; const lv'],
    ['const plans = L => { const r', 'const plans = L => { if (plansRefaits(L)) return; const r'],
    ['function cage(L) {\n', 'function cage(L) {\n  if (cageRefaite(L)) return;\n'],
  ],
  'chroniques.js': [
    ["import { campArmee } from './sieges.js';", "import { campArmee } from './sieges.js';\nimport { villageoisRefait, charretteRefaite, carrosseRefait, fuyardsRefaits, emeutiersRefaits, barqueRefaite } from './refaits_divers.js';"],
    ['function villageois(P, habit, x = 0, z = 0) {\n', 'function villageois(P, habit, x = 0, z = 0) {\n  if (villageoisRefait(P, habit, x, z)) return; // (la figurine du moteur)\n'],
    ['tirée par un cheval, son charretier\n', 'tirée par un cheval, son charretier\n  if (charretteRefaite(L, bache, habit)) return;\n'],
    ['const charretteMorts = (L, ex) => { charrette(', 'const charretteMorts = (L, ex) => { if (charretteRefaite(L, 0x2a2826, 0x1f1f22, true)) return; charrette('],
    ['function carrosse(L, ex) {\n', 'function carrosse(L, ex) {\n  if (carrosseRefait(L)) return;\n'],
    ['function fuyards(L, ex) {\n', 'function fuyards(L, ex) {\n  if (fuyardsRefaits(L)) return;\n'],
    ['function emeutiers(L, ex) {\n', 'function emeutiers(L, ex) {\n  if (emeutiersRefaits(L, POS_TORCHES)) return;\n'],
    ['mât et voile carrée, batelier à la perche\n', 'mât et voile carrée, batelier à la perche\n  if (barqueRefaite(L)) return;\n'],
  ],
  'rail.js': [
    ["import { bouffee } from './vie.js';", "import { bouffee } from './vie.js';\nimport { voieRefaite, voitureRefaite } from './refaits_divers.js';"],
    // (les deux boucles de l'ancienne voie ne tournent plus : la voie et la caténaire viennent du moteur)
    ['  for (let d = 0; d < tot; d += 0.05 * k) {', '  const refaite = voieRefaite(L, point, tot, k, electrique);\n  for (let d = 0; d < tot && !refaite; d += 0.05 * k) {'],
    ['if (electrique) for (let d = 0;', 'if (electrique && !refaite) for (let d = 0;'],
    ['const voiture = (col, loco) => { const V = lot();', 'const voiture = (col, loco) => { const V = lot(); if (voitureRefaite(V, k, col, loco, electrique)) return fige(V, groupe);'],
  ],
  'routes.js': [
    ["import { MAT_TERRE, MAT_PAVE, flaques } from './boue.js';", "import { MAT_TERRE, MAT_PAVE, flaques } from './boue.js';\nimport { pontRefait, arbreRefait, borneRefaite } from './refaits_divers.js';"],
    ['      pose(L, boite(0.5, 0.03, 0.2), niv === 1 ? 0x8b5a2b : 0xb9b3a6, c[0], y0 + 0.02, c[1], cap, EP);\n      for (const s of [-1, 1]) pose(L, boite(0.5, 0.05, 0.025)', '      const pont = pontRefait(L, niv, c[0], y0, c[1], cap);\n      for (const s of pont ? [] : [-1, 1]) pose(L, boite(0.5, 0.05, 0.025)'],
    ['        pose(L, cyl(0.018, 0.024, 0.12, 5), 0x6b4a2a, x, y + 0.06, z, 0, EP * 0.5);\n        if (niv === 4)', '        if (arbreRefait(L, niv, x, y, z, hache(i, b.v, 5 + s))) continue;\n        if (niv === 4)'],
    ['      pose(L, boite(0.022, 0.035, 0.016), 0xf2efe6, c[0] + dx * 0.5 - dz / l * 0.07, y + 0.0175, c[1] + dz * 0.5 + dx / l * 0.07, 0, 0.004);', '      borneRefaite(L, c[0] + dx * 0.5 - dz / l * 0.07, y, c[1] + dz * 0.5 + dx / l * 0.07, -Math.atan2(dz, dx));'],
  ],
  // (troisième passe) débris et bourrelets des cratères en géométrie du moteur, sur son matériau ; les plaques de terre restent des décalques
  'traces.js': [
    ["import { toon } from './toon.js';", "import { toon, MAT } from './toon.js';\nimport { debrisRefaits } from './refaits_divers.js';"],
    ["  const mat = toon(new THREE.Color(col), {", "  const mat = col === null ? MAT : toon(new THREE.Color(col), {"],
    ["const SOL = new THREE.CircleGeometry(1, 9).rotateX(-Math.PI / 2);", "const SOL = new THREE.CircleGeometry(1, 9).rotateX(-Math.PI / 2), DEBRIS = debrisRefaits();"],
    ["BORD = inst(new THREE.RingGeometry(0.72, 1, 10).rotateX(-Math.PI / 2), 0x7d6443, N);", "BORD = inst(DEBRIS.bourrelet, null, N);"],
    ["const PLANCHES = inst(new THREE.BoxGeometry(1, 0.22, 0.28), 0x6b4a2b, N, true), ROUES = inst(new THREE.TorusGeometry(1, 0.2, 4, 10).rotateX(Math.PI / 2), 0x3e2a1a, N / 4, true);", "const PLANCHES = inst(DEBRIS.planches, null, N, true), ROUES = inst(DEBRIS.roue, null, N / 4, true);"],
  ],
  // (troisième passe) touffes d'herbe et dunes en géométrie du moteur, sur ses matériaux (plus de MeshToonMaterial)
  'ambiance.js': [
    ["import { cyl } from './toon.js';", "import { cyl, toon, MAT } from './toon.js';\nimport { touffeRefaite, duneRefaite } from './refaits_divers.js';"],
    ["M_HERBE = new THREE.MeshToonMaterial({ color: 0xa8d060 });\nconst HERBES = inst(new THREE.ConeGeometry(0.012, 0.095, 3).translate(0, 0.0475, 0), M_HERBE, NH)", "M_HERBE = toon(0xa8d060, { vertexColors: true }); // (les nuances des brins, teintées par la saison)\nconst HERBES = inst(touffeRefaite(), M_HERBE, NH)"],
    ["const M_GIVRE = new THREE.MeshToonMaterial({ color: 0xeef5ff, transparent: true,", "const M_GIVRE = toon(0xeef5ff, { transparent: true,"],
    ["M_DUNE = new THREE.MeshToonMaterial({ color: 0xe6bf78 });\nconst DUNES = inst(new THREE.SphereGeometry(1, 12, 4, 0, Math.PI * 2, 0, Math.PI / 2).scale(0.42, 0.075, 0.16), M_DUNE, ND);", "M_DUNE = MAT;\nconst DUNES = inst(duneRefaite(), M_DUNE, ND);"],
  ],
  // (marine.js porte déjà les patchs de patch-rendu.mjs, appliqués avant ceux-ci : leurs remplacements restent intacts, sinon ils seraient rejoués)
  'marine.js': [
    ["import { solEn } from './plateau.js';", "import { solEn } from './plateau.js';\nimport { greementEtTroupes, roueRefaite, boueeBlocus, baliseRefaite, boueeRefaite, comptoirRefait } from './refaits_divers.js';"],
    ['  cacheNav.set(cle, r);\n  return r;', '  cacheNav.set(cle, r);\n  greementEtTroupes(r, type, epoque, roy, ferle, troupes, palier); // (voiles ferlées au mouillage, soldats sur le pont)\n  return r;'],
    ['const ROUE = (() => { const Lr = lot();', 'const ROUE = roueRefaite() || (() => { const Lr = lot();'],
    ['put(L, sphere(0.022, 0), ', 'boueeBlocus(L, '],
    ['const BALISE = (() => {\n  const L = lot();\n', 'const BALISE = (() => {\n  const L = lot(); if (baliseRefaite(L)) return { g: fusion(L.g), o: fusion(L.o) };\n'],
    ['bois = 0x7a5130, fer = 0x3a3c42;\n', 'bois = 0x7a5130, fer = 0x3a3c42;\n  if (comptoirRefait(L, col)) { r = { g: fusion(L.g), o: fusion(L.o) }; cacheCpt.set(denree, r); return r; }\n'],
    ['const BOUEE = (() => { const L = lot();', 'const BOUEE = (() => { const L = lot(); if (boueeRefaite(L)) return { g: fusion(L.g), o: fusion(L.o) };'],
  ],
};
