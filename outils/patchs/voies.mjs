// Lot « voies » (quatrième passe) : chaussées, flaques, écume, ailes de moulin et étoffe des drapeaux à la manière du moteur
// (src/rendu/refaits_voies.js). Cette liste est jouée après divers.mjs (ordre des noms), qui patche aussi routes.js : ses motifs
// sont pris hors des siens.
export default {
  'routes.js': [
    ["import { lot, put, fige, jeter, boite, cyl, cone, sphere, couleur } from './toon.js';", "import { lot, put, fige, jeter, boite, cyl, cone, sphere, couleur } from './toon.js';\nimport { chausseeRefaite, carrefourRefait } from './refaits_voies.js';"],
    // (le ruban de plateau.js n'est plus importé : celui des chaussées vient de refaits_voies.js)
    ["import { carte, hauteur, ruban, TERRE, bordEntre,", "import { carte, hauteur, TERRE, bordEntre,"],
    ["(n > 1 ? LP : LT).g.push(couleur(ruban(pts, (LARGE[n] || 0.07) * (1 + u * 0.6)), COULEUR[n] || COULEUR[1]));", "(n > 1 ? LP : LT).g.push(chausseeRefaite(pts, n, (LARGE[n] || 0.07) * (1 + u * 0.6)));"],
    ["    if (!TERRE(C.terrain[i])) continue;\n", "    // carrefour ou bout de route : le disque de chaussée du moteur, posé par-dessus les liserés des branches\n    if (bords.length !== 2) { const nc = Math.max(...bords.map(b => b.n)), n0 = Math.floor(nc); (n0 > 1 ? LP : LT).g.push(carrefourRefait(c[0], y0 + 0.001 * n0 + 0.003, c[1], n0, (LARGE[n0] || 0.07) * (1 + (nc % 1) * 0.6), bords.length)); }\n    if (!TERRE(C.terrain[i])) continue;\n"],
  ],
  'boue.js': [
    ["import { MAT, toon } from './toon.js';", "import { MAT, toon } from './toon.js';\nimport { matChaussee, matFlaque, flaqueRefaite, disqueRefait } from './refaits_voies.js';"],
    ["export const MAT_TERRE = MAT.clone(), MAT_PAVE = MAT.clone();", "export const MAT_TERRE = matChaussee(), MAT_PAVE = matChaussee();"],
    ["const DISQUE = new THREE.CylinderGeometry(1, 1, 0.002, 12), MAT_FLAQUE = toon(0x7f9db3);", "const DISQUE = disqueRefait(), FLAQUE = flaqueRefaite(), MAT_FLAQUE = matFlaque();"],
    ["new THREE.InstancedMesh(DISQUE, MAT_FLAQUE, pts.length)", "new THREE.InstancedMesh(FLAQUE, MAT_FLAQUE, pts.length)"],
  ],
  'eau.js': [
    ["import { climat, bouffee } from './vie.js';", "import { climat, bouffee } from './vie.js';\nimport { moteur } from './scene.js';\nimport { ecume } from './refaits_voies.js';"],
    // plus de plaques d'écume instanciées : inst rend un faux maillage, les boucles qui le remplissaient ne posent plus rien
    ["const inst = (geo, n) => { const m = new THREE.InstancedMesh(geo, M_ECUME, n);", "const inst = () => ({ instanceMatrix: {}, setMatrixAt() {} }); const inst0 = (geo, n) => { const m = new THREE.InstancedMesh(geo, M_ECUME, n);"],
    // les vagues qui viennent lécher la côte sont celles de l'eau du moteur (Terrain.js : lignes d'écume du rivage, uWave suit le vent)
    ["const NV = 500, VAGUES = inst(PLAT, NV);", "const NV = 0, VAGUES = inst(PLAT, NV);"],
    ["export function sillage(x, y, z, r = 0.04) { if (sill.length >= NS) sill.shift(); sill.push({ x, y: y + 0.006, z, r, t: 0 }); }", "export function sillage(x, y, z, r = 0.04) { ecume(moteur.particles, x, y + 0.006 - MER, z, r); }"],
    ["    for (let k = 0; k < 3; k++) { const u = (t * 0.9 + k / 3 + c.x) % 1; CASCADES.setMatrixAt(nc++,", "    if (Math.random() < dt * 6 * qualite.part) ecume(moteur.particles, c.x + (Math.random() - 0.5) * 0.06, c.y + 0.004 - MER, c.z + (Math.random() - 0.5) * 0.06, 0.035); // (le bouillonnement : l'écume du moteur)\n    for (let k = 0; k < 0; k++) { const u = (t * 0.9 + k / 3 + c.x) % 1; CASCADES.setMatrixAt(nc++,"],
  ],
  'monde.js': [
    ["import { toon, lot, put, fige } from './toon.js';", "import { toon, lot, put, fige, MAT } from './toon.js';\nimport { ailesRefaites, etoffeRefaite } from './refaits_voies.js';"],
    ["const lotAiles = (() => {\n  const La = lot();\n  for (let j = 0; j < 4; j++) { put(La, new THREE.BoxGeometry(0.05, 0.44, 0.014).translate(0, 0.22, 0).rotateZ(j * Math.PI / 2), 0x8b5a2b, 0, 0, 0, 0, 0.008); put(La, new THREE.BoxGeometry(0.16, 0.012, 0.006).translate(0, 0.3, 0.01).rotateZ(j * Math.PI / 2), 0xe9dcc0, 0, 0, 0, 0, 0); }\n  return La;\n})();\nconst geoAiles = fige(lotAiles).children.map(m => [m.geometry, m.material]);\nconst geoDrapeau = new THREE.PlaneGeometry(0.22, 0.13, 6, 1).translate(0.11, 0, 0);", "const geoAiles = [[ailesRefaites(), MAT]]; // (les ailes du moulin du moteur, sur son matériau)"],
    ["new THREE.Mesh(geoDrapeau.clone(), matDrapeau(a.couleur || couleur));", "new THREE.Mesh(etoffeRefaite(a.couleur || couleur), MAT); m.castShadow = true;"],
    // l'étoffe du moteur est rigide : elle bat autour de sa hampe (Empire.js, drapeau), dans le sens et à la force du vent du jeu
    ["    const pos = d.obj.geometry.attributes.position;\n    for (let k = 0; k < pos.count; k++) { const x = pos.getX(k); pos.setZ(k, Math.sin(t * (4 + vent.v * 6) + x * 18 + d.phase) * 0.025 * (x / 0.22) * (0.4 + vent.v)); }\n    pos.needsUpdate = true;\n    d.obj.rotation.y = vent.dir;", "    d.obj.rotation.y = vent.dir + Math.sin(t * (2.4 + vent.v * 3) + d.phase) * 0.45 * (0.4 + vent.v);"],
  ],
};
