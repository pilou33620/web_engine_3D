// ─────────────────────────────────────────────────────────────
//  Époque « Antiquité » : la Gaule (−52) et Rome (50), dessinées pour ce moteur avec le kit commun. L'importer suffit : bâtiments,
//  armées, agents, défenses et quartiers des deux périodes s'inscrivent au catalogue ; rien des autres époques n'est chargé.
//    (dans un jeu : importer src/engine/epoques/antiquite.js)
// ─────────────────────────────────────────────────────────────
import { geoDe, nouveauModele as M, animer as A, trajet, tour6, balance } from '../models.js';
import * as THREE from '../../three/three.module.js';
import { inscrire, lien, COTE, CHARGEES } from '../Epoques.js';
import { inscrireQuartiers, XR, QUAIS } from '../Quartiers.js';
import { inscrireTroupes } from './troupes.js';
import { BLANC, BOIS, BRIQUE, BRUN, CHAUME, EAU, FER, MURS, NOIR, OR, PIERRE, PLACES, REFAITS, ROUGE, TUILE, arbre, arcades, bete, cadre, caisses, cavalier, centurie, charrette, colonnade, dame, drapeau, enclos, enfant, etal, feu, frappe, grumes, hutte, jet, legionnaire, linge, logis, oiseaux, outil, palissade, pave, perso, poules, pulse, rangs, roueAubes, sacs, style, tangue, tonneaux, torche, troupeau } from './kit.js';

// ─────────────────────────────────────────────────────────────
//  Antiquité : la Gaule (−52) et Rome (50), dessinées pour ce moteur avec le même kit.
// ─────────────────────────────────────────────────────────────
const TORCHIS = () => MURS, gaulois = (c = 0x6a8a4a) => perso(c, 0xc8a050, 0x8a6a4a), gauloise = (c = 0xa85a4a) => dame(c), druide = () => perso(BLANC, BLANC, BLANC);
const romain = (c = BLANC) => geoDe(g => { g.cone(0.011, 0.03, 6, c); g.ball(0.007, 0xf0c8a0, { y: 0.037 }, 0); g.box(0.004, 0.02, 0.012, c === BLANC ? ROUGE : BLANC, { x: 0.006, y: 0.012 }); });
/** Une maison rectangulaire gauloise : poteaux, torchis, grand toit de chaume qui descend bas. */
function maisonG(m, rng, x, z, ry, w, d, o = {}) { const F = cadre(m, x, z, ry); logis(F, rng, w, d, o.h || 0.06, { forme: 'chaume', etages: 1, fen: false, volet: null, cheminees: 0, porteC: BRUN, ...o }); for (const s of [-1, 1]) F.b(0.012, (o.h || 0.06) + d * 0.6, 0.012, BRUN, s * (w / 2 + 0.002), 0); return F; }
/** Un corps de bâtiment romain : murs enduits, toit de tuiles à faible pente, sans volets. */
const domusR = (F, rng, w, d, h, o = {}) => logis(F, rng, w, d, h, { forme: 'pignon', volet: null, cheminees: 0, porteC: BRUN, etages: Math.max(1, Math.round(h / 0.09)), ...o });
const amphores = (m, x, z, n = 4) => { for (let k = 0; k < n; k++) { m.body.cone(0.012, 0.035, 6, 0xc98a5a, { x: x + (k % 2) * 0.026, y: 0.035, z: z + (k >> 1) * 0.026, rx: Math.PI }); m.body.cyl(0.006, 0.01, 0.014, 6, 0xc98a5a, { x: x + (k % 2) * 0.026, y: 0.034, z: z + (k >> 1) * 0.026 }); } };
const cypres = (m, x, z, s = 1) => { m.body.cyl(0.006, 0.008, 0.03 * s, 5, 0x7a5236, { x, z }); m.body.cone(0.028 * s, 0.17 * s, 8, 0x3f6a4a, { x, y: 0.02 * s, z }); };

