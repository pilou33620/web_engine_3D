// ─────────────────────────────────────────────────────────────
//  Liaisons : des cases voisines de même famille (ville, champs, industrie, champ solaire) sont raccordées en un seul ensemble,
//  à toutes les époques. Les effets s'ajoutent avec la taille du groupe :
//   2 cases et plus : le sol est raccordé le long de chaque arête commune (rue pavée, terre labourée, dalle), et un embranchement
//                     rejoint chaque route qui longe le groupe ;
//   3 cases et plus : une placette à chaque angle commun à trois cases (arbre, meule, cuve…) et une bordure autour du groupe
//                     (trottoir, haie, clôture), ouverte du côté des routes ;
//   6 cases et plus : réverbères ou lanternes le long des rues (allumés la nuit), puits, épouvantails.
//  Tout est fondu en deux maillages, refaits quand un bâtiment est posé ou retiré.
// ─────────────────────────────────────────────────────────────
import * as THREE from 'three';
import { Geo, STYLE, PAL } from './models.js';
import { CATALOG } from './Buildings.js';
import { CORNERS } from './hex.js';
import { surfaceMaterial } from './shared.js';

const PAR_CAT = { ville: 'ville', habitat: 'ville', commerce: 'ville', services: 'ville', artisanat: 'ville', admin: 'ville', batiments: 'ville', agri: 'champ', industrie: 'industrie' };
/** La famille d'un type du catalogue (def.lien, sinon d'après sa catégorie), ou undefined s'il ne se raccorde à rien. */
export const familleDe = (type) => { const d = CATALOG[type]; return d && ('lien' in d ? d.lien : PAR_CAT[d.cat]); };
CATALOG.solaire.lien = 'solaire';
for (const t of ['serre', 'eolienne', 'centrale', 'reacteur', 'geothermie', 'mine', 'fusee', 'antennes', 'meteo', 'dome', 'labo']) if (CATALOG[t]) CATALOG[t].lien = null;

// le sol de chaque famille, par époque (moderne : d'après le style des parcelles)
const PAVE = { gaulois: 0xb39a72, romain: 0xcdbf9e, ancien: 0xc9b488, lumieres: 0xcfbd92, empire: 0xc4b596, industrie: 0xb0a690 }; // rues en terre claire, pas en pavé blanc
const sol = (fam, ep) => fam === 'champ' ? 0x8a6a3a : fam === 'solaire' ? 0x6a6e78
  : ep === 'moderne' ? (STYLE.plots === 'herbe' ? 0x807b76 /* le gris des chaussées : les ruelles sont de la même famille que les routes */ : PAL.asph) : fam === 'industrie' ? 0xb3ad9e : PAVE[ep];

export class Liaisons {
  constructor(engine) {
    this.e = engine;
    this.mat = surfaceMaterial({ snow: true, roughness: 0.9 });
    this.group = new THREE.Group(); this.group.name = 'liaisons'; engine.scene.add(this.group);
    this.n = { joints: 0, places: 0, bordures: 0, acces: 0 };
    this.dirty = true;
    engine.on('roads', () => { this.dirty = true; });
    const sale = () => { this.dirty = true; };
    engine.on('buildings', sale); engine.on('plotstyle', sale);
  }

