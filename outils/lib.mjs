// Assemble la bibliothèque des jeux dans lib/ (npm run lib) : ce que les jeux recopient dans leur dossier graphismes/.
//   lib/rendu/   la couche des jeux (src/rendu : l'interface de web_engine sur le moteur 3D), avec rendu.css, img/ et icons/
//   lib/engine/  les fichiers du moteur (src/engine) dont la couche a besoin, et seulement ceux-là, plus les trois époques (engine/epoques/)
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
  if (src.startsWith(join(THREE, 'examples/jsm'))) return join(LIB, 'three/examples/jsm', relative(join(THREE, 'examples/jsm'), src));
  if (src.startsWith(join(THREE, 'build'))) return join(LIB, 'three', relative(join(THREE, 'build'), src));
  throw new Error('hors de la bibliothèque : ' + src);
}
function copier(src) {
  if (vus.has(src)) return; const dst = cible(src); vus.set(src, dst);
  if (src.startsWith(join(THREE, 'build'))) { mkdirSync(dirname(dst), { recursive: true }); cpSync(src, dst); return; } // (three.module.js n'importe que three.core.js)
  const code = readFileSync(src, 'utf8').replace(IMPORT, (tout, avant, q, spec) => {
    let dep = null;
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
for (const f of readdirSync(join(SRC, 'rendu'))) if (f.endsWith('.js')) copier(join(SRC, 'rendu', f));
// les époques : un jeu importe celles qu'il veut (engine/epoques/antiquite.js, revolution.js, moderne.js) ; Empire.js : l'ancien point d'entrée
for (const f of ['antiquite', 'revolution', 'moderne']) copier(join(SRC, 'engine/epoques', f + '.js'));
copier(join(SRC, 'engine/Empire.js'));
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
console.log(`lib/ : ${vus.size} modules (rendu, moteur, three.js ${readFileSync(join(LIB, 'three/VERSION'), 'utf8').trim()})`);
