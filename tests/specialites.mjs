// Banc d'essai des spécialités dans Chromium : échoue à la moindre erreur ou si une combinaison n'est pas posée.
//   node tests/specialites.mjs [famille|tout] [dossier des captures] [proches : oui|non] [dense : quartiers en îlots serrés (STYLE.quartiers)] [niveau : 1 à 3]
// Captures : <dossier>/spe-<famille>-vue.png (la famille entière), puis spe-<famille>-<k>.png (chaque quartier de près, dans l'ordre de la liste affichée).
import { createRequire } from 'module';
import { createServer } from 'http';
import { readFile } from 'fs/promises';
import { extname, join, normalize } from 'path';
import { fileURLToPath } from 'url';
const { chromium } = createRequire(import.meta.url)('playwright');
const famille = process.argv[2] && process.argv[2] !== 'tout' ? process.argv[2] : '', out = process.argv[3] || '/tmp', proches = process.argv[4] !== 'non', dense = process.argv[5] === 'dense', niveau = process.argv[6] || 3;
const RACINE = fileURLToPath(new URL('..', import.meta.url)), TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.json': 'application/json' };
const srv = createServer(async (q, r) => { try { const f = join(RACINE, normalize(decodeURIComponent(q.url.split('?')[0]))); const d = await readFile(f); r.writeHead(200, { 'Content-Type': TYPES[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } });
await new Promise(ok => srv.listen(0, ok));
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1100, height: 700 } });
const errs = [];
p.on('pageerror', e => errs.push(String(e)));
p.on('console', m => { if (m.type() === 'error' && !/ERR_|Failed to load resource/.test(m.text())) errs.push(m.text()); });
await p.goto(`http://localhost:${srv.address().port}/specialites.html?famille=${famille}&niveau=${niveau}${dense ? '&dense' : ''}`);
await p.waitForFunction(() => window.specialites, null, { timeout: 120000 }).catch(() => {});
const n = await p.evaluate(() => window.specialites || { poses: 0, attendus: -1, liste: [] });
const nom = (famille || 'tout') + (dense ? '-dense' : '');
await p.waitForTimeout(2500); await p.screenshot({ path: `${out}/spe-${nom}-vue.png` });
if (proches) for (let k = 0; k < n.poses; k++) { await p.evaluate(k => window.voir(k), k); await p.waitForTimeout(700); await p.screenshot({ path: `${out}/spe-${nom}-${k}.png` }); }
// le quartier agricole : chaque spécialité, seule ou par paire, dessine ses secteurs (son modèle n'est pas celui du quartier seul)
const muettes = await p.evaluate(() => { const B = hexa.buildings, n = t => B.model.call({ models: { [t]: new Array(B.models[t].length) } }, t, 2).body.pos.length; /* (un modèle neuf : celui affiché a vidé ses tableaux) */ return window.specialites.liste.filter(t => t.startsWith('moderne_q_agricole~') && n(t) === n('moderne_q_agricole')); });
const ok = !errs.length && n.poses === n.attendus && !muettes.length;
if (muettes.length) console.log('spécialités agricoles sans dessin :', muettes.join(', '));
console.log(ok ? 'OK ' : 'ÉCHEC', 'spécialités', nom, `${n.poses}/${n.attendus} posés`, errs.slice(0, 3).join(' | '));
n.liste.forEach((t, k) => console.log(`  ${k}: ${t}`));
await b.close(); srv.close();
process.exit(ok ? 0 : 1);
