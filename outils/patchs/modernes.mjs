// modernes0.js : les supports des lignes électriques dessinés par le moteur.
export default {
  'modernes0.js': [
    ["function pylone(L, x, y, z, ry, kv) {\n  const m = lot(), s = ECH_KV[kv];", "function pylone(L, x, y, z, ry, kv) {\n  if (pyloneRefait(L, x, y, z, ry, kv, ECH_KV[kv])) return; // (le support du moteur ; la suite reste pour mémoire)\n  const m = lot(), s = ECH_KV[kv];"],
    ["// lignes électriques (09-lignes.js)", "import { pyloneRefait } from './refaits.js';\n// lignes électriques (09-lignes.js)"],
    ["    for (const c of [-1, 1]) put(P, boite(.5, .07, .2).rotateZ(c * .35).translate(c * .23, 0, 0), col, bx, by, bz, -a, 0); }", "    oiseauRefait(P, bx, by, bz, -a, col); }"],
    ["function arbre(L, x, z, s = 1) { put(", "function arbre(L, x, z, s = 1) { return arbreRefait(L, x, z, s); put("],
    ["      const tas = sphere(entre(0.9, 1.6), 1);", "      if (tasRefait) { tasRefait(L, x, z, a, i); continue; }\n      const tas = sphere(entre(0.9, 1.6), 1);"],
    ["BAT.grue(G, eg); groupe.add(fige(G));", "grueRefaite(G, eg); groupe.add(fige(G));"],
    ["// ------------------------------------------------------------------ modèles de web_power", "import { oiseauRefait, arbreRefait, tasRefait, grueRefaite } from './refaits.js';\n// ------------------------------------------------------------------ modèles de web_power"],
    // (troisième passe : le rotor des éoliennes et le matériau des chantiers sont ceux du moteur ; toit, sol et les lignes sont remplacés dans le relai modernes.js)
    ["function rotor() {\n  const L = lot();\n", "function rotor() {\n  const L = lot(); if (rotorRefait(L)) return fige(L, new THREE.Group());\n"],
    ["const CHANT = new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: degrade, transparent: true, opacity: .42, depthWrite: false });", "import { surfaceMaterial } from '../engine/shared.js';\nimport { rotorRefait } from './refaits_divers.js';\nconst CHANT = Object.assign(surfaceMaterial({ roughness: .7 }), { flatShading: true, transparent: true, opacity: .42, depthWrite: false }); // (le matériau du moteur, en transparence)"],
  ],
};