  rebuild() {
    this.dirty = false;
    for (const o of [...this.group.children]) { this.group.remove(o); o.geometry.dispose(); }
    const B = this.e.buildings, n = this.n = { joints: 0, places: 0, bordures: 0, acces: 0 };
    if (!B?.items.size) return;
    // la famille de chaque case bâtie ; deux cases se raccordent si elles sont de même famille, de même époque et à la même hauteur
    const F = new Map();
    for (const it of B.items.values()) { const fam = familleDe(it.type); if (fam) F.set(it.cell, { fam, ep: CATALOG[it.type].epoque || 'moderne', taille: 0 }); }
    const lie = (a, b) => { const A = F.get(a), C = b && F.get(b); return !!C && A.fam === C.fam && A.ep === C.ep && Math.abs(a.h - b.h) < 0.05; };
    for (const [c, f] of F) { // taille des groupes
      if (f.taille) continue;
      const groupe = [c]; f.taille = -1;
      for (let k = 0; k < groupe.length; k++) for (const v of groupe[k].n) if (lie(groupe[k], v) && !F.get(v).taille) { F.get(v).taille = -1; groupe.push(v); }
      for (const x of groupe) F.get(x).taille = groupe.length;
    }
    const g = new Geo(), win = new Geo();
    for (const [c, f] of F) {
      if (f.taille < 2) continue;
      const moderne = f.ep === 'moderne', R = moderne ? 0.84 : 0.9, col = sol(f.fam, f.ep);
      const y = c.h + (moderne ? (STYLE.plots === 'herbe' ? 0 : 0.012) : 0.002), h = 0.02; // juste sous le dessus des dalles
      const ville = f.fam === 'ville', large = ville ? 0.13 : 2 * (0.866 - R * 0.866) + 0.05, grand = f.taille >= 6; // en ville : une allée fine le long de l'arête, pas une dalle
      // en ville : une allée qui serpente d'un angle à l'autre (les bouts restent aux angles, où les allées se rejoignent)
      const allee = (mx, mz, ca, sa, sens) => {
        let px, pz;
        for (let k = 0; k <= 6; k++) {
          const s = k / 6 - 0.5, o = Math.sin(k / 6 * Math.PI * 2) * 0.05 * sens, x = mx - sa * s + ca * o, z = mz + ca * s + sa * o;
          g.cyl(large / 2, large / 2, h, 8, col, { x, y, z });
          if (k) g.box(Math.hypot(x - px, z - pz), h, large, col, { x: (x + px) / 2, y, z: (z + pz) / 2, ry: -Math.atan2(z - pz, x - px) });
          px = x; pz = z;
        }
      };
      for (let i = 0; i < 6; i++) {
        const v = c.n[i], a = i * Math.PI / 3, ca = Math.cos(a), sa = Math.sin(a), ry = -(a + Math.PI / 2);
        const mx = c.x + ca * 0.866, mz = c.z + sa * 0.866;
        if (lie(c, v) && i > 2) { /* arête commune déjà raccordée depuis l'autre case */ } else if (lie(c, v)) {
          n.joints++;
          ville ? allee(mx, mz, ca, sa, (c.i + i) % 2 ? 1 : -1) : g.box(R, h, large, col, { x: mx, y, z: mz, ry });
          if (f.fam === 'champ') for (const d of [-0.05, 0, 0.05]) g.box(R, 0.006, 0.014, 0x6e5230, { x: mx + ca * d, y: y + h, z: mz + sa * d, ry }); // sillons
          if (grand && f.fam === 'ville') lampe(g, win, mx - sa * R * 0.3, y + h, mz + ca * R * 0.3, moderne);
        } else if (v && v.road && Math.abs(v.h - c.h) < 0.05) {
          // une route longe le groupe : la rue fait le tour de la case de ce côté, et un embranchement rejoint la chaussée
          n.acces++;
          ville ? allee(mx, mz, ca, sa, (c.i + i) % 2 ? 1 : -1) : g.box(R, h, large, col, { x: mx, y, z: mz, ry });
          g.box(0.75, 0.011, ville ? 0.13 : 0.3, col, { x: mx + ca * 0.375, y: v.h + 0.002, z: mz + sa * 0.375, ry: -a }); // (juste sous le dessus de la route, qui le recouvre au raccord)
        } else if (f.taille >= 3 && !(v && (v.road || v.rail))) { // bordure du groupe, ouverte vers les routes
          n.bordures++;
          const d = R * 0.866 + 0.035, t = { x: c.x + ca * d, y: c.h, z: c.z + sa * d, ry };
          if (f.fam === 'champ') g.box(R, 0.05, 0.035, 0x5e9a3a, t);
          else if (f.fam === 'ville') g.box(R, 0.022, 0.03, moderne ? 0xd8d2e0 : 0xe6dcc4, t);
          else g.box(R, 0.05, 0.008, 0x4a4654, t);
        }
        // l'angle i touche cette case et ses voisines i−1 et i : une placette quand les trois sont du groupe
        const u = c.n[(i + 5) % 6];
        if (f.taille >= 3 && lie(c, u) && lie(c, v) && c.i < u.i && c.i < v.i) {
          n.places++;
          const [kx, kz] = CORNERS[i], x = c.x + kx, z = c.z + kz, k = (c.i * 7 + i) % 5;
          ville ? g.cyl(0.15, 0.15, h, 14, col, { x, y, z }) : g.cyl((1 - R) * 1.7, (1 - R) * 1.7, h, 6, col, { x, y, z }); // (en ville : un rond-point de jardin)
          decor(g, win, f, x, y + h, z, k, grand, moderne);
        }
      }
    }
    if (!g.empty) { const m = new THREE.Mesh(g.build(), this.mat); m.castShadow = m.receiveShadow = true; this.group.add(m); }
    if (!win.empty) this.group.add(new THREE.Mesh(win.build(), B.winMat));
  }

