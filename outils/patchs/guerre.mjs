// Lot « guerre » : remparts.js, sieges.js, guerre_commun.js, forts.js et marine.js de web_engine gardent leur logique (tracé de l'enceinte, portes, brèche, plan du
// siège) ; leurs pièces sont dessinées par src/rendu/refaits_guerre.js. Les pièces d'origine restent derrière `ORIGINE` (faux).
const O = 'if (ORIGINE) ';
export default {
  'remparts.js': [
    ["import { campDe } from './sieges.js';", "import { campDe } from './sieges.js';\nimport { ORIGINE, pieux, creneaux, cordon, tourAngle, echauguette, canonRempart, porte, porteBois, echafaudage } from './refaits_guerre.js';"],
    // la palette du moteur : pierre claire, ardoise, tuile, bois, herbe du terre-plein
    ['ancien: { pierre: 0xd4bf8c, haut: 0xf2e8cc, toit: 0xa8553a, bois: 0x8a5a2e, h: 1 }', 'ancien: { pierre: 0xcfc4ac, haut: 0xdfd6c0, toit: 0xa8553a, bois: 0x7a5a3a, h: 1 }'],
    ['lumieres: { pierre: 0xd2c3a0, haut: 0xf6f0de, toit: ARDOISE, bois: 0xa0703c, h: 1 }', 'lumieres: { pierre: 0xcfc4ac, haut: 0xe6dfcc, toit: ARDOISE, bois: 0x8a5a3a, h: 1 }'],
    ['empire: { pierre: 0xcbc5b4, haut: 0xe2ddd0, toit: null, bois: 0x8c7d68, h: 0.95 }', 'empire: { pierre: 0xc4bca8, haut: 0xb8ad94, toit: null, bois: 0x7a5a3a, h: 0.95 }'],
    ['industrie: { pierre: 0xa8553c, haut: 0x8a3f2c, toit: null, bois: 0x3d342c, h: 0.8 }', 'industrie: { pierre: 0xa0583e, haut: 0x8a4a34, toit: null, bois: 0x4a4654, h: 0.8 }'],
    ['HERBE = 0x9ab85c, TERRE = 0x8f744a, EAU_F = 0x3f93cc, GLACIS = 0xc6d98c', 'HERBE = 0x9fb44a, TERRE = 0x9c7a4a, EAU_F = 0x5fc0ee, GLACIS = 0xb4c866'],
    // palissade : les pieux du moteur à la place de la bande de bois et de ses pointes
    ['dalle(L, [o0, o1, i1, i0], yBas(j), yb + hp, st.bois, 0.008);', 'pieux(L, o0, o1, w, yBas(j), yb + hp, st, indus); ' + O + 'dalle(L, [o0, o1, i1, i0], yBas(j), yb + hp, st.bois, 0.008);'],
    ['      for (let s = a + 0.013; s < b - 0.006; s += 0.026) {', '      ' + O + 'for (let s = a + 0.013; s < b - 0.006; s += 0.026) {'],
    // courtines : cordon sous le parapet des remparts bastionnés ; merlons, cordon et meurtrières de la muraille
    ['dalle(L, [p0, p1, i1, i0], y1(j), y1(j) + 0.004, cap, 0);', 'dalle(L, [p0, p1, i1, i0], y1(j), y1(j) + 0.004, cap, 0);\n    if (niveau >= 3) cordon(L, o0, o1, y1(j), st);'],
    ["      if (EPOQUE !== 'empire') for (let s = a + 0.02;", "      creneaux(L, o0, o1, y1(j), pw, st, EPOQUE);\n      if (ORIGINE && EPOQUE !== 'empire') for (let s = a + 0.02;"],
    ['      if (indus) for (let s = a + 0.05;', '      if (ORIGINE && indus) for (let s = a + 0.05;'],
    // tours d'angle
    ['    putR(L, cyl(r, r * 1.08, y + ht - b, 12),', '    tourAngle(L, cx, b, cz, y + ht - b, r, st, EPOQUE, N[v][0] + N[(v - 1 + n) % n][0], N[v][1] + N[(v - 1 + n) % n][1]); if (!ORIGINE) return;\n    putR(L, cyl(r, r * 1.08, y + ht - b, 12),'],
    // bastions : cordon des faces, échauguette, pièces
    ['[S2, F2]]) { const l = Math.hypot(B[0] - A[0], B[1] - A[1]),', '[S2, F2]]) { cordon(L, A, B, yh, st); const l = Math.hypot(B[0] - A[0], B[1] - A[1]),'],
    ['putR(L, cyl(0.03, 0.024, 0.07, 8), st.haut, ex, yh + 0.035, ez, 0, 0.006); putR(L, cone(0.042, 0.06, 8),', 'echauguette(L, ex, yh, ez, st); ' + O + 'putR(L, cyl(0.03, 0.024, 0.07, 8), st.haut, ex, yh + 0.035, ez, 0, 0.006); ' + O + 'putR(L, cone(0.042, 0.06, 8),'],
    ['c = cyl(0.008, 0.012, 0.07, 6); c.rotateZ(-Math.PI / 2); putR(L, c,', 'c = cyl(0.008, 0.012, 0.07, 6); canonRempart(L, px, yh, pz, bi[0], bi[1], indus); ' + O + 'putR(L, c.rotateZ(-Math.PI / 2),'],
    // portes
    ['    if (niveau === 1) { // deux poteaux', '    if (niveau === 1) { porteBois(L, cx, y, cz, ry, g, H, st, EPOQUE); if (!ORIGINE) continue; // deux poteaux'],
    ['    if (niveau === 2) { // châtelet', '    if (niveau === 2) { porte(L, cx, y, cz, ry, g, w, H, st, niveau, EPOQUE, [o.s - g / 2 - (libre(j, 0.075) ? 0.062 : 0), U[j].l - o.s - g / 2 - (libre((j + 1) % n, 0.075) ? 0.062 : 0)]); if (!ORIGINE) continue; // châtelet'],
    ['    putR(L, boite(gw, gh, gd), indus ? st.pierre : st.haut,', '    porte(L, cx, y, cz, ry, g, w, H, st, niveau, EPOQUE);\n    ' + O + 'putR(L, boite(gw, gh, gd), indus ? st.pierre : st.haut,'],
    ['    putR(L, boite(g * 0.7, H * 0.65, 0.01),', '    ' + O + 'putR(L, boite(g * 0.7, H * 0.65, 0.01),'],
    ['    if (!indus) putR(L, cyl(0.06, 0.06, gw * 0.9, 3)', '    if (ORIGINE && !indus) putR(L, cyl(0.06, 0.06, gw * 0.9, 3)'],
    // échafaudages
    ['y = solEn((a[0] + b[0]) / 2, (a[1] + b[1]) / 2);\n    for (let s = 0.03;', 'y = solEn((a[0] + b[0]) / 2, (a[1] + b[1]) / 2);\n    echafaudage(L, a, b, y, H, j); if (!ORIGINE) continue;\n    for (let s = 0.03;'],
    // ──── deuxième passe : le corps des murs, leur dessus, les dehors (fossé, glacis, ponts), les passages d'eau, les flammes, la couleur du royaume
    ['const SQ3 = Math.sqrt(3), MER = -0.15;', "import { mur, dessus, parapet, rails, levee, banquette, plateforme, estacade, arche, fossePalissade, douve, fosse, flammes } from './refaits_guerre.js';\nimport { couleurDe } from './monde.js';\nconst SQ3 = Math.sqrt(3), MER = -0.15;"],
    // (st.roy : la couleur du royaume, pour l'oriflamme des portes)
    ["export function enceinte(parent, groupe, niveau, passages, EPOQUE, breche = null) {\n  const indus = EPOQUE === 'industrie', st = STYLE_REMP[EPOQUE] || STYLE_REMP.ancien;", "export function enceinte(parent, groupe, niveau, passages, EPOQUE, breche = null, roy = null) {\n  const indus = EPOQUE === 'industrie', st = { ...(STYLE_REMP[EPOQUE] || STYLE_REMP.ancien), roy };"],
    ['export function remparts(parent, mairie, groupe, niveau, pass, epoque, breche = null) {', 'export function remparts(parent, mairie, groupe, niveau, pass, epoque, breche = null, roy = null) {'],
    ['enceinte(g, niveau >= 3 ? groupe : [mairie], niveau, pass, epoque, breche);', 'enceinte(g, niveau >= 3 ? groupe : [mairie], niveau, pass, epoque, breche, roy);'],
    ['enceinte(g, [mairie], 2, pass, epoque);', 'enceinte(g, [mairie], 2, pass, epoque, null, roy);'],
    ['const cle = [v.fortif, travaux ? 1 : 0, ep,', 'const roy = couleurDe(v.proprio), cle = [roy, v.fortif, travaux ? 1 : 0, ep,'],
    ['remparts(groupe, v.case, intra, v.fortif, pass, ep, camp ? camp.cible : null);', 'remparts(groupe, v.case, intra, v.fortif, pass, ep, camp ? camp.cible : null, roy);'],
    ['remparts(groupe, v.case, groupeNeuf, v.fortif + 1, pass, ep);', 'remparts(groupe, v.case, groupeNeuf, v.fortif + 1, pass, ep, null, roy);'],
    // palissade : levée et banquette de terre en talus, lisses de fer
    ["if (EPOQUE === 'empire') dalle(L, [[o0[0] + nx * 0.03,", "if (EPOQUE === 'empire') (ORIGINE ? dalle : levee)(L, [[o0[0] + nx * 0.03,"],
    ["if (EPOQUE === 'lumieres') dalle(L, [i0, i1,", "if (EPOQUE === 'lumieres') (ORIGINE ? dalle : banquette)(L, [i0, i1,"],
    ['      if (indus) for (const hh of [0.022, 0.05]) dalle(', '      if (indus) rails(L, o0, o1, yb);\n      if (ORIGINE && indus) for (const hh of [0.022, 0.05]) dalle('],
    // courtines : le mur du moteur sur le même quadrilatère (parement dehors, coupes aux deux bouts, parement droit côté ville), son dessus, son parapet
    ['dalle(L, [o0, o1, i1, i0], yBas(j), y1(j), st.pierre, 0.013);', 'mur(L, [o0, o1, i1, i0], yBas(j), y1(j), st, [1, 0, 2, 0]); ' + O + 'dalle(L, [o0, o1, i1, i0], yBas(j), y1(j), st.pierre, 0.013);'],
    ['p1 = [o1[0] - nx * pw, o1[1] - nz * pw];\n    dalle(L, [p0', 'p1 = [o1[0] - nx * pw, o1[1] - nz * pw];\n    dessus(L, o0, o1, i1, i0, y1(j), pw, st, niveau);\n    ' + O + 'dalle(L, [p0'],
    ['dalle(L, [o0, o1, p1, p0], y1(j), y1(j) + 0.012, st.haut, 0.005);', O + 'dalle(L, [o0, o1, p1, p0], y1(j), y1(j) + 0.012, st.haut, 0.005);'],
    ['} else dalle(L, [o0, o1, p1, p0], y1(j), y1(j) + (indus ? 0.02 : 0.018), indus ? HERBE : st.haut, 0.006);', '} else { parapet(L, o0, o1, y1(j), pw, st, EPOQUE); ' + O + 'dalle(L, [o0, o1, p1, p0], y1(j), y1(j) + (indus ? 0.02 : 0.018), indus ? HERBE : st.haut, 0.006); }'],
    // bastions : corps (quatre parements, gorge côté ville, deux coupes sur les courtines), terre-plein, parapet et banquette des faces
    ['dalle(L, poly, yb, yh, st.pierre, 0.013);', 'mur(L, poly, yb, yh, st, [1, 1, 1, 1, 0, 2, 2, 0]); ' + O + 'dalle(L, poly, yb, yh, st.pierre, 0.013);'],
    ['dalle(L, decale(poly, -0.024), yh, yh + 0.004, cap, 0);', 'plateforme(L, decale(poly, -0.024), yh, cap); ' + O + 'dalle(L, decale(poly, -0.024), yh, yh + 0.004, cap, 0);'],
    ['|| 1; dalle(L, [A, B, [B[0] + ix * sg,', '|| 1; parapet(L, A, B, yh, 0.022, st, EPOQUE, true); ' + O + 'dalle(L, [A, B, [B[0] + ix * sg,'],
    // rivières : estacade ou arches
    ['      if (niveau === 1) { for (const s of [-1, 1]) putR(L, boite(0.02, H + 0.03, 0.02), st.bois,', '      if (!ORIGINE) { (niveau === 1 ? estacade : arche)(L, c, U[j], y, g, w, H, st, niveau, EPOQUE); continue; }\n      if (niveau === 1) { for (const s of [-1, 1]) putR(L, boite(0.02, H + 0.03, 0.02), st.bois,'],
    // dehors : fossé de la palissade ; fossé, chemin couvert, glacis et ponts des remparts bastionnés (fosse, appelé quand les demi-lunes sont connues)
    ['const pl = niveau === 4 ? 0.15 : 0.12; putR(Ls,', 'const pl = niveau === 4 ? 0.15 : 0.12; ' + O + 'putR(Ls,'],
    ['  if (niveau === 1) dalle(Ls, decale(Q, 0.055),', '  if (niveau === 1 && !ORIGINE) fossePalissade(Ls, Q, ymin); else if (niveau === 1) dalle(Ls, decale(Q, 0.055),'],
    ['Gl = decale(ENV, dm + dg, 1.6);\n    dalle(Ls, M, ymin + 0.004,', 'Gl = decale(ENV, dm + dg, 1.6), PS = ouv.flatMap((os, j) => os.map(o => [...O(j, o.s), U[j].ux, U[j].uz, o.g, o.eau, yIn(j)]));\n    ' + O + 'dalle(Ls, M, ymin + 0.004,'],
    ['    dalle(Ls, Gl, ymin + 0.002,', '    ' + O + 'dalle(Ls, Gl, ymin + 0.002,'],
    ['    dalle(Ls, decale(Gl, 0.012),', '    ' + O + 'dalle(Ls, decale(Gl, 0.012),'],
    // demi-lunes : bassin, corps (deux parements, gorge), terre-plein, parapets (le triangle tourne en sens indirect : faces prises à rebours)
    ['      dalle(Ls, decale(tri, 0.04), ymin + 0.004, ymin + 0.0085, EAU_F, 0);\n      dalle(L, tri, ymin - 0.02,', '      douve(Ls, tri, ymin, st); PS.push([q[0] + b[0] * 0.07, q[1] + b[1] * 0.07, p[0], p[1], 0.44, true, ymin]);\n      mur(L, tri, ymin - 0.02, ymin + H * 0.62, st, [1, 1, 2]); plateforme(L, decale(tri, -0.02), ymin + H * 0.62, cap); parapet(L, tri[1], tri[0], ymin + H * 0.62, 0.02, st, EPOQUE); parapet(L, tri[2], tri[1], ymin + H * 0.62, 0.02, st, EPOQUE);\n      ' + O + 'dalle(Ls, decale(tri, 0.04), ymin + 0.004, ymin + 0.0085, EAU_F, 0);\n      if (ORIGINE) { dalle(L, tri, ymin - 0.02,'],
    ['ymin + H * 0.62 + 0.004, cap, 0);\n      pointes.push(', 'ymin + H * 0.62 + 0.004, cap, 0); }\n      pointes.push('],
    ['    });\n  }\n  fige(L, murs); fige(Ls, solG);', '    });\n    fosse(Ls, ENV, FULL, ymin, dm, dg, niveau, st, PS, H, indus);\n  }\n  fige(L, murs); flammes(L, murs); fige(Ls, solG);'],
  ],
  'sieges.js': [
    ["import { couleurDe, palierRoyaume } from './monde.js';", "import { couleurDe, palierRoyaume } from './monde.js';\nimport { ORIGINE, tranchee, gabion, canonFer, batterieRefaite, gravats, campRefait } from './refaits_guerre.js';"],
    ['        put(Lt, boite(l / nb + 0.05 * E, 0.003 * E, 0.062 * E),', '        tranchee(Lt, mx, y, mz, cap, l / nb, nx, nz, s, E); if (!ORIGINE) continue;\n        put(Lt, boite(l / nb + 0.05 * E, 0.003 * E, 0.062 * E),'],
    ['const y = solEn(x, z); put(Lg, cyl(0.014 * E,', 'const y = solEn(x, z); gabion(Lg, x, y, z, E); if (!ORIGINE) continue; put(Lg, cyl(0.014 * E,'],
    ["        if (ep === 'industrie') { // canon rayé", "        if (ep === 'industrie' && !ORIGINE) canonFer(Lb, x); else if (ep === 'industrie') { // canon rayé"],
    ['      for (const x of [-0.2, 0.25]) put(Lb, cyl(0.38, 0.38, 0.8, 8),', '      batterieRefaite(Lb);\n      ' + O + 'for (const x of [-0.2, 0.25]) put(Lb, cyl(0.38, 0.38, 0.8, 8),'],
    ['    const b = sphere(1.5, 1); b.scale(1.3, 0.62, 1.9);', '    if (!ORIGINE) return gravats(Lr, pierre);\n    const b = sphere(1.5, 1); b.scale(1.3, 0.62, 1.9);'],
    ['    let i = 0;\n    for (const [lx, lz] of [[-5, -3],', '    let i = 0; campRefait(Lc, roy);\n    ' + O + 'for (const [lx, lz] of [[-5, -3],'],
    ['    put(Lc, boite(0.16, 5.4, 0.16),', '    ' + O + 'put(Lc, boite(0.16, 5.4, 0.16),'],
    ['    for (const a of [0, 1.2, 2.4]) put(Lc, boite(1.4, 0.18, 0.18),', '    ' + O + 'for (const a of [0, 1.2, 2.4]) put(Lc, boite(1.4, 0.18, 0.18),'],
    // deuxième passe : la pièce posée sur les postes des défenseurs en 1700 est le canon de rempart du moteur
    ['const SQ3 = Math.sqrt(3), ECH_GENS = 0.045;', "import { canonRempart } from './refaits_guerre.js';\nconst SQ3 = Math.sqrt(3), ECH_GENS = 0.045;"],
    ['{ const b = cyl(0.009, 0.013, 0.075, 6); b.rotateZ(-Math.PI / 2); putR(Lc, b, BRONZE,', '{ canonRempart(Lc, p.x + p.nx * 0.01 - p.nz * 0.03, p.y, p.z + p.nz * 0.01 + p.nx * 0.03, p.nx, p.nz); if (!ORIGINE) continue; const b = cyl(0.009, 0.013, 0.075, 6); b.rotateZ(-Math.PI / 2); putR(Lc, b, BRONZE,'],
    // ──── troisième passe : la charge des soldats (pelle, caisse, sac) et les hampes des drapeaux plantés
    ['const DIRS = [[1, 0],', "import { charge, hampe } from './refaits_guerre.js';\nconst DIRS = [[1, 0],"],
    ["    if (objet === 'pelle') { const m = boite(0.09, 1.7, 0.09);", "    if (!ORIGINE) charge(L, objet); else if (objet === 'pelle') { const m = boite(0.09, 1.7, 0.09);"],
    ["    if (objet === 'caisse') put(L,", "    if (ORIGINE && objet === 'caisse') put(L,"],
    ["    if (objet === 'sac') put(L,", "    if (ORIGINE && objet === 'sac') put(L,"],
    ['put(L2, boite(0.14, 4.6, 0.14),', 'hampe(L2, 4.6, 0.07); ' + O + 'put(L2, boite(0.14, 4.6, 0.14),'],
    ['put(L2, boite(0.012, 0.3, 0.012),', 'hampe(L2, 0.3, 0.006); ' + O + 'put(L2, boite(0.012, 0.3, 0.012),'],
  ],
  // ──── troisième passe : forts.js. Le fort lui-même vient déjà du moteur (fortRefait de refaits.js, branché par outils/patch-rendu.mjs) ; l'ancien
  // dessin de modeleFort tournait encore pour rien (lots jamais figés), sauf son brasier, resté seul en l'air. Il ne tourne plus : il reste
  // l'emprise du fort (échafaudages, ouvriers) et, au niveau 3, la tour des signaux redessinée. Ouvriers et retranchements : pièces du moteur.
  'forts.js': [
    ['const PIERRE = 0xbcb6a8, VITRE = 0x3a4652,', "import { ORIGINE, tourSignaux, brasSignaux, ouvrierRefait, retranche, garniture } from './refaits_guerre.js';\nconst PIERRE = 0xbcb6a8, VITRE = 0x3a4652,"],
    ['  let T, H, ronde, mat;\n  if (n === 1) {', `  let T, H, ronde, mat;
  if (!ORIGINE) { // l'emprise du fort du moteur (redoute et citadelle à cinq côtés, fort carré), et sa tour des signaux
    T = polyR(n === 2 ? 4 : 5, [0.34, 0.38, 0.54][n - 1], n === 2 ? Math.PI / 4 : Math.PI / 2, cx, cz); mat = [cx, cz];
    if (n === 3) { // derrière le logis : tour de guet au brasier (1700), sinon télégraphe dont le régulateur et les bras battent (plus bas, à chaque image)
      const tour = anime.tour = new THREE.Group(), Lq = lot(), mobile = (quoi, parent) => { const Lm = lot(); brasSignaux(Lm, quoi, indus); return fige(Lm, parent); };
      tour.position.set(cx + 0.1, 0, cz - 0.23); murs.add(tour); tourSignaux(Lq, EPOQUE); fige(Lq, tour);
      if (EPOQUE === 'ancien') { anime.brasier = feu(tour, 0, 0.226, 0, 0.12); anime.brasier.visible = true; }
      else { const pivot = new THREE.Group(); pivot.position.set(0, 0.32, 0.008); tour.add(pivot); const reg = mobile('regulateur', pivot); anime.semaphore = { reg, bras: [-1, 1].map(s => { const b = mobile('bras', reg); b.position.set(s * 0.062, 0, 0.004); return b; }) }; }
    }
  } else if (n === 1) {`],
    [' putR(L, boite(0.012, hm, 0.012), 0x4a3420, mat[0],', ' ' + O + 'putR(L, boite(0.012, hm, 0.012), 0x4a3420, mat[0],'],
    ['const m = modeleFort(n, roy, ep), p = posCase(F.case), y = dessus(F.case);', 'const m = modeleFort(n, roy, ep), p = posCase(F.case), y = dessus(F.case);\n  if (m.anime.tour) m.anime.tour.visible = true; // (fortRefait masque tout ce que murs portait avant lui)'],
    ['const PAYSAN = [[boite(0.3, 0.9, 0.24),', 'const PAYSAN = !ORIGINE ? [] : [[boite(0.3, 0.9, 0.24),'],
    ['L => { for (const [geo, x, y, z, c] of PAYSAN)', 'L => { if (!ORIGINE) return ouvrierRefait(L, bloc); for (const [geo, x, y, z, c] of PAYSAN)'],
    ['    putR(Lt, boite(l, 0.032, 0.055), 0x8f744a,', '    retranche(Lt, l, ry, i); ' + O + 'putR(Lt, boite(l, 0.032, 0.055), 0x8f744a,'],
    ['    putR(Lt, boite(l, 0.005, 0.032), 0x4a3522,', '    ' + O + 'putR(Lt, boite(l, 0.005, 0.032), 0x4a3522,'],
    ["    if (i % 2) { Lg = lot(); if (ep === 'empire'", "    if (!ORIGINE) { if (i % 2 || (i > 0 && i < nb - 1)) { Lg = lot(); garniture(Lg, i % 2 ? (ep === 'empire' || ep === 'industrie' ? 'sacs' : 'fascine') : 'gabion', l, ry); } }\n    else if (i % 2) { Lg = lot(); if (ep === 'empire'"],
  ],
  // ──── troisième passe : marine.js. Coque, gréement, troupes, roue, bouées, balise et comptoir viennent déjà du moteur (refaits.js, refaits_divers.js) ;
  // l'ancien dessin du navire et de la chaloupe était encore assemblé puis jeté. Il ne l'est plus : la fiche du navire (sabords, fumée, pavillons) suffit.
  'marine.js': [
    ['const ECH_NAV = 0.085, ECH_GENS = 0.045, PEAU = 0xf0c9a0;', "import { ORIGINE, ficheNavire } from './refaits_guerre.js';\nconst ECH_NAV = 0.085, ECH_GENS = 0.045, PEAU = 0xf0c9a0;"],
    ['  put(L, tranche(Lg, W, T.arriere, -0.55, H), T.coque ?? E.coque, 0, 0, 0, 0, ep);', '  if (!ORIGINE) { r = { ...ficheNavire(type, T), o: fusion([]) }; navireRefait(r, type, epoque, roy); cacheNav.set(cle, r); greementEtTroupes(r, type, epoque, roy, ferle, troupes, palier); return r; }\n  put(L, tranche(Lg, W, T.arriere, -0.55, H), T.coque ?? E.coque, 0, 0, 0, 0, ep);'],
    ['    put(L, tranche(2.4, 0.95, 0.7, -0.3, 0.42), 0x8a5a34,', '    if (ORIGINE) { put(L, tranche(2.4, 0.95, 0.7, -0.3, 0.42), 0x8a5a34,'],
    ['tete(Lp, P, x, 1.2, 0, roy); }\n    r = { g: fusion(L.g),', 'tete(Lp, P, x, 1.2, 0, roy); } }\n    r = { g: fusion(L.g),'],
  ],
  // les gerbes des boulets : le matériau du moteur à la place de l'ombrage en trois tons
  'guerre_commun.js': [['new THREE.MeshToonMaterial({ color: 0xf2fbff, gradientMap: degrade })', 'toon(0xf2fbff)']],
};
