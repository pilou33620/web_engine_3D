// Lot « guerre » : remparts.js, sieges.js et guerre_commun.js de web_engine gardent leur logique (tracé de l'enceinte, portes, brèche, plan du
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
    ['    if (niveau === 2) { // châtelet', '    if (niveau === 2) { porte(L, cx, y, cz, ry, g, w, H, st, niveau, EPOQUE); if (!ORIGINE) continue; // châtelet'],
    ['    putR(L, boite(gw, gh, gd), indus ? st.pierre : st.haut,', '    porte(L, cx, y, cz, ry, g, w, H, st, niveau, EPOQUE);\n    ' + O + 'putR(L, boite(gw, gh, gd), indus ? st.pierre : st.haut,'],
    ['    putR(L, boite(g * 0.7, H * 0.65, 0.01),', '    ' + O + 'putR(L, boite(g * 0.7, H * 0.65, 0.01),'],
    ['    if (!indus) putR(L, cyl(0.06, 0.06, gw * 0.9, 3)', '    if (ORIGINE && !indus) putR(L, cyl(0.06, 0.06, gw * 0.9, 3)'],
    // échafaudages
    ['y = solEn((a[0] + b[0]) / 2, (a[1] + b[1]) / 2);\n    for (let s = 0.03;', 'y = solEn((a[0] + b[0]) / 2, (a[1] + b[1]) / 2);\n    echafaudage(L, a, b, y, H, j); if (!ORIGINE) continue;\n    for (let s = 0.03;'],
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
  ],
  // les gerbes des boulets : le matériau du moteur à la place de l'ombrage en trois tons
  'guerre_commun.js': [['new THREE.MeshToonMaterial({ color: 0xf2fbff, gradientMap: degrade })', 'toon(0xf2fbff)']],
};