/** Des gradins : profil en marches (de r0 au bord r1, n rangs de hauteur h) tourné sur un arc ; mur extérieur compris. */
function gradins(m, r0, r1, n, h, c, o = {}) {
  const pts = [new THREE.Vector2(r1, 0), new THREE.Vector2(r1, n * h)]; for (let k = n - 1; k >= 0; k--) { const r = r0 + (r1 - r0) * k / n; pts.push(new THREE.Vector2(r, (k + 1) * h), new THREE.Vector2(r, k * h)); }
  m.body.add(new THREE.LatheGeometry(pts, o.seg || 28, o.debut || 0, o.arc || Math.PI * 2), c, o.t || {});
}
export const GAULE = {
  hutte(rng, v) {
    const m = M(); PLACES.slice(0, 5 + (v % 2)).forEach(([x, z], i) => (i % 3 === 2 ? maisonG(m, rng, x, z, rng() * 3, 0.17, 0.12, { porteX: -0.04 }) : hutte(m, rng, x + (rng() - 0.5) * 0.06, z + (rng() - 0.5) * 0.06, 0.085 + rng() * 0.025, i === 0 ? 0.4 : 0)));
    feu(m, 0.2, 0.2); for (const [x, z] of [[-0.14, 0.28], [0.1, 0.36]]) { m.body.box(0.1, 0.004, 0.004, BOIS, { x, y: 0.07, z }); for (const s of [-1, 1]) m.body.box(0.005, 0.07, 0.005, BOIS, { x: x + s * 0.05, z }); for (let k = 0; k < 4; k++) m.body.box(0.014, 0.03, 0.003, k % 2 ? 0xb08050 : 0xd8c9a0, { x: x - 0.036 + k * 0.024, y: 0.038, z }); } // peaux qui sèchent
    enclos(m, 0.6, 0.02, 0.16, 0.16); arbre(m, -0.64, 0.0, 1.2); tonneaux(m, 0.6, 0.36, 2); sacs(m, -0.56, 0.44, 3); m.body.box(0.006, 0.09, 0.006, BOIS, { x: -0.2, z: -0.1 }); m.body.box(0.06, 0.06, 0.006, BOIS, { x: -0.2, y: 0.04, z: -0.1 });
    A(m, 'cochons', troupeau(0xd8a8a0, 0xb88880, 3, 0.8), trajet([[0.56, 0.0], [0.64, 0.04], [0.6, -0.04]], 0.006, 0, { loop: true })); A(m, 'poules', poules(), trajet([[0.0, 0.2], [0.12, 0.26], [-0.04, 0.3]], 0.012, 0, { loop: true })); A(m, 'gaulois', gaulois(), trajet(tour6(0.74), 0.025, 0, { loop: true }));
    A(m, 'gauloise', gauloise(), trajet([[0.2, 0.28], [-0.2, 0.2], [-0.4, 0.4]], 0.018, 0)); A(m, 'enfant', enfant(0xc8a050), trajet(tour6(0.26), 0.06, 0, { loop: true })); A(m, 'enfant2', enfant(0x6a8a4a), trajet(tour6(0.3, -1), 0.05, 0, { loop: true })); A(m, 'chien', bete(0x8a5a3a, 0x8a5a3a, 0.7), trajet(tour6(0.22), 0.06, 0, { loop: true }));
    A(m, 'tisseuse', gauloise(0x6a7a9a), trajet([[-0.16, -0.08], [-0.15, -0.07]], 0.002, 0)); A(m, 'chariot', charrette(0xc9a85a), trajet(tour6(0.8, -1), 0.03, 0, { loop: true }));
    return m;
  },
  longue(rng, v) {
    const m = M(); maisonG(m, rng, -0.1, -0.2, 0.1, 0.62, 0.2, { h: 0.08, fumee: 0.5, cheminees: 0, porteX: 0.1 }); m.emitters.push({ x: -0.1, y: 0.24, z: -0.2, type: 'smoke', rate: 0.5 }); maisonG(m, rng, 0.2, 0.3, -0.3, 0.44, 0.17, { h: 0.07 }); if (v % 2) maisonG(m, rng, -0.44, 0.24, 1.2, 0.26, 0.14, {});
    for (let k = 0; k < 4; k++) m.body.cyl(0.016, 0.02, 0.14, 6, BRUN, { x: -0.3 + k * 0.14, z: -0.02 }); m.body.box(0.5, 0.012, 0.08, CHAUME[1], { x: -0.09, y: 0.14, z: -0.04, rx: 0.3 });                                                                                              // auvent sur poteaux
    feu(m, -0.1, 0.1); for (let k = 0; k < 3; k++) { m.body.box(0.12, 0.012, 0.016, BOIS, { x: -0.1 + Math.cos(k * 2.1) * 0.09, y: 0.012, z: 0.1 + Math.sin(k * 2.1) * 0.09, ry: -k * 2.1 + 1.57 }); } grumes(m, 0.5, -0.3, 5, 0.2); tonneaux(m, -0.5, -0.02, 3); sacs(m, 0.44, 0.06, 4); torche(m, 0.1, 0.0); torche(m, -0.36, 0.0); arbre(m, 0.62, 0.5, 1.1);
    A(m, 'banquet', geoDe(g => { for (let k = 0; k < 4; k++) { const a = k * 1.57 + 0.4; g.box(0.011, 0.022, 0.008, [0x6a8a4a, 0xa85a4a, 0x6a7a9a, 0xc8a050][k], { x: Math.cos(a) * 0.1, z: Math.sin(a) * 0.1 }); g.ball(0.007, 0xf0c8a0, { x: Math.cos(a) * 0.1, y: 0.03, z: Math.sin(a) * 0.1 }, 0); } }), (t, o) => o.makeRotationY(Math.sin(t * 0.5) * 0.1).setPosition(-0.1, 0.012, 0.1));
    A(m, 'barde', gaulois(0x3a5a8a), trajet([[0.1, 0.12], [0.12, 0.14]], 0.002, 0)); A(m, 'porteuse', gauloise(), trajet([[-0.1, -0.06], [-0.2, 0.3], [0.3, 0.44]], 0.018, 0)); A(m, 'guerrier', gaulois(0x8a3a2a), trajet(tour6(0.72), 0.025, 0, { loop: true })); A(m, 'chien', bete(0x8a8f99, 0x8a8f99, 0.8), trajet([[-0.3, 0.2], [0.0, 0.3], [0.1, 0.2]], 0.05, 0, { loop: true }));
    A(m, 'broche', geoDe(g => { g.box(0.1, 0.004, 0.004, FER); g.box(0.03, 0.016, 0.016, 0xb0603a); }), { pivot: [-0.1, 0.05, 0.1], axis: 'x', speed: 1.2 }); A(m, 'chariot', charrette(0xb08a5a), trajet(tour6(0.8, -1), 0.03, 0, { loop: true }));
    return m;
  },
  chef(rng, v) {
    const m = M(), n = (v % 5) + 1; m.body.cyl(0.5, 0.56, 0.04, 12, 0xb8a47a); const F = maisonG(m, rng, 0, -0.14, 0, 0.44 + n * 0.03, 0.26, { h: 0.11, porteX: 0, y: 0.04, cols: 4 }); m.emitters.push({ x: 0, y: 0.36, z: -0.14, type: 'smoke', rate: 0.6 });
    for (const s of [-1, 1]) { F.cyl(0.016, 0.02, 0.2, 6, BRUN, s * 0.08, 0.2, 0.04).ball(0.022, 0xd8c9a0, s * 0.08, 0.2, 0.25); F.cyl(0.03, 0.03, 0.006, 8, [ROUGE, 0x3a5a8a][(s + 1) / 2], s * 0.16, 0.136, 0.1); torche(m, s * 0.2, 0.2, 0.14); }                                          // poteaux sculptés, boucliers
    F.b(0.1, 0.006, 0.05, CHAUME[0], 0, 0.16, 0.15, { rx: 0.3 }); if (n >= 2) hutte(m, rng, -0.34, 0.18, 0.08); if (n >= 3) hutte(m, rng, 0.34, 0.2, 0.08, 0.3); if (n >= 4) for (const [a, b, c, d] of [[-0.5, 0.36, -0.14, 0.44], [0.14, 0.44, 0.5, 0.36]]) palissade(m, a, b, c, d, 0.08);
    if (n >= 5) { m.body.box(0.012, 0.3, 0.012, BRUN, { x: 0.3, y: 0.04, z: -0.3 }); m.body.box(0.1, 0.1, 0.1, BRUN, { x: 0.3, y: 0.3, z: -0.3 }); m.body.cone(0.09, 0.07, 4, CHAUME[1], { x: 0.3, y: 0.4, z: -0.3, ry: 0.785 }); }
    m.body.box(0.004, 0.2, 0.004, BOIS, { x: 0, y: 0.04, z: 0.3 }); m.body.box(0.04, 0.02, 0.012, OR, { x: 0, y: 0.24, z: 0.3 }); A(m, 'enseigne', geoDe(g => { g.box(0.05, 0.07, 0.004, ROUGE, { y: -0.035 }); g.box(0.05, 0.01, 0.005, OR, { y: -0.07 }); }), balance(0, 0.23, 0.3, 0.2, 2.4));     // enseigne au sanglier
    A(m, 'chef', gaulois(0x8a3ab0), trajet([[0, 0.06], [0.1, 0.24], [-0.1, 0.24]], 0.012, 0.04)); A(m, 'garde', gaulois(0x8a3a2a), trajet([[-0.12, 0.2], [-0.12, 0.28]], 0.006, 0.04)); A(m, 'garde2', gaulois(0x3a5a8a), trajet([[0.12, 0.28], [0.12, 0.2]], 0.006, 0.04));
    A(m, 'messager', cavalier(0x6a8a4a), trajet([[0, 0.9], [0, 0.6]], 0.03, 0)); A(m, 'druide', druide(), trajet([[-0.3, 0.3], [-0.06, 0.26]], 0.01, 0.04)); A(m, 'corbeaux', oiseaux(0x2a2730, 0.2), { pivot: [0, 0.5, -0.14], speed: 0.8 }); tonneaux(m, 0.3, 0.06, 2); sacs(m, -0.3, 0.0, 3);
    return m;
  },
  grenier(rng, v) {
    const m = M(); for (const [i, [x, z]] of [[-0.3, -0.2], [0.14, -0.3], [0.36, 0.1], [-0.16, 0.24]].slice(0, 3 + (v % 2)).entries()) { for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) m.body.cyl(0.012, 0.014, 0.1, 5, BRUN, { x: x + a * 0.07, z: z + b * 0.05 }); const F = cadre(m, x, z, 0, 0.1); F.b(0.19, 0.012, 0.15, BOIS).b(0.17, 0.08, 0.13, rng.pick(MURS), 0, 0, 0.012).toit(0.21, 0.19, 0.11, rng.pick(CHAUME), 0, 0, 0.09); m.body.seg([x - 0.03, 0, z + 0.14], [x - 0.03, 0.11, z + 0.07], 0.004, BOIS); m.body.seg([x + 0.01, 0, z + 0.14], [x + 0.01, 0.11, z + 0.07], 0.004, BOIS); if (i === 0) F.b(0.03, 0.05, 0.006, BRUN, 0, 0.066, 0.015); } // greniers sur pilotis, échelles
    sacs(m, 0.1, 0.1, 6); sacs(m, -0.44, 0.1, 4); for (const [x, z] of [[0.5, -0.3], [0.56, -0.16]]) m.body.cone(0.05, 0.08, 8, 0xd8b85a, { x, z }); m.body.cyl(0.05, 0.05, 0.016, 10, PIERRE, { x: 0.1, y: 0.0, z: 0.44 }); A(m, 'meule', geoDe(g => { g.cyl(0.045, 0.045, 0.014, 10, 0xa8a294); g.box(0.07, 0.006, 0.006, BOIS, { x: 0.03, y: 0.01 }); }), { pivot: [0.1, 0.022, 0.44], speed: 1.5 });
    A(m, 'meuniere', gauloise(), trajet([[0.18, 0.44], [0.19, 0.45]], 0.002, 0)); A(m, 'porteur', gaulois(), trajet([[0.1, 0.14], [-0.3, -0.04]], 0.016, 0)); A(m, 'chat', bete(0xd8a050, 0xd8a050, 0.5), trajet([[-0.3, 0.0], [0.0, -0.1], [0.1, 0.06]], 0.03, 0, { loop: true })); A(m, 'moineaux', oiseaux(0x8a6a4a, 0.1), { pivot: [0.1, 0.1, 0.12], speed: 1.8 });
    A(m, 'chariot', charrette(0xd8b85a), trajet(tour6(0.76), 0.03, 0, { loop: true })); arbre(m, -0.6, -0.5, 1);
    return m;
  },
  ferme(rng, v) {
    const m = M(); rangs(m, [0xe2c25a, 0xd8b84a, 0xc8a84a], { zmin: 0.14, r: 0.012, cone: true, h: 0.05, pas: 0.07, ecart: 0.03, terre: 0x8a6a3a }); maisonG(m, rng, -0.3, -0.4, 0.1, 0.3, 0.16, { porteX: -0.06 }); hutte(m, rng, 0.1, -0.46, 0.08, 0.3); m.emitters.push({ x: -0.3, y: 0.2, z: -0.4, type: 'smoke', rate: 0.3 });
    enclos(m, 0.5, -0.2, 0.3, 0.24); enclos(m, -0.6, -0.1, 0.14, 0.14); m.body.cone(0.06, 0.09, 8, 0xd8b85a, { x: 0.2, z: -0.16 }); feu(m, -0.08, -0.2, 0.3); sacs(m, -0.3, -0.2, 3);
    A(m, 'boeufs', troupeau(0xb08050, 0x8a5a3a, 3, 1.2), trajet([[0.44, -0.2], [0.56, -0.14], [0.5, -0.26]], 0.004, 0, { loop: true })); A(m, 'cochon', bete(0xd8a8a0, 0xb88880, 0.8), trajet([[-0.62, -0.12], [-0.56, -0.08], [-0.6, -0.06]], 0.006, 0, { loop: true })); A(m, 'poules', poules(), trajet([[0.0, -0.3], [0.08, -0.24], [-0.02, -0.2]], 0.012, 0, { loop: true }));
    A(m, 'araire', geoDe(g => { g.box(0.016, 0.022, 0.05, 0xb08050, { y: 0.016, z: 0.06 }); g.box(0.004, 0.004, 0.07, BOIS, { y: 0.02 }); g.box(0.011, 0.03, 0.008, 0x6a8a4a, { z: -0.04 }); g.ball(0.007, 0xf0c8a0, { y: 0.037, z: -0.04 }, 0); }), trajet([[-0.5, 0.24], [0.5, 0.24], [0.5, 0.4], [-0.5, 0.4]], 0.014, 0.008, { loop: true })); // labour à l'araire
    A(m, 'moissonneuse', gauloise(0xc8a050), trajet([[-0.3, 0.56], [0.3, 0.56]], 0.01, 0.008)); A(m, 'fermier', gaulois(), trajet([[-0.3, -0.28], [0.2, -0.24], [0.4, -0.06]], 0.016, 0)); A(m, 'oiseaux', oiseaux(0x4a4654, 0.16), { pivot: [0.1, 0.2, 0.4], speed: 1 });
    return m;
  },
  forge(rng, v) {
    const m = M(), F = cadre(m, -0.1, -0.16); F.toit(0.36, 0.26, 0.12, rng.pick(CHAUME), 0, 0, 0.1); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) F.cyl(0.012, 0.014, 0.1, 5, BRUN, a * 0.16, b * 0.11); F.b(0.34, 0.07, 0.012, MURS[1], 0, -0.11);                               // atelier ouvert
    m.body.cyl(0.05, 0.06, 0.09, 8, 0xa0583e, { x: -0.18, z: -0.2 }); m.neon.box(0.03, 0.02, 0.008, 0xff7a2a, { x: -0.18, y: 0.03, z: -0.142 }); m.emitters.push({ x: -0.18, y: 0.12, z: -0.2, type: 'dark', rate: 1.2 }); m.body.cyl(0.02, 0.026, 0.03, 6, BOIS, { x: -0.02, z: -0.12 }); m.body.box(0.04, 0.014, 0.018, FER, { x: -0.02, y: 0.03, z: -0.12 });
    A(m, 'marteau', outil(), frappe(-0.02, 0.05, -0.08, 5, Math.PI)); A(m, 'forgeron', gaulois(0x4a4654), trajet([[-0.02, -0.06], [-0.01, -0.05]], 0.002, 0)); A(m, 'soufflet', geoDe(g => { g.box(0.04, 0.022, 0.07, 0x8a5a3a); g.box(0.05, 0.005, 0.08, BOIS, { y: 0.022 }); }), (t, o) => o.makeScale(1, 0.6 + Math.abs(Math.sin(t * 2.4)) * 0.6, 1).setPosition(-0.26, 0.02, -0.1));
    A(m, 'etincelles', geoDe(g => { for (let k = 0; k < 4; k++) g.box(0.004, 0.004, 0.004, 0xffc060, { x: (k - 1.5) * 0.012, y: (k % 2) * 0.012 }); }), { glow: true, move: (t, o) => (Math.sin(t * 5) > 0.6 ? o.makeTranslation(-0.02, 0.05, -0.12) : o.makeScale(0, 0, 0)) });
    for (let k = 0; k < 4; k++) m.body.box(0.004, 0.09, 0.012, 0xb8bcc6, { x: 0.2 + k * 0.03, y: 0.0, z: -0.3, rz: 0.12 }); for (let k = 0; k < 3; k++) m.body.cyl(0.03, 0.03, 0.006, 8, [ROUGE, 0x3a5a8a, 0x6a8a4a][k], { x: 0.3, y: 0.03 + k * 0.0, z: -0.1 + k * 0.07, rz: Math.PI / 2 - 0.3 }); // épées, boucliers
    m.body.cone(0.07, 0.05, 7, 0x2a2730, { x: -0.44, z: 0.1 }); m.body.cone(0.05, 0.04, 7, 0xb0603a, { x: -0.3, z: 0.2 }); hutte(m, rng, 0.4, 0.34, 0.08, 0.3); torche(m, 0.1, 0.06); tonneaux(m, 0.44, 0.06, 2); arbre(m, -0.6, 0.46, 1);
    A(m, 'guerrier', gaulois(0x8a3a2a), trajet([[0.6, 0.6], [0.2, 0.1]], 0.016, 0)); A(m, 'apprenti', enfant(0x8a6a4a), trajet([[-0.4, 0.14], [-0.2, -0.06]], 0.03, 0)); A(m, 'chariot', charrette(0xb0603a), trajet(tour6(0.78), 0.03, 0, { loop: true }));
    return m;
  },
  potier(rng, v) {
    const m = M(); m.body.cyl(0.11, 0.13, 0.08, 10, 0xb7634a, { x: 0.26, z: -0.26 }); m.body.ball(0.11, 0xa8553c, { x: 0.26, y: 0.08, z: -0.26, sy: 0.8 }, 1); m.body.box(0.05, 0.04, 0.012, NOIR, { x: 0.26, y: 0.01, z: -0.135 }); m.neon.box(0.03, 0.02, 0.008, 0xff7a2a, { x: 0.26, y: 0.014, z: -0.13 }); m.emitters.push({ x: 0.26, y: 0.2, z: -0.26, type: 'smoke', rate: 1.4 }); // four
    maisonG(m, rng, -0.26, -0.3, 0.1, 0.3, 0.16, { porteX: -0.06 }); const F = cadre(m, -0.1, 0.1); F.toit(0.3, 0.2, 0.09, rng.pick(CHAUME), 0, 0, 0.09); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) F.cyl(0.01, 0.012, 0.09, 5, BRUN, a * 0.13, b * 0.08);
    A(m, 'tour', geoDe(g => { g.cyl(0.03, 0.03, 0.008, 10, BOIS); g.cyl(0.014, 0.01, 0.03, 8, 0xc98a5a, { y: 0.008 }); }), { pivot: [-0.1, 0.03, 0.1], speed: 5 }); m.body.cyl(0.008, 0.01, 0.03, 5, BOIS, { x: -0.1, z: 0.1 }); A(m, 'potier', gaulois(0xb08050), trajet([[-0.04, 0.1], [-0.03, 0.11]], 0.002, 0));
    for (let r = 0; r < 3; r++) for (let k = 0; k < 6; k++) { const x = 0.16 + k * 0.045, z = 0.2 + r * 0.06; (k + r) % 3 ? m.body.cyl(0.012, 0.008, 0.024 + (k % 2) * 0.01, 6, [0xc98a5a, 0xb7634a, 0xd8a070][(k + r) % 3], { x, z }) : m.body.cone(0.012, 0.035, 6, 0xc98a5a, { x, y: 0.035, z, rx: Math.PI }); }   // poteries à sécher
    m.body.cone(0.07, 0.04, 7, 0xb08a70, { x: -0.44, z: 0.3 }); m.body.box(0.12, 0.02, 0.08, BOIS, { x: -0.4, z: 0.06 }); m.body.box(0.1, 0.004, 0.06, 0x9a7a5a, { x: -0.4, y: 0.02, z: 0.06 }); grumes(m, 0.5, -0.02, 4, 0.14); arbre(m, -0.6, -0.5, 1);
    A(m, 'petrisseur', outil(BOIS), frappe(-0.4, 0.03, 0.1, 2.4)); A(m, 'porteuse', gauloise(), trajet([[0.0, 0.14], [0.2, 0.3], [0.3, -0.1]], 0.016, 0)); A(m, 'marchand', charrette(0xc98a5a), trajet([[0.4, 0.5], [0.7, 0.4], [0.85, 0.2]], 0.025, 0, { flip: false })); A(m, 'enfant', enfant(0xc8a050), trajet(tour6(0.5), 0.05, 0, { loop: true }));
    return m;
  },
  sanctuaire(rng, v) {
    const m = M(), R = 0.5; for (const [a, b, c, d] of [[-R, -R, R, -R], [R, -R, R, R], [-R, R, -R, -R], [-R, R, -0.12, R], [0.12, R, R, R]]) palissade(m, a, b, c, d, 0.08); m.body.box(R * 2 + 0.16, 0.006, R * 2 + 0.16, 0x8a9a5a, {});                                              // enclos sacré, fossé
    m.body.cyl(0.03, 0.045, 0.22, 7, 0x6a4a30, { z: -0.16 }); for (const [x, y, z, r] of [[0, 0.3, -0.16, 0.16], [0.1, 0.26, -0.1, 0.1], [-0.1, 0.27, -0.2, 0.11], [0.02, 0.4, -0.2, 0.1]]) m.body.ball(r, [0x5a8a3a, 0x6a9a40, 0x4f7a34][Math.round(r * 30) % 3], { x, y, z }, 1);        // le chêne sacré
    m.body.box(0.16, 0.05, 0.1, PIERRE, { z: 0.14 }); m.body.box(0.18, 0.012, 0.12, 0xa8a294, { y: 0.05, z: 0.14 }); m.neon.cone(0.016, 0.04, 5, 0xffa040, { y: 0.062, z: 0.14 }); m.emitters.push({ x: 0, y: 0.12, z: 0.14, type: 'smoke', rate: 0.7 });                                     // autel
    for (let k = 0; k < 6 + (v % 3); k++) { const a = k * 1.05 + 0.3; m.body.box(0.03, 0.1 + (k % 3) * 0.03, 0.026, k % 2 ? 0xa8a294 : 0x9a9488, { x: Math.cos(a) * 0.36, z: Math.sin(a) * 0.36, ry: a }); } for (const s of [-1, 1]) { m.body.cyl(0.014, 0.018, 0.18, 6, BRUN, { x: s * 0.12, z: R }); m.body.ball(0.02, 0xe8e2d0, { x: s * 0.12, y: 0.2, z: R }, 0); torche(m, s * 0.24, 0.3, 0.12); }
    m.body.box(0.26, 0.012, 0.014, BRUN, { y: 0.18, z: R }); for (let k = 0; k < 3; k++) m.body.cyl(0.02, 0.02, 0.005, 8, [ROUGE, 0x3a5a8a, OR][k], { x: -0.3 + k * 0.05, y: 0.04, z: -0.4, rx: 1.2 });                                                                                  // portique aux crânes, offrandes
    A(m, 'druide', druide(), trajet([[0, 0.24], [0.14, 0.14], [0, 0.04], [-0.14, 0.14]], 0.01, 0, { loop: true })); A(m, 'serpe', geoDe(g => g.add(new THREE.TorusGeometry(0.012, 0.003, 4, 8, Math.PI), OR)), balance(0.04, 0.24, -0.02, 0.6, 1.6)); A(m, 'fideles', geoDe(g => { for (let k = 0; k < 3; k++) { g.box(0.011, 0.022, 0.008, [0x6a8a4a, 0xa85a4a, 0x6a7a9a][k], { x: (k - 1) * 0.03 }); g.ball(0.007, 0xf0c8a0, { x: (k - 1) * 0.03, y: 0.03 }, 0); } }), (t, o) => o.makeScale(1, 1 - Math.max(0, Math.sin(t * 0.8)) * 0.3, 1).setPosition(0, 0, 0.3));
    A(m, 'corbeaux', oiseaux(0x2a2730, 0.2), { pivot: [0, 0.5, -0.16], speed: 0.8 }); A(m, 'gui', oiseaux(0xe8e2d0, 0.06), { pivot: [0, 0.2, -0.16], speed: 0.3 }); A(m, 'pelerin', gaulois(), trajet([[0, 0.9], [0, 0.56]], 0.014, 0));
    m.height = 0.56; return m;
  },
  oppidum(rng, v) {
    const m = M(), c = 0xb8a888; for (const s of [-1, 1]) { m.body.box(0.56, 0.16, 0.14, c, { x: s * 0.5, z: 0.1 }); for (let k = 0; k < 5; k++) for (let r = 0; r < 3; r++) m.body.box(0.02, 0.02, 0.146, BRUN, { x: s * 0.5 - 0.22 + k * 0.11 + (r % 2) * 0.05, y: 0.02 + r * 0.05, z: 0.1 }); m.body.box(0.56, 0.012, 0.16, 0x8fb63c, { x: s * 0.5, y: 0.16, z: 0.1 }); palissade(m, s * 0.24, 0.17, s * 0.78, 0.17, 0.05); // murus gallicus : pierre et poutres
      m.body.box(0.14, 0.26, 0.16, c, { x: s * 0.16, z: 0.1 }); m.body.box(0.16, 0.012, 0.18, BOIS, { x: s * 0.16, y: 0.26, z: 0.1 }); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) m.body.box(0.01, 0.07, 0.01, BRUN, { x: s * 0.16 + a * 0.07, y: 0.26, z: 0.1 + b * 0.08 }); m.body.cone(0.13, 0.08, 4, CHAUME[1], { x: s * 0.16, y: 0.33, z: 0.1, ry: 0.785 }); torche(m, s * 0.1, 0.24, 0.12); } // tours de la porte
    m.body.box(0.2, 0.012, 0.1, BOIS, { y: 0.2, z: 0.1 }); m.body.box(0.18, 0.012, 0.6, 0xb39a72, { z: 0.1 }); for (const s of [-1, 1]) A(m, 'vantail' + s, geoDe(g => { g.box(0.085, 0.16, 0.012, BRUN, { x: 0.042 * s, y: 0.08 }); g.box(0.085, 0.008, 0.014, FER, { x: 0.042 * s, y: 0.05 }); }), (t, o) => o.makeRotationY(s * (0.2 + Math.max(0, Math.sin(t * 0.3)) * 1.1)).setPosition(-s * 0.09, 0, 0.16)); // la porte s'ouvre
    for (let k = 0; k < 2 + (v % 2); k++) hutte(m, rng, -0.4 + k * 0.4, -0.34, 0.08, k === 0 ? 0.3 : 0); A(m, 'guetteur', gaulois(0x8a3a2a), trajet([[-0.7, 0.1], [-0.3, 0.1]], 0.012, 0.172)); A(m, 'guetteur2', gaulois(0x3a5a8a), trajet([[0.7, 0.1], [0.3, 0.1]], 0.012, 0.172));
    A(m, 'garde', gaulois(0x8a3a2a), trajet([[-0.06, 0.3], [-0.06, 0.4]], 0.006, 0)); A(m, 'chariot', charrette(0xb08a5a), trajet([[0, 0.9], [0, -0.3]], 0.03, 0, { flip: false })); A(m, 'cavalier', cavalier(0x6a8a4a), trajet([[0.02, -0.4], [0.02, 0.9]], 0.05, 0, { flip: false })); A(m, 'carnyx', geoDe(g => { g.box(0.004, 0.07, 0.004, OR, { y: 0.035 }); g.box(0.004, 0.012, 0.02, OR, { y: 0.07, z: 0.008 }); }), balance(-0.16, 0.28, 0.14, 0.2, 1.4));
    A(m, 'corbeaux', oiseaux(0x2a2730, 0.2), { pivot: [0, 0.5, 0.1], speed: 0.8 }); drapeau(m, 0.16, 0.34, 0.1, undefined, 0.1); m.height = 0.5;
    return m;
  },
  tour(rng, v) {
    const m = M(), h = 0.34 + (v % 2) * 0.08; for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { m.body.seg([a * 0.1, 0, b * 0.1], [a * 0.07, h, b * 0.07], 0.01, BRUN); m.body.seg([a * 0.1, 0, b * 0.1], [-a * 0.07 * (b > 0 ? 1 : -1), h * 0.5, b * 0.085], 0.005, BOIS); } for (const y of [h * 0.5, h]) m.body.box(0.16, 0.01, 0.16, BOIS, { y }); // tour de rondins
    for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) m.body.box(a ? 0.01 : 0.17, 0.05, a ? 0.17 : 0.01, 0x9a6a42, { x: a * 0.08, y: h + 0.01, z: b * 0.08 }); m.body.cone(0.15, 0.1, 4, rng.pick(CHAUME), { y: h + 0.1, ry: 0.785 }); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) m.body.box(0.008, 0.1, 0.008, BRUN, { x: a * 0.07, y: h, z: b * 0.07 });
    m.body.seg([0.03, 0, 0.16], [0.03, h, 0.08], 0.005, BOIS); m.body.seg([-0.03, 0, 0.16], [-0.03, h, 0.08], 0.005, BOIS); for (let k = 1; k < 7; k++) m.body.box(0.06, 0.004, 0.004, BOIS, { y: k * h / 7, z: 0.16 - k * 0.08 / 7 });                                                    // échelle
    A(m, 'guetteur', gaulois(0x8a3a2a), (t, o) => o.makeRotationY(t * 0.3).setPosition(Math.sin(t * 0.3) * 0.04, h + 0.01, Math.cos(t * 0.3) * 0.04)); A(m, 'carnyx', geoDe(g => { g.box(0.004, 0.08, 0.004, OR, { y: 0.04 }); g.box(0.004, 0.012, 0.02, OR, { y: 0.08, z: 0.008 }); }), balance(0.05, h + 0.02, 0.05, 0.2, 1.4));
    hutte(m, rng, 0.36, -0.24, 0.08, 0.3); palissade(m, -0.5, 0.36, -0.14, 0.46, 0.07); palissade(m, 0.14, 0.46, 0.5, 0.36, 0.07); feu(m, -0.24, 0.16); for (let k = 0; k < 3; k++) m.body.box(0.003, 0.1, 0.003, BRUN, { x: -0.4 + k * 0.012, z: -0.1, rz: (k - 1) * 0.15 }); grumes(m, 0.3, 0.2, 4, 0.14);
    A(m, 'guerriers', geoDe(g => { for (let k = 0; k < 4; k++) { const x = (k % 2) * 0.026, z = (k >> 1) * 0.028; g.box(0.012, 0.03, 0.009, [0x8a3a2a, 0x3a5a8a, 0x6a8a4a, 0xc8a050][k], { x, z }); g.ball(0.007, 0xf0c8a0, { x, y: 0.037, z }, 0); g.cyl(0.012, 0.012, 0.004, 8, [ROUGE, 0x3a5a8a][k % 2], { x: x - 0.01, y: 0.018, z, rz: Math.PI / 2 }); } }), trajet(tour6(0.5), 0.02, 0, { loop: true }));
    A(m, 'eclaireur', cavalier(0x6a8a4a), trajet([[0.85, 0.2], [0.3, 0.1], [0.1, 0.24]], 0.05, 0)); A(m, 'corbeaux', oiseaux(0x2a2730, 0.18), { pivot: [0, h + 0.3, 0], speed: 0.8 }); drapeau(m, 0, h + 0.2, 0, undefined, 0.1); m.height = h + 0.34;
    return m;
  },
  marcheG(rng, v) { // le marché : étals sous auvents de toile, paniers, bêtes à vendre, chalands qui tournent
    const m = M(); for (let k = 0; k < 5; k++) { const a = k * 1.257 + 0.3; etal(m, Math.cos(a) * 0.42, Math.sin(a) * 0.42, -a + Math.PI / 2, [0x8a3a2a, 0x3a5a8a, 0x6a8a4a, 0xc9a24a, 0x8a3ab0][k]); A(m, 'marchand' + k, gaulois([0xb08050, 0x6a8a4a, 0x8a3a2a][k % 3]), trajet([[Math.cos(a) * 0.52, Math.sin(a) * 0.52], [Math.cos(a + 0.1) * 0.52, Math.sin(a + 0.1) * 0.52]], 0.004, k)); }
    hutte(m, rng, 0, -0.02, 0.1, 0); for (let k = 0; k < 6; k++) { const a = k * 1.05; m.body.cyl(0.016, 0.012, 0.016, 6, 0xc9a85a, { x: Math.cos(a) * 0.2, z: Math.sin(a) * 0.2 }); m.body.ball(0.008, [0xb5552a, 0xe0c070, 0x6a8a4a][k % 3], { x: Math.cos(a) * 0.2, y: 0.018, z: Math.sin(a) * 0.2 }, 0); }
    torche(m, -0.2, 0.64); torche(m, 0.2, 0.64); tonneaux(m, -0.62, 0.3, 3); A(m, 'chalands', geoDe(g => { for (let k = 0; k < 6; k++) { const a = k * 1.05; g.box(0.011, 0.024, 0.008, [0x6a8a4a, 0x8a3a2a, 0x3a5a8a, 0xb08050][k % 4], { x: Math.cos(a) * 0.3, z: Math.sin(a) * 0.3 }); g.ball(0.007, 0xf0c8a0, { x: Math.cos(a) * 0.3, y: 0.031, z: Math.sin(a) * 0.3 }, 0); } }), (t, o) => o.makeRotationY(t * 0.12).setPosition(0, 0.012 + Math.abs(Math.sin(t * 5)) * 0.002, 0));
    A(m, 'cochon', bete(0xd8a8a0, 0xd8a8a0, 0.7), trajet([[0.6, 0.3], [0.66, 0.4], [0.56, 0.44]], 0.01, 0, { loop: true })); A(m, 'chariot', charrette(0xc9a85a), trajet(tour6(0.8), 0.03, 0, { loop: true })); A(m, 'porteuse', gauloise(), trajet([[-0.6, -0.3], [-0.2, -0.3], [0.2, -0.36]], 0.02, 0));
    return m;
  },
  taverne(rng, v) {
    const m = M(); maisonG(m, rng, -0.1, -0.22, 0.05, 0.46, 0.22, { h: 0.08, porteX: 0.08 }); m.emitters.push({ x: -0.1, y: 0.26, z: -0.22, type: 'smoke', rate: 0.6 }); for (let k = 0; k < 6; k++) m.body.cyl(0.026, 0.026, 0.06, 8, BOIS, { x: -0.44 + (k % 3) * 0.06, y: 0.026 + (k > 2 ? 0.052 : 0), z: 0.0, rz: Math.PI / 2 });
    m.body.cyl(0.05, 0.04, 0.05, 8, 0x4a4654, { x: 0.3, y: 0.02, z: -0.04 }); feu(m, 0.3, -0.04, 0.5); m.emitters.push({ x: 0.3, y: 0.1, z: -0.04, type: 'steam', rate: 0.8 }); for (const s of [-1, 1]) m.body.box(0.006, 0.09, 0.006, BOIS, { x: 0.3 + s * 0.07, z: -0.04 }); m.body.box(0.15, 0.006, 0.006, BOIS, { x: 0.3, y: 0.09, z: -0.04 }); // chaudron de cervoise
    for (const [x, z] of [[-0.2, 0.24], [0.1, 0.32], [0.36, 0.26]]) { m.body.box(0.12, 0.008, 0.05, BOIS, { x, y: 0.03, z }); for (const s of [-1, 1]) { m.body.box(0.006, 0.03, 0.04, BOIS, { x: x + s * 0.05, z }); m.body.cyl(0.014, 0.016, 0.03, 6, 0x9a6a42, { x: x + s * 0.03, z: z + 0.05 }); } m.body.cyl(0.006, 0.005, 0.012, 6, 0xd8d2c8, { x: x + 0.02, y: 0.038, z }); } // tables, billots
    torche(m, -0.3, 0.1); torche(m, 0.2, 0.1); tonneaux(m, 0.5, 0.04, 3); arbre(m, -0.6, 0.44, 1.1); m.body.box(0.004, 0.12, 0.004, BOIS, { x: 0.02, z: -0.06 }); A(m, 'enseigne', geoDe(g => { g.cyl(0.014, 0.012, 0.03, 6, BOIS, { y: -0.04 }); }), balance(0.02, 0.12, -0.04, 0.3, 2.5, 'z'));
    A(m, 'brasseur', gaulois(0xb08050), trajet([[0.24, 0.02], [0.36, 0.02]], 0.006, 0)); A(m, 'louche', outil(BOIS), frappe(0.3, 0.07, 0.0, 1.6)); A(m, 'serveuse', gauloise(), trajet([[0.0, -0.08], [-0.2, 0.18], [0.1, 0.26], [0.36, 0.2]], 0.025, 0)); A(m, 'buveurs', geoDe(g => { for (let k = 0; k < 3; k++) { g.box(0.011, 0.022, 0.008, [0x6a8a4a, 0x8a3a2a, 0x3a5a8a][k], { x: (k - 1) * 0.03 }); g.ball(0.007, 0xf0c8a0, { x: (k - 1) * 0.03, y: 0.03 }, 0); } }), (t, o) => o.makeRotationZ(Math.sin(t * 2) * 0.05).setPosition(0.1, 0.012, 0.38));
    A(m, 'barde', gaulois(0x3a5a8a), trajet([[-0.2, 0.32], [-0.19, 0.33]], 0.002, 0)); A(m, 'chien', bete(0x8a5a3a, 0x8a5a3a, 0.7), trajet([[-0.3, 0.4], [0.2, 0.44], [0.4, 0.36]], 0.05, 0, { loop: true })); A(m, 'chariot', charrette(BOIS), trajet(tour6(0.8), 0.03, 0, { loop: true }));
    return m;
  },
  pecheurs(rng, v) {
    const m = M(); m.body.box(0.1, 0.012, 0.5, BOIS, { x: 0.1, y: 0.012, z: 0.72 }); for (let k = 0; k < 4; k++) for (const s of [-1, 1]) m.body.cyl(0.008, 0.008, 0.16, 5, BRUN, { x: 0.1 + s * 0.05, y: -0.12, z: 0.56 + k * 0.13 });
    hutte(m, rng, -0.3, -0.26, 0.09, 0.4); hutte(m, rng, 0.3, -0.3, 0.08); if (v % 2) maisonG(m, rng, 0.0, -0.44, 0, 0.22, 0.12, {}); for (let k = 0; k < 3; k++) m.body.box(0.006, 0.1, 0.006, BOIS, { x: -0.4 + k * 0.16, z: 0.24 }); m.body.box(0.34, 0.004, 0.004, BOIS, { x: -0.24, y: 0.1, z: 0.24 });
    A(m, 'filet', geoDe(g => { g.box(0.3, 0.07, 0.003, 0x8a8a6a, { y: -0.035 }); }), balance(-0.24, 0.1, 0.24, 0.15, 1.8)); m.body.box(0.2, 0.004, 0.004, BOIS, { x: 0.4, y: 0.07, z: 0.1 }); for (const x of [0.3, 0.5]) m.body.box(0.005, 0.07, 0.005, BOIS, { x, z: 0.1 }); for (let k = 0; k < 6; k++) m.body.box(0.008, 0.03, 0.003, 0xb8bcc6, { x: 0.32 + k * 0.032, y: 0.04, z: 0.1 });
    feu(m, 0.0, 0.0, 0.4); for (let k = 0; k < 3; k++) m.body.cyl(0.02, 0.016, 0.03, 8, 0xb08a5a, { x: -0.06 + k * 0.05, z: 0.42 }); m.body.box(0.04, 0.016, 0.12, 0x8a5a3a, { x: -0.5, y: 0.01, z: 0.5, ry: 0.5, rz: 0.4 });
    A(m, 'pirogue', geoDe(g => { g.box(0.03, 0.014, 0.12, 0x7a5236); g.box(0.011, 0.03, 0.008, 0x6a8a4a, { y: 0.01 }); g.ball(0.007, 0xf0c8a0, { y: 0.046 }, 0); g.box(0.004, 0.004, 0.08, BOIS, { x: 0.02, y: 0.03, rx: 0.5 }); }), (t, o) => { const a = t * 0.25; return o.makeRotationY(-a + Math.PI).setPosition(0.1 + Math.cos(a) * 0.5, -0.11, 1.5 + Math.sin(a) * 0.3); });
    A(m, 'barque', geoDe(g => { g.box(0.03, 0.014, 0.1, 0x8a5a3a); }), tangue(0.2, -0.11, 0.84, 0.1)); A(m, 'pecheur', gaulois(0x3a5a8a), trajet([[0.1, 0.5], [0.1, 0.92]], 0.016, 0.024)); A(m, 'pecheuse', gauloise(0x5a7a9a), trajet([[-0.3, -0.14], [-0.1, 0.3], [0.3, 0.2]], 0.016, 0)); A(m, 'mouettes', oiseaux(BLANC, 0.2), { pivot: [0.1, 0.3, 0.8], speed: -0.8 });
    A(m, 'chat', bete(0xd8a050, 0xd8a050, 0.5), trajet([[0.3, 0.16], [0.5, 0.16]], 0.02, 0)); A(m, 'enfant', enfant(0xc8a050), trajet(tour6(0.2), 0.05, 0, { loop: true }));
    return m;
  },
};