  update() { if (this.dirty) this.rebuild(); }
}

/** Réverbère (moderne) ou lanterne sur son poteau : la tête s'allume la nuit. */
function lampe(g, win, x, y, z, moderne) {
  g.box(0.012, 0.2, 0.012, moderne ? 0xe8e4ec : 0x2b2b30, { x, y, z });
  win.box(0.032, 0.03, 0.032, 0xfff0c0, { x, y: y + 0.2, z });
  if (!moderne) g.cone(0.028, 0.025, 4, 0x2b2b30, { x, y: y + 0.23, z, ry: Math.PI / 4 });
}
const arbre = (g, x, y, z, vert = 0x6aa548) => { g.cyl(0.008, 0.012, 0.07, 5, 0x7a5236, { x, y, z }); g.ball(0.055, vert, { x, y: y + 0.11, z }); };
/** Ce qui se dresse sur une placette, selon la famille, le hasard k (0 à 4) et la taille du groupe. */
function decor(g, win, f, x, y, z, k, grand, moderne) {
  if (f.fam === 'ville') {
    if (grand && k === 0 && !moderne) { // un puits
      g.cyl(0.045, 0.045, 0.045, 8, 0xbcb6a8, { x, y, z }); g.cyl(0.034, 0.034, 0.004, 8, 0x2f6fa8, { x, y: y + 0.045, z });
      for (const d of [-0.04, 0.04]) g.box(0.01, 0.1, 0.01, 0x5b3a1e, { x: x + d, y, z });
      g.roof(0.11, 0.07, 0.035, 0xa8553a, { x, y: y + 0.1, z });
    } else if (grand && k === 1) lampe(g, win, x, y, z, moderne);
    else arbre(g, x, y, z, k % 2 ? 0x6aa548 : 0x8fbf4a);
  } else if (f.fam === 'champ') {
    if (grand && k === 0) { // un épouvantail
      g.box(0.012, 0.16, 0.012, 0x7a5236, { x, y, z }); g.box(0.12, 0.012, 0.012, 0x7a5236, { x, y: y + 0.1, z });
      g.box(0.05, 0.06, 0.02, 0xb8453a, { x, y: y + 0.06, z }); g.ball(0.025, 0xe3c75b, { x, y: y + 0.175, z });
    } else if (k < 3) g.cone(0.07, 0.1, 8, 0xe3c75b, { x, y, z }); // une meule
    else arbre(g, x, y, z, 0x5e9a3a);
  } else if (f.fam === 'industrie') {
    if (k < 2) { g.cyl(0.05, 0.05, 0.1, 10, moderne ? 0xb9bcc4 : 0x8a5a2b, { x, y, z }); g.cyl(0.052, 0.052, 0.01, 10, 0x4a4654, { x, y: y + 0.07, z }); } // cuve ou tonneau
    else for (let j = 0; j < 3; j++) g.box(0.05, 0.045, 0.05, 0xb07a45, { x: x + (j - 1) * 0.055, y: y + (j === 1 ? 0.045 : 0), z: z + (j === 1 ? 0 : 0.01), ry: j * 0.4 }); // caisses
    if (grand) lampe(g, win, x + 0.07, y, z - 0.05, moderne);
  } else g.box(0.08, 0.07, 0.05, 0xd4d8de, { x, y, z }); // champ solaire : un transformateur
}
