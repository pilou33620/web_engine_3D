// Banc d'essai de la pollution (pollution.html) dans Chromium : échoue à la moindre erreur console, si un quartier n'est pas posé,
// ou si set() / vent() / vider() ne font pas ce qu'ils disent (surcouches, feuillage jauni puis rendu, vent des fumées).
//   node tests/pollution.mjs [dossier des captures]
// Captures : <dossier>/pollution-avant.png, pollution-apres.png (vue d'ensemble), pollution-pres.png, pollution-nuit.png, pollution-vide.png.
import { createRequire } from 'module';
import { createServer } from 'http';
import { readFile } from 'fs/promises';
import { extname, join, normalize } from 'path';
import { fileURLToPath } from 'url';
const { chromium } = createRequire(import.meta.url)('playwright');
const out = process.argv[2] || '/tmp';
const RACINE = fileURLToPath(new URL('..', import.meta.url)), TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.json': 'application/json' };
const srv = createServer(async (q, r) => { try { const f = join(RACINE, normalize(decodeURIComponent(q.url.split('?')[0]))); r.writeHead(200, { 'Content-Type': TYPES[extname(f)] || 'application/octet-stream' }); r.end(await readFile(f)); } catch { r.writeHead(404); r.end(); } });
await new Promise(ok => srv.listen(0, ok));
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1100, height: 700 } });
const errs = [];
p.on('pageerror', e => errs.push(String(e)));
p.on('console', m => { if (m.type() === 'error' && !/ERR_|Failed to load resource/.test(m.text())) errs.push(m.text()); });
await p.goto(`http://localhost:${srv.address().port}/pollution.html`);
await p.waitForFunction(() => window.pollutionPrete, null, { timeout: 120000 }).catch(() => {});
const n = await p.evaluate(() => window.pollutionPrete || { poses: 0, attendus: -1 });
const echecs = [];
const verifier = (cond, msg) => { if (!cond) echecs.push(msg); };
// Couleurs du feuillage (somme) : pour voir qu'il jaunit puis revient, saisons comprises
const feuillage = () => p.evaluate(() => { let s = 0; for (const ms of Object.values(hexa.vegetation.secteurs)) { const a = ms.crown.instanceColor?.array; if (a) for (let k = 0; k < ms.crown.count * 3; k++) s += a[k] * ((k % 3) - 1); } return Math.round(s * 1000); });

await p.waitForTimeout(2500); await p.screenshot({ path: `${out}/pollution-avant.png` });
const f0 = await feuillage();
const vent0 = await p.evaluate(() => [hexa.pollution.wx, hexa.pollution.wz, hexa.pollution.group.children.length]);
verifier(vent0.every(v => v === 0), 'état initial non nul ' + vent0);
const couches = await p.evaluate(() => appliquer());
verifier(couches === 3, `3 surcouches attendues (brume, sol, eau), ${couches}`);
const v = await p.evaluate(() => [hexa.pollution.wx, hexa.pollution.wz]);
verifier(v[0] > 0.5 && Math.abs(v[1]) < 1e-6, 'vent(π/2) doit pousser vers +x ' + v);
const f1 = await feuillage();
verifier(f1 !== f0, 'le feuillage ne change pas avec le sol pollué');
await p.evaluate(() => { hexa.vegetation.setSeason(3); hexa.vegetation.setSeason(2); });
verifier(await feuillage() === f1, 'la saison efface la pollution du feuillage');
await p.waitForTimeout(6000); await p.screenshot({ path: `${out}/pollution-apres.png` });
await p.evaluate(() => vue('pres')); await p.waitForTimeout(2000); await p.screenshot({ path: `${out}/pollution-pres.png` });
await p.evaluate(() => hexa.ambiance.setHour(22)); await p.waitForTimeout(2000); await p.screenshot({ path: `${out}/pollution-nuit.png` });
await p.evaluate(() => { hexa.ambiance.setHour(11); vue('tout'); });
const vide = await p.evaluate(() => vider());
verifier(vide === 0, 'vider() laisse des surcouches');
verifier(await feuillage() === f0, 'vider() ne rend pas le feuillage');
await p.waitForTimeout(2000); await p.screenshot({ path: `${out}/pollution-vide.png` });

const ok = !errs.length && !echecs.length && n.poses === n.attendus;
console.log(ok ? 'OK ' : 'ÉCHEC', 'pollution', `${n.poses}/${n.attendus} quartiers posés`, [...echecs, ...errs].slice(0, 4).join(' | '));
await b.close(); srv.close();
process.exit(ok ? 0 : 1);