export const ROME = {
  domus(rng, v) {
    const m = M(); [[-0.3, -0.24, 0.1], [0.3, -0.2, -0.2], [0.0, 0.3, 0.05], [-0.4, 0.3, 1.2]].slice(0, 3 + (v % 2)).forEach(([x, z, ry], i) => {
      const F = cadre(m, x, z, ry), mur = rng.pick(MURS), toit = rng.pick(TUILE), w = 0.3, d = 0.26; for (const [lx, lz, bw, bd] of [[0, -d / 2 + 0.035, w, 0.07], [0, d / 2 - 0.035, w, 0.07], [-w / 2 + 0.035, 0, 0.07, d - 0.14], [w / 2 - 0.035, 0, 0.07, d - 0.14]]) { F.b(bw, 0.09, bd, mur, lx, lz); bw > bd ? F.toit(bw + 0.02, bd + 0.02, 0.03, toit, lx, lz, 0.09) : F.toit(bw + 0.02, bd + 0.02, 0.03, toit, lx, lz, 0.09, true); } // quatre ailes autour de l'atrium
      F.b(w + 0.006, 0.012, d + 0.006, 0xd8a070, 0, 0, 0).b(w - 0.14, 0.004, d - 0.14, i % 2 ? EAU : 0x8fb63c, 0, 0, 0.004).b(0.03, 0.06, 0.008, BRUN, 0, d / 2 + 0.003).w(0.02, 0.02, 0.006, w * 0.3, d / 2 + 0.003, 0.05).w(0.02, 0.02, 0.006, -w * 0.3, d / 2 + 0.003, 0.05); if (i === 0) for (const s of [-1, 1]) F.cyl(0.008, 0.009, 0.06, 6, BLANC, s * 0.04, d / 2 + 0.03).b(0.1, 0.008, 0.03, toit, 0, d / 2 + 0.03, 0.06); });
    cypres(m, 0.62, 0.3); cypres(m, -0.02, -0.56, 1.1); cypres(m, 0.56, 0.44, 0.8); amphores(m, 0.3, 0.1); m.body.cyl(0.03, 0.035, 0.03, 8, PIERRE, { x: 0.3, z: 0.4 }); torche(m, 0.14, 0.08); torche(m, -0.14, -0.02);
    A(m, 'patricien', romain(), trajet(tour6(0.74), 0.022, 0, { loop: true })); A(m, 'matrone', romain(0xd8a8c8), trajet(tour6(0.68, -1), 0.018, 0, { loop: true })); A(m, 'esclave', perso(0xb08050, 0x4a3a2a, 0xb08050), trajet([[0.3, 0.14], [0.0, 0.06], [-0.3, -0.06]], 0.02, 0)); A(m, 'litiere', geoDe(g => { g.box(0.03, 0.03, 0.06, ROUGE, { y: 0.03 }); g.box(0.034, 0.004, 0.064, OR, { y: 0.06 }); g.box(0.004, 0.004, 0.12, BOIS, { x: 0.016, y: 0.03 }); g.box(0.004, 0.004, 0.12, BOIS, { x: -0.016, y: 0.03 }); for (const z of [-0.055, 0.055]) { g.box(0.03, 0.03, 0.008, 0xb08050, { z }); } }), trajet(tour6(0.8), 0.03, 0, { loop: true }));
    A(m, 'enfant', enfant(BLANC), trajet(tour6(0.2), 0.05, 0, { loop: true })); A(m, 'colombes', oiseaux(BLANC, 0.14), { pivot: [0, 0.3, 0], speed: 0.9 });
    return m;
  },
  insula(rng, v) {
    const m = M(); [[-0.26, -0.14], [0.26, 0.08], [-0.02, 0.4]].forEach(([x, z], i) => { const F = cadre(m, x, z, rng.int(0, 2) * Math.PI / 3), w = 0.28, d = 0.22, h = 0.26 + rng() * 0.1 + (v % 2) * 0.04, mur = rng.pick(MURS);
      domusR(F, rng, w, d, h, { mur, etages: 4, porte: false, y: 0 }); F.b(w + 0.006, 0.07, d + 0.006, BRIQUE[0], 0, 0, 0); arcades(F, 4, w * 0.92, 0.04, 0, d / 2 + 0.004, 0.004); F.b(w * 0.9, 0.006, 0.04, rng.pick(TUILE), 0, d / 2 + 0.02, 0.07, { rx: 0.3 });                              // boutiques sous arcades, auvent
      for (let e = 1; e < 3; e++) { F.b(w * 0.5, 0.005, 0.02, BOIS, (i % 2 ? 1 : -1) * w * 0.2, d / 2 + 0.01, 0.07 + e * (h - 0.07) / 3.4); F.b(w * 0.5, 0.016, 0.003, BOIS, (i % 2 ? 1 : -1) * w * 0.2, d / 2 + 0.02, 0.07 + e * (h - 0.07) / 3.4); } });                                              // balcons de bois
    m.body.cyl(0.05, 0.055, 0.03, 8, PIERRE, { x: 0.02, z: 0.1 }); m.body.cyl(0.04, 0.04, 0.004, 8, EAU, { x: 0.02, y: 0.028, z: 0.1 }); amphores(m, 0.5, -0.36); amphores(m, -0.56, 0.3, 3); caisses(m, 0.56, 0.34, 2); torche(m, -0.56, -0.3); torche(m, 0.5, -0.14); etal(m, -0.5, -0.5, 0.6, ROUGE);
    A(m, 'plebeien', perso(0xb08050, 0x4a3a2a, 0xb08050), trajet(tour6(0.76), 0.03, 0, { loop: true })); A(m, 'plebeienne', dame(0xc8a050), trajet(tour6(0.72, -1), 0.025, 0, { loop: true })); A(m, 'porteur', geoDe(g => { g.box(0.011, 0.03, 0.008, 0xb08050); g.ball(0.007, 0xf0c8a0, { y: 0.037 }, 0); g.cone(0.012, 0.035, 6, 0xc98a5a, { y: 0.075, rx: Math.PI }); }), trajet([[0.02, 0.16], [0.4, 0.3], [0.6, 0.1]], 0.02, 0));
    A(m, 'linge', linge(), balance(-0.02, 0.2, 0.14, 0.2, 2)); A(m, 'chariot', charrette(0xc98a5a), trajet(tour6(0.82), 0.035, 0, { loop: true })); A(m, 'enfants', geoDe(g => { for (let k = 0; k < 3; k++) { g.box(0.008, 0.016, 0.006, [BLANC, ROUGE, 0xc8a050][k], { x: k * 0.02 }); g.ball(0.0055, 0xf0c8a0, { x: k * 0.02, y: 0.022 }, 0); } }), trajet(tour6(0.16), 0.06, 0, { loop: true })); A(m, 'pigeons', oiseaux(0x8a8f99, 0.16), { pivot: [0, 0.5, 0.1], speed: 0.8 });
    return m;
  },
  temple(rng, v) {
    const m = M(), F = cadre(m, 0, -0.1), w = 0.36, d = 0.56, n = 6 + (v % 2) * 2; pave(m, 0.9, 0.5, 0, 0.42, 0, 0xd8cdb4); for (let k = 0; k < 3; k++) F.b(w + 0.1 - k * 0.02, 0.02, d + 0.16 - k * 0.04, PIERRE, 0, 0.03 - k * 0.0, k * 0.02); F.b(w + 0.04, 0.03, d + 0.04, 0xe8e2d0, 0, 0, 0.06);       // podium à degrés
    F.b(w * 0.7, 0.2, d * 0.6, BLANC, 0, -0.06, 0.09); for (let k = 0; k < n; k++) for (const s of [-1, 1]) F.cyl(0.013, 0.015, 0.2, 8, BLANC, s * w / 2, -d / 2 + (k + 0.5) * d / n, 0.09); for (let k = 0; k < 4; k++) { F.cyl(0.013, 0.015, 0.2, 8, BLANC, -w / 2 + (k + 0.5) * w / 4, d / 2, 0.09); }
    F.b(w + 0.06, 0.03, d + 0.06, BLANC, 0, 0, 0.29).toit(w + 0.08, d + 0.08, 0.09, TUILE[0], 0, 0, 0.32, true).b(w * 0.5, 0.04, 0.006, [ROUGE, 0x3a5a8a, OR][v % 3], 0, d / 2 + 0.035, 0.335).b(0.05, 0.1, 0.008, 0x7a5a2a, 0, d * 0.24 + 0.003, 0.09).ball(0.014, OR, 0, d / 2 + 0.04, 0.41);          // entablement, fronton peint, acrotère
    m.body.box(0.1, 0.05, 0.07, BLANC, { z: 0.42 }); m.neon.cone(0.014, 0.036, 5, 0xffa040, { y: 0.05, z: 0.42 }); m.emitters.push({ x: 0, y: 0.1, z: 0.42, type: 'smoke', rate: 0.6 }); for (const s of [-1, 1]) { m.body.box(0.04, 0.06, 0.04, PIERRE, { x: s * 0.26, z: 0.34 }); m.body.box(0.016, 0.06, 0.014, OR, { x: s * 0.26, y: 0.06, z: 0.34 }); m.body.ball(0.01, OR, { x: s * 0.26, y: 0.13, z: 0.34 }, 0); torche(m, s * 0.14, 0.3, 0.12); cypres(m, s * 0.56, -0.2, 1.2); cypres(m, s * 0.6, 0.1); } // autel, statues
    A(m, 'pretre', romain(), trajet([[0, 0.34], [0.08, 0.42], [0, 0.5], [-0.08, 0.42]], 0.01, 0, { loop: true })); A(m, 'vestales', geoDe(g => { for (let k = 0; k < 3; k++) { g.cone(0.011, 0.03, 6, BLANC, { x: (k - 1) * 0.03 }); g.ball(0.007, 0xf0c8a0, { x: (k - 1) * 0.03, y: 0.037 }, 0); } }), trajet([[0, 0.8], [0, 0.56]], 0.012, 0));
    A(m, 'fidele', perso(0xb08050, 0x4a3a2a, 0xb08050), trajet([[0.4, 0.6], [0.14, 0.46]], 0.014, 0)); A(m, 'boeuf', bete(BLANC, BLANC, 1.3), trajet([[-0.5, 0.6], [-0.14, 0.46]], 0.008, 0)); A(m, 'colombes', oiseaux(BLANC, 0.2), { pivot: [0, 0.5, -0.1], speed: 0.8 }); m.height = 0.5;
    return m;
  },
  forum(rng, v) {
    const m = M(), n = (v % 5) + 1; m.body.box(1.0, 0.008, 0.9, 0xd8cdb4, {}); const F = cadre(m, 0, -0.36); domusR(F, rng, 0.56 + n * 0.03, 0.2, 0.16 + n * 0.012, { mur: BLANC, porte: false, etages: 2 }); colonnade(F, 6 + (n > 3 ? 2 : 0), 0.5 + n * 0.03, 0.12, 0, 0.13); F.b(0.06, 0.09, 0.008, BRUN, 0, 0.103); // basilique
    for (const s of [-1, 1]) { const P = cadre(m, s * 0.44, 0.06, Math.PI / 2); for (let k = 0; k < 7; k++) P.cyl(0.009, 0.011, 0.09, 6, BLANC, -0.3 + k * 0.1, -s * 0.05); P.b(0.66, 0.012, 0.12, BLANC, 0, 0, 0.09).toit(0.68, 0.14, 0.03, TUILE[0], 0, 0, 0.102).b(0.66, 0.09, 0.012, MURS[0], 0, s * 0.055); } // portiques
    m.body.box(0.2, 0.05, 0.1, PIERRE, { z: 0.36 }); for (let k = 0; k < 3; k++) m.body.box(0.02, 0.012, 0.03, 0x8a6a3a, { x: -0.06 + k * 0.06, y: 0.02, z: 0.415 }); m.body.box(0.05, 0.06, 0.05, BLANC, { z: 0.0 }); m.body.box(0.02, 0.07, 0.016, OR, { y: 0.06, z: 0.0 }); m.body.ball(0.012, OR, { y: 0.14, z: 0.0 }, 0);                              // rostres, statue dorée
    if (n >= 2) { m.body.cyl(0.012, 0.014, 0.2, 8, BLANC, { x: -0.2, z: 0.2 }); m.body.ball(0.014, OR, { x: -0.2, y: 0.21, z: 0.2 }, 0); } if (n >= 3) { m.body.box(0.14, 0.13, 0.05, BLANC, { x: 0.0, z: 0.46 }); m.body.box(0.05, 0.09, 0.052, NOIR, { z: 0.46 }); m.body.box(0.16, 0.02, 0.06, BLANC, { y: 0.13, z: 0.46 }); }                              // colonne, arc
    if (n >= 4) { m.body.cyl(0.06, 0.066, 0.02, 10, PIERRE, { x: 0.2, z: 0.2 }); m.body.cyl(0.05, 0.05, 0.004, 10, EAU, { x: 0.2, y: 0.019, z: 0.2 }); A(m, 'jet', jet(0.05, 0.008), pulse(0.2, 0.02, 0.2, 4, 0.3)); } if (n >= 5) for (const s of [-1, 1]) { m.body.box(0.03, 0.05, 0.03, PIERRE, { x: s * 0.26, z: -0.16 }); m.body.box(0.014, 0.05, 0.012, 0x7a6a4a, { x: s * 0.26, y: 0.05, z: -0.16 }); }
    A(m, 'orateur', romain(), (t, o) => o.makeRotationY(Math.sin(t * 0.8) * 0.5).setPosition(0, 0.05, 0.36)); A(m, 'foule', geoDe(g => { for (let k = 0; k < 7; k++) { const x = ((k * 37) % 11 - 5) * 0.022, z = ((k * 17) % 5) * 0.026; g.cone(0.011, 0.03, 6, [BLANC, 0xd8c9a0, 0xb08050, BLANC, 0xc8a050][k % 5], { x, z }); g.ball(0.007, 0xf0c8a0, { x, y: 0.037, z }, 0); } }), (t, o) => o.makeTranslation(Math.sin(t * 0.4) * 0.01, 0.008, 0.52));
    A(m, 'senateur', romain(), trajet([[0, -0.22], [0.1, 0.1], [0.3, 0.2]], 0.014, 0.008)); A(m, 'senateur2', romain(), trajet([[-0.3, 0.2], [-0.1, 0.0], [0, -0.22]], 0.012, 0.008)); A(m, 'licteurs', centurie(4), trajet([[-0.3, -0.1], [0.3, -0.1]], 0.014, 0.008)); A(m, 'marchand', charrette(0xc98a5a), trajet(tour6(0.84), 0.03, 0, { loop: true }));
    A(m, 'colombes', oiseaux(BLANC, 0.24), { pivot: [0, 0.34, 0.1], speed: 0.7 }); for (const s of [-1, 1]) { torche(m, s * 0.14, 0.3, 0.12); drapeau(m, s * 0.3, 0.2, -0.3, undefined, 0.06); } etal(m, 0.3, 0.5, -0.3, ROUGE);
    return m;
  },
  thermes(rng, v) {
    const m = M(), mur = rng.pick(MURS), F = cadre(m, 0, -0.2); F.b(0.7, 0.16, 0.3, mur).b(0.71, 0.014, 0.31, BRIQUE[0]); for (let k = 0; k < 3; k++) { m.body.add(new THREE.CylinderGeometry(0.1, 0.1, 0.3, 10, 1, false, 0, Math.PI).rotateZ(Math.PI / 2).rotateY(Math.PI / 2), TUILE[k % 3], { x: -0.22 + k * 0.22, y: 0.16, z: -0.2 }); F.w(0.08, 0.05, 0.006, -0.22 + k * 0.22, 0.152, 0.18, 0x9ad0f0); } // trois salles voûtées
    m.body.cyl(0.11, 0.11, 0.14, 12, mur, { x: 0.42, z: -0.16 }); m.body.add(new THREE.SphereGeometry(0.115, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), TUILE[1], { x: 0.42, y: 0.14, z: -0.16 }); m.emitters.push({ x: 0.42, y: 0.28, z: -0.16, type: 'steam', rate: 1.6 }); m.emitters.push({ x: -0.4, y: 0.14, z: -0.34, type: 'smoke', rate: 0.8 }); // laconicum, hypocauste
    m.body.box(0.5, 0.012, 0.32, 0xd8cdb4, { z: 0.24 }); m.body.box(0.3, 0.004, 0.16, EAU, { y: 0.012, z: 0.24 }); for (let k = 0; k < 6; k++) for (const s of [-1, 1]) m.body.cyl(0.008, 0.01, 0.08, 6, BLANC, { x: -0.25 + k * 0.1, z: 0.24 + s * 0.17 }); for (const s of [-1, 1]) m.body.box(0.54, 0.008, 0.03, TUILE[0], { y: 0.08, z: 0.24 + s * 0.17 }); // palestre, piscine, péristyle
    grumes(m, -0.5, -0.36, 5, 0.16); amphores(m, 0.5, 0.14); cypres(m, -0.6, 0.3, 1.1); cypres(m, 0.62, 0.44); torche(m, 0.3, 0.46); F.b(0.05, 0.08, 0.008, BRUN, 0, 0.153);
    A(m, 'nageur', geoDe(g => { g.box(0.01, 0.006, 0.026, 0xf0c8a0); g.ball(0.007, 0xf0c8a0, { z: 0.018 }, 0); }), trajet([[-0.12, 0.24], [0.12, 0.24]], 0.02, 0.012)); A(m, 'lutteurs', geoDe(g => { for (const s of [-1, 1]) { g.box(0.011, 0.03, 0.008, 0xf0c8a0, { x: s * 0.012, rz: -s * 0.3 }); g.ball(0.007, 0xf0c8a0, { x: s * 0.004, y: 0.036 }, 0); } }), (t, o) => o.makeRotationY(t * 0.8).setPosition(-0.36, 0, 0.3));
    A(m, 'baigneur', romain(), trajet([[0, -0.04], [0.2, 0.1], [0.2, 0.36]], 0.014, 0.012)); A(m, 'baigneuse', romain(0xd8a8c8), trajet([[-0.2, 0.36], [-0.2, 0.1], [0, -0.04]], 0.012, 0.012)); A(m, 'chauffeur', perso(0xb08050, 0x4a3a2a, 0xb08050), trajet([[-0.5, -0.26], [-0.4, -0.3]], 0.008, 0)); A(m, 'vapeur', geoDe(g => g.ball(0.03, BLANC, {}, 0)), (t, o) => o.makeScale(1, 1, 1).setPosition(0, 0.012 + ((t * 0.2) % 1) * 0.1, 0.24).scale(new THREE.Vector3(0.3, 0.3, 0.3)));
    m.height = 0.34; return m;
  },
  amphi(rng, v) {
    const m = M(), c = rng.pick(MURS), n = 3 + (v % 2), E = { sx: 1.15, sz: 0.9 }; gradins(m, 0.38, 0.62, n, 0.07, c, { t: E });
    for (let e = 0; e < n; e++) for (let a = 0; a < 24; a++) { const t = a * Math.PI / 12; m.body.box(0.05, 0.045, 0.012, NOIR, { x: Math.cos(t) * 0.622 * 1.15, y: e * 0.07 + 0.008, z: Math.sin(t) * 0.622 * 0.9, ry: -Math.atan2(Math.sin(t) * 1.15, Math.cos(t) * 0.9) + Math.PI / 2 }); }   // arcades de la façade
    m.body.cyl(0.36, 0.36, 0.012, 24, 0xe2c88a, { sx: 1.15, sz: 0.9 }); for (let a = 0; a < 40; a++) { const t = a * 0.157, k = a % 3, r = 0.42 + k * 0.08; m.body.box(0.02, 0.018, 0.012, [BLANC, 0xc8a050, ROUGE, 0xb08050, 0x3a5a8a][a % 5], { x: Math.cos(t) * r * 1.15, y: (k + 1) * 0.07, z: Math.sin(t) * r * 0.9 }); }                  // arène, spectateurs
    for (let a = 0; a < 8; a++) { const t = a * Math.PI / 4; m.body.box(0.006, 0.1, 0.006, BOIS, { x: Math.cos(t) * 0.66, y: 0.2, z: Math.sin(t) * 0.52 }); } m.body.box(0.1, 0.05, 0.06, ROUGE, { y: 0.07, z: -0.44 }); m.body.box(0.12, 0.006, 0.08, OR, { y: 0.12, z: -0.44 });                                                                   // mâts du velarium, loge
    A(m, 'gladiateurs', geoDe(g => { for (const s of [-1, 1]) { g.box(0.012, 0.03, 0.009, s > 0 ? 0xb08050 : 0x8a6a4a, { x: s * 0.03 }); g.ball(0.007, 0xf0c8a0, { x: s * 0.03, y: 0.037 }, 0); g.box(0.014, 0.008, 0.012, 0xb8bcc6, { x: s * 0.03, y: 0.04 }); g.box(0.022, 0.002, 0.002, 0xb8bcc6, { x: s * 0.014, y: 0.026 }); g.cyl(0.01, 0.01, 0.003, 8, s > 0 ? ROUGE : OR, { x: s * 0.04, y: 0.018, rz: Math.PI / 2 }); } }), (t, o) => o.makeRotationY(t * 0.5).setPosition(Math.sin(t * 0.3) * 0.12, 0.012, Math.cos(t * 0.4) * 0.08));
    A(m, 'char', geoDe(g => { for (const s of [-1, 1]) g.box(0.014, 0.02, 0.045, s > 0 ? BLANC : 0x5b3a1e, { x: s * 0.012, y: 0.014, z: 0.06 }); g.box(0.03, 0.02, 0.026, ROUGE, { y: 0.012 }); g.box(0.011, 0.026, 0.008, BLANC, { y: 0.03 }); for (const s of [-1, 1]) g.cyl(0.012, 0.012, 0.003, 8, OR, { x: s * 0.018, y: 0.012, rz: Math.PI / 2 }); }), (t, o) => { const a = t * 0.9; return o.makeRotationY(-a).setPosition(Math.cos(a) * 0.3, 0.012, Math.sin(a) * 0.22); });
    A(m, 'lion', bete(0xd8a050, 0xb07a30, 1), trajet([[-0.2, 0.1], [0.1, 0.14], [0.0, -0.1]], 0.03, 0.012, { loop: true })); A(m, 'ola', geoDe(g => { for (let a = 0; a < 10; a++) g.box(0.016, 0.02, 0.01, BLANC, { x: Math.cos(a * 0.2) * 0.5 * 1.15, z: Math.sin(a * 0.2) * 0.5 * 0.9 }); }), (t, o) => o.makeRotationY(t * 0.6).setPosition(0, 0.15 + Math.abs(Math.sin(t * 2)) * 0.01, 0));
    A(m, 'vendeur', perso(0xb08050, 0x4a3a2a, 0xb08050), trajet(tour6(0.8), 0.03, 0, { loop: true })); A(m, 'colombes', oiseaux(BLANC, 0.3), { pivot: [0, 0.4, 0], speed: 0.7 }); drapeau(m, 0, 0.13, -0.44, undefined, 0.08); m.height = 0.4;
    return m;
  },
  aqueduc(rng, v) {
    const m = M(), c = rng.pick([0xe8dcc0, 0xd8cdb4]), h = 0.3 + (v % 2) * 0.06; for (let k = 0; k < 7; k++) { const x = -0.78 + k * 0.26; m.body.box(0.07, h, 0.1, c, { x, z: -0.2 }); if (k < 6) { m.body.box(0.2, 0.05, 0.1, c, { x: x + 0.13, y: h - 0.05, z: -0.2 }); m.body.cyl(0.095, 0.095, 0.1, 10, c, { x: x + 0.13, y: h - 0.1, z: -0.2, rx: Math.PI / 2, sy: 1 }); m.body.box(0.19, h - 0.1, 0.104, 0x1e1a22, { x: x + 0.13, z: -0.2 }); } } // arches (le creux sombre dessine l'arc)
    m.body.box(1.7, 0.03, 0.12, c, { y: h, z: -0.2 }); m.body.box(1.7, 0.006, 0.06, EAU, { y: h + 0.03, z: -0.2 }); for (const s of [-1, 1]) m.body.box(1.7, 0.02, 0.02, c, { y: h + 0.03, z: -0.2 + s * 0.05 });                                                                         // le canal
    m.body.cyl(0.1, 0.11, 0.12, 10, c, { x: 0.3, z: 0.14 }); m.body.cone(0.12, 0.06, 10, TUILE[0], { x: 0.3, y: 0.12, z: 0.14 }); m.body.box(0.04, 0.012, 0.3, c, { x: 0.3, y: h * 0.6, z: -0.04, rx: 0.7 }); m.body.cyl(0.08, 0.09, 0.03, 10, PIERRE, { x: 0.3, z: 0.4 }); m.body.cyl(0.07, 0.07, 0.004, 10, EAU, { x: 0.3, y: 0.028, z: 0.4 }); // château d'eau, fontaine publique
    A(m, 'filet', jet(0.04, 0.006), pulse(0.3, 0.03, 0.4, 5, 0.3)); A(m, 'courant', geoDe(g => { for (let k = 0; k < 6; k++) g.box(0.03, 0.002, 0.012, BLANC, { x: k * 0.28 - 0.7 }); }), (t, o) => o.makeTranslation(((t * 0.1) % 0.28), h + 0.035, -0.2));
    A(m, 'porteuse', dame(0xc8a050), trajet([[0.36, 0.44], [0.6, 0.5], [0.8, 0.3]], 0.018, 0)); A(m, 'porteuse2', dame(0xb08050), trajet([[0.0, 0.6], [0.24, 0.44]], 0.016, 0)); A(m, 'macon', perso(0xb08050, 0x4a3a2a, 0xb08050), trajet([[-0.6, -0.06], [-0.2, -0.06]], 0.012, 0)); A(m, 'burin', outil(), frappe(-0.5, 0.03, -0.12, 4));
    m.body.box(0.1, 0.06, 0.08, c, { x: -0.5, z: -0.02 }); A(m, 'chariot', charrette(c), trajet([[-0.85, 0.3], [-0.5, 0.1]], 0.02, 0, { flip: false })); A(m, 'hirondelles', oiseaux(0x2a2730, 0.2), { pivot: [0, h + 0.1, -0.2], speed: 1.2 }); cypres(m, -0.3, 0.4, 1.1); cypres(m, 0.6, 0.1); amphores(m, 0.46, 0.3, 3);
    m.height = h + 0.1; return m;
  },
  villa(rng, v) {
    const m = M(), mur = rng.pick(MURS), toit = rng.pick(TUILE); for (let z = 0.12; z <= 0.66; z += 0.11) { const half = 0.78 - Math.abs(z) * 0.577; m.body.box(half * 2, 0.008, 0.05, 0x8a6a4a, { z }); for (let x = -half + 0.04; x < half; x += 0.07) { m.body.box(0.004, 0.04, 0.004, BOIS, { x, z }); m.body.ball(0.02, [0x5f9e3a, 0x6fae3e][Math.abs(Math.round(x * 40)) % 2], { x, y: 0.04, z, sy: 0.8 }, 0); } } // vignes
    domusR(cadre(m, 0, -0.44), rng, 0.6, 0.16, 0.12, { mur, toit, porte: false }); for (const s of [-1, 1]) domusR(cadre(m, s * 0.3, -0.22, Math.PI / 2), rng, 0.3, 0.14, 0.1, { mur, toit, porte: false, etages: 1 }); const F = cadre(m, 0, -0.34); for (let k = 0; k < 6; k++) F.cyl(0.008, 0.01, 0.08, 6, BLANC, -0.2 + k * 0.08, 0.0); F.b(0.46, 0.008, 0.06, toit, 0, -0.02, 0.08, { rx: 0.2 }); // corps de logis, ailes, portique
    m.body.box(0.34, 0.006, 0.2, 0xd8cdb4, { z: -0.2 }); m.body.cyl(0.04, 0.045, 0.02, 8, PIERRE, { z: -0.2 }); m.body.cyl(0.032, 0.032, 0.004, 8, EAU, { y: 0.019, z: -0.2 }); for (const [x, z] of [[0.56, -0.2], [0.62, -0.04], [-0.58, -0.1]]) { m.body.cyl(0.008, 0.01, 0.05, 5, 0x7a5236, { x, z }); m.body.ball(0.05, 0x8a9a6a, { x, y: 0.08, z }, 1); } // cour, oliviers
    m.body.cyl(0.05, 0.05, 0.04, 10, PIERRE, { x: -0.5, z: -0.4 }); A(m, 'pressoir', geoDe(g => { g.box(0.14, 0.008, 0.008, BOIS); g.cyl(0.03, 0.03, 0.02, 8, PIERRE, { x: 0.04, y: -0.014, rz: Math.PI / 2 }); }), { pivot: [-0.5, 0.06, -0.4], speed: 0.9 }); amphores(m, 0.5, -0.42, 4); amphores(m, -0.36, -0.06, 3);
    A(m, 'vendangeur', perso(0xb08050, 0x4a3a2a, 0xb08050), trajet([[-0.5, 0.24], [0.5, 0.24]], 0.01, 0.008)); A(m, 'vendangeuse', dame(0xc8a050), trajet([[0.4, 0.46], [-0.4, 0.46]], 0.009, 0.008)); A(m, 'maitre', romain(), trajet([[0, -0.3], [0.1, -0.14], [-0.1, -0.14]], 0.01, 0.006, { loop: true }));
    A(m, 'chariot', charrette(0x6a3a8a), trajet([[0.0, 0.06], [0.6, 0.04], [0.85, -0.2]], 0.025, 0, { flip: false })); A(m, 'chevres', troupeau(BLANC, 0x8a6a4a, 3, 0.8), trajet([[-0.6, 0.0], [-0.5, 0.06], [-0.56, -0.04]], 0.006, 0, { loop: true })); A(m, 'jet', jet(0.03, 0.005), pulse(0, 0.02, -0.2, 4, 0.3)); cypres(m, 0.4, -0.6); cypres(m, -0.4, -0.6);
    return m;
  },
  moulin(rng, v) {
    const m = M(), toit = rng.pick(TUILE); m.body.box(0.16, 0.006, 1.5, EAU, { x: -0.36, y: 0.004 }); m.body.box(0.03, 0.03, 1.5, PIERRE, { x: -0.26 }); m.body.box(0.03, 0.03, 1.5, PIERRE, { x: -0.46 }); domusR(cadre(m, 0.0, -0.1), rng, 0.4, 0.26, 0.16, { toit, etages: 2 });
    A(m, 'roue', roueAubes(0.13), { pivot: [-0.3, 0.1, -0.1], axis: 'x', speed: 1.1 }); m.body.box(0.12, 0.02, 0.02, BOIS, { x: -0.24, y: 0.1, z: -0.1 }); m.emitters.push({ x: -0.34, y: 0.02, z: -0.1, type: 'steam', rate: 0.4 }); m.body.box(0.12, 0.012, 0.3, BOIS, { x: -0.36, y: 0.2, z: -0.3, rx: 0.3 });                              // roue, coursier
    m.body.cyl(0.05, 0.05, 0.016, 10, PIERRE, { x: 0.36, y: 0.03, z: 0.1, rx: 1.2 }); sacs(m, 0.1, 0.16, 6); amphores(m, 0.4, -0.3); domusR(cadre(m, 0.4, 0.4, -0.3), rng, 0.2, 0.14, 0.08, { toit, etages: 1 }); cypres(m, 0.62, 0.0); arbre(m, -0.62, 0.4, 1);
    A(m, 'meunier', perso(BLANC, 0x4a3a2a, BLANC), trajet([[0.0, 0.08], [0.2, 0.2], [0.36, 0.3]], 0.014, 0)); A(m, 'ane', bete(0x8a8f99, 0x8a8f99, 1.1), trajet([[0.85, 0.2], [0.3, 0.2], [0.12, 0.2]], 0.016, 0)); A(m, 'chariot', charrette(0xe2c25a), trajet(tour6(0.4), 0.02, 0, { loop: true }));
    A(m, 'canards', geoDe(g => { for (let k = 0; k < 3; k++) { g.box(0.008, 0.008, 0.014, k ? 0x8a6a4a : BLANC, { z: -k * 0.03 }); g.box(0.005, 0.006, 0.005, 0x3a6a4a, { y: 0.006, z: -k * 0.03 + 0.008 }); } }), (t, o) => o.makeTranslation(-0.36, 0.008, 0.6 - ((t * 0.03) % 0.6))); A(m, 'pecheur', perso(0xb08050, 0x4a3a2a, 0xb08050), trajet([[-0.2, 0.4], [-0.19, 0.41]], 0.002, 0));
    A(m, 'canne', geoDe(g => g.box(0.003, 0.003, 0.14, BOIS, { z: -0.0, x: -0.07, ry: 1.57 })), balance(-0.2, 0.04, 0.4, 0.12, 1.4)); A(m, 'moineaux', oiseaux(0x8a6a4a, 0.1), { pivot: [0.1, 0.1, 0.2], speed: 1.6 });
    return m;
  },
  castrum(rng, v) {
    const m = M(), R = 0.6; m.body.box(R * 2 + 0.16, 0.008, R * 2 + 0.16, 0xa89a6a, {}); for (const [a, b, c, d] of [[-R, -R, R, -R], [R, -R, R, -0.1], [R, 0.1, R, R], [-R, R, -R, 0.1], [-R, -0.1, -R, -R], [-R, R, -0.1, R], [0.1, R, R, R]]) palissade(m, a, b, c, d, 0.08);                         // vallum
    for (const [x, z] of [[-R, -R], [R, -R], [R, R], [-R, R], [0.1, R], [-0.1, R]]) { m.body.box(0.07, 0.14, 0.07, 0x9a6a42, { x, z }); m.body.box(0.09, 0.008, 0.09, BOIS, { x, y: 0.14, z }); m.body.cone(0.06, 0.04, 4, 0x8a5a3a, { x, y: 0.18, z, ry: 0.785 }); }                                    // tours d'angle et de porte
    m.body.box(0.1, 0.006, R * 2, 0xc4b08a, {}); m.body.box(R * 2, 0.006, 0.1, 0xc4b08a, {}); domusR(cadre(m, 0, -0.26), rng, 0.3, 0.16, 0.1, { mur: 0xd8c9a0, toit: TUILE[0], etages: 1 });                                                                                                 // via praetoria, via principalis, praetorium
    for (let r = 0; r < 2 + (v % 2); r++) for (let k = 0; k < 4; k++) for (const s of [-1, 1]) { const x = s * (0.16 + k * 0.1), z = 0.16 + r * 0.14; m.body.roof(0.07, 0.1, 0.05, k % 2 ? 0xc9a880 : 0xb89868, { x, z, ry: Math.PI / 2 }); }                                                    // rangées de tentes
    for (const s of [-1, 1]) { m.body.box(0.004, 0.16, 0.004, BOIS, { x: s * 0.2, z: -0.1 }); m.body.box(0.03, 0.03, 0.004, OR, { x: s * 0.2, y: 0.15, z: -0.1 }); feu(m, s * 0.4, -0.3, 0.3); } amphores(m, -0.44, -0.44); caisses(m, 0.4, -0.46, 3);
    A(m, 'centurie', centurie(9), trajet([[-0.3, 0.02], [0.3, 0.02]], 0.02, 0.006)); A(m, 'centurie2', centurie(9), trajet([[0.02, 0.4], [0.02, -0.1]], 0.02, 0.006)); A(m, 'centurion', legionnaire(), trajet([[0.1, -0.12], [0.2, 0.0]], 0.01, 0.006)); A(m, 'sentinelle', legionnaire(), trajet([[-0.04, 0.66], [0.04, 0.66]], 0.006, 0));
    A(m, 'garde', legionnaire(), (t, o) => o.makeRotationY(t * 0.3).setPosition(R, 0.15, R)); A(m, 'cavalier', cavalier(ROUGE), trajet([[0, 0.9], [0, 0.4]], 0.04, 0)); A(m, 'scorpion', geoDe(g => { g.box(0.03, 0.02, 0.05, BOIS, { y: 0.01 }); g.box(0.07, 0.004, 0.004, BOIS, { y: 0.03, z: 0.02 }); g.box(0.003, 0.003, 0.06, FER, { y: 0.03 }); }), (t, o) => o.makeRotationY(Math.sin(t * 0.4) * 0.6).setPosition(-0.4, 0.006, -0.1));
    drapeau(m, 0, 0.2, -0.26, undefined, 0.1); m.height = 0.4;
    return m;
  },
  macellum(rng, v) {
    const m = M(), toit = rng.pick(TUILE); m.body.box(1.0, 0.008, 1.0, 0xd8cdb4, { ry: Math.PI / 4 }); for (const [x, z, ry] of [[0, -0.42, 0], [-0.42, 0, Math.PI / 2], [0.42, 0, Math.PI / 2]]) { const F = cadre(m, x, z, ry); F.b(0.6, 0.1, 0.12, rng.pick(MURS)).toit(0.62, 0.16, 0.04, toit, 0, 0, 0.1); arcades(F, 5, 0.56, 0.05, 0, 0.062 * (x > 0 ? -1 : 1), 0.006); } // boutiques sur trois côtés
    m.body.cyl(0.14, 0.15, 0.02, 12, PIERRE); for (let k = 0; k < 8; k++) m.body.cyl(0.009, 0.011, 0.12, 6, BLANC, { x: Math.cos(k * 0.785) * 0.12, y: 0.02, z: Math.sin(k * 0.785) * 0.12 }); m.body.cone(0.16, 0.07, 12, toit, { y: 0.14 }); m.body.cyl(0.05, 0.055, 0.03, 8, PIERRE, { y: 0.02 }); m.body.cyl(0.04, 0.04, 0.004, 8, EAU, { y: 0.05 }); // tholos et son bassin
    const C = [ROUGE, 0x3a6a8a, 0xe2b84a, 0x3a7a4a]; for (let k = 0; k < 4; k++) { const a = k * 1.57 + 0.785; etal(m, Math.cos(a) * 0.3, Math.sin(a) * 0.3 + 0.06, -a + 1.57, C[k]); } amphores(m, 0.24, 0.44, 4); amphores(m, -0.3, 0.46, 4); caisses(m, 0.5, 0.36, 2); sacs(m, -0.5, 0.36, 4); torche(m, 0.2, 0.2); torche(m, -0.2, 0.2);
    for (let k = 0; k < 4; k++) m.body.box(0.008, 0.03, 0.003, 0xb8bcc6, { x: -0.04 + k * 0.026, y: 0.08, z: 0.13 }); m.body.box(0.12, 0.004, 0.004, BOIS, { y: 0.11, z: 0.13 });
    ['chaland', 'chalande', 'chaland2'].forEach((id, i) => A(m, id, i % 2 ? dame([0xc8a050, 0xd8a8c8][i >> 1]) : perso(0xb08050, 0x4a3a2a, 0xb08050), trajet(tour6(0.24 + i * 0.03, i % 2 ? -1 : 1), 0.02 + i * 0.004, 0.008, { loop: true })));
    A(m, 'edile', romain(), trajet([[0, 0.5], [0.2, 0.4], [0.3, 0.2]], 0.012, 0.008)); A(m, 'balance', geoDe(g => { g.box(0.05, 0.003, 0.003, OR); g.cyl(0.01, 0.01, 0.002, 6, OR, { x: -0.022, y: -0.014 }); g.cyl(0.01, 0.01, 0.002, 6, OR, { x: 0.022, y: -0.014 }); }), balance(0.3, 0.09, 0.26, 0.2, 2, 'z')); A(m, 'chariot', charrette(0x7fb23c), trajet([[0, 0.9], [0, 0.56]], 0.02, 0, { flip: false }));
    A(m, 'chien', bete(0x8a5a3a, 0x8a5a3a, 0.7), trajet(tour6(0.2, -1), 0.06, 0.008, { loop: true })); A(m, 'pigeons', oiseaux(), { pivot: [0, 0.3, 0], speed: 0.9 });
    return m;
  },
  pistrinum(rng, v) {
    const m = M(), toit = rng.pick(TUILE), F = cadre(m, -0.1, -0.24); domusR(F, rng, 0.44, 0.2, 0.14, { toit, etages: 1, porteX: -0.12 }); F.b(0.2, 0.03, 0.04, PIERRE, 0.08, 0.12).b(0.2, 0.006, 0.06, toit, 0.08, 0.13, 0.09, { rx: 0.3 }); for (let k = 0; k < 4; k++) F.cyl(0.014, 0.014, 0.008, 8, 0xd8a050, 0.02 + k * 0.04, 0.12, 0.03); // comptoir, pains ronds
    const o = cadre(m, 0.32, -0.26); o.cyl(0.1, 0.11, 0.06, 10, BRIQUE[0]).ball(0.1, BRIQUE[1] || BRIQUE[0], 0, 0, 0.06, 0.7).b(0.05, 0.04, 0.01, NOIR, 0, 0.1, 0.02); m.neon.box(0.03, 0.02, 0.006, 0xff8a3a, { x: 0.32, y: 0.03, z: -0.155 }); m.emitters.push({ x: 0.32, y: 0.16, z: -0.3, type: 'smoke', rate: 1.2 }); // four
    for (const [i, [x, z]] of [[-0.3, 0.2], [0.0, 0.3], [0.3, 0.2]].slice(0, 2 + (v % 2)).entries()) { m.body.cone(0.05, 0.06, 10, 0x8a8478, { x, z }); A(m, 'meule' + i, geoDe(g => { g.cyl(0.05, 0.03, 0.07, 10, 0x9a9488, { y: 0.03 }); g.box(0.2, 0.008, 0.008, BOIS, { y: 0.07 }); g.box(0.014, 0.018, 0.04, 0x8a8f99, { x: 0.1, y: -0.016 + 0.014 }); g.box(0.01, 0.014, 0.014, 0x8a8f99, { x: 0.1, y: 0.026, z: 0.024 }); }), { pivot: [x, 0.03, z], speed: 0.7 + i * 0.1 }); } // meules tournées par des ânes
    sacs(m, -0.5, -0.06, 5); sacs(m, 0.12, 0.02, 3); amphores(m, 0.5, 0.0, 3); grumes(m, 0.52, -0.4, 4, 0.12); torche(m, -0.36, -0.08); cypres(m, -0.6, 0.44);
    A(m, 'pistor', perso(BLANC, 0x4a3a2a, BLANC), trajet([[0.0, -0.1], [0.26, -0.14]], 0.012, 0)); A(m, 'pelle', geoDe(g => { g.box(0.004, 0.004, 0.1, BOIS, { z: 0.05 }); g.box(0.03, 0.004, 0.03, BOIS, { z: 0.11 }); }), (t, o) => o.makeRotationY(Math.PI).setPosition(0.32, 0.035, -0.08 - Math.abs(Math.sin(t * 1.2)) * 0.06));
    A(m, 'cliente', dame(0xc8a050), trajet([[0.5, 0.56], [0.0, -0.06]], 0.016, 0)); A(m, 'esclave', perso(0xb08050, 0x4a3a2a, 0xb08050), trajet([[-0.44, 0.0], [-0.3, 0.12]], 0.012, 0)); A(m, 'livraison', charrette(0xd8a050), trajet(tour6(0.78, -1), 0.035, 0, { loop: true })); A(m, 'moineaux', oiseaux(0x8a6a4a, 0.1), { pivot: [0, 0.08, 0.3], speed: 1.8 });
    return m;
  },
  theatre(rng, v) {
    const m = M(), c = rng.pick(MURS), n = 4 + (v % 2); gradins(m, 0.22, 0.58, n, 0.05, c, { debut: Math.PI / 2, arc: Math.PI, seg: 20 });                                                                                                   // gradins en demi-cercle (cavea), adossés à la scène
    m.body.add(new THREE.CylinderGeometry(0.2, 0.2, 0.012, 16, 1, false, 0, Math.PI).rotateY(Math.PI / 2), 0xe2c88a, { y: 0.006, z: 0.0 }); const F = cadre(m, 0, 0.14); F.b(1.0, 0.03, 0.14, BOIS, 0, 0, 0).b(1.16, 0.3, 0.07, c, 0, 0.1).b(1.2, 0.02, 0.09, BLANC, 0, 0.1, 0.3);                                        // orchestra, scène, mur de scène
    for (let e = 0; e < 2; e++) for (let k = 0; k < 8; k++) F.cyl(0.009, 0.011, 0.11, 6, BLANC, -0.42 + k * 0.12, 0.05, 0.03 + e * 0.13); for (const x of [-0.24, 0, 0.24]) F.b(0.07, 0.1, 0.01, NOIR, x, 0.062, 0.03); F.b(1.0, 0.012, 0.03, BLANC, 0, 0.05, 0.14).toit(0.3, 0.04, 0.04, BLANC, 0, 0.06, 0.27);             // colonnes sur deux ordres, trois portes
    for (let a = 0; a < 26; a++) { const t = a * 0.12, k = a % 3, r = 0.3 + k * 0.09; m.body.box(0.018, 0.016, 0.012, [BLANC, 0xc8a050, ROUGE, 0xb08050, 0x3a5a8a][a % 5], { x: -Math.cos(t) * r * (a % 2 ? 1 : -1), y: (k + 1) * 0.05, z: -Math.sin(t) * r }); }                                             // spectateurs
    A(m, 'acteurs', geoDe(g => { for (let k = 0; k < 3; k++) { g.cone(0.012, 0.032, 6, [BLANC, 0x8a3ab0, OR][k], { x: (k - 1) * 0.05 }); g.ball(0.008, [BLANC, 0xe8e2d0, 0xe8e2d0][k], { x: (k - 1) * 0.05, y: 0.04 }, 0); } }), (t, o) => o.makeTranslation(Math.sin(t * 0.6) * 0.2, 0.03, 0.14));
    A(m, 'choeur', geoDe(g => { for (let k = 0; k < 5; k++) { g.cone(0.01, 0.028, 6, BLANC, { x: Math.cos(k * 0.6 + 0.3) * 0.12, z: -Math.sin(k * 0.6 + 0.3) * 0.12 }); g.ball(0.006, 0xf0c8a0, { x: Math.cos(k * 0.6 + 0.3) * 0.12, y: 0.034, z: -Math.sin(k * 0.6 + 0.3) * 0.12 }, 0); } }), (t, o) => o.makeRotationY(Math.sin(t * 0.5) * 0.3).setPosition(0, 0.012, 0.0));
    A(m, 'applaudissements', geoDe(g => { for (let a = 0; a < 8; a++) g.box(0.014, 0.014, 0.01, BLANC, { x: -Math.cos(a * 0.4) * 0.42, z: -Math.sin(a * 0.4) * 0.42 }); }), (t, o) => o.makeTranslation(0, 0.16 + Math.abs(Math.sin(t * 3)) * 0.008, 0)); A(m, 'vendeur', perso(0xb08050, 0x4a3a2a, 0xb08050), trajet([[-0.7, 0.4], [0.7, 0.4]], 0.02, 0));
    A(m, 'retardataire', romain(), trajet([[0.8, 0.5], [0.66, 0.0]], 0.016, 0)); A(m, 'colombes', oiseaux(BLANC, 0.24), { pivot: [0, 0.44, 0.1], speed: 0.7 }); for (const s of [-1, 1]) { torche(m, s * 0.56, 0.34, 0.12); cypres(m, s * 0.7, 0.5, 0.9); drapeau(m, s * 0.56, 0.46, 0.24, undefined, 0.06); } m.height = 0.5;
    return m;
  },
};
/** Les bâtiments d'une époque antique, assemblés avec sa palette. */
export const antiquesDe = (ep) => { const B = ep === 'gaulois' ? GAULE : ROME; return Object.fromEntries(Object.keys(B).map(cle => [cle, (rng, v, couleur) => { style(ep); return B[cle](rng, v, couleur); }])); };

