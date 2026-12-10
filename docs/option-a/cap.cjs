// Prototype option A : captures « avant » (jeu actuel) / « après » (?kenney) sur le vrai jeu, mêmes caméras ; mesure octets et triangles.
// node cap.cjs [modes: avant,apres] [vues]   (serveur : python3 -m http.server 8791 dans ./web_cites ; ZOOM=1 : vues serrées par type)
const { chromium } = require('playwright');
const VUES = {
  large: { dist: 20, yaw: 0.5, pitch: 0.86, h: 10.5 },
  proche: { dist: 10, yaw: 0.85, pitch: 0.76, h: 11 },
  doree: { dist: 10, yaw: 2.2, pitch: 0.62, h: 16.9 },
};
const PORT = process.env.PORT || 8791;
(async () => {
  const modes = (process.argv[2] || 'avant,apres').split(','), vues = (process.argv[3] || Object.keys(VUES).join(',')).split(',');
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const mesures = {};
  for (const mode of modes) {
    const p = await b.newPage({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 2 });
    const errs = []; p.on('pageerror', x => errs.push(x.message)); p.on('console', m => { if (m.type() === 'error' || m.text().startsWith('[kenney]')) console.log('console:', m.text().slice(0, 300)); });
    await p.addInitScript(() => localStorage.setItem('web_cites:qualite', 'ultra'));
    await p.goto(`http://localhost:${PORT}/index.html${mode === 'apres' ? '?kenney' : ''}`);
    await p.waitForSelector('#choixIles button', { timeout: 180000 });
    await p.evaluate(() => { document.querySelector('#aGraine').value = 'maquette'; document.querySelector('#choixIles button:nth-child(9)').click(); });
    await p.waitForTimeout(1500);
    const ile = await p.evaluate(async () => {
      const { monde: m } = window.cites; m.iles[m.joueur].tresor = 1e7;
      for (let k = 0; k < 96; k++) window.cites.moisSuivant();
      const best = m.iles.filter(i => i.id !== m.joueur).sort((a, b) => b.quartiers.length - a.quartiers.length)[0];
      let x = 0, z = 0; for (const q of best.quartiers) { const c = hexa.grid.cells[q.c]; x += c.x; z += c.z; }
      window.cible = { x: x / best.quartiers.length, z: z / best.quartiers.length };
      window.parType = {}; for (const il of m.iles) for (const q of il.quartiers) { const c = hexa.grid.cells[q.c]; (window.parType[q.type] ||= []).push({ x: c.x, z: c.z, ile: il.id === best.id }); }
      const st = document.createElement('style'); st.textContent = 'body > *:not(#app){visibility:hidden !important}'; document.head.appendChild(st);
      const e = hexa, upW = e.weather.update.bind(e.weather);
      e.weather.update = (...a) => { upW(...a); Object.assign(e.weather.s, { rain: 0, snow: 0, storm: 0, dust: 0, heat: 0, frost: 0, cloud: 0.12, fog: 0 }); };
      e.ambiance.speed = 0;
      const { U } = await import('./graphismes/engine/shared.js'); e.fow?.setOn?.(false); U.uFowOn.value = 0;
      e.rig.apply = () => {};
      const rp = e.post.render.bind(e.post); window.pause = false; e.post.render = (...a) => { if (window.pause) return; rp(...a); };
      window.frames = (n) => new Promise(r => { window.pause = false; let k = 0; const off = e.on('frame', () => { if (++k >= n) { off(); window.pause = true; r(); } }); });
      window.vue = (v) => {
        e.rig.dist = e.rig.goalDist = v.dist; e.ambiance.setHour(v.h);
        const c = v.type ? (window.parType[v.type].find(q => q.ile) || window.parType[v.type][0]) : window.cible;
        const T = e.rig.target.set(c.x + (v.dx || 0), 0.3, c.z + (v.dz || 0)), P = v.pitch, D = v.dist, Y = v.yaw;
        e.camera.position.set(T.x + Math.sin(Y) * Math.cos(P) * D, T.y + Math.sin(P) * D, T.z + Math.cos(Y) * Math.cos(P) * D); e.camera.lookAt(T);
      };
      return best.nom + ' ' + best.quartiers.length + ' quartiers ; types : ' + Object.keys(window.parType).join(',');
    });
    console.log(mode, 'île', ile);
    const liste = process.env.ZOOM ? (process.env.TYPES ? process.env.TYPES.split(',') : await p.evaluate(() => Object.keys(window.parType))).map(t => [t, { dist: 3.2, yaw: 0.7, pitch: 0.7, h: 11, type: t }]) : vues.map(n => [n, VUES[n]]);
    for (const [n, v] of liste) {
      await p.evaluate(async (v) => { window.vue(v); await window.frames(4); }, v);
      await p.screenshot({ timeout: 180000, path: `${__dirname}/cap/${mode}-${n}.png` });
      console.log(n, mode, 'ok');
    }
    mesures[mode] = await p.evaluate(async () => {
      const e = hexa, r = e.renderer;
      window.vue({ dist: 20, yaw: 0.5, pitch: 0.86, h: 10.5 }); r.info.autoReset = false; r.info.reset(); r.render(e.scene, e.camera);
      const tri = r.info.render.triangles; r.info.autoReset = true;
      const res = performance.getEntriesByType('resource'), sum = (f, k) => res.filter(f).reduce((a, x) => a + (x[k] || 0), 0) / 1048576;
      const glb = x => /\.glb|colormap/.test(x.name), mo = (f) => Math.round(sum(f, 'decodedBodySize') * 100) / 100;
      return { triangles_scene_vue_large: tri, Mo_total: mo(() => true), Mo_kenney: mo(glb), n_glb: res.filter(x => /\.glb/.test(x.name)).length, geometrie_Mo: Math.round(r.info.memory.geometries), heap_Mo: Math.round(performance.memory?.usedJSHeapSize / 1048576) };
    });
    console.log(mode, JSON.stringify(mesures[mode]));
    console.log(errs.slice(0, 3).join(' | ') || 'sans erreur');
    await p.close();
  }
  await b.close();
})();
