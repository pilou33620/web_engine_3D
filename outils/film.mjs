// Tourne le film de démarrage de Cités de l'archipel (src/demo/film.js) dans Chrome, et l'encode en MP4 (H.264, sans son).
//   node outils/film.mjs <sortie.mp4> [largeur=1600] [débit en Mbit/s=4] [depuis=0]     (depuis : l'instant où l'encodage commence)
//   node outils/film.mjs <dossier> --vues 2,6,12.5     des images seules, à ces instants
// Il faut playwright et mp4-muxer (npm i --no-save playwright mp4-muxer), et un Chrome qui encode le H.264.
import { createServer } from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { extname, join, normalize, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'module';
const require = createRequire(import.meta.url), { chromium } = require('playwright'), RACINE = fileURLToPath(new URL('..', import.meta.url));
const [sortie, a2, a3, a4] = process.argv.slice(2), vues = a2 === '--vues' ? a3.split(',').map(Number) : null, L = vues ? 1600 : Number(a2) || 1600, H = Math.round(L * 9 / 32) * 2, DEBIT = (Number(a3) || 4) * 1e6, DE = Number(a4) || 0;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.png': 'image/png', '.glb': 'model/gltf-binary' }, MUXER = join(dirname(require.resolve('mp4-muxer')), 'mp4-muxer.mjs');
const PAGE = `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;height:100%}#app{position:fixed;inset:0}</style><div id="app"></div>
<script>{ let s = 7; Math.random = () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }</script>
<script type="importmap">{ "imports": { "three": "/node_modules/three/build/three.module.js", "three/examples/jsm/": "/node_modules/three/examples/jsm/" } }</script><script type="module" src="/src/demo/film.js"></script>`;
const srv = createServer(async (q, r) => {
  const c = decodeURIComponent(q.url.split('?')[0]); if (c === '/film') { r.writeHead(200, { 'Content-Type': 'text/html' }); return r.end(PAGE); }
  try { const d = await readFile(c === '/_muxer.mjs' ? MUXER : join(RACINE, normalize(c))); r.writeHead(200, { 'Content-Type': TYPES[extname(c)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); }
}).listen(0, '127.0.0.1');
await new Promise(ok => srv.once('listening', ok));
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: L, height: H } }), erreurs = []; p.on('pageerror', x => erreurs.push(String(x.stack || x))); p.setDefaultTimeout(600000);
await p.goto(`http://127.0.0.1:${srv.address().port}/film?qualite=ultra`); await p.waitForFunction(() => window.pretFilm, null, { polling: 200 }); // (pas image par image : le film arrête cette horloge)
const r = await p.evaluate(async ({ L, H, DEBIT, DE, vues }) => {
  const { Muxer, ArrayBufferTarget } = await import('/_muxer.mjs'), n = Math.round(window.DUREE * window.IPS), cv = new OffscreenCanvas(L, H), x = cv.getContext('2d', { alpha: false }); x.imageSmoothingQuality = 'high';
  const b64 = async (blob) => { const u = new Uint8Array(await blob.arrayBuffer()); let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode(...u.subarray(i, i + 32768)); return btoa(s); }, photos = {};
  let enc = null, mux = null; if (!vues) {
    mux = new Muxer({ target: new ArrayBufferTarget(), video: { codec: 'avc', width: L, height: H, frameRate: window.IPS }, fastStart: 'in-memory' });
    enc = new VideoEncoder({ output: (c, m) => mux.addVideoChunk(c, m), error: (e) => { throw e; } }); enc.configure({ codec: 'avc1.640028', width: L, height: H, bitrate: DEBIT, framerate: window.IPS, latencyMode: 'quality' });
  }
  for (let i = 0; i < n; i++) {
    const t = i / window.IPS; x.drawImage(window.image(t), 0, 0, L, H);
    if (enc && t >= DE - 1e-6) { const f = new VideoFrame(cv, { timestamp: Math.round((t - DE) * 1e6), duration: Math.round(1e6 / window.IPS) }); enc.encode(f, { keyFrame: i % 90 === 0 }); f.close(); while (enc.encodeQueueSize > 8) await new Promise(ok => setTimeout(ok, 5)); }
    else for (const v of vues || []) if (Math.abs(v - t) < 0.5 / window.IPS) photos[v] = await b64(await cv.convertToBlob({ type: 'image/jpeg', quality: 0.9 }));
    if (i % 6 === 0) await new Promise(ok => setTimeout(ok, 0));
  }
  if (!enc) return photos; await enc.flush(); mux.finalize(); return b64(new Blob([mux.target.buffer]));
}, { L, H, DEBIT, DE, vues });
await b.close(); srv.close(); if (erreurs.length) { console.error(erreurs.slice(0, 3).join('\n')); process.exit(1); }
if (vues) for (const v in r) await writeFile(join(sortie, `film_${v}.jpg`), Buffer.from(r[v], 'base64')); else { const d = Buffer.from(r, 'base64'); await writeFile(sortie, d); console.log(`${sortie} : ${(d.length / 1e6).toFixed(1)} Mo`); }
