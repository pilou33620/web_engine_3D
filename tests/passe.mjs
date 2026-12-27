// Les quartiers des époques passées (QuartiersPasse.js), sans navigateur : node tests/passe.mjs [époque…]
// Échoue si un quartier ne s'assemble pas dans ses six états, garde un contour de sa couleur, déborde de sa case, a des rues vers d'autres côtés
// que ses côtés reliés ou un bâtiment (une muraille sans porte) sur une rue, dépasse 45 000 triangles, ou si 1700 et 1750 diffèrent.
import * as THREE from 'three';
import { CATALOG, demiLargeurRoute } from '../src/engine/Buildings.js';
import { MODELS } from '../src/engine/models.js';
import { QUARTIERS, ETATS, specDe } from '../src/engine/Quartiers.js';
import { makeRng } from '../src/engine/noise.js';

const erreurs = [], W = demiLargeurRoute(), COTE = 0.866; let n = 0;
const hex = (x, z) => Math.max(...[0, 1, 2].map(i => Math.abs(Math.sin((i + 0.5) * Math.PI / 3) * x + Math.cos((i + 0.5) * Math.PI / 3) * z)));
const tri = m => ['body', 'win', 'neon'].reduce((s, k) => s + m[k].pos.length / 9, 0) + m.parts.reduce((s, p) => s + (p.geo.index ? p.geo.index.count : p.geo.attributes.position.count) / 3, 0);
const EPS = process.argv.slice(2); // (sans argument : toutes ; sinon ces époques seules, pour les lancer côte à côte)
for (const ep of EPS.length ? EPS : ['gaulois', 'romain', 'lumieres', 'empire', 'industrie', 'inde', 'ottoman', 'maghreb']) for (const q of QUARTIERS) for (const eau of ['', '_eau']) {
  const id = `${ep}_q_${q.id}${eau}`, s = eau ? specDe(q, ep)?.eau : specDe(q, ep); if (!MODELS[id]) continue; n++;
  const dire = t => erreurs.push(`${id} : ${t}`), c = new THREE.Color(q.couleur);
  for (const liens of CATALOG[id].liens ? [0, 27, 63] : [63]) for (const v of liens === 27 ? ETATS.keys() : [2]) {
    let m; try { m = MODELS[id](makeRng(id + v), v, liens); } catch (e) { dire(`${ETATS[v]} : ${e.message}`); continue; }
    const P = m.body.pos, C = m.body.col; if (P.some(x => !Number.isFinite(x))) dire('géométrie invalide');
    if (tri(m) > 45000) dire(`${Math.round(tri(m))} triangles`);
    let ring = 0; for (let i = 0; i < P.length; i += 3) if (P[i + 1] < 0.03 && Math.hypot(P[i], P[i + 2]) > 0.75 && Math.abs(C[i] - c.r) + Math.abs(C[i + 1] - c.g) + Math.abs(C[i + 2] - c.b) < 0.01) ring++;
    if (ring > 12) dire('un contour');
    if (!s.g || v > 2) continue; // (le dessin d'avant, ou un chantier ou une ruine)
    if (!eau && !q.cote) for (let i = 0; i < P.length; i += 3) if (hex(P[i], P[i + 2]) > 0.93 && P[i + 1] < 0.12) { dire(`déborde à ${hex(P[i], P[i + 2]).toFixed(2)}`); break; }
    if (!CATALOG[id].liens) continue;
    const cotes = (m.rues || []).map(r => Math.round(Math.atan2(r.at(-1)[0], r.at(-1)[1]) / (Math.PI / 3) - 0.5 + 6) % 6), voulus = [0, 1, 2, 3, 4, 5].filter(k => liens >> k & 1 && !(eau && k === 4)); // (au fil de l'eau : le canal prend le côté ouest)
    if (cotes.slice().sort().join() !== voulus.join()) dire(`liens ${liens} : rues vers ${cotes}`);
    for (const r of m.rues || []) { if (Math.abs(Math.hypot(...r.at(-1)) - COTE) > 0.01) dire('une rue ne va pas au bord');
      for (let j = 1; j < r.length; j++) { const [x0, z0] = r[j - 1], [x1, z1] = r[j], L = Math.hypot(x1 - x0, z1 - z0), ux = (x1 - x0) / L, uz = (z1 - z0) / L; let sur = 0;
        for (let i = 0; i < P.length; i += 3) { const y = P[i + 1]; if (y < 0.04 || y > 0.06) continue; const a = (P[i] - x0) * ux + (P[i + 2] - z0) * uz, b = Math.abs((P[i] - x0) * uz - (P[i + 2] - z0) * ux); if (a > 0.02 && a < L - 0.02 && b < W * 0.7) sur++; }
        if (sur > 40) dire(`${sur} sommets sur une rue (niveau ${v + 1})`); } }
  }
}
const cle = ep => QUARTIERS.filter(q => specDe(q, ep)).map(q => { const m = MODELS[`${ep}_q_${q.id}`](makeRng('x'), 1, 9); return m.body.pos.length + ',' + m.body.col.slice(0, 900).map(x => x.toFixed(2)).join(); }).join(';');
if (cle('ancien') !== cle('lumieres')) erreurs.push('1700 et 1750 : des dessins différents');
console.log(erreurs.length ? 'ÉCHEC' : 'OK ', 'quartiers passés', n, [...new Set(erreurs)].slice(0, 60).join('\n'));
process.exit(erreurs.length ? 1 : 0);
