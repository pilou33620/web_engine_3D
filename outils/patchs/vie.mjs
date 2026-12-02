// Lot « vie » : vie.js, animations.js, chantiers.js et faune.js (copies de web_engine) dessinent leurs gens, leurs bêtes, leurs attelages,
// leurs barques, leurs bivouacs et leurs chantiers avec la géométrie du moteur (src/rendu/refaits_vie.js). Seuls les endroits où une forme
// est construite changent : trajets, horaires, météo, placement et animation restent ceux de web_engine. Rejoué par outils/patch-rendu.mjs.
import { readFileSync } from 'node:fs';
// Troisième passe : les blocs de vie.js qui fabriquaient encore des boîtes pour rien (la table MODELES d'origine, écrasée par MODELES_VIE ; les
// pièces du bivouac et du tambour, remplacées par bivouacVie et tambourVie) sont retirés. Trop longs pour être recopiés ici : le motif est
// relevé dans le fichier, de debut à fin compris ; rien si le remplacement y est déjà, une erreur si web_engine a déplacé le code.
const VIE0 = readFileSync(new URL('../../src/rendu/vie.js', import.meta.url), 'utf8');
const retire = (debut, fin, par) => {
  if (VIE0.includes(par)) return [];
  const a = VIE0.indexOf(debut), b = VIE0.indexOf(fin, a);
  if (a < 0 || b < 0) throw new Error(`vie.js : bloc introuvable — ${debut.slice(0, 60)}`);
  return [[VIE0.slice(a, b + fin.length), par]];
};
export default {
  // vie.js : la table des acteurs (MODELES) reçoit ceux du moteur ; troupe() ajoute telle quelle une pièce sans couleur ; bivouac, tambour, corde à linge
  "vie.js": [
    ["import { MAT, CONT, toon, put, fige, lot, fusion, boite, cyl, cone, sphere, jeter } from './toon.js';", "import { MAT, CONT, toon, put, fige, lot, fusion, boite, cyl, cone, sphere, jeter } from './toon.js';\nimport { MODELES_VIE, bivouacVie, tambourVie, cordeVie } from './refaits_vie.js';"],
    ["for (const [g, x, y, z, c] of modeles[nom]) put(L, g, c, x, y, z, 0, 0.09);", "for (const [g, x, y, z, c] of modeles[nom]) c === undefined ? L.g.push(g) : put(L, g, c, x, y, z, 0, 0.09); // (sans couleur : une géométrie du moteur, déjà colorée par sommet)"],
    ["const TROUPE = troupe(MODELES);", "Object.assign(MODELES, MODELES_VIE); // les gens, les bêtes, les attelages et les barques du moteur, sous les mêmes noms\nconst TROUPE = troupe(MODELES);"],
    ["for (const o of [-0.13, 0.13]) put(L, new THREE.BoxGeometry(0.008, 0.12, 0.008), 0x8b5a2b, o, 0.06, 0, 0, 0.003); put(L, new THREE.BoxGeometry(0.26, 0.003, 0.003), 0xe9e2d0, 0, 0.115, 0, 0, 0);", "L.g.push(cordeVie());"],
    ["const biv = fige(L, scene); biv.matrixAutoUpdate = false;", "L.g = [bivouacVie(r)]; const biv = fige(L, scene); biv.matrixAutoUpdate = false; // (le bivouac du moteur à la place des pièces ci-dessus)"],
    ["const tambour = fige(Lt, scene);", "Lt.g = [tambourVie(r)]; const tambour = fige(Lt, scene);"],
    // deuxième passe : guirlandes, clocheton et cloche, fleurs, bonshommes de neige, voie ferrée, draps, épis, flamme du bivouac
    ["const ECH = 0.04, ECH_BAT = 0.1, DALLE = 0.025, MER = -0.15;", "import { guirlandeVie, clochetonVie, clocheVie, fleurVie, bonhommeVie, traverseVie, railVie, drapVie, epiVie, flammeVie } from './refaits_vie.js';\nconst ECH = 0.04, ECH_BAT = 0.1, DALLE = 0.025, MER = -0.15;"],
    ["for (let i = 0; i <= n; i++) { const f = i / n, y = 5.6 - Math.sin(f * Math.PI) * 1.1; put(L, cone(0.22, 0.4, 3), cs[i % cs.length], ax + (bx - ax) * f, y - 0.2, az + (bz - az) * f, 0, 0); }", "guirlandeVie(L, ax, az, bx, bz, cs);"],
    ["decorBat(R, L => { for (const x of [-0.5, 0.5]) put(L, boite(0.15, 1.2, 0.15), 0xefe3c6, x, 6.4, 3.5, 0, 0.1); put(L, cone(0.8, 0.6, 4), 0x5d6f80, 0, 7.3, 3.5, Math.PI / 4, 0.1); });", "decorBat(R, clochetonVie);"],
    ["put(Lc, new THREE.ConeGeometry(0.32, 0.5, 10).translate(0, -0.45, 0), 0xb08d57, 0, 0, 0, 0, 0.06); put(Lc, sphere(0.12, 0), 0x6a5030, 0, -0.75, 0, 0, 0);", "clocheVie(Lc);"],
    ["put(FLEURS, sphere(0.014, 0), [0xff7ab8, 0xffd34d, 0xffffff, 0xb57bff][n % 4], k.x + Math.cos(a) * l, y + 0.012, k.z + Math.sin(a) * l, 0, 0);", "fleurVie(FLEURS, [0xff7ab8, 0xffd34d, 0xffffff, 0xb57bff][n % 4], k.x + Math.cos(a) * l, y + 0.014, k.z + Math.sin(a) * l);"],
    ["put(NEIGE, sphere(0.036, 1), 0xf6f8fb, x, y + 0.018, z, 0, 0.003); put(NEIGE, sphere(0.026, 1), 0xf6f8fb, x, y + 0.046, z, 0, 0.003); put(NEIGE, sphere(0.018, 1), 0xf6f8fb, x, y + 0.068, z, 0, 0.003);\n    put(NEIGE, new THREE.CylinderGeometry(0.012, 0.014, 0.02, 8), 0x1f1f1f, x, y + 0.088, z, 0, 0.002); put(NEIGE, new THREE.ConeGeometry(0.004, 0.016, 5).rotateZ(-Math.PI / 2), 0xf08a30, x + 0.012, y + 0.07, z, 0, 0);", "bonhommeVie(NEIGE, x, y, z);"],
    ["put(L, ruban(RAIL.pts, RAIL.ys, 0.065, 0), 0x9a948a, 0, 0, 0, 0, 0); // ballast", "put(L, ruban(RAIL.pts, RAIL.ys, 0.076, -0.006), 0x857f74, 0, 0, 0, 0, 0); put(L, ruban(RAIL.pts, RAIL.ys, 0.058, 0), 0xa39d92, 0, 0, 0, 0, 0); // ballast : le talus, plus sombre, sous le lit de pierres"],
    ["put(L, new THREE.BoxGeometry(0.026, 0.008, 0.13), 0x5b3a1e, p.x, p.y + 0.002, p.z, p.cap, 0);", "traverseVie(L, p.x, p.y + 0.002, p.z, p.cap);"],
    ["put(L, new THREE.BoxGeometry(l + 0.004, 0.01, 0.008), 0x8a8f96, (ax + bx) / 2 + px * o, y, (az + bz) / 2 + pz * o, cp, 0);", "railVie(L, l + 0.004, (ax + bx) / 2 + px * o, y, (az + bz) / 2 + pz * o, cp);"],
    ["DRAP = new THREE.PlaneGeometry(0.045, 0.05).translate(0, -0.025, 0);", "DRAP = drapVie();"],
    ["const BLE_GEO = new THREE.ConeGeometry(0.012, 0.06, 4).translate(0, 0.03, 0)", "const BLE_GEO = epiVie()"],
    ["new THREE.ConeGeometry(0.4, 1.1, 6).translate(0, 0.55, 0)", "flammeVie()"],
    // troisième passe : plus aucune boîte de web_engine fabriquée pour rien
    ...retire("const PATTES = (dx, dz, h, w, c) =>", "\n};\n", "const MODELES = {}; // (la table d'origine, en boîtes, est retirée : les acteurs sont ceux du moteur, MODELES_VIE, ajoutés plus bas)\n"),
    ...retire("  [[-3, -2, r], [0.2, -3.4, 0xe9e2d0], [3.2, -2, r], [-2.6, 2.2, 0xe9e2d0]].forEach(([x, z, c]) => { put(L, cone(", "// sentinelle\n", "  // (tentes, foyer, faisceau de fusils et sentinelle : bivouacVie, ci-dessous)\n"),
    ...retire("  for (const [g, x, y, z, c] of [[boite(0.24, 0.9, 0.3), 0, 0.45, 0.16, 0xf2efe6]", "put(Lt, g, c, x, y, z, 0, 0.09);\n", "  // (le tambour et sa caisse : tambourVie, ci-dessous)\n"),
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
    ["P => { put(P, boite(.8, .4, .3), 0x8a5a2a, 0, .5, 0, 0, .04); put(P, boite(.3, .3, .26), 0x8a5a2a, .5, .7, 0, 0, .03); put(P, boite(.3, .08, .08), 0x8a5a2a, -.5, .6, 0, 0, 0); }", "P => chienP(P)"], // (pas le nom seul : la ligne d'import le contient déjà, le patch serait pris pour appliqué)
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
    // deuxième passe : bordages et proue, pompe, tambour et baguettes, cloche, croix, bicorne, serpe, volant, manège, cuillère, cartes, poitrine
    ["import { fum } from './modernes.js';", "import { fum } from './modernes.js';\nimport { bordageP, proueP, pompeP, caisseP, baguetteP, clocheSeminaireP, croixP, coiffeDouanierP, serpeP, brasP, volantP, brasManegeP, cuillereP, cartesP, poitrineP } from './refaits_vie.js';"],
    ["put(P, pan(L2), col, 0, y, s * r(0) * f, 0, .03);", "bordageP(P, L2, s, col, 0, y, s * r(0) * f);"],
    ["put(P, pan(Math.hypot(x1 - x0, z1 - z0) + .1), col, (x0 + x1) / 2, y, (z0 + z1) / 2, -Math.atan2(z1 - z0, x1 - x0), .03);", "bordageP(P, Math.hypot(x1 - x0, z1 - z0) + .1, s, col, (x0 + x1) / 2, y, (z0 + z1) / 2, -Math.atan2(z1 - z0, x1 - x0));"],
    ["const pr = cone(C.lr * .48, 1.8, 4); pr.rotateY(Math.PI / 4); pr.rotateZ(-Math.PI / 2); pr.scale(1, C.h / (C.lr * .68), 1);\n          put(P, pr, col, L2 * .9 + .85, C.h / 2 + .1, 0, 0, .05);\n          put(P, boite(.3, C.h, C.lr * .7), col, -L2 * .9 - .1, C.h / 2 + .1, 0, 0, .05);\n          for (const s of [-1, 1]) put(P, boite(L2 * 1.6, .18, .06), 0x2b2b2b, 0, C.h - .25, s * (r(0) + .08), 0, 0);", "proueP(P, C, L2, r(0), col);"],
    ["P => { put(P, boite(3.4, .22, .22), c.ep === 'industrie' ? 0x3a3f44 : BOIS, .3, 0, 0, 0, .04); put(P, boite(.1, 1.3, .1), FER, 1.3, -.65, 0, 0, 0); put(P, boite(.1, .8, .5), BOIS, -1.3, -.4, 0, 0, .02); }", "P => pompeP(P, c.ep === 'industrie')"],
    ["put(P, cyl(.45, .45, .5, 10), 0xf2efe6, 0, 1.2, .6, 0, .04); put(P, cyl(.47, .47, .1, 10), c.roy, 0, 1.45, .6, 0, 0);", "caisseP(P, 0, .92, .6, c.roy);"],
    ["P => put(P, boite(.08, .08, .6), BOIS, 0, 0, .3, 0, 0)", "P => baguetteP(P)"],
    ["P => { put(P, boite(1.1, .14, .14), BOIS, 0, 0, 0, 0, .03); put(P, cyl(.18, .4, .65, 10), 0xc9a24a, 0, -.42, 0, 0, .05); put(P, sphere(.09, 0), 0x3a3a3a, 0, -.8, 0, 0, 0); }", "P => clocheSeminaireP(P)"],
    ["put(P, boite(.08, 2.6, .08), 0x8a6a3a, .3, 1.5, .3, 0, 0); put(P, boite(.08, .08, .6), 0xc9a24a, .3, 2.5, .3, 0, 0);", "croixP(P, .3, .3);"],
    ["put(P, boite(.62, .2, .3), 0x1f1f1f, 0, 1.92, 0, 0, .02);", "coiffeDouanierP(P);"],
    ["P => { put(P, boite(.5, .1, .1), BOIS, .25, 0, 0, 0, .02); put(P, boite(.45, .22, .06), 0xd9d9d9, .7, 0, 0, 0, .02); }", "P => serpeP(P)"],
    ["P => put(P, boite(.55, .14, .14), 0xf0c9a0, .28, 0, 0, 0, .02)", "P => brasP(P)"],
    ["P => { const r = cyl(1.3, 1.3, .25, 14); r.rotateX(Math.PI / 2); put(P, r, 0x3a3f44, 0, 0, 0, 0, .06); for (const a of [0, Math.PI / 2]) put(P, boite(2.4, .3, .3).rotateZ(a), 0x5a6066, 0, 0, .16, 0, 0); }", "P => volantP(P)"],
    ["put(P, boite(2.3, .16, .16), BOIS, 1.15, 0, 0, 0, .03);", "brasManegeP(P);"],
    ["P => put(P, boite(0.9, 0.07, 0.07), BOIS, -0.45, 0, 0, 0, 0)", "P => cuillereP(P)"],
    ["P => put(P, boite(0.3, 0.4, 0.04), BLANC, 0, 0, 0, 0, 0.02)", "P => cartesP(P)"],
    ["P => put(P, boite(0.7, 0.4, 1.1), P0.habit === 'capote' ? 0x5a6a86 : roy, 0, 0, 0, 0, 0.05)", "P => poitrineP(P, P0.habit === 'capote' ? 0x5a6a86 : roy)"],
  ],
  // chantiers.js : ouvriers, échafaudage, tas de matériaux, chèvre, grue, fourgons
  "chantiers.js": [
    ["import { piece } from './modernes.js';", "import { piece } from './modernes.js';\nimport { ouvrier, porteur2, echafaudageP, chevreP, chargeLeveeP, matGrueP, flecheGrueP, fourgon } from './refaits_vie.js';"],
    ["function ouvrier(P, ancien, porte = false) {", "function ouvrier0(P, ancien, porte = false) { // (d'origine, plus appelé : ouvrier vient de refaits_vie.js)"],
    ["for (const [x, z] of [[-w / 2, -d / 2], [w / 2, -d / 2], [-w / 2, d / 2], [w / 2, d / 2], [0, d / 2], [0, -d / 2]]) put(L, boite(0.14, h, 0.14), ancien ? BOIS : 0x9aa3ad, x, h / 2, z, 0, 0.02);\n    for (let e = 1; e <= etages; e++) {\n      const y = Math.min(h, e * 1.6);\n      put(L, boite(w + 0.3, 0.08, 0.5), PLANCHE, 0, y, d / 2 + 0.25, 0, 0.02);\n      put(L, boite(0.5, 0.08, d + 0.3), PLANCHE, w / 2 + 0.25, y, 0, 0, 0.02);\n    }\n    // tas de matériaux au pied\n    put(L, boite(1.2, 0.5, 0.9), ancien ? 0xcdbb8e : 0xb5b0a4, -w / 2 - 1.2, 0.25, d / 2 + 1, 0.3, 0.04);\n    put(L, cyl(0.25, 0.25, 1.6, 6).rotateZ(Math.PI / 2), BOIS, -w / 2 - 1.1, 0.25, d / 2 + 2, 0.2, 0.03);", "echafaudageP(L, w, d, h, etages, ancien); // poteaux, planchers, garde-corps, échelle, et le tas de matériaux au pied"],
    ["for (const a of [0, 2.1, 4.2]) put(L, boite(0.12, mat * 1.05, 0.12).rotateZ(0.18), BOIS, gx + Math.cos(a) * 0.5, mat / 2, gz + Math.sin(a) * 0.5, -a, 0.02);", "chevreP(L, gx, gz, mat);"],
    ["P => { put(P, boite(0.03, 1.2, 0.03), 0x3a3a3a, 0, -0.6, 0, 0, 0); put(P, boite(0.5, 0.35, 0.5), 0xcdbb8e, 0, -1.3, 0, 0, 0.03); }", "P => chargeLeveeP(P)"],
    ["put(L, boite(0.55, mat, 0.55), 0xf2c94c, gx, mat / 2, gz, 0, 0.04);", "matGrueP(L, gx, gz, mat);"],
    ["put(P, boite(9, 0.45, 0.45), 0xf2c94c, 2.5, 0, 0, 0, 0.04); put(P, boite(1.3, 1.1, 1.1), 0x6b6f75, -2.4, -0.4, 0, 0, 0.04);\n        put(P, boite(0.05, 2.5, 0.05), 0x3a3a3a, 5.5, -1.25, 0, 0, 0); put(P, boite(0.8, 0.4, 0.6), 0xb5b0a4, 5.5, -2.7, 0, 0, 0.03);", "flecheGrueP(P);"],
    ["{ put(L, boite(1.3, 1.1, 2.4), 0x2f4a7a, x, 0.75, 9, 0, 0.05); put(L, boite(1.2, 0.4, 0.9), 0xd9e8f2, x, 1.1, 9.8, 0, 0.03); }", "fourgon(L, x, 9);"],
    ["const porteur2 = P => {", "const porteur20 = P => {"],
    // deuxième passe : massette, banderoles, pancartes, brasero, grille, porte-voix, gyrophare
    ["const PEAU = 0xf0c9a0, BOIS = 0x8a6a42, PLANCHE = 0xb08a58;", "import { massetteP, banderoleGreveP, pancarteP, braseroP, flammeBraseroP, pancarteSoleilP, grilleP, banderolePorteeP, porteVoixP, gyrophareP } from './refaits_vie.js';\nconst PEAU = 0xf0c9a0, BOIS = 0x8a6a42, PLANCHE = 0xb08a58;"],
    ["put(P, boite(0.08, 0.6, 0.08), BOIS, 0.35, 1.2, 0.2, 0, 0.02);", "massetteP(P);"],
    ["put(L, boite(3.2, 0.9, 0.05), 0xf2efe6, 0, 1.5, 6.6, 0, 0.03);  // banderole\n    put(L, boite(0.9, 0.18, 0.06), 0xd9573b, -0.7, 1.75, 6.57, 0, 0); put(L, boite(1.1, 0.18, 0.06), 0xd9573b, 0.7, 1.5, 6.57, 0, 0);\n    for (const x of [-1.6, 1.6]) put(L, boite(0.08, 2, 0.08), BOIS, x, 1, 6.6, 0, 0.02);", "banderoleGreveP(L);  // banderole, slogans et piquets"],
    ["put(P, boite(0.06, 1.4, 0.06), BOIS, 0.3, 1.5, 0.15, 0, 0.02); put(P, boite(0.7, 0.5, 0.05), [0xf2c94c, 0xffffff, 0xd9573b][k % 3], 0.3, 2.3, 0.15, 0, 0.03);", "pancarteP(P, [0xf2c94c, 0xffffff, 0xd9573b][k % 3]);"],
    ["put(L, cyl(0.35, 0.3, 0.6, 8), 0x3a3a3a, -3.8, 0.3, 7.6, 0, 0.03);", "braseroP(L, -3.8, 7.6);"],
    ["P => put(P, cyl(0.02, 0.28, 0.6, 6), 0xff8a2a, 0, 0.3, 0, 0, 0)", "P => flammeBraseroP(P)"],
    ["const SOLEIL = P => { put(P, boite(0.06, 1.5, 0.06), BOIS, 0.3, 1.5, 0.15, 0, 0.02); put(P, cyl(0.42, 0.42, 0.05, 12).rotateX(Math.PI / 2), 0xf2c94c, 0.3, 2.4, 0.15, 0, 0.03); put(P, cyl(0.2, 0.2, 0.06, 10).rotateX(Math.PI / 2), 0xd9322a, 0.3, 2.4, 0.15, 0, 0); };", "const SOLEIL = pancarteSoleilP;"],
    ["for (let x = -4; x <= 4; x += 1) put(L, boite(0.06, 1.3, 0.06), 0x8d96a0, x, 0.65, 6, 0, 0);\n    put(L, boite(8.1, 0.06, 0.06), 0x8d96a0, 0, 1.25, 6, 0, 0);", "grilleP(L);"],
    ["put(P, boite(2.2, 0.7, 0.05), 0xf2efe6, 1.1, 1.7, 0.2, 0, 0.03); put(P, boite(1.4, 0.2, 0.06), 0xd9322a, 1.1, 1.75, 0.18, 0, 0);", "banderolePorteeP(P);"],
    ["put(P, cyl(0.08, 0.2, 0.4, 8).rotateZ(Math.PI / 2), 0xf6f6f1, 0.4, 1.55, 0.2, 0, 0.02);", "porteVoixP(P);"],
    ["P => put(P, boite(0.4, 0.15, 0.2), 0x3f8fff, 0, 0, 0, 0, 0)", "P => gyrophareP(P)"],
  ],
  // faune.js : la forme des ailes et des poissons (matériaux d'une seule couleur)
  "faune.js": [
    ["import { climat } from './vie.js';", "import { climat } from './vie.js';\nimport { aileFaune, ombrePoisson, poissonSaut } from './refaits_vie.js';"],
    ["const AILE = new THREE.BoxGeometry(0.16, 0.012, 0.04);", "const AILE = aileFaune();"],
    ["const POISSON = new THREE.CylinderGeometry(1, 1, 0.002, 6).scale(1, 1, 0.4);", "const POISSON = ombrePoisson();"],
    ["inst(new THREE.SphereGeometry(1, 6, 4).scale(1, 0.4, 0.35), M_SAUT, 1)", "inst(poissonSaut(), M_SAUT, 1)"],
  ],
  // quartiers0.js : la troupe des quartiers proches : la table des personnages reçoit ceux du moteur, et mod() les demande d'abord au moteur
  "quartiers0.js": [
    ["import { piecesMarche, casesMarelle, ETALS, ROND, QUARTIER } from './modeles.js';", "import { piecesMarche, casesMarelle, ETALS, ROND, QUARTIER } from './modeles.js';\nimport { MODELES_QUARTIERS, modeleQuartier } from './refaits_vie.js';"],
    ["const mod = (nom, f) => { if (!MODELES[nom]) MODELES[nom] = f(); return nom; };", "const mod = (nom, f) => { if (!MODELES[nom]) MODELES[nom] = modeleQuartier(nom) || f(); return nom; }; // (le modèle du moteur s'il en existe un sous ce nom, sinon celui d'ici)"],
    ["const TROUPE = troupe(MODELES, MAX_PERSOS, false);", "Object.assign(MODELES, MODELES_QUARTIERS); // les gens, les bêtes et les objets du moteur, sous les mêmes noms\nconst TROUPE = troupe(MODELES, MAX_PERSOS, false);"],
  ],
  // antiques0.js : les aides des bâtiments et des bivouacs antiques (exportées vers les autres modules) dessinent avec le moteur, sous la même signature
  "antiques0.js": [
    ["import { piece, oiseaux, fum, arbreVent, arbre, sol } from './modernes.js';", "import { piece, oiseaux, fum, arbreVent, arbre, sol } from './modernes.js';\nimport { homme, cheval, chariot, ane, poisson, pignonP, cavalierP, maisonRondeP, maisonLongueP, dormeurP, poitrineP, foyerP, marmiteP, cuillereP, flammeP, pouleP, moutonP, outilP, chargeP, torcheP, tasDeBoisP, cypresP, etalP, charretteBacheeP } from './refaits_vie.js';"],
    ["function homme(P, x, z, o = {}) {", "function homme0(P, x, z, o = {}) { // (d'origine, plus appelé : homme vient de refaits_vie.js)"],
    ["function cheval(P, x, z, robe = 0x7a5233) {", "function cheval0(P, x, z, robe = 0x7a5233) { // (d'origine, plus appelé : cheval vient de refaits_vie.js)"],
    ["function poisson(P, x, y, z, rz = 0, col = 0x9ab8c8) {", "function poisson0(P, x, y, z, rz = 0, col = 0x9ab8c8) { // (d'origine, plus appelé : poisson vient de refaits_vie.js)"],
    ["function chariot(P, charge = 0x8a6a42) {", "function chariot0(P, charge = 0x8a6a42) { // (d'origine, plus appelé : chariot vient de refaits_vie.js)"],
    ["function ane(P, x, z) {", "function ane0(P, x, z) { // (d'origine, plus appelé : ane vient de refaits_vie.js)"],
    ["function pignon(L, w, d, h, col, x, y, z, ry = 0) {", "function pignon(L, w, d, h, col, x, y, z, ry = 0) { pignonP(L, w, d, h, col, x, y, z, ry); }\nfunction pignon0(L, w, d, h, col, x, y, z, ry = 0) { // (d'origine, plus appelée)"],
    ["function cavalier(P, x, z, robe, tunique, tete, bouclier) {", "function cavalier(P, x, z, robe, tunique, tete, bouclier) { cavalierP(P, x, z, robe, tunique, tete, bouclier); }\nfunction cavalier0(P, x, z, robe, tunique, tete, bouclier) { // (d'origine, plus appelée)"],
    ["function etal(L, x, z, toit = CHAUME) {", "function etal(L, x, z, toit = CHAUME) { etalP(L, x, z, toit); }\nfunction etal0(L, x, z, toit = CHAUME) { // (d'origine, plus appelée)"],
    ["function maisonRonde(L, ex, x, z, r = 2.6, hm = 2.9) {", "function maisonRonde(L, ex, x, z, r = 2.6, hm = 2.9) { maisonRondeP(L, x, z, r, hm); fum(ex, x, hm + .6 + r * 1.45, z, true); }\nfunction maisonRonde0(L, ex, x, z, r = 2.6, hm = 2.9) { // (d'origine, plus appelée)"],
    ["function maisonLongue(L, ex, x, z, lg = 7.4, pf = 3.6, hm = 2.2) {", "function maisonLongue(L, ex, x, z, lg = 7.4, pf = 3.6, hm = 2.2) { maisonLongueP(L, x, z, lg, pf, hm); fum(ex, x - lg / 4, hm + 3, z, true); }\nfunction maisonLongue0(L, ex, x, z, lg = 7.4, pf = 3.6, hm = 2.2) { // (d'origine, plus appelée)"],
    ["function dormeur(L, ex, x, z, tunique, cheveux) {", "function dormeur(L, ex, x, z, tunique, cheveux) { dormeurP(L, x, z, cheveux); piece(L, ex, P => poitrineP(P, tunique, true), x, .62, z, 'pulse', 'y', .05, 2.2, x); }\nfunction dormeur0(L, ex, x, z, tunique, cheveux) { // (d'origine, plus appelée)"],
    ["function feuDeCamp(L, ex, x, z, s = 1) {", "function feuDeCamp(L, ex, x, z, s = 1) { foyerP(L, x, z, s, .13); flamme(L, ex, x, .75, z, s); fum(ex, x, 1.6, z, true); }\nfunction feuDeCamp0(L, ex, x, z, s = 1) { // (d'origine, plus appelée)"],
    ["function marmite(L, ex, x, z, tunique, cheveux, casque) {", "function marmite(L, ex, x, z, tunique, cheveux, casque) { marmiteP(L, x, z, .65); flamme(L, ex, x, .45, z, .6); homme(L, x + 1, z, { tunique, cheveux, casque }); piece(L, ex, cuillereP, x + .85, 1.35, z, 'oscille', 'y', .5, 2.5); }\nfunction marmite0(L, ex, x, z, tunique, cheveux, casque) { // (d'origine, plus appelée)"],
    ["function charrette(L, x, z, ry, toile = 0xe8dcc0) {", "function charrette(L, x, z, ry, toile = 0xe8dcc0) { charretteBacheeP(L, x, z, ry, toile); }\nfunction charrette0(L, x, z, ry, toile = 0xe8dcc0) { // (d'origine, plus appelée)"],
    ["P => { put(P, sphere(.3, 1).scale(1.2, 1, 1), 0xf6f4ee, 0, .35, 0, 0, .04); put(P, sphere(.14, 1), 0xd9573b, .32, .62, 0, 0, 0); }", "P => pouleP(P)"],
    ["P => { put(P, sphere(.6, 1).scale(1.3, .9, 1), 0xf3efe2, 0, .75, 0, 0, .06); put(P, boite(.4, .38, .34), 0x2f2c2a, .8, .9, 0, 0, .04); }", "P => moutonP(P)"],
    ["P => { put(P, cone(.35 * s, .9 * s, 6), FEU, 0, 0, 0, 0, 0); put(P, cone(.18 * s, .5 * s, 6), 0xffe27a, 0, -.1, 0, 0, 0); }", "P => flammeP(P, s)"],
    ["put(L, cyl(.07, .09, 2.2, 5), BOIS, x, 1.1, z, 0, .04); flamme(L, ex, x, 2.5, z, .6);", "torcheP(L, x, z); flamme(L, ex, x, 2.5, z, .6);"],
    ["for (let k = 0; k < 5; k++) put(L, cyl(.18, .18, 1.6, 6).rotateX(Math.PI / 2), BOIS2, x + (k % 3) * .38 - .38 + (k > 2 ? .19 : 0), .2 + (k > 2 ? .33 : 0), z, 0, .04);", "tasDeBoisP(L, x, z);"],
    ["P => { put(P, cyl(.15, .2, .8, 5), 0x6e4a2c, 0, .4, 0, 0, .05); put(P, cone(.7, 4, 7), 0x2f5f30, 0, 2.6, 0, 0, .1); }", "P => cypresP(P)"],
    ["const SAC = P => put(P, sphere(.42, 1).scale(1, .8, 1), PAILLE, -.05, 2.2, 0, 0, .05);", "const SAC = P => chargeP(P, 'sac');"],
    ["P => { put(P, boite(.8, .1, .1), BOIS2, .4, 0, 0, 0, .03); put(P, boite(.22, .3, .26), col, .82, 0, 0, 0, .04); }", "P => outilP(P, col)"],
  ],
};
