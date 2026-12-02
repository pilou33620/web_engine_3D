// Lot « vie » : vie.js, animations.js, chantiers.js et faune.js (copies de web_engine) dessinent leurs gens, leurs bêtes, leurs attelages,
// leurs barques, leurs bivouacs et leurs chantiers avec la géométrie du moteur (src/rendu/refaits_vie.js). Seuls les endroits où une forme
// est construite changent : trajets, horaires, météo, placement et animation restent ceux de web_engine. Rejoué par outils/patch-rendu.mjs.
export default {
  // vie.js : la table des acteurs (MODELES) reçoit ceux du moteur ; troupe() ajoute telle quelle une pièce sans couleur ; bivouac, tambour, corde à linge
  "vie.js": [
    ["import { MAT, CONT, toon, put, fige, lot, fusion, boite, cyl, cone, sphere, jeter } from './toon.js';", "import { MAT, CONT, toon, put, fige, lot, fusion, boite, cyl, cone, sphere, jeter } from './toon.js';\nimport { MODELES_VIE, bivouacVie, tambourVie, cordeVie } from './refaits_vie.js';"],
    ["for (const [g, x, y, z, c] of modeles[nom]) put(L, g, c, x, y, z, 0, 0.09);", "for (const [g, x, y, z, c] of modeles[nom]) c === undefined ? L.g.push(g) : put(L, g, c, x, y, z, 0, 0.09); // (sans couleur : une géométrie du moteur, déjà colorée par sommet)"],
    ["const TROUPE = troupe(MODELES);", "Object.assign(MODELES, MODELES_VIE); // les gens, les bêtes, les attelages et les barques du moteur, sous les mêmes noms\nconst TROUPE = troupe(MODELES);"],
    ["for (const o of [-0.13, 0.13]) put(L, new THREE.BoxGeometry(0.008, 0.12, 0.008), 0x8b5a2b, o, 0.06, 0, 0, 0.003); put(L, new THREE.BoxGeometry(0.26, 0.003, 0.003), 0xe9e2d0, 0, 0.115, 0, 0, 0);", "L.g.push(cordeVie());"],
    ["const biv = fige(L, scene); biv.matrixAutoUpdate = false;", "L.g = [bivouacVie(r)]; const biv = fige(L, scene); biv.matrixAutoUpdate = false; // (le bivouac du moteur à la place des pièces ci-dessus)"],
    ["const tambour = fige(Lt, scene);", "Lt.g = [tambourVie(r)]; const tambour = fige(Lt, scene);"],
  ],
  // animations.js : gens, bêtes, attelages et charges viennent de refaits_vie.js (mêmes appels que ceux d'antiques.js) ; les formes dessinées sur place sont remplacées une à une
  "animations.js": [
    ["import { homme, cheval, trajet, poule, mouton, chariot, ane, poisson, flamme, pignon, feuDeCamp } from './antiques.js';", "import { trajet, flamme } from './antiques.js';\nimport { homme, cheval, chariot, ane, poisson, robe, assis, couche, outilP, chargeP, carrosseP, betailP, chienP, moutonP, pouleP, wagonnetP, trainP, recolteP, tenteP, foyerP, faisceauP, marmiteP, tambourP } from './refaits_vie.js';"],
    ["P => { put(P, boite(.8, .1, .1), BOIS, .4, 0, 0, 0, .03); put(P, boite(.22, .3, .26), outil, .82, 0, 0, 0, .04); }", "P => outilP(P, outil)"],
    ["dessins[charge], [0, 0, 1, 1, 0]", "P => chargeP(P, charge, couleur), [0, 0, 1, 1, 0]"],
    ["carrosse ? P => { put(P, boite(1.8, 1.3, 1.2), couleur, 0, 1.4, 0, 0, .06); put(P, boite(1.9, .15, 1.3), 0xe0b23a, 0, 2.1, 0, 0, 0); for (const z of [-.65, .65]) put(P, cyl(.45, .45, .1, 10).rotateX(Math.PI / 2), BOIS, 0, .45, z, 0, .04); cheval(P, 2.2, 0, 0x2f2c2a); }", "carrosse ? P => carrosseP(P, couleur)"],
    ["mouton(c.L, petit(c.ex), p[0], p[1], i * 2)", "piece(c.L, petit(c.ex), moutonP, p[0], 0, p[1], 'glisse', 'x', .7, .2, i * 2)"],
    ["P => { put(P, boite(1.5, .8, .7), col, 0, .9, 0, 0, .06); put(P, boite(.45, .45, .4), col, .9, 1.1, 0, 0, .04); if (genre === 'vache') put(P, boite(.5, .3, .72), 0x2f2c2a, -.2, 1.05, 0, 0, 0); for (const [dx, dz] of [[-.5, -.2], [-.5, .2], [.5, -.2], [.5, .2]]) put(P, boite(.15, .5, .15), col, dx, .25, dz, 0, 0); }", "P => betailP(P, genre)"],
    ["poule(c.L, petit(c.ex), p[0], p[1], i * 2)", "piece(c.L, petit(c.ex), pouleP, p[0], .2, p[1], 'glisse', 'x', .6, .6, i * 2)"],
    ["P => { put(P, boite(.8, .4, .3), 0x8a5a2a, 0, .5, 0, 0, .04); put(P, boite(.3, .3, .26), 0x8a5a2a, .5, .7, 0, 0, .03); put(P, boite(.3, .08, .08), 0x8a5a2a, -.5, .6, 0, 0, 0); }", "chienP"],
    ["P => { put(P, boite(1.4, .7, 1), 0x6b4a2b, 0, .6, 0, 0, .05); put(P, sphere(.45, 1).scale(1.3, .6, 1), couleur, 0, 1.05, 0, 0, .03); for (const [dx, dz] of [[-.45, -.5], [.45, -.5], [-.45, .5], [.45, .5]]) put(P, cyl(.2, .2, .1, 8).rotateX(Math.PI / 2), FER, dx, .2, dz, 0, 0); homme(P, -1.4, 0, { tunique: c.habit(), cheveux: c.cheveux() }); }", "P => wagonnetP(P, couleur, c.habit(), c.cheveux())"],
    ["put(P, cyl(.55, .55, 2.2, 10).rotateZ(Math.PI / 2), 0x2f2c2a, 0, 1.1, 0, 0, .06); put(P, boite(1, 1.4, 1.1), 0x2f2c2a, -1.4, 1.2, 0, 0, .06); put(P, cyl(.2, .28, .8, 8), 0x2f2c2a, .7, 1.9, 0, 0, .04);\n      for (const x of [-4, -6.6]) put(P, boite(2.4, 1.2, 1.1), [0x6a2a2a, 0x2f4f6a][x < -5 ? 1 : 0], x, 1.1, 0, 0, .06);\n      for (const x of [.6, -.6, -1.6, -3.4, -4.6, -6, -7.2]) for (const z of [-.5, .5]) put(P, cyl(.3, .3, .1, 10).rotateX(Math.PI / 2), FER, x, .35, z, 0, 0);", "trainP(P);"],
    ["put(P, cone(.55, .3, 8), PAILLE, 0, 1.98, 0, 0, .03); put(P, cyl(.3, .22, .45, 8), 0xb08a3e, -.35, 1, .1, 0, .03);", "recolteP(P);"],
    ["function robe(P, x, couleur, coiffe, cheveux = 0x4a3322) {", "function robe0(P, x, couleur, coiffe, cheveux = 0x4a3322) { // (d'origine, plus appelée : robe vient de refaits_vie.js)"],
    ["function assis(L, P0, x, z, ry, roy) {", "function assis0(L, P0, x, z, ry, roy) { // (d'origine, plus appelée : assis vient de refaits_vie.js)"],
    ["put(L, boite(0.5, 0.3, 1.4), 0x7a6a52, x, 0.3, z, 0, 0.04); put(L, sphere(0.26, 1), PEAU, x, 0.5, z - 0.9, 0, 0.04); tete(L, P0, x + 0.5, 0.25, z - 0.9, roy);", "couche(L, x, z);"],
    ["pignon(L, 2.4, 2.8, 1.9, 0xeee6d2, x, 0.25, z)", "tenteP(L, x, 0.25, z)"],
    ["for (let k = 0; k < 3; k++) { const a = k * 2.1; put(L, boite(0.09, 2.3, 0.09).rotateZ(0.24), BOIS, x + Math.cos(a) * 0.32, 1.35, z + Math.sin(a) * 0.32, -a, 0); }", "faisceauP(L, x, z);"],
    ["feuDeCamp(L, ex, 0.2, 0.2, 1);", "foyerP(L, 0.2, 0.2); flamme(L, ex, 0.2, 0.75, 0.2, 1); fum(ex, 0.2, 1.6, 0.2, true);"],
    ["for (const a of [0, 2.1, 4.2]) put(L, boite(0.07, 1.6, 0.07).rotateZ(0.25), BOIS, 2 + Math.cos(a) * 0.4, 1.05, 1.4 + Math.sin(a) * 0.4, -a, 0);\n    put(L, cyl(0.45, 0.35, 0.5, 10), 0x3a3a3a, 2, 1.3, 1.4, 0, 0.04);", "marmiteP(L, 2, 1.4);"],
    ["put(L, cyl(0.45, 0.45, 0.6, 10), roy, -3, 0.55, 1.8, 0, 0.04); put(L, cyl(0.47, 0.47, 0.06, 10), BLANC, -3, 0.86, 1.8, 0, 0);", "tambourP(L, -3, 1.8, roy);"],
  ],
  // chantiers.js : ouvriers, échafaudage, tas de matériaux, chèvre, grue, fourgons
  "chantiers.js": [
    ["import { piece } from './modernes.js';", "import { piece } from './modernes.js';\nimport { ouvrier, porteur2, echafaudageP, chevreP, chargeLeveeP, matGrueP, flecheGrueP, fourgon } from './refaits_vie.js';"],
    ["function ouvrier(P, ancien, porte = false) {", "function ouvrier0(P, ancien, porte = false) { // (d'origine, plus appelé : ouvrier vient de refaits_vie.js)"],
    ["for (const [x, z] of [[-w / 2, -d / 2], [w / 2, -d / 2], [-w / 2, d / 2], [w / 2, d / 2], [0, d / 2], [0, -d / 2]]) put(L, boite(0.14, h, 0.14), ancien ? BOIS : 0x9aa3ad, x, h / 2, z, 0, 0.02);\n    for (let e = 1; e <= etages; e++) {\n      const y = Math.min(h, e * 1.6);\n      put(L, boite(w + 0.3, 0.08, 0.5), PLANCHE, 0, y, d / 2 + 0.25, 0, 0.02);\n      put(L, boite(0.5, 0.08, d + 0.3), PLANCHE, w / 2 + 0.25, y, 0, 0, 0.02);\n    }\n    // tas de matériaux au pied\n    put(L, boite(1.2, 0.5, 0.9), ancien ? 0xcdbb8e : 0xb5b0a4, -w / 2 - 1.2, 0.25, d / 2 + 1, 0.3, 0.04);\n    put(L, cyl(0.25, 0.25, 1.6, 6).rotateZ(Math.PI / 2), BOIS, -w / 2 - 1.1, 0.25, d / 2 + 2, 0.2, 0.03);", "echafaudageP(L, w, d, h, etages, ancien); // poteaux, planchers, garde-corps, échelle, et le tas de matériaux au pied"],
    ["for (const a of [0, 2.1, 4.2]) put(L, boite(0.12, mat * 1.05, 0.12).rotateZ(0.18), BOIS, gx + Math.cos(a) * 0.5, mat / 2, gz + Math.sin(a) * 0.5, -a, 0.02);", "chevreP(L, gx, gz, mat);"],
    ["P => { put(P, boite(0.03, 1.2, 0.03), 0x3a3a3a, 0, -0.6, 0, 0, 0); put(P, boite(0.5, 0.35, 0.5), 0xcdbb8e, 0, -1.3, 0, 0, 0.03); }", "chargeLeveeP"],
    ["put(L, boite(0.55, mat, 0.55), 0xf2c94c, gx, mat / 2, gz, 0, 0.04);", "matGrueP(L, gx, gz, mat);"],
    ["put(P, boite(9, 0.45, 0.45), 0xf2c94c, 2.5, 0, 0, 0, 0.04); put(P, boite(1.3, 1.1, 1.1), 0x6b6f75, -2.4, -0.4, 0, 0, 0.04);\n        put(P, boite(0.05, 2.5, 0.05), 0x3a3a3a, 5.5, -1.25, 0, 0, 0); put(P, boite(0.8, 0.4, 0.6), 0xb5b0a4, 5.5, -2.7, 0, 0, 0.03);", "flecheGrueP(P);"],
    ["{ put(L, boite(1.3, 1.1, 2.4), 0x2f4a7a, x, 0.75, 9, 0, 0.05); put(L, boite(1.2, 0.4, 0.9), 0xd9e8f2, x, 1.1, 9.8, 0, 0.03); }", "fourgon(L, x, 9);"],
    ["const porteur2 = P => {", "const porteur20 = P => {"],
  ],
  // faune.js : la forme des ailes et des poissons (matériaux d'une seule couleur)
  "faune.js": [
    ["import { climat } from './vie.js';", "import { climat } from './vie.js';\nimport { aileFaune, ombrePoisson, poissonSaut } from './refaits_vie.js';"],
    ["const AILE = new THREE.BoxGeometry(0.16, 0.012, 0.04);", "const AILE = aileFaune();"],
    ["const POISSON = new THREE.CylinderGeometry(1, 1, 0.002, 6).scale(1, 1, 0.4);", "const POISSON = ombrePoisson();"],
    ["inst(new THREE.SphereGeometry(1, 6, 4).scale(1, 0.4, 0.35), M_SAUT, 1)", "inst(poissonSaut(), M_SAUT, 1)"],
  ],
};
