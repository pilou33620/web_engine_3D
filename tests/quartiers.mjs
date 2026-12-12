// Ouvre la maquette des quartiers (quartiers.html) dans Chromium : échoue à la moindre erreur ou si un quartier n'est pas posé.
//   node tests/quartiers.mjs [dossier des captures] [vues : tout, et les numéros d'époque 0 à 6, séparés par des virgules]
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const out = process.argv[2] || '/tmp', vues = (process.argv[3] || 'tout').split(',');
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
const errs = [];
p.on('pageerror', e => errs.push(String(e)));
p.on('console', m => { if (m.type() === 'error' && !/ERR_|Failed to load resource/.test(m.text())) errs.push(m.text()); });
await p.goto(new URL('../quartiers.html', import.meta.url).href);
await p.waitForFunction(() => window.quartiers, null, { timeout: 120000 });
const n = await p.evaluate(() => window.quartiers);
for (const v of vues) {
  await p.evaluate((v) => { if (v === 'tout') hexa.rig.focus(hexa.grid.cx, hexa.grid.cz, 95); else if (v.includes('.')) voir(...v.split('.').map(Number)); else document.querySelectorAll('#epoques button')[Number(v) + 1].click(); }, v);
  await p.waitForTimeout(1500);
  await p.screenshot({ path: `${out}/quartiers-${v}.png` });
}
// le quartier agricole : dessiné aux trois niveaux, en triangles comparables aux autres quartiers modernes ; ses champs (les plaques au ras du
// sol) changent de couleur à chaque saison (bouton « Saison » : été, automne, hiver, printemps) ; ses engins roulent aux niveaux 1 et 2, pas au 3 ni l'hiver
const agri = await p.evaluate(() => {
  const B = hexa.buildings, t = 'moderne_q_agricole', neuf = (t, v) => B.model.call({ models: { [t]: new Array(B.models[t].length) } }, t, v); // (pas celui affiché : ses tableaux sont vidés, sa saison suit peu à peu)
  const tri = m => ['body', 'win', 'neon'].reduce((k, g) => k + m[g].pos.length / 9, 0) + m.parts.reduce((k, x) => k + (x.geo.index ? x.geo.index.count : x.geo.attributes.position.count) / 3, 0);
  const champs = m => { const P = m.body.pos, C = m.body.col, s = []; for (let i = 0; i < P.length; i += 3) if (P[i + 1] > 0.023 && P[i + 1] < 0.03) s.push(C[i].toFixed(2) + C[i + 1].toFixed(2) + C[i + 2].toFixed(2)); return s.join(); };
  const engins = v => neuf(t, v).parts.filter(x => x.engin).length, r = { tri: [0, 1, 2].map(v => Math.round(tri(neuf(t, v)))), engins: [0, 1, 2].map(engins), saisons: [champs(neuf(t, 0))] };
  r.max = Math.max(...Object.keys(B.models).filter(id => /^moderne_q_[a-z]+$/.test(id) && id !== t).map(id => Math.round(tri(neuf(id, 2)))));
  for (let k = 0; k < 3; k++) { document.querySelector('#saison').click(); r.saisons.push(champs(neuf(t, 0))); if (k === 1) r.hiver = engins(0) + engins(1); }
  document.querySelector('#saison').click(); // (retour à l'été)
  return { ...r, saisons: new Set(r.saisons).size };
});
const agriOk = agri.tri.every(x => x > 2000 && x <= agri.max) && agri.engins[0] > 0 && agri.engins[1] > 0 && !agri.engins[2] && !agri.hiver && agri.saisons === 4;
const ok = !errs.length && n.poses === n.attendus && n.poses > 100 && agriOk;
console.log(ok ? 'OK ' : 'ÉCHEC', 'quartiers', JSON.stringify(n), errs.slice(0, 3).join(' | '));
console.log(agriOk ? 'OK ' : 'ÉCHEC', 'quartier agricole', JSON.stringify(agri));
await b.close();
process.exit(ok ? 0 : 1);
