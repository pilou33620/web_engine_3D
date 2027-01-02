// Les soirs de match (joués par QuartiersVie) : les projecteurs et les drapeaux du stade, les supporters à écharpe qui arrivent par les six rues ;
// et, si l'équipe gagne, le défilé de la victoire sur la place du centre-ville. Aucun club ni emblème réel : les couleurs de la ville.
import { geoDe } from './models.js';

const SOL = 0.025, BLANC = 0xf4f1ea, ACIER = 0x9aa2ae, NOIR = 0x26242a, OR = 0xe2b84a;
/** Un supporter : son maillot, son écharpe rayée ; brandie (à bout de bras, au-dessus de la tête) ou autour du cou. */
const supporter = (couleur, brandie) => (haut) => geoDe(g => {
  g.box(0.011, 0.013, 0.008, 0x2f3446); g.box(0.012, 0.018, 0.009, haut, { y: 0.013 }); g.ball(0.0072, 0xf0c8a0, { y: 0.0375 }); g.box(0.0115, 0.004, 0.0115, 0x3b2a1e, { y: 0.0405, z: -0.001 });
  if (!brandie) { g.cyl(0.0068, 0.0072, 0.004, 8, couleur, { y: 0.0295 }); g.box(0.004, 0.005, 0.0015, BLANC, { x: 0.003, y: 0.0245, z: 0.0055 }); g.box(0.004, 0.008, 0.0015, couleur, { x: 0.003, y: 0.0165, z: 0.0055 }); return; }
  for (const s of [-1, 1]) g.box(0.003, 0.019, 0.003, haut, { x: s * 0.0085, y: 0.029 }); for (let i = 0; i < 5; i++) g.box(0.0052, 0.0065, 0.0014, i % 2 ? BLANC : couleur, { x: (i - 2) * 0.0052, y: 0.0475 });
});
/** Le stade un soir de match ; sans terrain (une salle de spectacles), le match passe sur deux écrans géants. Rend les faisceaux des projecteurs (allumés le soir). */
export function matchDuSoir(decor, lueur, rayon, gens, couleur, terrain = true) {
  const MATS = [1, 2, 4, 5].map(k => { const a = k * Math.PI / 3; return [Math.sin(a) * 0.72, Math.cos(a) * 0.72, a + Math.PI]; }), H = 0.42; // (aux coins de la case, loin des rues ; tournés vers le milieu)
  decor(p => {
    for (const [x, z, ry] of MATS) {
      p.cyl(0.014, 0.018, 0.012, 8, 0xb9bcc4, { x, y: SOL, z }); p.truss([x, SOL, z], [x, SOL + H, z], 0.016, ACIER, 0.0016); p.box(0.1, 0.062, 0.008, NOIR, { x, y: SOL + H - 0.01, z, ry }); p.box(0.108, 0.004, 0.022, ACIER, { x, y: SOL + H - 0.016, z, ry });
      const o = (d) => ({ x: x * d, z: z * d }); for (const s of [-1, 1]) { const q = o(0.93), t = s * 0.07, X = q.x + Math.cos(ry) * t, Z = q.z - Math.sin(ry) * t; p.box(0.0035, 0.15, 0.0035, 0xd8dce2, { x: X, y: SOL, z: Z }); for (const [dy, c] of [[0.123, couleur], [0.107, BLANC], [0.091, couleur]]) p.box(0.046, 0.016, 0.002, c, { x: X + 0.025, y: SOL + dy, z: Z }); } // (deux drapeaux au pied de chacun)
    }
  });
  decor(p => { for (const [x, z, ry] of MATS) for (let i = 0; i < 8; i++) { const u = (i % 4 - 1.5) * 0.023, n = 0.0052; p.cyl(0.0088, 0.0088, 0.003, 10, 0xfff6dc, { x: x + Math.cos(ry) * u + Math.sin(ry) * n, y: SOL + H + 0.005 + (i >> 2) * 0.026, z: z - Math.sin(ry) * u + Math.cos(ry) * n, rx: Math.PI / 2, ry: 0, q: undefined }); } }, lueur);
  if (!terrain) for (const fond of [true, false]) decor(p => { // (un écran par mât, recto et verso : la pelouse, ses lignes, les joueurs et le score)
    for (const [x, z, ry] of [MATS[0], MATS[2]]) { const P = (u, v, n = 0) => ({ x: x + Math.cos(ry) * u + Math.sin(ry) * n, y: SOL + H - 0.145 + v, z: z - Math.sin(ry) * u + Math.cos(ry) * n, ry });
      if (fond) { p.box(0.2, 0.118, 0.01, NOIR, P(0, 0)); p.box(0.208, 0.004, 0.03, ACIER, P(0, -0.004)); continue; }
      for (const s of [-1, 1]) { const E = (w, h, c, u, v, e = 0) => p.box(w, h, 0.0006, c, P(u * s, v, s * (0.0056 + e))); E(0.19, 0.088, 0x3f9a44, 0, 0.005); for (let i = 0; i < 5; i += 2) E(0.038, 0.088, 0x4cae50, (i - 2) * 0.038, 0.005, 0.0004); for (const u of [-0.07, 0, 0.07]) E(0.0016, 0.088, BLANC, u, 0.005, 0.0008); E(0.19, 0.016, 0x1a2230, 0, 0.096); E(0.06, 0.011, couleur, -0.055, 0.0985, 0.0006); E(0.06, 0.011, BLANC, 0.055, 0.0985, 0.0006); for (let i = 0; i < 9; i++) E(0.005, 0.011, i % 2 ? couleur : BLANC, ((i * 5) % 9 - 4) * 0.018, 0.016 + ((i * 7) % 9) * 0.0075, 0.0012); } }
  }, fond ? undefined : lueur);
  const F = decor(p => { for (const [x, z] of MATS) p.tris(cone([x, SOL + H + 0.02, z], [-x * 0.1, SOL + 0.03, -z * 0.1], 0.04, 0.27), 0xfff0cc, {}); }, rayon); F.renderOrder = 5;
  const rue = (k) => (k % 6 + 0.5) * Math.PI / 3, vers = (k) => { const a = rue(k) + (k % 3 - 1) * 0.07, v = 0.045 + (k % 4) * 0.008; return (s) => { const u = (k * 0.137 + s * v) % 1, d = 1 - u * 0.46; return [Math.sin(a) * d, Math.cos(a) * d]; }; }; // (toujours de nouveaux supporters)
  gens(36, [couleur, 0xf4f1ea, 0x3a4a6a], vers, supporter(couleur, false)); gens(18, [couleur, 0x5b4a3a], k => vers(k * 5 + 2), supporter(couleur, true));
  const joue = (k) => { const c = k % 2 ? 1 : -1, x0 = c * (0.02 + (k % 5) * 0.022), z0 = ((k * 7) % 10 - 4.5) * 0.015; return (s) => { const b = Math.sin(s * 0.45) * 0.07; return [Math.max(-0.14, Math.min(0.14, x0 + b + Math.sin(s * 1.7 + k * 2.1) * 0.018)), z0 * (1 - 0.35 * Math.sin(s * 0.9 + k) ** 2) + Math.cos(s * 1.3 + k * 1.3) * 0.012]; }; }; // (les deux équipes, autour du ballon qui va et vient)
  if (terrain) gens(20, [couleur, couleur === 0xf4f1ea ? 0x3a6fd8 : 0xf4f1ea], k => joue(k), (c) => supporter(c, false)(c));
  return F;
}
/** Un faisceau : un cône ouvert, du projecteur a (rayon ra) au sol b (rayon rb). */
function cone(a, b, ra, rb, n = 14) {
  const L = Math.hypot(b[0] - a[0], b[2] - a[2]) || 1, u = [-(b[2] - a[2]) / L, 0, (b[0] - a[0]) / L], w = [(b[0] - a[0]) / L, 0, (b[2] - a[2]) / L], P = [];
  const pt = (c, r, k, plat) => { const t = k / n * Math.PI * 2, x = Math.cos(t) * r, y = Math.sin(t) * r; return [c[0] + u[0] * x + (plat ? w[0] * y : 0), c[1] + (plat ? 0 : y * 0.6), c[2] + u[2] * x + (plat ? w[2] * y : 0)]; };
  for (let k = 0; k < n; k++) P.push(...pt(a, ra, k), ...pt(b, rb, k, true), ...pt(b, rb, k + 1, true), ...pt(a, ra, k), ...pt(b, rb, k + 1, true), ...pt(a, ra, k + 1));
  return new Float32Array(P);
}
/** Le bus à impériale des vainqueurs (nez vers +z), ses joueurs sur le toit, la coupe à bout de bras ; et la foule qui le suit en chantant. Rend le bus. */
export function victoire(decor, gens, couleur) {
  const bus = decor(p => {
    p.box(0.056, 0.038, 0.15, couleur, { y: 0.006 }); p.box(0.0572, 0.011, 0.132, 0x2a3442, { y: 0.022 }); p.box(0.05, 0.016, 0.002, 0x2a3442, { y: 0.02, z: 0.0755 }); p.box(0.058, 0.004, 0.152, BLANC, { y: 0.041 }); p.box(0.0575, 0.005, 0.15, BLANC, { y: 0.011 });
    for (const s of [-1, 1]) { p.box(0.0022, 0.011, 0.15, couleur, { x: s * 0.027, y: 0.045 }); p.box(0.0024, 0.0022, 0.152, BLANC, { x: s * 0.027, y: 0.056 }); for (const z of [-0.048, 0.046]) { p.cyl(0.011, 0.011, 0.007, 12, NOIR, { x: s * 0.0255 + 0.0035, y: 0.009, z, rz: Math.PI / 2 }); p.cyl(0.005, 0.005, 0.0076, 8, 0xc9ced6, { x: s * 0.0255 + 0.0038, y: 0.009, z, rz: Math.PI / 2 }); } p.box(0.009, 0.006, 0.002, 0xffe9a8, { x: s * 0.018, y: 0.013, z: 0.0757 }); }
    p.box(0.056, 0.011, 0.0022, couleur, { y: 0.045, z: 0.074 }); p.box(0.056, 0.011, 0.0022, couleur, { y: 0.045, z: -0.074 });
    for (let k = 0; k < 9; k++) { const x = (k % 2 ? 1 : -1) * 0.0145, z = 0.058 - k * 0.0145; p.box(0.011, 0.02, 0.0085, k % 4 === 3 ? BLANC : couleur, { x, y: 0.045, z }); p.ball(0.0066, [0xf0c8a0, 0xd8a47a, 0x8a5a3a][k % 3], { x, y: 0.0715, z }); for (const s of [-1, 1]) p.box(0.0028, 0.018, 0.0028, [0xf0c8a0, 0xd8a47a, 0x8a5a3a][k % 3], { x: x + s * 0.0075, y: 0.062, z, rz: -s * 0.25 }); }
    const c = { x: 0, z: 0.064 }; p.cyl(0.0045, 0.006, 0.004, 8, OR, { ...c, y: 0.083 }); p.cyl(0.0018, 0.0018, 0.005, 6, OR, { ...c, y: 0.087 }); p.cyl(0.0078, 0.003, 0.012, 10, OR, { ...c, y: 0.091 }); for (const s of [-1, 1]) p.box(0.0016, 0.008, 0.0016, OR, { x: s * 0.0088, y: 0.093, z: 0.064 }); // (la coupe)
  });
  const suit = (k) => { const r = 0.235 + (k % 3 - 1) * 0.03, d = 0.5 + Math.floor(k / 3) * 0.21; return (s) => { const a = s * 0.16 - d + Math.sin(s * 1.3 + k) * 0.015; return [Math.sin(a) * r, Math.cos(a) * r]; }; }; // (derrière le bus, trois de front)
  const bord = (k) => { const a = k * 0.62, r = k % 2 ? 0.305 : 0.15; return () => [Math.sin(a) * r, Math.cos(a) * r]; };
  gens(30, [couleur, BLANC, 0x3a4a6a], k => (k % 2 ? bord(k) : suit(k >> 1)), supporter(couleur, false)); gens(45, [couleur, 0x5b4a3a, BLANC], k => (k % 3 ? suit(15 + (k - Math.ceil(k / 3))) : bord(k + 1)), supporter(couleur, true));
  return bus;
}