REFAITS.gaulois = antiquesDe('gaulois');
REFAITS.romain = antiquesDe('romain');

// ── Au catalogue
// [clé, nom] : les bâtiments de chaque période
const GAULOIS = [['hutte', 'Maison gauloise'], ['longue', 'Maison longue'], ['chef', 'Maison du chef'], ['grenier', 'Greniers sur pilotis'], ['ferme', 'Ferme gauloise'], ['forge', 'Forge'], ['potier', 'Atelier du potier'], ['sanctuaire', 'Sanctuaire'], ['oppidum', 'Porte d’oppidum'], ['tour', 'Tour de guet'], ['marcheG', 'Marché gaulois'], ['taverne', 'Cervoiserie'], ['pecheurs', 'Port de pêche']];
const ROMAINS = [['domus', 'Domus'], ['insula', 'Insula'], ['temple', 'Temple'], ['forum', 'Forum'], ['thermes', 'Thermes'], ['amphi', 'Amphithéâtre'], ['aqueduc', 'Aqueduc'], ['villa', 'Villa rustica'], ['moulin', 'Moulin à eau'], ['castrum', 'Camp romain'], ['macellum', 'Marché romain'], ['pistrinum', 'Boulangerie'], ['theatre', 'Théâtre']];
const ROY = '#2f5fa8';
for (const ep of ['gaulois', 'romain']) {
  const B = REFAITS[ep];
  // les bâtiments : quatre variantes (cinq niveaux pour la maison du chef et le forum), le côté de l'eau en +z
  for (const [cle, name] of ep === 'gaulois' ? GAULOIS : ROMAINS) {
    const cat = 'batiments', pop = undefined;
    inscrire(`${ep}_${cle}`, { name, cat, pop, epoque: ep, refait: true, ...lien(cle), ...(COTE.has(cle) && { rule: 'coast', quai: 0 }), variants: /^(hotel|chef|forum)$/.test(cle) ? 5 : 4 }, (rng, v = 0) => B[cle](rng, v, ROY));
  }
  inscrireTroupes(ep);
}

