// Après la copie des modules de web_engine dans src/rendu (npm run rendu) : les quelques lignes qui les branchent sur les modèles du
// moteur (src/rendu/refaits.js). Chaque motif doit être trouvé une fois, sinon la mise à jour de web_engine a déplacé le code : on s'arrête.
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
const PATCHS = {
  'monde.js': [['maillageBatiment({ cle: b.cle', 'maillageBatiment({ id: b.id, cle: b.cle']],
  'marine.js': [
    ["import { fantassin, tete, PALIERS, palierDe } from './modeles.js';", "import { fantassin, tete, PALIERS, palierDe } from './modeles.js';\nimport { navireRefait, chaloupeRefaite } from './refaits.js';"],
    ['  cacheNav.set(cle, r);', '  navireRefait(r, type, epoque, roy);\n  cacheNav.set(cle, r);'],
    ['    cacheCh.set(cle, r);', "    chaloupeRefaite(r, roy, E?.epoque?.cle);\n    cacheCh.set(cle, r);"],
  ],
  'forts.js': [
    ["import { couleurDe, palierRoyaume, posArmee } from './monde.js';", "import { couleurDe, palierRoyaume, posArmee } from './monde.js';\nimport { fortRefait } from './refaits.js';"],
    ['  fige(L, murs); fige(Ls, sol);\n  return { g, murs, sol, T, H, ronde, anime, drap, hm };', '  const RF = fortRefait(murs, n, roy, EPOQUE, drap); // (le fort du moteur, avec son glacis ; les lots L et Ls ne sont pas figés)\n  return { g, murs, sol, T, H: RF.H, ronde: RF.ronde, anime, drap, hm };'],
  ],
};
// (outils/patchs/*.mjs : d'autres listes, une par lot de modules, au même format — export default { 'fichier.js': [[motif, remplacement], …] })
const DOSSIER = new URL('./patchs/', import.meta.url);
if (existsSync(DOSSIER)) for (const f of readdirSync(DOSSIER).filter(f => f.endsWith('.mjs')).sort()) for (const [k, l] of Object.entries((await import(new URL(f, DOSSIER))).default)) (PATCHS[k] ||= []).push(...l);
for (const [f, liste] of Object.entries(PATCHS)) {
  const p = new URL('../src/rendu/' + f, import.meta.url); let s = readFileSync(p, 'utf8');
  for (const [a, b] of liste) { if (s.includes(b)) continue; if (s.split(a).length !== 2) { console.error(`${f} : motif introuvable ou multiple — ${a.slice(0, 60)}`); process.exit(1); } s = s.replace(a, b); }
  writeFileSync(p, s);
}
console.log('src/rendu : modules de web_engine branchés sur le moteur');
