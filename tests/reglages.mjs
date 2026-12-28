// Les réglages graphiques (sans navigateur) : chaque préréglage a toutes les clés du contrat commun, Ultra 2K, et setReglages
// (seules les clés de EN_DIRECT changent ; le post-traitement n'est refait que pour celles qui en dépendent).
//   node tests/reglages.mjs
import { QUALITY, EN_DIRECT, Engine } from '../src/engine/Engine.js';
const errs = [], ok = (c, t) => { if (!c) errs.push(t); };
const CLES = ['name', 'dpr', 'shadow', 'msaa', 'bloom', 'ao', 'rays', 'dof', 'grass', 'edges', 'taa', 'ibl', 'taps', 'ssaa', 'textures', 'details', 'eau', 'ciel', 'fpsMax'];
for (const [id, q] of Object.entries(QUALITY)) ok(CLES.every(k => k in q) && Object.keys(q).length === CLES.length, `${id} : clés ${Object.keys(q)}`);
const C = (id) => ['ssaa', 'textures', 'details', 'eau', 'ciel'].map(k => QUALITY[id][k]).join(' ');
ok(C('basse') === '1 0 0 0 0' && C('moyenne') === '1 1024 0 1 1' && C('haute') === '1 1024 1 1 1' && C('ultra') === '1 2048 2 2 2', 'préréglages du contrat');
const u2 = QUALITY.ultra2k; ok(u2.name === 'Ultra 2K' && u2.dpr === 2 && u2.shadow === 4096 && u2.msaa === 4 && u2.ssaa === 1.5 && C('ultra2k') === '1.5 2048 2 2 2', 'Ultra 2K');
ok(CLES.every(k => ['name', 'dpr', 'shadow', 'msaa', 'ssaa'].includes(k) || u2[k] === QUALITY.ultra[k]), 'Ultra 2K : le reste comme Ultra');
// setReglages sur un moteur factice
const f = { q: { ...QUALITY.haute }, post: { build() { f.builds++; } }, ambiance: { setShadowSize(n) { f.ombre = n; } }, builds: 0, resizes: 0, _resize() { f.resizes++; }, emit(t, d) { f.emis = d; } };
const set = (r) => Engine.prototype.setReglages.call(f, r);
set({ dpr: 1, ssaa: 2, fpsMax: 30, textures: 2048, eau: 0 });
ok(f.q.dpr === 1 && f.q.ssaa === 2 && f.q.fpsMax === 30 && f.q.textures === 1024 && f.q.eau === 1 && f.builds === 0 && f.resizes === 1, 'en direct sans post-traitement ; textures et eau ignorées ' + JSON.stringify(f));
set({ bloom: false, shadow: 4096 }); ok(!f.q.bloom && f.ombre === 4096 && f.builds === 1 && f.post.q === f.q, 'éclat : post-traitement refait ; ombres');
set({ ...f.q }); ok(f.builds === 1 && f.resizes === 2, 'rien de changé : rien de refait');
ok(EN_DIRECT.every(k => CLES.includes(k)) && !EN_DIRECT.includes('textures'), 'EN_DIRECT');
console.log(errs.length ? 'ÉCHEC reglages\n' + errs.join('\n') : 'OK  reglages'); process.exit(errs.length ? 1 : 0);