// ── Les quartiers
inscrireQuartiers(['gaulois', 'romain'], {
  gaulois: {
    centre: { n: 'Cœur de l’oppidum', c: { k: 'chef', v: 4 }, r: ['hutte', 'longue', 'grenier', 'marcheG', 'hutte', 'taverne'] },
    campus: { n: 'École des druides', c: 'sanctuaire', r: ['-', 'hutte', null, 'longue', null, 'hutte'], d: 'menhirs' },
    culte: { n: 'Nemeton (sanctuaire)', c: 'sanctuaire', r: ['-', null, 'hutte', null, 'hutte', null], d: 'menhirs' },
    theatre: { n: 'Place des bardes', c: '-', d: 'gradinsBois', r: ['-', null, 'hutte', 'longue', 'hutte', null] },
    commerce: { n: 'Marché de l’oppidum', etals: true, c: 'marcheG', r: ['grenier', 'potier', 'taverne', 'hutte', 'grenier', null] },
    industrie: { n: 'Quartier des artisans', c: 'forge', r: ['potier', 'grenier', 'forge', 'longue', null, 'potier'] },
    divertissement: { n: 'Arène des jeux', c: '-', d: 'arene', r: ['taverne', null, 'marcheG', null, 'taverne', null], R: 0.6 },
    port: { n: 'Port de pêche', p: [['pecheurs', 0, 0.28, 0.5], ['hutte', -0.45, -0.3, 0.32], ['grenier', 0.45, -0.3, 0.32], ['hutte', 0, -0.6, 0.3]] },
    camp: { n: 'Camp des guerriers', c: 'tour', r: ['bivouacG', 'archersG', 'phalange', 'cavalerieG', null, 'retranchementG'], R: 0.52, rs: 0.3, d: 'palissade' },
    aqueduc: { n: 'Conduite d’eau', d: 'conduiteBois', p: [['hutte', -0.45, 0.42, 0.3], ['grenier', 0.45, 0.42, 0.3]] },
    residentiel: { n: 'Village', c: 'longue', r: ['hutte', 'hutte', 'hutte', 'hutte', 'hutte', 'hutte'] },
    gouvernement: { n: 'Place du chef', c: { k: 'chef', v: 4 }, r: ['-', 'tour', null, 'sanctuaire', null, 'longue'], d: 'drapeaux' },
    diplomatique: { n: 'Assemblée des tribus', c: '-', d: 'assemblee', r: ['-', null, 'chef', '-', 'hutte', null] },
    reserve: { n: 'Forêt sacrée', d: 'foret', p: [] },
  },
  romain: {
    centre: { n: 'Forum de la cité', c: { k: 'forum', v: 4 }, cs: 0.46, r: ['domus', 'insula', 'macellum', 'domus', 'pistrinum', 'insula'] },
    campus: { n: 'Bibliothèque et écoles', c: '-', d: 'bibliotheque', r: ['-', 'domus', null, 'insula', null, 'domus'] },
    culte: { n: 'Quartier des temples', c: 'temple', r: ['-', 'domus', null, 'temple', null, 'domus'], d: 'autel' },
    theatre: { n: 'Théâtre romain', c: 'theatre', cs: 0.46, r: ['domus', null, 'insula', null, 'domus', null] },
    commerce: { n: 'Quartier marchand', etals: true, c: 'macellum', r: ['pistrinum', 'insula', 'domus', 'insula', null, 'pistrinum'] },
    industrie: { n: 'Quartier des ateliers', d: ['riviere', 'fourTuiles'], p: [['moulin', XR + 0.151, -0.1, 0.42], ['pistrinum', 0.12, -0.52, 0.3, 0.3], ['pistrinum', 0.3, -0.05, 0.28, -0.4], ['insula', 0.1, 0.45, 0.32, Math.PI]] }, // le moulin à eau sur la rivière (son bief dans le lit)
    divertissement: { n: 'Amphithéâtre', c: 'amphi', cs: 0.5, R: 0.66, rs: 0.26, r: [null, 'insula', null, 'pistrinum', null, 'insula'] },
    port: { n: 'Port fluvial', d: 'quaiRomain', p: [['macellum', -0.42, -0.4, 0.32], ['insula', 0.42, -0.4, 0.32]] },
    camp: { n: 'Castrum', c: 'castrum', cs: 0.5, R: 0.66, rs: 0.26, r: ['legion', null, 'onagre', null, 'bivouacR', null] },
    aqueduc: { d: 'fontaineRomaine', p: [['aqueduc', 0, -0.08, 0.62], ['domus', -0.58, 0.4, 0.28, 0.4], ['insula', 0.58, 0.4, 0.28, -0.4]] },
    residentiel: { n: 'Quartier d’insulae', c: 'insula', r: ['domus', 'domus', 'insula', 'villa', 'domus', 'insula'] },
    gouvernement: { n: 'Forum du gouverneur', c: { k: 'forum', v: 4 }, cs: 0.46, R: 0.62, rs: 0.28, r: ['-', 'temple', null, 'domus', null, 'domus'] },
    diplomatique: { n: 'Basilique des ambassades', c: '-', d: 'basilique', r: ['-', null, 'domus', null, 'villa', null] },
    canal: { n: 'Fossa (canal romain)', rues: 'acces', d: 'canal', v: QUAIS, p: [['domus', -0.45, -0.45, 0.3], ['insula', 0.45, 0.45, 0.3], ['macellum', 0.45, -0.45, 0.3]] },
    barrage: { n: 'Barrage romain', rues: 'acces', d: 'barrage', p: [['moulin', 0.48, 0.4, 0.32], ['domus', -0.52, 0.35, 0.3], ['insula', -0.52, -0.35, 0.3], ['pistrinum', 0.52, -0.35, 0.28]] },
    reserve: { n: 'Bois sacré (lucus)', d: 'foret', p: [] },
    parc: { n: 'Thermes et bassins', d: 'bassinThermes', p: [['thermes', 0, -0.25, 0.48]] },
  },
});

CHARGEES.add('antiquite');
/** Le monde vivant des époques passées (remparts, fort assiégé, flottes, agents, tours de défense). */
export { Anciens } from '../Anciens.js';
