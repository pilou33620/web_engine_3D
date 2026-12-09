// Mode dense des quartiers modernes (STYLE.quartiers = 'dense', Quartiers.js), sans navigateur :
//   node tests/denses.mjs
// Assemble chaque quartier moderne et chaque spécialité (seule et par paire) dans ses six états, en mode normal puis dense ;
// échoue à la moindre erreur, si un quartier dense a encore des rues pour les voitures, ou s'il dépasse 3 fois les triangles du mode normal.
// Pour le rendu (et les captures) : node tests/specialites.mjs tout <dossier> non dense
import { CATALOG } from '../src/engine/Buildings.js';
import { MODELS, STYLE } from '../src/engine/models.js';
import { ETATS } from '../src/engine/Quartiers.js';
import '../src/engine/Specialites.js';
import { makeRng } from '../src/engine/noise.js';

const tri = m => ['body', 'win', 'neon'].reduce((n, k) => n + m[k].pos.length / 9, 0) + m.parts.reduce((n, p) => n + (p.geo.index ? p.geo.index.count : p.geo.attributes.position.count) / 3, 0);
const ids = Object.keys(CATALOG).filter(id => id.startsWith('moderne_q_'));
const erreurs = [], somme = { normal: 0, dense: 0 };
let pire = { r: 0 };
for (const id of ids) {
  const n3 = {};
  for (const mode of ['normal', 'dense']) {
    STYLE.quartiers = mode;
    ETATS.forEach((etat, v) => {
      try {
        const m = MODELS[id](makeRng(id + v), v);
        if (!Number.isFinite(m.height) || m.body.pos.some(x => !Number.isFinite(x))) throw new Error('géométrie invalide');
        if (mode === 'dense' && m.rues) throw new Error('des rues pour les voitures');
        if (v === 2) { n3[mode] = tri(m); somme[mode] += n3[mode]; }
      } catch (e) { erreurs.push(`${id} ${mode} ${etat} : ${e.message}`); }
    });
    if (mode === 'dense' && CATALOG[id].traverse) erreurs.push(`${id} : traversable en mode dense`);
  }
  const r = n3.dense / n3.normal;
  if (r > pire.r) pire = { r, id };
  if (r > 3) erreurs.push(`${id} : ${n3.dense} triangles au niveau 3 en mode dense, ${n3.normal} en normal (×${r.toFixed(2)})`);
}
STYLE.quartiers = 'normal';
const ok = !erreurs.length;
console.log(ok ? 'OK ' : 'ÉCHEC', 'quartiers denses', `${ids.length} types × ${ETATS.length} états`, `triangles au niveau 3 : ${somme.normal} → ${somme.dense} (×${(somme.dense / somme.normal).toFixed(2)}, au pire ×${pire.r.toFixed(2)} : ${pire.id})`);
erreurs.slice(0, 10).forEach(e => console.log('  ' + e));
process.exit(ok ? 0 : 1);
