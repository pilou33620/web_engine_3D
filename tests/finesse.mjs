// Les pièces rangées par taille (classer) : la dalle d'abord, ses petits objets ensuite, chaque triangle gardé avec sa couleur.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { classer } from '../src/engine/shared.js';
const boite = (w, h, d, x, c) => { const g = new THREE.BoxGeometry(w, h, d).toNonIndexed().translate(x, 0, 0); g.deleteAttribute('uv'); g.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(108).fill(c), 3)); return g; };
const g = mergeGeometries([boite(0.02, 0.02, 0.02, 0.1, 0.2), boite(1, 0.1, 1, 0, 0.5), boite(0.02, 0.02, 0.02, -0.2, 0.2)]);
const cle = () => { const p = g.attributes.position.array, c = g.attributes.color.array, L = []; for (let t = 0; t < p.length; t += 9) L.push([...p.slice(t, t + 9), c[t]].join()); return L; };
const avant = cle().sort(); classer(g); const apres = cle(), P = g.userData.paliers;
const ok = apres.slice(0, 12).every(k => k.endsWith(',0.5')) && apres.slice().sort().join('|') === avant.join('|') && P[0] === 108 && P.at(-1) === 36;
if (!ok) { console.error('ÉCHEC finesse', P, apres.slice(0, 3)); process.exit(1); }
console.log('OK finesse : pièces rangées de la plus grande à la plus petite,', [...P].join(' '));
