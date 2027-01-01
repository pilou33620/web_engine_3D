// Assemble la bibliothèque des jeux dans lib/ (npm run lib) : ce que les jeux recopient dans leur dossier graphismes/.
//   lib/rendu/   la couche des jeux (src/rendu : l'interface de web_engine sur le moteur 3D), avec rendu.css, img/ et icons/
//   lib/engine/  tout le moteur (src/engine), pour les jeux qui l'utilisent directement
//   lib/archipel/ la carte « France en archipel » (src/archipel)
//   lib/france/  la carte de la France entière en hexagones (src/france, refaite par outils/france.mjs)
//   lib/aquitaine/ la carte de l'ancienne Aquitaine en hexagones (src/aquitaine, refaite par outils/aquitaine.mjs)
//   lib/gironde/ la carte de la Gironde en hexagones (src/gironde, recopiée de web_power par outils/gironde.mjs)
//   lib/modeles/ les modèles des quartiers modernes et de la nature (src/modeles), pour les jeux qui les importent
//   lib/ville/   la simulation de ville (src/ville) : règles des quartiers, spécialités, économie, saisons, politique
//   lib/three/   three.js (three.module.js, three.core.js, addons/utils/BufferGeometryUtils.js) et les modules d'exemples
//                qu'importe le moteur (post-traitements), sous examples/jsm/
// Les imports « three » et « three/examples/jsm/… » deviennent des chemins relatifs : la page n'a pas besoin d'importmap.
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync, readdirSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const RACINE = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const LIB = join(RACINE, 'lib'), SRC = join(RACINE, 'src'), THREE = join(RACINE, 'node_modules/three');
if (!existsSync(THREE)) { console.error('node_modules/three manque : npm install'); process.exit(1); }
rmSync(LIB, { recursive: true, force: true });

const IMPORT = /(\bfrom\s*|\bimport\s*\(?\s*)(['"])([^'"]+)\2/g;
const vus = new Map(); // source absolue → destination absolue
function cible(src) {
  if (src.startsWith(join(SRC, 'rendu'))) return join(LIB, 'rendu', relative(join(SRC, 'rendu'), src));
  if (src.startsWith(join(SRC, 'engine'))) return join(LIB, 'engine', relative(join(SRC, 'engine'), src));
  if (src.startsWith(join(SRC, 'archipel'))) return join(LIB, 'archipel', relative(join(SRC, 'archipel'), src));
  if (src.startsWith(join(SRC, 'aquitaine'))) return join(LIB, 'aquitaine', relative(join(SRC, 'aquitaine'), src));
  if (src.startsWith(join(SRC, 'gironde'))) return join(LIB, 'gironde', relative(join(SRC, 'gironde'), src));
  if (src.startsWith(join(SRC, 'france'))) return join(LIB, 'france', relative(join(SRC, 'france'), src));
  if (src.startsWith(join(SRC, 'modeles'))) return join(LIB, 'modeles', relative(join(SRC, 'modeles'), src));
  if (src.startsWith(join(SRC, 'ville'))) return join(LIB, 'ville', relative(join(SRC, 'ville'), src));
  if (src.startsWith(join(THREE, 'examples/jsm'))) return join(LIB, 'three/examples/jsm', relative(join(THREE, 'examples/jsm'), src));
  if (src.startsWith(join(THREE, 'build'))) return join(LIB, 'three', relative(join(THREE, 'build'), src));
  throw new Error('hors de la bibliothèque : ' + src);
}
function copier(src) {
  if (vus.has(src)) return; const dst = cible(src); vus.set(src, dst);
  if (src.startsWith(join(THREE, 'build'))) { mkdirSync(dirname(dst), { recursive: true }); cpSync(src, dst); return; } // (three.module.js n'importe que three.core.js)
  const code = readFileSync(src, 'utf8').replace(IMPORT, (tout, avant, q, spec) => {
    let dep = null;
    if (src.startsWith(THREE) && !/^(\.|three)/.test(spec)) return tout; // (dans three.js, « from '…' » cité en commentaire ou en chaîne par GLTFLoader : pas un import)
    if (spec.startsWith('.')) dep = resolve(dirname(src), spec);
    else if (spec.startsWith('three/examples/jsm/') || spec.startsWith('three/addons/')) dep = join(THREE, 'examples/jsm', spec.replace(/^three\/(examples\/jsm|addons)\//, ''));
    else if (spec === 'three') dep = join(THREE, 'build/three.module.js');
    else throw new Error(`${src} : import inconnu ${spec}`);
    copier(dep);
    let rel = relative(dirname(dst), cible(dep)).split('\\').join('/'); if (!rel.startsWith('.')) rel = './' + rel;
    return avant + q + rel + q;
  });
  mkdirSync(dirname(dst), { recursive: true }); writeFileSync(dst, code);
}
for (const d of ['rendu', 'engine', 'archipel', 'aquitaine', 'gironde', 'france', 'modeles', 'ville', 'ville/ia'].filter(d => existsSync(join(SRC, d)))) for (const f of readdirSync(join(SRC, d))) if (f.endsWith('.js')) copier(join(SRC, d, f));
for (const f of ['rendu.css', 'img', 'icons']) cpSync(join(SRC, 'rendu', f), join(LIB, 'rendu', f), { recursive: true });
copier(join(THREE, 'build/three.module.js'));
copier(join(THREE, 'examples/jsm/utils/BufferGeometryUtils.js'));
// (les jeux importent BufferGeometryUtils par addons/utils/, comme avant)
mkdirSync(join(LIB, 'three/addons/utils'), { recursive: true });
writeFileSync(join(LIB, 'three/addons/utils/BufferGeometryUtils.js'), "export * from '../../examples/jsm/utils/BufferGeometryUtils.js';\n");
cpSync(join(THREE, 'build/three.core.js'), join(LIB, 'three/three.core.js'));
cpSync(join(THREE, 'LICENSE'), join(LIB, 'three/LICENSE'));
const pkg = JSON.parse(readFileSync(join(RACINE, 'package.json'), 'utf8'));
writeFileSync(join(LIB, 'three/VERSION'), JSON.parse(readFileSync(join(THREE, 'package.json'), 'utf8')).version + '\n');
writeFileSync(join(LIB, 'VERSION'), pkg.version + '\n');
cpSync(join(RACINE, 'outils/LIB.md'), join(LIB, 'README.md'));
// les rames de train Kenney (CC0) que charge Vehicles.js : seulement les modèles utilisés, l'atlas et la licence
const { RAMES } = await import('../src/engine/Vehicles.js').catch(() => ({ RAMES: null }));
if (RAMES) {
  const KIT = join(RACINE, 'assets/kenney/train-kit'), DST = join(LIB, 'assets/kenney/train-kit');
  for (const f of [...new Set(Object.values(RAMES).flat())].map(n => n + '.glb').concat('Textures/colormap.png', 'License.txt')) cpSync(join(KIT, f), join(DST, f), { recursive: true });
}
console.log(`lib/ : ${vus.size} modules (rendu, moteur, three.js ${readFileSync(join(LIB, 'three/VERSION'), 'utf8').trim()})`);
