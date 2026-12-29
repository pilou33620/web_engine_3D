// Ouvre la maquette du mode militaire (militaire.html) dans Chromium : la lecture seule avance d'elle-même, puis le test joue chaque étape
// mois par mois (WebGL logiciel : lent) ; échoue à la moindre erreur, si une étape n'est pas atteinte, si l'histoire ne va pas au bout
// (guerre, deux quartiers occupés, pirates repoussés, capitulation et tribut), ou si la boucle ne revient pas à la première étape.
//   node tests/militaire_maquette.mjs [dossier des captures]   (avec un dossier : une capture par étape ; CHROME=/chemin/de/chrome)
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const out = process.argv[2];
const b = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] } : {});
const p = await b.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
const errs = [];
p.on('pageerror', e => errs.push(String(e)));
p.on('console', m => { if ((m.type() === 'error' || m.type() === 'warning') && !/ERR_|Failed to load resource|GPU stall|WebGL/.test(m.text())) errs.push(m.text()); });
await p.goto(new URL(`../militaire.html?mois=0.3${out ? '&qualite=moyenne' : '&qualite=basse'}`, import.meta.url).href, { timeout: 180000 });
await p.waitForFunction(() => window.militaire, null, { timeout: 180000 });
const r = {};
await p.waitForFunction(() => militaire.mois > 0 || militaire.etape > 0, null, { timeout: 120000, polling: 200 }); r.lecture = true; // (la scène se déroule seule)
await p.click('#lecture'); await p.click('#recommencer'); // (pause, puis du début : le test mène)
const etapes = await p.evaluate(() => militaire.etapes);
for (let n = 0; n < etapes.length; n++) {
  const s = await p.evaluate(async ([n, out]) => {
    const M = window.militaire, attendre = ms => new Promise(f => setTimeout(f, ms)), E = M.etapes.length;
    if (M.etape !== n) return { faux: M.etape };
    const total = M.moisEtape, voir = Math.min(total, { Blocus: 1, Raid: 1, Conquête: 2, Pirates: 2, Capitulation: 1 }[M.etapes[n]] ?? total); // (le mois où l'on regarde : le combat)
    for (let k = 0; k < voir; k++) { M.moisSuivant(); await attendre(out ? 600 : 100); }
    if (out) { const t0 = Date.now(); await attendre(2500); while (M.ecartCamera > 1.5 && Date.now() - t0 < 25000) await attendre(500); await attendre(1500); } // (la caméra arrivée)
    else await attendre(300);
    return { titre: document.querySelector('#titre').textContent, nouvelles: [...M.nouvelles], E };
  }, [n, !!out]);
  if (s.faux != null) { errs.push(`étape ${n} attendue, ${s.faux} atteinte`); break; }
  if (out) await p.screenshot({ path: `${out}/militaire-${String(n + 1).padStart(2, '0')}-${etapes[n].normalize('NFD').replace(/\p{M}/gu, '').replace(/[^\w]+/g, '-').toLowerCase()}.png`, timeout: 180000 });
  console.log(`${n + 1}. ${s.titre}${s.nouvelles.length ? ' — ' + s.nouvelles.join(' / ') : ''}`);
  if (n === etapes.length - 1) Object.assign(r, await p.evaluate(() => {
    const m = militaire.monde, L = m.iles.find(i => i.nom === 'Lyon');
    return { guerres: m.annales.guerres, conquetes: m.annales.conquetes, repoussees: m.annales.repoussees, capitulations: m.annales.capitulations, vassal: L.vassal?.de === m.iles.find(i => i.nom === 'Marseille').id };
  }));
  await p.evaluate(() => militaire.suivante());
}
r.boucle = await p.evaluate(() => militaire.boucles === 2 && militaire.etape === 0); // (recommencer, puis la fin de la dernière étape)
r.fps = await p.evaluate(() => +militaire.fps.toFixed(1));
const ok = r.lecture && r.guerres >= 1 && r.conquetes >= 2 && r.repoussees === 1 && r.capitulations === 1 && r.vassal && r.boucle && !errs.length;
console.log(ok ? 'OK ' : 'ÉCHEC', 'maquette militaire', JSON.stringify(r), errs.slice(0, 3).join(' | '));
await b.close();
process.exit(ok ? 0 : 1);
