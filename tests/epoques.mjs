// Ouvre la démo à chaque époque dans Chromium : échoue à la moindre erreur, vérifie que la ville est posée (ses quartiers), que chaque modèle
// de l'époque s'assemble, que le monde vivant est là (remparts, fort, flottes, agents, tours) et que les événements se jouent.
//   node tests/epoques.mjs [dossier des captures] [époques, séparées par des virgules] [pres : captures rapprochées]
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const out = process.argv[2] || '/tmp', eres = (process.argv[3] || 'gaulois,romain,ancien,lumieres,empire,industrie,moderne').split(',');
const b = await chromium.launch();
let echec = 0;
for (const ep of eres) {
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  const errs = [];
  p.on('pageerror', e => errs.push(String(e)));
  p.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_|Failed to load resource/.test(m.text())) errs.push(m.text()); });
  await p.goto(`${new URL('../index.html', import.meta.url)}?epoque=${ep}`);
  await p.waitForFunction(() => window.hexa?.grid && !document.querySelector('#splash.on'), null, { timeout: 120000 });
  await p.evaluate(() => { hexa.setQuality?.('basse'); hexa.fow.revealAll(); hexa.ambiance.setHour(11); });
  await p.waitForTimeout(5000);
  const n = await p.evaluate((ep) => {
    const B = hexa.buildings, A = hexa.anciens, E = A.etat;
    let modeles = 0; for (const id of Object.keys(B.models)) if (id.startsWith(ep + '_')) for (let v = 0; v < B.models[id].length; v++) { B.model(id, v); modeles++; }
    let maillages = 0; hexa.scene.getObjectByName('anciens').traverse(o => { if (o.isMesh) maillages++; });
    const evts = E && E.villes.length ? ['incendie', 'couronnement', 'fete', 'revolte', 'epidemie', 'calme'].filter(g => A.evenement(g)).length : 0;
    let pieces = 0; for (const t in B.meshes) for (const m of B.meshes[t]) if (m?.list?.length) pieces += m.parts.length; // pièces animées des bâtiments posés
    return { pieces, bat: B.items.size, types: new Set([...B.items.values()].map(i => i.type)).size, modeles, maillages, evts,
      remparts: E?.villes[0]?.fortif || 0, forts: E?.forts.length || 0, sieges: E?.sieges.length || 0, flottes: E?.flottes.length || 0,
      liaisons: hexa.liaisons.n, pylones: hexa.power.pylons.filter(q => { const c = hexa.grid.at(q.x, q.z); return c.road || c.rail; }).length, /* pylônes sur une route ou une voie */ nPylones: hexa.power.pylons.length, agents: A.agents.length, tours: A.tours.length, ennemis: A.ennemis.length, ere: document.querySelector('#ere').textContent };
  }, ep);
  // la vie des quartiers près du regard, les scènes de marine
  if (n.remparts) Object.assign(n, await p.evaluate(async () => {
    const A = hexa.anciens, c = A.constructor.pos(A.etat.villes[0].case); hexa.rig.focus(c.x, c.z, 9);
    await new Promise(f => setTimeout(f, 2500));
    const marine = ['bataille', 'abordage', 'depart', 'interception'].filter(g => A.marine(g)).length; A.marine('calme');
    const missions = A.constructor.MISSIONS.filter(t => A.mission(t, true) && A.mission(t, false)).length;
    return { quartiers: A.quartiers().proches, persos: A.quartiers().persos, marine, missions };
  }));
  await p.waitForTimeout(1500);
  await p.screenshot({ path: `${out}/${ep}.png` });
  if (process.argv[4]) for (const quoi of ['ville', 'fort', 'mer', 'defense']) {
    const vu = await p.evaluate((quoi) => {
      const A = hexa.anciens, E = A.etat, de = i => (i == null ? null : A.constructor.pos(i));
      const c = quoi === 'defense' ? A.tours[0]?.groupe.position : de(quoi === 'ville' ? E?.villes[0]?.case : quoi === 'fort' ? E?.forts[0]?.case : E?.flottes[0]?.case);
      if (c) hexa.rig.focus(c.x, c.z, quoi === 'ville' ? 9 : 7);
      return !!c;
    }, quoi);
    if (!vu) continue;
    await p.waitForTimeout(2500); await p.screenshot({ path: `${out}/${ep}-${quoi}.png` });
  }
  const attendu = { gaulois: 14, romain: 17, ancien: 17, lumieres: 17, empire: 18, industrie: 18, moderne: 10 }[ep]; // les quartiers de l'époque (la ville n'est faite que d'eux)
  const vivant = ep === 'moderne' ? n.tours + n.forts + n.flottes + n.agents === 0 : n.tours === 4 && n.ennemis === 4 && (/gaul|rom/.test(ep) ? n.remparts === 1 && n.forts === 1 && n.agents === 4 && n.pieces > 60 /* bâtiments redessinés ici, avec leurs animations */ && n.missions === 12 : (n.forts === 1 && n.flottes >= 1 && n.agents === 4 && n.evts === 6 && n.maillages > 20 && (n.pieces > 150) /* 1700 à 1816 : bâtiments redessinés ici (Empire.js), avec leurs propres animations au lieu de la vie des quartiers de web_engine */ && n.marine === 4 && n.missions === 12));
  const ok = !errs.length && n.types >= attendu - 2 && vivant && n.pylones === 0; // (plus de bâtiments seuls : ni raccords entre eux, ni lignes électriques)
  if (!ok) echec = 1;
  console.log(ok ? 'OK ' : 'ÉCHEC', ep, JSON.stringify(n), errs.slice(0, 3).join(' | '));
  await p.close();
}
await b.close();
process.exit(echec);
