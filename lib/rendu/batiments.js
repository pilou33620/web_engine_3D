// Les bâtiments de 1700 à 1816 redessinés pour le moteur (../engine/Empire.js), servis aux jeux à la place de ceux de modeles.js :
// même contrat que maillageBatiment — { mesh (groupe à l'échelle 0,1), anim (fumées), boites, rel } — avec leurs pièces animées
// et leurs fenêtres qui s'allument la nuit. Les autres clés et époques passent par modeles.js.
// (La vie des quartiers de web_engine, calée sur les relevés « rel » des anciens volumes, ne s'accroche pas à ces bâtiments.)
import * as THREE from '../three/three.module.js';
import { maillageBatiment as ancien } from './modeles.js';
import { MAT } from './toon.js';
import { chaqueImage } from './scene.js';
import { U } from '../engine/shared.js';
import { makeRng } from '../engine/noise.js';
import { REFAITS, ruine } from '../engine/Empire.js';

const FEN = new THREE.MeshBasicMaterial({ vertexColors: true }), NEON = new THREE.MeshBasicMaterial({ vertexColors: true });
const modeles = new Map(), vivants = [], _m = new THREE.Matrix4(), _r = new THREE.Matrix4();
function modele(R, cle, epoque, v, couleur, enRuine) {
  const k = `${epoque}|${cle}|${v}|${couleur}|${enRuine}`; let M = modeles.get(k);
  if (!M) { const m = R(makeRng(`${epoque}_${cle}${v}`), v, couleur); if (enRuine) ruine(m); modeles.set(k, M = { m, body: m.body.build(), win: m.win.empty ? null : m.win.build(), neon: m.neon.empty ? null : m.neon.build() }); }
  return M;
}
/** id : l'identifiant du bâtiment, qui fixe sa variante (quatre par type ; l'hôtel de ville suit son niveau). */
export function maillageBatiment(o) {
  const R = REFAITS[o.epoque]?.[o.cle];
  if (!R) return ancien(o);
  const v = o.cle === 'hotel' ? Math.max(0, (o.niveau || 1) - 1) : (o.id || 0) % 4, { m, body, win, neon } = modele(R, o.cle, o.epoque, v, o.couleur || '#2f5fa8', !!o.ruine);
  const mesh = new THREE.Group(), g = new THREE.Group(); g.scale.setScalar(10); mesh.add(g); mesh.scale.setScalar(0.1);
  const corps = new THREE.Mesh(body, MAT); corps.castShadow = corps.receiveShadow = true; g.add(corps);
  if (win) g.add(new THREE.Mesh(win, FEN)); if (neon) g.add(new THREE.Mesh(neon, NEON));
  const pieces = m.parts.map(p => { const o3 = new THREE.Mesh(p.geo, p.glow ? FEN : MAT); o3.castShadow = !p.glow; o3.matrixAutoUpdate = false; g.add(o3); return { p, o: o3 }; });
  if (pieces.length) vivants.push({ mesh, pieces, ph: (o.id || 0) * 1.7 });
  const anim = m.emitters.map(e => ({ type: 'fumee', pos: [e.x * 10, e.y * 10, e.z * 10], noire: e.type === 'dark' }));
  return { mesh, anim, boites: [], rel: null };
}
chaqueImage((dt, t0) => {
  const n = U.uNight.value, t = performance.now() / 1000;
  FEN.color.setRGB(0.42 + n * 1.5, 0.5 + n * 1.2, 0.6 + n * 0.7); NEON.color.setScalar(1 + n * 1.6);
  for (let i = vivants.length - 1; i >= 0; i--) {
    const V = vivants[i]; if (!V.mesh.parent) { vivants.splice(i, 1); continue; }
    for (const { p, o } of V.pieces) {
      if (p.move) { o.matrix.copy(p.move(t + V.ph, _m)); continue; }
      const a = (t + V.ph) * (p.speed === 'wind' ? 6 : p.speed === 'windfast' ? 2.5 : p.speed);
      (p.axis === 'z' ? _r.makeRotationZ(a) : p.axis === 'x' ? _r.makeRotationX(a) : _r.makeRotationY(a)); o.matrix.makeTranslation(p.pivot[0], p.pivot[1], p.pivot[2]).multiply(_r);
    }
  }
});
