// Lot « cité » : les pièces de quartiers0.js et de chroniques.js encore taillées dans une boîte ou un cône de web_engine
// (src/rendu/refaits_cite.js). Cette liste est jouée avant divers.mjs et vie.mjs (ordre des noms) : ses motifs sont pris hors des leurs.
export default {
  'quartiers0.js': [
    ["import { toon, boite, cyl, cone, sphere } from './toon.js';", "import { toon, boite, cyl, cone, sphere } from './toon.js';\nimport { voletCite, voilageCite } from './refaits_cite.js';"],
    ['const VOLETS = mkInst(BOITE1,', 'const VOLETS = mkInst(voletCite(),'],
    ['const VOILES = mkInst(BOITE1,', 'const VOILES = mkInst(voilageCite(),'],
  ],
  'chroniques.js': [
    ["import { effet } from './etiquettes.js';", "import { effet } from './etiquettes.js';\nimport { flammeCite } from './refaits_cite.js';"],
    ['inst(new THREE.ConeGeometry(1, 2.4, 6).translate(0, 1.2, 0), M_FLAMME, 60)', 'inst(flammeCite(2.4), M_FLAMME, 60)'],
    ['inst(new THREE.ConeGeometry(1, 2.2, 5).translate(0, 1.1, 0), M_TORCHE, 120)', 'inst(flammeCite(2.2), M_TORCHE, 120)'],
  ],
};
