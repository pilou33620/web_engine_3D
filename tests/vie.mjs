// La vie des quartiers (QuartiersVie, Liaisons, Vehicles) : événements, niveaux et états, chantier qui s'achève, bonus d'adjacence,
// banlieue, vue « carte », heures de pointe, voitures qui traversent les quartiers. Échoue à la moindre erreur.
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const b = await chromium.launch(), errs = [];
const ouvrir = async (q) => {
  const p = await b.newPage({ viewport: { width: 800, height: 500 } });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto(`${new URL('../index.html', import.meta.url)}?${q}`);
  await p.waitForFunction(() => window.hexa?.grid && !document.querySelector('#splash.on'), null, { timeout: 180000 });
  return p;
};
let p = await ouvrir('carte=archipel&epoque=moderne&contenu=quartiers');
const r = await p.evaluate(async () => {
  const Q = hexa.quartiersVie, B = hexa.buildings, c = Q.quartiers('residentiel')[0].cell, attendre = (ms) => new Promise(r => setTimeout(r, ms));
  const ev = ['match', 'marche', 'cortege'].map(t => Q.evenement(t));
  Q.etat(c, 'niveau1'); const n1 = c.building.variant; Q.niveau(c, 1); const n2 = c.building.variant;
  Q.etat(c, 'ruine'); const ruine = c.building.variant; Q.etat(c, 'friche'); const friche = c.building.variant;
  const { type } = c.building; B.remove(c); Q.batir(c, type, { duree: 0.01, niveau: 2 }); const chantier = c.building.variant;
  await attendre(1500); const apres = c.building.variant;
  hexa.liaisons.bonus = true; hexa.liaisons.dirty = true; hexa.liaisons.update();
  hexa.ambiance.setHour(8); B.update(0, hexa.time); const pointe = B.affluence; hexa.ambiance.setHour(3); B.update(0, hexa.time); const nuit = B.affluence;
  return { ev, n1, n2, ruine, friche, chantier, apres, bonus: hexa.liaisons.n.bonus, banlieues: hexa.liaisons.n.banlieues, carte: Q.carte.children.length, pointe, nuit };
});
await p.close();
p = await ouvrir('epoque=moderne&contenu=quartiers');
const autos = await p.evaluate(async () => { const V = hexa.vehicles; V.cars.forEach(c => c.speed *= 20); const s = new Set(); for (let k = 0; k < 40; k++) { await new Promise(r => setTimeout(r, 400)); V.cars.forEach((c, i) => { if (!c.b.road && c.b.building) s.add(i); }); } return s.size; });
await b.close();
const ok = !errs.length && r.ev.every(Boolean) && r.n1 === 0 && r.n2 === 1 && r.ruine === 4 && r.friche === 5 && r.chantier === 3 && r.apres === 1
  && r.bonus > 0 && r.banlieues > 0 && r.carte > 0 && r.pointe > r.nuit && autos > 0;
console.log(ok ? 'OK ' : 'ÉCHEC', 'vie des quartiers', JSON.stringify({ ...r, autosDansLesQuartiers: autos }), errs.slice(0, 3).join(' | '));
process.exit(ok ? 0 : 1);
