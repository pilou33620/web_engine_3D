// Le mode militaire côté rendu (Militaire.js, ModelesMilitaires.js, le quartier « militaire ») dans Chromium, depuis src/ (tests/militaire.html) :
// une scène creerVille sans militaire, puis une vue factice qui couvre tout le contrat (bases aux niveaux 1 à 5, chaque modèle d'unité avec
// et sans améliorations, chaque type de mission et chaque phase, combats, dégâts, épaves, défilé, défenses et leurs portées) ; on vérifie
// que rien ne plante, que les objets apparaissent, bougent et disparaissent, que set(null) rend la scène d'avant, et le coût d'une image.
//   node tests/militaire.mjs [dossier des captures]   (avec un dossier : captures en qualité haute, deviceScaleFactor 1)
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const RACINE = fileURLToPath(new URL('..', import.meta.url)), CAPT = process.argv[2];
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png' };
const srv = createServer(async (q, r) => {
  const f = normalize(join(RACINE, decodeURIComponent(new URL(q.url, 'http://x').pathname)));
  if (!f.startsWith(RACINE)) { r.writeHead(403); return r.end(); }
  try { const d = await readFile(f); r.writeHead(200, { 'Content-Type': TYPES[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); }
}).listen(0, '127.0.0.1');
await new Promise(ok => srv.once('listening', ok));
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const ouvrir = async (quality, w = 900, h = 560, reglages = {}) => {
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  p.on('pageerror', x => erreurs.push(x.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|ERR_/.test(m.text())) erreurs.push(m.text()); });
  await p.goto(`http://127.0.0.1:${srv.address().port}/tests/militaire.html`);
  await p.waitForFunction(() => window.MIL_PRET, null, { timeout: 60000 });
  await p.evaluate(([q, r]) => MIL.creer(q, r), [quality, reglages]);
  return p;
};
const erreurs = [];

if (CAPT) { // ── les captures (troisième argument : leurs noms, séparés par des virgules ; toutes sinon)
  const p = await ouvrir('haute', 1280, 760, { dof: false }), seules = process.argv[3]?.split(',');
  const VUES = [
    ...[1, 2, 3, 4, 5].map(n => [`base-niveau${n}`, 3500, n => { const S = MIL.S(), v = MIL.vueCalme(n); v.unites = v.unites.filter(u => u.id.startsWith('c') && ['fantassin', 'blinde', 'chasseur', 'helico', 'fregate', 'grand_robot', 'robot_fantassin'].includes(u.modele) && (n >= 3 || u.type !== 'aviation') && (n >= 5 || !u.modele.includes('robot')) && (n >= 2 || u.type !== 'vehicule'));
      e.ville.etat(S[0].base, 'niveau' + Math.min(3, n)); e.militaire.set(v); MIL.voir(S[0].base, 3.6, 0.5, 0.45); }, n]),
    ['planche-unites', 1500, () => { e.militaire.set(null); window.PL = MIL.planche(); MIL.voir(PL.c, 11.5, 0, 0.5); }],
    ['bataille-navale', 6000, () => { const S = MIL.S(), v = MIL.vueComplete(), mer = MIL.large(1); v.missions = v.missions.filter(m => ['blocus', 'menace', 'bombardement'].includes(m.type)).map(m => ({ ...m, phase: 'combat', vers: mer.i })); v.unites = v.unites.filter(u => u.ou !== 'mission' || v.missions.some(m => m.unites.includes(u.id)));
      v.combats = [{ cell: mer.i, intensite: 1, armes: ['obus', 'missiles'], de: [S[0].port.i] }]; v.epaves = [mer.i]; v.defenses = []; e.militaire.set(v);
      setTimeout(() => { const P = v.missions.flatMap(m => m.unites).map(id => v.unites.find(u => u.id === id)).filter(u => u.type === 'navire').map(u => e.militaire.etats.get(u.id + ':0')?.p).filter(Boolean); MIL.voir({ x: P.reduce((a, p) => a + p.x, 0) / P.length, z: P.reduce((a, p) => a + p.z, 0) / P.length }, 5, 2.2, 0.5); }, 600); }],
    ['raid-aerien', 6000, () => { const S = MIL.S(), v = MIL.vueComplete(); v.missions = v.missions.filter(m => m.type === 'raid').map(m => ({ ...m, phase: 'combat', vers: S[1].base.i })); v.unites = v.unites.filter(u => u.ou !== 'mission' || v.missions.some(m => m.unites.includes(u.id)));
      v.combats = [{ cell: S[1].base.i, intensite: 1, armes: ['bombes', 'missiles', 'balles'], de: [] }]; v.degats = [S[1].base.i, ...S[1].libres.slice(0, 2).map(c => c.i)]; v.defenses = [{ id: 'aa1', ile: 1, cell: S[1].libres[4].i, type: 'antiaerien', niveau: 3, portee: 2, ameliorations: ['radar'], couleur: 0xc0392b, cible: S[1].base.i }, { id: 'aa2', ile: 1, cell: S[1].libres[7].i, type: 'antiaerien', niveau: 1, portee: 2, couleur: 0xc0392b, cible: S[1].base.i }];
      e.militaire.set(v); MIL.voir(S[1].base, 5, 1.2, 0.35); }],
    ['debarquement-grands-robots', 7000, () => { const S = MIL.S(), v = MIL.vueComplete(); v.missions = v.missions.filter(m => ['transport', 'conquete'].includes(m.type)).map((m, i) => ({ ...m, phase: 'combat', t: 0.5, vers: S[1].libres[i * 3].i })); v.unites = v.unites.filter(u => u.ou !== 'mission' || v.missions.some(m => m.unites.includes(u.id)));
      v.combats = v.missions.map(m => ({ cell: m.vers, intensite: 0.8, armes: ['balles', 'obus'], de: [] })); v.defenses = []; v.epaves = []; e.militaire.set(v); MIL.voir(e.grid.cells[v.missions[0].vers], 4.5, 2.4, 0.65); }],
    ['vie-au-calme', 8000, () => { const S = MIL.S(); e.ville.etat(S[0].base, 'niveau3'); e.militaire.set(MIL.vueCalme(5)); MIL.voir(S[0].base, 5, 0.9, 0.4); }],
    ['defile', 6000, () => { const S = MIL.S(), v = MIL.vueCalme(4); v.defile = true; e.militaire.set(v); MIL.voir(S[0].base, 3.6, 0.4, 0.4); }],
    ['defenses-portees', 4000, () => { const S = MIL.S(), v = MIL.vueCalme(4); v.unites = []; Object.assign(v, MIL.vueDefenses(S[1].libres[2])); e.militaire.set(v); e.militaire.portees(true); MIL.voir(centre(v), 9, 0.6, 0.8); }],
    ['defenses-modeles', 1500, () => { e.militaire.set(null); window.PL = MIL.planche(true); MIL.voir(PL.c, 10.5, 0, 0.55); }],
  ];
  for (const [nom, ms, f, arg] of VUES) {
    if (seules && !seules.includes(nom)) continue;
    await p.evaluate(([f, arg]) => { if (window.PL) { e.scene.remove(PL.g); PL = null; } (0, eval)('(' + f + ')')(arg); }, [f.toString(), arg]);
    await p.waitForTimeout(ms); await p.screenshot({ path: `${CAPT}/${nom}.png` }); console.log('capture', nom);
  }
  await b.close(); srv.close();
  console.log(erreurs.length ? 'ÉCHEC captures : ' + erreurs.slice(0, 3).join(' | ') : 'captures : tout est bon');
  process.exit(erreurs.length ? 1 : 0);
}

// ── le test
const p = await ouvrir('basse');
const R = await p.evaluate(async () => {
  const M = e.militaire, image = () => new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(ok))), attendre = ms => new Promise(ok => setTimeout(ok, ms)), r = {};
  const scene = () => ({ enfants: e.scene.children.length, groupe: e.scene.children.some(o => o.name === 'militaire') });
  // une défense dégage sa case (comme un bâtiment) : ce changement du décor reste après set(null), on le fait d'avance pour comparer
  for (const d of MIL.vueComplete().defenses) e.vegetation.clearCell(e.grid.cells[d.cell]); e.vegetation.rebuild();
  // (les appels se comparent ombres posées : le décor fixe, redessiné après un changement, compte une fois)
  const repos = async () => { const O = e.ambiance.ombres; for (let f = -1; f !== O.refaites;) { f = O.refaites; for (const n = O.n + 8; O.n < n;) await image(); } };
  await repos();
  r.avant = { ...scene(), ...(await MIL.mesure(10)), actif: M.actif };
  r.vide = [M.set(null), M.set({}), M.set({ bases: [], unites: [] }), M.actif, scene().groupe];
  // la vue complète
  const v = MIL.vueComplete(); r.n = { unites: v.unites.length, missions: v.missions.length, defenses: v.defenses.length };
  r.set = M.set(v); await attendre(2500);
  r.plein = { ...scene(), ...(await MIL.mesure(20)), stats: { ...M.stats } };
  const cles = [...M.ens.keys()];
  r.modeles = MIL.MODELES.filter(m => !cles.some(k => k.startsWith(`u:${m}:`))); // (aucun modèle oublié)
  r.ameliores = MIL.MODELES.filter(m => !['pirate', 'envahisseur', 'envahisseur_avion'].includes(m) && !cles.some(k => k.startsWith(`u:${m}:`) && k.endsWith(MIL.AM.slice().sort().join(','))));
  r.defModeles = cles.filter(k => k.startsWith('def:')).length; r.extras = ['drapeau', 'cmd', 'bat', 'labo', 'quai', 'cratere', 'epave'].filter(x => !cles.some(k => k.startsWith(x)));
  r.virtuel = M.virtuels.length; // (la conquête sans navire : un transport ajouté)
  // les missions avancent seules (aller, retour) ; le combat tire ; les phases se suivent
  const pos = id => M.etats.get(id + ':0')?.p.clone();
  const suivis = v.missions.map(m => [m.type, m.phase, m.unites[0]]), avant = suivis.map(([, , id]) => pos(id));
  await attendre(1500); r.bougent = suivis.filter(([, ph, id], i) => ph !== 'combat' && avant[i] && pos(id) && avant[i].distanceTo(pos(id)) > 0.01).map(x => x[0]);
  r.combat = { projectiles: M.stats.projectiles, explosions: M.stats.explosions };
  v.missions.forEach(m => { m.phase = m.phase === 'aller' ? 'combat' : m.phase === 'combat' ? 'retour' : 'aller'; m.t = 0.1; }); M.set(v); await attendre(800);
  v.missions.forEach(m => { m.t = 0.6; }); M.set(v); await attendre(800); r.tl = M.missions.map(m => +m.ms.tl.toFixed(2));
  // budget en qualité basse : au plus 2 modèles par unité
  r.budget = M.bud.n; r.parUnite = Math.max(...v.unites.map(u => [0, 1, 2, 3, 4, 5].filter(k => M.etats.has(u.id + ':' + k)).length));
  // défilé, portées des défenses
  M.set({ ...v, defile: true }); await attendre(800); r.defile = M.stats.instances;
  r.portees = [M.portees(true), M.portees(true, v.defenses[0].cell), !!M.zone, M.portees(false), !!M.zone];
  M.portees(true); M.set({ ...v, defenses: v.defenses.slice(0, 2) }); r.porteesApresSet = M.zone?.children.length || 0; M.portees(false);
  // des épaves seules, puis des bases aux niveaux 1 à 3 (le quartier) et la ruine, le chantier
  M.set({ epaves: v.epaves }); await image(); r.epaves = M.stats.instances;
  const B = MIL.S()[0].base; r.niveaux = [];
  for (const et of ['niveau1', 'niveau2', 'niveau3', 'chantier', 'ruine']) { e.ville.poser(B, 'militaire', { etat: et, animer: false }); r.niveaux.push(e.buildings.items.get(B.i)?.type + ':' + e.buildings.items.get(B.i)?.variant); }
  // tout vider : la scène d'avant
  M.set(null); await attendre(300);
  await repos(); r.apres = { ...scene(), ...(await MIL.mesure(10)), actif: M.actif, lots: M.lots };
  return r;
});
await p.screenshot({ path: '/tmp/militaire.png' });
await b.close(); srv.close();
const tests = [
  ['aucune erreur', !erreurs.length, erreurs.slice(0, 5).join(' | ')],
  ['sans vue : rien de créé (set(null), {} et listes vides)', R.vide.join() === '0,0,0,false,false' && !R.avant.actif && !R.avant.groupe, R.vide.join()],
  ['vue complète prise (toutes les unités reconnues)', R.set === R.n.unites, `${R.set} / ${R.n.unites}`],
  ['tous les modèles d\'unité dessinés, sans et avec toutes les améliorations', !R.modeles.length && !R.ameliores.length, [...R.modeles, ...R.ameliores].join(',')],
  ['16 défenses (4 types × niveaux 1-3 et robotisée), extras des bases, quais, cratères, épaves', R.defModeles >= 12 && !R.extras.length, `${R.defModeles} modèles de défense ; manquent : ${R.extras.join(',')}`],
  ['un transport ajouté quand l\'infanterie passe la mer sans navire', R.virtuel >= 1],
  ['les unités en route avancent seules entre deux set', R.bougent.length >= 4, R.bougent.join(',')],
  ['combats : projectiles et explosions', R.combat.projectiles > 0 || R.combat.explosions > 0, JSON.stringify(R.combat)],
  ['t interpolé : chaque mission a avancé vers le t donné', R.tl.every(x => x >= 0.3 && x <= 1), R.tl.join(',')],
  ['budget de la qualité basse : 2 modèles par unité au plus', R.budget === 2 && R.parUnite <= 2, `${R.budget} ${R.parUnite}`],
  ['défilé', R.defile > 50, R.defile],
  ['portées : toutes, une seule, masquées ; refaites après un set', R.portees[0] > R.portees[1] && R.portees[1] > 0 && R.portees[2] && R.portees[3] === 0 && !R.portees[4] && R.porteesApresSet === 2, R.portees.join() + ' ' + R.porteesApresSet],
  ['épaves seules', R.epaves > 0, R.epaves],
  ['quartier militaire aux niveaux 1 à 3, chantier, ruine', R.niveaux.join() === ['0', '1', '2', '3', '4'].map(x => 'moderne_q_militaire:' + x).join(), R.niveaux.join()],
  ['appels de rendu raisonnables (instanciés)', R.plein.appels - R.avant.appels < 500, `${R.avant.appels} → ${R.plein.appels} (${R.plein.stats.lots} lots, ${R.plein.stats.instances} instances)`],
  ['coût du système par image', R.plein.msUpdate < 12, `${R.plein.msUpdate} ms (images/s ${R.avant.fps} → ${R.plein.fps})`],
  ['set(null) : la scène d\'avant (mêmes objets, mêmes appels, rien de calculé)', !R.apres.actif && !R.apres.groupe && R.apres.enfants === R.avant.enfants && Math.abs(R.apres.appels - R.avant.appels) <= 2 && R.apres.msUpdate < 0.05 && R.apres.lots === null, JSON.stringify({ avant: R.avant, apres: R.apres })],
];
let echecs = 0;
for (const [nom, ok, detail] of tests) { console.log(`${ok ? '✓' : '✗'} ${nom}${detail != null && detail !== '' ? ' — ' + detail : ''}`); if (!ok) echecs++; }
console.log(echecs ? `${echecs} échec(s)` : 'mode militaire (rendu) : tout est bon');
process.exit(echecs ? 1 : 0);
