// Remplace vie.js de web_engine : les fumées sont les particules du moteur, le climat suit sa météo et son heure.
import { THREE, scene, qualite, leMoteur, MER } from './scene.js';
import { MAT, CONT, lot, put, fusion } from './toon.js';

export const climat = { genre: 'soleil', froid: false, vent: 0.3, dir: 0, pluie: false, neige: false, neigeSol: 0, gel: 0, saison: 2, heure: 'jour', phase: 'jour', p: 0, jour: 1, aube: 0, nuit: 0, marche: true, marcheForce: true, eclair: 0, pollution: 0, eauSale: 0 };
const GENRE = { blanche: 'exhaust', noire: 'smoke', poudre: 'exhaust', poussiere: 'exhaust' };
export function bouffee(x, y, z, genre = 'blanche') { leMoteur()?.particles?.emit(GENRE[genre] || 'exhaust', x, y - MER, z); }
/** À chaque image : le climat de web_engine d'après le moteur. */
export function majClimat() {
  const e = leMoteur(), W = e?.weather?.s, A = e?.ambiance?.s;
  if (W) { climat.vent = W.wind; climat.dir = W.windDir; climat.pluie = W.rain > 0.3; climat.neige = W.snow > 0.3; }
  if (W) { climat.genre = W.rain > 0.3 ? 'pluie' : W.snow > 0.3 ? 'neige' : 'soleil'; climat.neigeSol = W.snow > 0.3 ? 1 : 0; }
  if (A) { climat.nuit = A.night; climat.jour = 1 - A.night; climat.heure = A.night > 0.5 ? 'nuit' : 'jour'; }
  // la phase du jour et le temps écoulé depuis son début (l'allumeur de réverbères, la sortie de l'école s'y règlent)
  const h = e?.ambiance?.hour ?? 12, phase = h < 5 || h >= 21 ? 'nuit' : h < 7.5 ? 'aube' : h < 18.5 ? 'jour' : 'crepuscule', t = e?.time || 0;
  if (phase !== climat.phase) { climat.phase = phase; debut = t; }
  climat.p = t - debut; climat.aube = phase === 'aube' || phase === 'crepuscule' ? 1 - Math.abs(climat.nuit - 0.5) * 2 : 0;
}
let debut = 0;

// ── la troupe de figurines de web_engine (vie.js, recopiée telle quelle) : un InstancedMesh par modèle
const ECH = 0.04;
/** Les bâtiments (id) dont quartiers.js anime la vie fine. */
export const PROCHES = new Set();
export const remplirFenetres = () => {};
export function troupe(modeles, plafond = Infinity, ombres = true) {
  const POOLS = new Map();
  const t = {
    nb: 0,
    acteur(nom, s = ECH) {
      let p = POOLS.get(nom);
      if (!p) {
        const L = lot();
        for (const [g, x, y, z, c] of modeles[nom]) put(L, g, c, x, y, z, 0, 0.09);
        p = { g: fusion(L.g), o: L.o.length ? fusion(L.o) : null, list: [], mi: null, mo: null };
        POOLS.set(nom, p);
      }
      const o = new THREE.Object3D(); o.scale.setScalar(s); p.list.push(o);
      return o;
    },
    vider() { for (const p of POOLS.values()) p.list = []; },
    // les InstancedMesh sont gardés d'une reconstruction à l'autre ; ils ne grandissent que s'il le faut
    installer() {
      for (const p of POOLS.values()) {
        const n = p.list.length;
        if (p.mi && p.mi.instanceMatrix.count >= n) continue;
        for (const m of [p.mi, p.mo]) if (m) { scene.remove(m); m.dispose(); }
        p.mi = p.mo = null;
        if (!n) continue;
        const cap = Math.ceil(n * 1.3) + 4;
        p.mi = new THREE.InstancedMesh(p.g, MAT, cap); p.mi.castShadow = ombres; p.mi.receiveShadow = true;
        if (p.o) p.mo = new THREE.InstancedMesh(p.o, CONT, cap);
        for (const m of [p.mi, p.mo]) if (m) { m.count = 0; m.frustumCulled = false; scene.add(m); }
      }
    },
    dessiner() {
      let tot = 0;
      const vie = qualite.vie;  // (réglage de qualité sans vie : plus aucun acteur dessiné)
      for (const p of POOLS.values()) {
        if (!p.mi) continue;
        let n = 0;
        if (vie) for (const o of p.list) if (o.visible && tot < plafond) { o.updateMatrix(); p.mi.setMatrixAt(n, o.matrix); if (p.mo) p.mo.setMatrixAt(n, o.matrix); n++; tot++; }
        p.mi.count = n; p.mi.instanceMatrix.needsUpdate = true; p.mi.visible = n > 0;
        if (p.mo) { p.mo.count = n; p.mo.instanceMatrix.needsUpdate = true; p.mo.visible = n > 0; }
      }
      t.nb = tot;
    },
  };
  return t;
}

