// ─────────────────────────────────────────────────────────────
//  Le patrimoine : huit monuments historiques (cathédrale, église, théâtre, statue, caserne, hôtel de ville, palais, jardin), dans le
//  style de 1816. La Révolution les compte parmi ses bâtiments ; le moderne les prête à ses quartiers sans charger la Révolution.
// ─────────────────────────────────────────────────────────────
import { nouveauModele as M, animer as A, geoDe, balance, trajet, tour6 } from '../models.js';
import * as THREE from '../../three/three.module.js';
import { ARDOISE, BLANC, BLEU, BRUN, BUIS, EAU, FER, MURS, NOIR, OR, PIERRE, ROUGE, arbre, banc, cadre, carrosse, cavalier, charrette, clocher, colonnade, dame, drapeau, etal, fenetres, fronton, grille, haie, jet, lanterne, logis, oiseaux, pave, peloton, perso, pulse, rue, soldat, style } from './kit.js';

/** Les huit monuments : (rng, variante, couleur du royaume) → modèle, à appeler après style('industrie') (ou par patrimoine()). */
export const PATRIMOINE = {
  eglise(rng, v) {
    const m = M(), F = cadre(m, 0, -0.05), mur = rng.pick([0xe9e0ca, 0xddd3bc, 0xd8cdb4]), toit = rng.pick(ARDOISE);
    F.b(0.24, 0.2, 0.52, mur, 0, 0).b(0.25, 0.014, 0.53, PIERRE, 0, 0).toit(0.26, 0.54, 0.12, toit, 0, 0, 0.2, true);
    m.body.cyl(0.12, 0.12, 0.18, 10, mur, { z: -0.31 }); m.body.cone(0.13, 0.09, 10, toit, { y: 0.18, z: -0.31 });                                                                 // abside
    for (const s of [-1, 1]) for (let k = 0; k < 4; k++) { F.b(0.03, 0.15, 0.03, PIERRE, s * 0.135, -0.2 + k * 0.13); F.w(0.006, 0.08, 0.035, s * 0.122, -0.135 + k * 0.13, 0.07, 0x9ad0f0); } // contreforts, vitraux
    clocher(F, 0.14, 0.34 + (v % 2) * 0.06, mur, toit, 0, 0.3, 0, 0.2 + (v % 3) * 0.04); F.b(0.05, 0.08, 0.008, BRUN, 0, 0.372).w(0.05, 0.05, 0.006, 0, 0.372, 0.13, 0xf0b0d0);      // portail, rosace
    for (let k = 0; k < 6; k++) { const x = 0.32 + (k % 3) * 0.08, z = -0.3 + Math.floor(k / 3) * 0.1; m.body.box(0.006, 0.035, 0.006, PIERRE, { x, z }); m.body.box(0.02, 0.006, 0.006, PIERRE, { x, y: 0.022, z }); } // cimetière
    for (const [a, b, c, d] of [[0.24, -0.4, 0.56, -0.4], [0.56, -0.4, 0.56, -0.1], [0.24, -0.1, 0.56, -0.1]]) haie(m, a, b, c, d, 0.022, PIERRE);
    arbre(m, -0.42, -0.25, 1.2); arbre(m, -0.48, 0.2, 1.0); m.body.cone(0.035, 0.16, 8, 0x3f6a4a, { x: 0.4, z: 0.3 }); pave(m, 0.2, 0.3, 0, 0.56); lanterne(m, -0.14, 0.5); lanterne(m, 0.14, 0.5);
    A(m, 'cloche', geoDe(g => { g.cyl(0.012, 0.026, 0.035, 8, OR, { y: -0.04 }); g.ball(0.006, NOIR, { y: -0.042 }, 0); }), balance(0, 0.33 + (v % 2) * 0.06 - 0.04, 0.25, 0.6, 2.6));
    A(m, 'cure', perso(NOIR, NOIR, NOIR), trajet([[0, 0.46], [0.2, 0.56], [0.4, 0.1], [0.4, -0.05]], 0.018, 0)); A(m, 'fidele', dame(0x4a4654), trajet([[0, 0.8], [0, 0.44]], 0.02, 0)); A(m, 'fidele2', perso(0x6a4a3a), trajet([[-0.3, 0.75], [-0.04, 0.46]], 0.018, 0));
    A(m, 'corneilles', oiseaux(0x2a2730, 0.14), { pivot: [0, 0.62, 0.25], speed: 0.9 });
    return m;
  },
  jardin(rng, v) {
    const m = M(); m.body.box(1.1, 0.004, 0.08, 0xd9cfa8, {}); m.body.box(0.08, 0.004, 1.1, 0xd9cfa8, {}); m.body.cyl(0.2, 0.2, 0.004, 16, 0xd9cfa8);                                  // allées de gravier
    for (const [sx, sz] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) {                                                                                                                 // quatre parterres de buis
      const x = sx * 0.32, z = sz * 0.32; m.body.box(0.36, 0.008, 0.36, 0x8fb63c, { x, z });
      for (const [a, b, c, d] of [[-1, -1, 1, -1], [1, -1, 1, 1], [1, 1, -1, 1], [-1, 1, -1, -1]]) haie(m, x + a * 0.17, z + b * 0.17, x + c * 0.17, z + d * 0.17, 0.022);
      if (v % 2) { m.body.cyl(0.06, 0.06, 0.012, 10, [0xe2504a, 0xf2c94c, 0xb57ae0, 0xf07aa8][(sx + 1) + (sz + 1) / 2], { x, z }); m.body.cone(0.022, 0.07, 8, BUIS, { x, z }); }
      else { for (let k = 0; k < 4; k++) m.body.ball(0.022, [0xe2504a, 0xf2c94c, 0xb57ae0, 0xf07aa8][k], { x: x + Math.cos(k * 1.57) * 0.08, y: 0.016, z: z + Math.sin(k * 1.57) * 0.08 }, 1); m.body.ball(0.03, BUIS, { x, y: 0.03, z }, 1); }
      m.body.cone(0.022, 0.08, 8, BUIS, { x: sx * 0.12, z: sz * 0.12 }); m.body.box(0.02, 0.03, 0.02, PIERRE, { x: sx * 0.52, z: sz * 0.12 }); m.body.ball(0.012, BLANC, { x: sx * 0.52, y: 0.04, z: sz * 0.12 }, 1);      // topiaires, vases
    }
    m.body.cyl(0.11, 0.12, 0.022, 14, PIERRE); m.body.cyl(0.095, 0.095, 0.004, 14, EAU, { y: 0.021 }); m.body.cyl(0.012, 0.016, 0.05, 8, PIERRE); m.body.cyl(0.03, 0.012, 0.012, 8, PIERRE, { y: 0.05 });
    for (const s of [-1, 1]) { banc(m, s * 0.26, 0.07, Math.PI / 2); arbre(m, s * 0.62, 0.62, 0.9); arbre(m, s * 0.62, -0.62, 0.9); lanterne(m, s * 0.07, 0.5); }
    m.body.box(0.03, 0.05, 0.03, PIERRE, { z: -0.56 }); m.body.box(0.014, 0.05, 0.012, BLANC, { y: 0.05, z: -0.56 }); m.body.ball(0.009, BLANC, { y: 0.108, z: -0.56 }, 1);                    // statue au fond
    A(m, 'jet', jet(0.1, 0.01), pulse(0, 0.06, 0, 4, 0.3)); A(m, 'promeneur', perso(0x3a4a6a), trajet([[0, 0.7], [0, 0.22], [0.22, 0], [0.7, 0]], 0.02, 0)); A(m, 'promeneuse', dame(0xd8a8c8), trajet([[-0.7, 0], [-0.22, 0], [0, -0.22], [0, -0.5]], 0.018, 0));
    A(m, 'jardinier', perso(0x6a7a4a, 0xc9a85a), trajet([[0.32, 0.12], [0.5, 0.32], [0.32, 0.5]], 0.015, 0)); A(m, 'papillons', oiseaux(0xf2c94c, 0.1), { pivot: [0.32, 0.08, 0.32], speed: 1.6 }); A(m, 'ombrelle', geoDe(g => { g.cone(0.012, 0.026, 6, 0xf0e0a0); g.ball(0.007, 0xf0c8a0, { y: 0.04 }, 0); g.cone(0.022, 0.01, 8, BLANC, { y: 0.056 }); }), trajet(tour6(0.24), 0.016, 0, { loop: true }));
    return m;
  },
  statue(rng, v) {
    const m = M(); pave(m, 0.8, 0.8, 0, 0, Math.PI / 4); m.body.box(0.3, 0.02, 0.4, PIERRE, {}); m.body.box(0.24, 0.02, 0.34, PIERRE, { y: 0.02 }); m.body.box(0.14, 0.16, 0.24, BLANC, { y: 0.04 }); m.body.box(0.16, 0.012, 0.26, PIERRE, { y: 0.2 });
    const br = v % 2 ? 0x6a8a7a : 0x7a6a4a;                                                                                                                                         // bronze patiné ou doré
    m.body.box(0.04, 0.05, 0.13, br, { y: 0.26 }); for (const [x, z] of [[-1, 0.04], [1, 0.04], [-1, -0.04], [1, -0.04]]) m.body.box(0.01, 0.05, 0.012, br, { x: x * 0.014, y: 0.212, z }); m.body.box(0.03, 0.05, 0.03, br, { y: 0.3, z: 0.07, rx: 0.7 }); // cheval
    m.body.box(0.024, 0.06, 0.02, br, { y: 0.31 }); m.body.ball(0.012, br, { y: 0.385 }, 1); m.body.box(0.03, 0.006, 0.012, br, { y: 0.396 }); m.body.box(0.006, 0.006, 0.06, br, { x: 0.02, y: 0.35, z: 0.03, rx: -0.6 });      // cavalier, bras tendu
    for (const [a, b, c, d] of [[-0.22, -0.26, 0.22, -0.26], [0.22, -0.26, 0.22, 0.26], [0.22, 0.26, -0.22, 0.26], [-0.22, 0.26, -0.22, -0.26]]) grille(m, a, b, c, d, 0.035);
    for (const [x, z] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) { lanterne(m, x * 0.3, z * 0.34, 0.18); m.body.cone(0.03, 0.09, 8, BUIS, { x: x * 0.5, z: z * 0.2 }); }
    m.body.add(new THREE.TorusGeometry(0.03, 0.008, 5, 12), 0x4f8a3a, { y: 0.045, z: 0.2, rx: 1.2 }); banc(m, 0.5, 0.5, -0.8); banc(m, -0.5, 0.5, 0.8); arbre(m, 0.6, -0.5, 1); arbre(m, -0.6, -0.5, 1);
    A(m, 'garde', soldat(), trajet([[-0.3, 0.36], [0.3, 0.36]], 0.02, 0)); A(m, 'garde2', soldat(), trajet([[0.3, -0.36], [-0.3, -0.36]], 0.02, 0)); rue(m, 0.74, { carrosse: true });
    A(m, 'pigeons', oiseaux(0x8a8f99, 0.12), { pivot: [0, 0.44, 0], speed: 1 }); drapeau(m, 0.36, 0, 0.0); drapeau(m, -0.36, 0, 0.0);
    return m;
  },
  theatre(rng, v) {
    const m = M(), F = cadre(m, 0, -0.1), mur = rng.pick(MURS), toit = rng.pick(ARDOISE);
    F.b(0.56, 0.24, 0.5, mur, 0, 0).b(0.57, 0.014, 0.51, PIERRE, 0, 0).b(0.58, 0.012, 0.52, BLANC, 0, 0, 0.228).tronc(0.58, 0.52, 0.09, 0.55, toit, 0, 0, 0.24).b(0.3, 0.1, 0.24, mur, 0, -0.1, 0.3).tronc(0.32, 0.26, 0.05, 0.4, toit, 0, -0.1, 0.4); // salle, cage de scène
    F.b(0.5, 0.03, 0.1, PIERRE, 0, 0.3); colonnade(F, 6, 0.44, 0.17, 0, 0.3, 0.03); fronton(F, 0.5, 0.07, 0, 0.3, 0.214); for (let k = 0; k < 3; k++) { F.b(0.04, 0.09, 0.008, BRUN, -0.12 + k * 0.12, 0.252, 0.03); F.w(0.04, 0.05, 0.006, -0.12 + k * 0.12, 0.252, 0.14); }
    for (const s of [-1, 1]) { fenetres(cadre(m, s * 0.281, -0.1, Math.PI / 2), 0.44, 0.0, 0.03, 0.2, 5, 2, null, 0, 0, [s]); F.b(0.05, 0.07, 0.004, v % 2 ? ROUGE : 0xe2b84a, s * 0.2, 0.254, 0.04); lanterne(m, s * 0.3, 0.3, 0.18); lanterne(m, s * 0.12, 0.42, 0.18); }
    m.body.ball(0.018, OR, { y: 0.31, z: 0.2 }, 1); pave(m, 0.7, 0.3, 0, 0.5); arbre(m, 0.62, 0.3, 0.9); arbre(m, -0.62, 0.3, 0.9);
    A(m, 'carrosse', carrosse(), trajet([[-0.85, 0.5], [-0.3, 0.46], [0.3, 0.46], [0.85, 0.5]], 0.05, 0, { flip: false })); A(m, 'carrosse2', carrosse(0x3a2a4a), trajet([[0.85, 0.62], [0.3, 0.58], [-0.3, 0.58], [-0.85, 0.62]], 0.04, 0, { flip: false }));
    A(m, 'spectateur', perso(0x3a3a5a), trajet([[0.3, 0.44], [0.05, 0.28], [0, 0.18]], 0.02, 0)); A(m, 'spectatrice', dame(0xc85a7a), trajet([[-0.3, 0.44], [-0.1, 0.28], [-0.04, 0.18]], 0.018, 0)); A(m, 'crieur', perso(ROUGE), trajet([[-0.2, 0.36], [0.2, 0.36]], 0.03, 0));
    drapeau(m, 0, 0.45, -0.2, undefined, 0.08);
    return m;
  },
  cathedrale(rng, v) {
    const m = M(), F = cadre(m, 0, -0.05), mur = rng.pick([0xe9e0ca, 0xddd3bc, 0xd8cdb4]), toit = rng.pick(ARDOISE);
    F.b(0.26, 0.34, 0.74, mur, 0, -0.05).toit(0.28, 0.76, 0.14, toit, 0, -0.05, 0.34, true).b(0.6, 0.3, 0.2, mur, 0, -0.14).toit(0.62, 0.22, 0.1, toit, 0, -0.14, 0.3);                    // nef, transept
    m.body.cyl(0.13, 0.13, 0.3, 10, mur, { z: -0.47 }); m.body.cone(0.14, 0.1, 10, toit, { y: 0.3, z: -0.47 }); F.tronc(0.07, 0.07, 0.3, 0.02, toit, 0, -0.14, 0.44).b(0.004, 0.03, 0.004, OR, 0, -0.14, 0.74); // chevet, flèche de croisée
    for (const s of [-1, 1]) { for (let k = 0; k < 5; k++) { const z = -0.32 + k * 0.13; if (Math.abs(z + 0.14) < 0.11) continue; F.b(0.03, 0.2, 0.04, PIERRE, s * 0.21, z).b(0.1, 0.012, 0.02, PIERRE, s * 0.16, z, 0.21, { rz: s * 0.5 }).w(0.006, 0.16, 0.05, s * 0.132, z, 0.1, [0x9ad0f0, 0xf0b0d0, 0xf2c94c][k % 3]); }
      clocher(F, 0.15, 0.5 + (v % 2) * 0.08, mur, toit, s * 0.14, 0.36, 0, v % 3 === 2 ? 0.06 : 0.24); }
    F.b(0.13, 0.36, 0.12, mur, 0, 0.36).w(0.08, 0.08, 0.006, 0, 0.422, 0.2, 0xf0b0d0).b(0.07, 0.12, 0.008, BRUN, 0, 0.422).toit(0.1, 0.03, 0.03, PIERRE, 0, 0.425, 0.12); for (const s of [-1, 1]) F.b(0.035, 0.08, 0.008, BRUN, s * 0.14, 0.437);  // rosace, trois portails
    pave(m, 0.6, 0.26, 0, 0.6); for (const s of [-1, 1]) { lanterne(m, s * 0.3, 0.5, 0.18); arbre(m, s * 0.6, 0.2, 1); m.body.box(0.6, 0.012, 0.04, PIERRE, { z: 0.46 + s * 0.0 }); }
    A(m, 'bourdon', geoDe(g => g.cyl(0.016, 0.034, 0.045, 8, OR, { y: -0.05 })), balance(-0.14, 0.46 + (v % 2) * 0.08, 0.31, 0.5, 2.2)); A(m, 'cloche', geoDe(g => g.cyl(0.012, 0.026, 0.035, 8, OR, { y: -0.04 })), balance(0.14, 0.46 + (v % 2) * 0.08, 0.31, 0.6, 2.9));
    A(m, 'pigeons', oiseaux(0x8a8f99, 0.24), { pivot: [0, 0.82, 0.3], speed: 0.7 }); A(m, 'eveque', perso(0x8a3ab0, OR, 0x8a3ab0), trajet([[0, 0.5], [0.2, 0.62], [-0.2, 0.62]], 0.015, 0, { loop: true }));
    A(m, 'pelerin', perso(0x8a6a4a), trajet([[0.6, 0.75], [0.1, 0.56], [0, 0.48]], 0.02, 0)); A(m, 'pelerine', dame(0x4a4654), trajet([[-0.6, 0.75], [-0.1, 0.56], [-0.04, 0.48]], 0.018, 0)); A(m, 'mendiant', perso(0x6a5a4a, 0x6a5a4a, 0x6a5a4a), trajet([[0.2, 0.5], [0.26, 0.52]], 0.004, 0));
    return m;
  },
  palais(rng, v) {
    const m = M(), mur = rng.pick([0xefe7d6, 0xe9e0ca, 0xf2e6cc]), toit = rng.pick(ARDOISE), F = cadre(m);
    logis(F, rng, 0.5, 0.22, 0.24, { mur, toit, lz: -0.36, cheminees: 4, fumee: 0.3, volet: null, cols: 7, porte: false, etages: 3 });
    F.b(0.2, 0.3, 0.26, mur, 0, -0.36).b(0.21, 0.012, 0.27, BLANC, 0, -0.36, 0.3); m.body.add(new THREE.SphereGeometry(0.11, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), toit, { y: 0.31, z: -0.36, sy: 1.2 }); m.body.cyl(0.012, 0.018, 0.05, 6, OR, { y: 0.44, z: -0.36 }); // pavillon central à dôme
    F.b(0.24, 0.02, 0.08, PIERRE, 0, -0.2); colonnade(F, 6, 0.2, 0.2, 0, -0.2, 0.02); fronton(F, 0.24, 0.06, 0, -0.2, 0.234); F.b(0.05, 0.1, 0.008, BRUN, 0, -0.228, 0.02);
    for (const s of [-1, 1]) { logis(cadre(m, s * 0.42, -0.1, Math.PI / 2 * s), rng, 0.5, 0.16, 0.19, { mur, toit, volet: null, cheminees: 2, porte: false, cols: 6 }); logis(cadre(m, s * 0.42, 0.22), rng, 0.2, 0.2, 0.22, { mur, toit, volet: null, cheminees: 0, porte: false, forme: 'croupe', cols: 3 }); } // ailes, pavillons d'angle
    pave(m, 0.6, 0.52, 0, 0.1); grille(m, -0.3, 0.36, -0.08, 0.36, 0.07); grille(m, 0.08, 0.36, 0.3, 0.36, 0.07); for (const s of [-1, 1]) { F.b(0.04, 0.1, 0.04, PIERRE, s * 0.08, 0.36).ball(0.014, OR, s * 0.08, 0.36, 0.11); m.body.box(0.03, 0.06, 0.03, 0xe8e2d8, { x: s * 0.14, z: 0.42 }); }
    m.body.cyl(0.06, 0.066, 0.02, 10, PIERRE, { z: 0.1 }); m.body.cyl(0.05, 0.05, 0.004, 10, EAU, { y: 0.019, z: 0.1 }); for (const s of [-1, 1]) { m.body.box(0.2, 0.008, 0.16, 0x8fb63c, { x: s * 0.3, z: 0.6 }); haie(m, s * 0.2, 0.52, s * 0.4, 0.52, 0.02); m.body.cone(0.02, 0.06, 8, BUIS, { x: s * 0.3, z: 0.6 }); lanterne(m, s * 0.12, 0.5, 0.18); }
    A(m, 'jet', jet(0.07, 0.009), pulse(0, 0.02, 0.1, 4, 0.3)); A(m, 'garde', soldat(), trajet([[-0.14, 0.44], [-0.14, 0.56]], 0.01, 0)); A(m, 'garde2', soldat(), trajet([[0.14, 0.56], [0.14, 0.44]], 0.01, 0));
    A(m, 'patrouille', geoDe(g => { for (let k = 0; k < 4; k++) { const x = (k % 2) * 0.02, z = (k >> 1) * 0.024; g.box(0.011, 0.013, 0.008, BLANC, { x, z }); g.box(0.013, 0.018, 0.009, BLEU, { x, y: 0.013, z }); g.ball(0.007, 0xf0c8a0, { x, y: 0.037, z }, 0); g.box(0.012, 0.014, 0.008, NOIR, { x, y: 0.042, z }); } }), trajet([[-0.22, 0.28], [0.22, 0.28], [0.22, -0.06], [-0.22, -0.06]], 0.02, 0, { loop: true }));
    A(m, 'carrosse', carrosse(0x8a2a3a), trajet([[0, 0.85], [0, 0.4], [0.14, 0.14], [0, -0.1], [-0.14, 0.14], [0, 0.4]], 0.05, 0, { loop: true })); A(m, 'courtisan', perso(0x8a5ab0, BLANC), trajet([[0.04, -0.14], [0.2, 0.1]], 0.016, 0)); A(m, 'courtisane', dame(0xe0b0c8), trajet([[-0.04, -0.14], [-0.2, 0.16]], 0.014, 0));
    drapeau(m, 0, 0.48, -0.36, undefined, 0.1); for (const s of [-1, 1]) drapeau(m, s * 0.42, 0.34, 0.22, undefined, 0.06);
    return m;
  },
  /** L'hôtel de ville : cinq niveaux (variantes), de la maison commune au grand hôtel à beffroi et ailes. */
  hotel(rng, v) {
    const m = M(), n = (v % 5) + 1, mur = [0xe9e0ca, 0xefe7d6, 0xe6d2b0][v % 3], toit = ARDOISE[v % 3], w = 0.36 + n * 0.05, h = 0.14 + n * 0.022, F = cadre(m, 0, -0.16);
    pave(m, 1.0, 1.0, 0, 0, Math.PI / 4); const top = logis(F, rng, w, 0.24, h, { mur, toit, cheminees: Math.min(4, n), fumee: 0.3, porte: false, volet: null, etages: n > 2 ? 3 : 2, y: 0.07 }); F.b(w, 0.07, 0.24, mur, 0, 0).b(w + 0.01, 0.014, 0.25, PIERRE, 0, 0);
    const na = Math.round(w / 0.085); for (let k = 0; k < na; k++) { F.b(0.055, 0.052, 0.008, NOIR, -w / 2 + (k + 0.5) * w / na, 0.122); F.b(0.016, 0.07, 0.03, PIERRE, -w / 2 + k * w / na, 0.13); } F.b(0.016, 0.07, 0.03, PIERRE, w / 2, 0.13);          // arcades
    F.b(0.14, 0.006, 0.04, PIERRE, 0, 0.14, 0.07 + h * 0.45); for (let k = 0; k < 6; k++) F.b(0.003, 0.024, 0.003, FER, -0.06 + k * 0.024, 0.158, 0.07 + h * 0.45); F.b(0.14, 0.003, 0.003, FER, 0, 0.158, 0.094 + h * 0.45);                                // balcon d'honneur
    clocher(F, 0.1 + n * 0.006, top - 0.06 + 0.06 + n * 0.03, mur, toit, 0, 0, 0, 0.08 + n * 0.02); const yh = top + n * 0.03 - 0.05; F.cyl(0.03, 0.03, 0.006, 12, BLANC, 0, 0.056 + n * 0.003, yh); // beffroi et horloge
    A(m, 'aiguille', geoDe(g => g.box(0.004, 0.022, 0.004, NOIR)), { pivot: [0, yh + 0.003, -0.16 + 0.062 + n * 0.003], axis: 'z', speed: -0.4 }); A(m, 'cloche', geoDe(g => g.cyl(0.008, 0.018, 0.024, 6, OR, { y: -0.03 })), balance(0, top + n * 0.03 - 0.02, -0.16, 0.5, 2.6));
    if (n >= 3) for (const s of [-1, 1]) logis(cadre(m, s * (w / 2 + 0.1), -0.16), rng, 0.2, 0.2, h * 0.75, { mur, toit, volet: null, cheminees: 1, porte: false, forme: 'croupe', cols: 3 });                                                                // ailes
    if (n >= 4) { m.body.cyl(0.07, 0.076, 0.02, 10, PIERRE, { z: 0.34 }); m.body.cyl(0.06, 0.06, 0.004, 10, EAU, { y: 0.019, z: 0.34 }); A(m, 'jet', jet(0.06, 0.008), pulse(0, 0.02, 0.34, 4, 0.3)); }
    if (n >= 5) for (const s of [-1, 1]) { m.body.box(0.03, 0.05, 0.03, PIERRE, { x: s * 0.3, z: 0.3 }); m.body.box(0.014, 0.04, 0.012, 0x7a6a4a, { x: s * 0.3, y: 0.05, z: 0.3 }); }
    for (const s of [-1, 1]) { lanterne(m, s * 0.16, 0.12, 0.18); arbre(m, s * 0.6, 0.4, 0.9); banc(m, s * 0.3, 0.52, s * 0.3); drapeau(m, s * (w / 2 - 0.03), 0.07 + h, -0.03, undefined, 0.07); }
    A(m, 'crieur', perso(ROUGE, NOIR), trajet([[-0.1, 0.1], [0.1, 0.1]], 0.012, 0)); A(m, 'garde', soldat(), trajet([[-0.2, 0.02], [-0.2, 0.2]], 0.01, 0)); A(m, 'maire', perso(NOIR, NOIR), trajet([[0, 0.0], [0.1, 0.3], [0.4, 0.5]], 0.016, 0));
    rue(m, 0.76, { carrosse: n >= 3 }); A(m, 'pigeons', oiseaux(), { pivot: [0, top + 0.2, -0.16], speed: 0.8 }); if (n >= 2) etal(m, -0.46, 0.2, 0.6, ROUGE); if (n >= 3) etal(m, 0.46, 0.22, -0.6, 0x3a6a8a);
    return m;
  },
  // ── Militaire
  caserne(rng, v) {
    const m = M(), mur = rng.pick(MURS), toit = rng.pick(ARDOISE); pave(m, 0.6, 0.5, 0, 0.12, 0, 0xc4b9a0); const top = logis(cadre(m, 0, -0.36), rng, 0.76, 0.18, 0.2, { mur, toit, volet: null, cheminees: 4, fumee: 0.3, porte: false, cols: 10, etages: 3 });
    for (const s of [-1, 1]) logis(cadre(m, s * 0.42, 0.04, Math.PI / 2 * s), rng, 0.56, 0.15, 0.17, { mur, toit, volet: null, cheminees: 2, porte: false, cols: 7, etages: 2 }); cadre(m, 0, -0.36).b(0.08, 0.1, 0.19, NOIR).b(0.1, 0.012, 0.2, BLANC, 0, 0, 0.1);
    for (const x of [-0.12, 0.12]) { m.body.box(0.05, 0.08, 0.05, BLANC, { x, z: 0.42 }); for (let k = 0; k < 4; k++) m.body.box(0.052, 0.01, 0.052, k % 2 ? ROUGE : BLEU, { x, y: 0.01 + k * 0.02, z: 0.42 }); m.body.cone(0.04, 0.03, 4, toit, { x, y: 0.08, z: 0.42, ry: 0.785 }); } grille(m, -0.34, 0.4, -0.16, 0.4, 0.06); grille(m, 0.16, 0.4, 0.34, 0.4, 0.06);
    A(m, 'peloton', peloton(6), trajet([[-0.2, 0.26], [0.2, 0.26], [0.2, -0.06], [-0.2, -0.06]], 0.022, 0, { loop: true })); A(m, 'peloton2', peloton(6), trajet([[0.2, -0.06], [-0.2, -0.06], [-0.2, 0.26], [0.2, 0.26]], 0.022, 0, { loop: true })); A(m, 'officier', cavalier(BLEU), trajet([[0, 0.3], [0, 0.0]], 0.02, 0));
    A(m, 'sentinelle', soldat(), trajet([[-0.12, 0.48], [-0.12, 0.54]], 0.006, 0)); A(m, 'sentinelle2', soldat(), trajet([[0.12, 0.54], [0.12, 0.48]], 0.006, 0)); A(m, 'tambour', geoDe(g => { g.box(0.011, 0.03, 0.008, BLEU); g.ball(0.007, 0xf0c8a0, { y: 0.037 }, 0); g.box(0.012, 0.014, 0.008, NOIR, { y: 0.042 }); g.cyl(0.01, 0.01, 0.012, 8, ROUGE, { y: 0.014, z: 0.012 }); }), trajet([[-0.26, 0.1], [0.26, 0.1]], 0.012, 0));
    for (let k = 0; k < 2; k++) { m.body.box(0.004, 0.06, 0.004, BRUN, { x: -0.3 + k * 0.6, z: 0.3 }); for (let q = 0; q < 3; q++) m.body.box(0.003, 0.06, 0.003, BRUN, { x: -0.3 + k * 0.6 + Math.cos(q * 2.1) * 0.012, z: 0.3 + Math.sin(q * 2.1) * 0.012, rx: 0.15 }); } lanterne(m, -0.2, 0.36, 0.18); lanterne(m, 0.2, 0.36, 0.18);
    drapeau(m, 0, top, -0.36, undefined, 0.12); drapeau(m, 0, 0, 0.1, undefined, 0.24); A(m, 'fourgon', charrette(0x4a5a4a), trajet([[0, 0.9], [0, 0.5]], 0.02, 0, { flip: false }));
    return m;
  },
};
/** Un monument du patrimoine, dans le style de 1816. */
export const patrimoine = (cle, rng, v = 0, couleur) => { style('industrie'); return PATRIMOINE[cle](rng, v, couleur); };
