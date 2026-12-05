// La bibliothèque des jeux (lib/) dans Chromium, sur une carte et un état au format de web_engine (tests/jeux.html) :
// grille rectangulaire, rivières et cascades, montagnes, lacs gelés, halos des bâtiments, saisons, marais, météo, brouillard.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const RACINE = fileURLToPath(new URL('..', import.meta.url));
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml' };
const srv = createServer(async (q, r) => {
  const f = normalize(join(RACINE, decodeURIComponent(new URL(q.url, 'http://x').pathname)));
  if (!f.startsWith(RACINE)) { r.writeHead(403); return r.end(); }
  try { const d = await readFile(f); r.writeHead(200, { 'Content-Type': TYPES[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); }
}).listen(0, '127.0.0.1');
await new Promise(ok => srv.once('listening', ok));
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: 1000, height: 700 } });
const erreurs = [];
p.on('pageerror', e => erreurs.push(e.message));
p.on('response', r => { if (r.status() >= 400) erreurs.push(`${r.status()} ${r.url()}`); });
await p.goto(`http://127.0.0.1:${srv.address().port}/tests/jeux.html`);
await p.waitForFunction(() => window.__resultat, null, { timeout: 60000 });
const R = await p.evaluate(() => window.__resultat);
await p.screenshot({ path: '/tmp/jeux.png' });
await b.close(); srv.close();
const tests = [
  ['aucune erreur', !erreurs.length && !R.erreurs.length, [...erreurs, ...R.erreurs].join(' | ')],
  ['grille rectangulaire 20 × 14', R.cases === 280 && R.centre[1] === 0.75 * 13],
  ['rivière sur ses 8 cases de terre, avec ses points', R.rivieres === 8 && R.riviereCases === 8],
  ['cascade au pied de la montagne ou vers la mer', R.cascades >= 1],
  ['montagnes à 0,97 (repère de web_engine)', Math.abs(R.montagne - 0.97) < 1e-6],
  ['deux cases de lac, gel donné par le jeu', R.lacs === 2 && R.glace > 0.5],
  ['un halo par bâtiment', R.halos === 2],
  ["l'hiver : feuillus et prairies changent", R.saison === 0 && R.arbresChangent && R.solChange],
  ['marais au bord du lac, constructible', R.marais],
  ['neige du moteur et brouillard de guerre', R.meteo === 'neige' && R.brouillard],
  ['armées, troupes, agents et antiques du moteur servis aux jeux (animés, emprise mesurable, échelle 0,1 ; troupe composée selon ses armes)', R.troupes.armee[0] > 2 && R.troupes.armee[1] > 3 && R.troupes.armee[2] === 0.1 && R.troupes.garde[1] > 1 && R.troupes.troupe[0] > 0 && R.troupes.troupe[1] === true && R.troupes.agent[0] > 0 && R.troupes.agent[2] === 'pretre' && R.troupes.hutte[1] === 0.1 && R.troupes.legion[0] > 0 && R.troupes.marche[0] > 3 && R.troupes.camps[0] > 0 && R.troupes.camps[1] > 0 && R.troupes.mixte[0] > R.troupes.mixte[1], JSON.stringify(R.troupes)],
  ['installations et quartiers modernes du moteur servis aux jeux (chaque clé de BAT et QBAT, la ferme : un modèle détaillé)', Object.keys(R.monde.modernes).length >= 46 && Object.values(R.monde.modernes).every(([n, tri]) => n >= 1 && tri > 250), Object.entries(R.monde.modernes).filter(([, [n, tri]]) => !(tri > 250)).map(([k]) => k).join(' ') || Object.keys(R.monde.modernes).length + ' clés'],
  ['quartiers de web_power selon l\'époque (avant 1920, 1920–1945, après 1945), fige() en unités du lot, câbles, particules et conduites des réseaux', R.monde.reseaux?.periodes.join() === '1,2,3,3' && Object.keys(R.monde.modernes).filter(k => /_19[03]/.test(k)).length === 12 && R.monde.reseaux.figeLargeur > 10 && R.monde.reseaux.cables > 100 && R.monde.reseaux.flecheBas < 4.5 && R.monde.reseaux.particules === 5 && R.monde.reseaux.conduite, JSON.stringify(R.monde.reseaux)],
  ['forts, marine, missions, quartiers et soldats de web_engine branchés sur le moteur (trois forts, deux lignes de navires, douze missions, vie du quartier)', R.monde.forts > 20 && R.monde.marine > 6 && R.monde.missions.length === 12 && R.monde.missions.every(d => d === 12000) && R.monde.inconnue === 0 && R.monde.quartier > 0 && R.monde.soldats > 500, JSON.stringify(R.monde)],
  ['bâtiments redessinés servis aux jeux (animés, à l\'échelle 0,1 ; ruine figée ; toits et portes relevés ; époque inconnue : celle de 1700)', R.refaits.maison.mobiles > 3 && R.refaits.maison.echelle === 0.1 && R.refaits.maison.rel.toits.length > 0 && R.refaits.maison.rel.portes.length > 0 && R.refaits.hotel.mobiles > 3 && R.refaits.ruine.mobiles === 0 && R.refaits.ruine.fumees > 0 && R.refaits.autre.rel.toits.length > 0 && R.refaits.autre.mobiles > 3, JSON.stringify(R.refaits)],
];
let ko = 0;
for (const [nom, ok, info] of tests) { console.log(`${ok ? 'OK ' : 'ÉCHEC'} ${nom}${ok || !info ? '' : ' : ' + info}`); if (!ok) ko++; }
console.log(JSON.stringify(R));
process.exit(ko ? 1 : 0);
