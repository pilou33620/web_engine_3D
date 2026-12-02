// modernes0.js : les supports des lignes électriques dessinés par le moteur.
export default {
  'modernes0.js': [
    ["function pylone(L, x, y, z, ry, kv) {\n  const m = lot(), s = ECH_KV[kv];", "function pylone(L, x, y, z, ry, kv) {\n  if (pyloneRefait(L, x, y, z, ry, kv, ECH_KV[kv])) return; // (le support du moteur ; la suite reste pour mémoire)\n  const m = lot(), s = ECH_KV[kv];"],
    ["// lignes électriques (09-lignes.js)", "import { pyloneRefait } from './refaits.js';\n// lignes électriques (09-lignes.js)"],
  ],
};
