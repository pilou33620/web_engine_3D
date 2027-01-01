// Recopie la carte de la Gironde de GridMaster (web_power, fabriquée par son outils/gironde.py) dans src/gironde/donnees.js :
//   node outils/gironde.mjs <chemin de web_power>/js/02b-gironde.js
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const [, , SOURCE] = process.argv;
if (!SOURCE) { console.error('usage : node outils/gironde.mjs …/web_power/js/02b-gironde.js'); process.exit(1); }
const json = readFileSync(SOURCE, 'utf8').match(/^const GIRONDE = (\{.*\});?\s*$/m)?.[1];
if (!json || !JSON.parse(json).villes.length) throw new Error(`${SOURCE} : pas de carte de la Gironde`);
const dossier = new URL('../src/gironde/', import.meta.url); mkdirSync(dossier, { recursive: true });
writeFileSync(new URL('donnees.js', dossier), `// Fabriqué par outils/gironde.mjs d'après la carte de web_power (ESA WorldCover 2021, Terrain Tiles, communes IGN-INSEE) : ne pas modifier à la main.
// 46 × 62 cases de 3 km (rectGrid) ; sol, case par case : m mer et estuaire, l lac, f forêt, c collines, p plaine, v vigne, g prairie, d dune, . hors du département ;
// fleuves : indices de cases, d'amont en aval, et débit (m³/s) ; villes : population de 1999 (approchée) et quartiers [case, type], le centre d'abord.
export const GIRONDE = ${json};
`);
