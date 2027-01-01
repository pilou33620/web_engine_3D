// La vie des quartiers (QuartiersVie, Liaisons, Vehicles) : événements, niveaux et états, chantier qui s'achève, bonus d'adjacence,
// banlieue, vue « carte », heures de pointe, voitures qui traversent les quartiers. Échoue à la moindre erreur.
//   node tests/vie.mjs [dense]   (dense : quartiers modernes en mode dense, ?quartiers=dense)
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const b = await chromium.launch(), errs = [], dense = process.argv[2] === 'dense' ? '&quartiers=dense' : '';
const ouvrir = async (q) => {
  const p = await b.newPage({ viewport: { width: 800, height: 500 } });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto(`${new URL('../index.html', import.meta.url)}?${q}${dense}`);
  await p.waitForFunction(() => window.hexa?.grid && !document.querySelector('#splash.on'), null, { timeout: 180000 });
  return p;
};
let p = await ouvrir('carte=archipel&epoque=moderne&contenu=quartiers');
const r = await p.evaluate(async () => {
  const Q = hexa.quartiersVie, B = hexa.buildings, c = Q.quartiers('residentiel')[0].cell, attendre = (ms) => new Promise(r => setTimeout(r, ms));
  const ev = ['match', 'jeux', 'marche', 'cortege'].map(t => Q.evenement(t));
  // les fêtes : une seule à la fois dans un centre-ville ; l'hôpital de campagne se prolonge ; un seul appel de dessin par couleur de foule
  const place = Q.quartiers('centre').find(x => x.variant <= 2).cell, la = () => Q.actifs.filter(a => a.it === place.building && a.duree), fetes = ['noel', 'carnaval', 'musique', 'fete', 'expo'].map(t => Q.evenement(t, place) && la().length === 1 && la()[0].type === t && la()[0].g.children.length <= 10);
  fetes.push(!Q.evenement('marche', place)); fetes.push(Q.evenement('cortege', place, { ou: 'centre' }) && Q.actifs.at(-1).it === place.building); const terrain = hexa.grid.cells.find(x => x.h > 0 && x.h < 1 && !x.building && !x.road && !x.river && !x.rail); Q.batir(terrain, 'moderne_q_hopital', { duree: 0.01 }); Q.etat(terrain, 'niveau1');
  fetes.push(Q.evenement('epidemie', terrain)); const n0 = Q.actifs.length; fetes.push(Q.evenement('epidemie', terrain) && Q.actifs.length === n0);
  Q.update(0.1, hexa.time + 3); fetes.push(Q.actifs.every(a => a.g.visible));
  Q.etat(c, 'niveau1'); const n1 = c.building.variant; Q.niveau(c, 1); const n2 = c.building.variant;
  Q.etat(c, 'ruine'); const ruine = c.building.variant; Q.etat(c, 'friche'); const friche = c.building.variant;
  const { type } = c.building; B.remove(c); Q.batir(c, type, { duree: 0.01, niveau: 2 }); const chantier = c.building.variant;
  await attendre(1500); const apres = c.building.variant;
  hexa.liaisons.bonus = true; hexa.liaisons.dirty = true; hexa.liaisons.attente = 0; hexa.liaisons.update(); // (attente : sans laisser passer d'images)
  hexa.ambiance.setHour(8); B.update(0, hexa.time); const pointe = B.affluence; hexa.ambiance.setHour(3); B.update(0, hexa.time); const nuit = B.affluence;
  const marches = (h) => { hexa.ambiance.setHour(h); Q.vuMarche = 0; Q.update(0, hexa.time + 0.01); return Q.actifs.filter(x => x.type === 'marche').length; };
  Q.actifs.length = 0; hexa.rig.focus(place.x, place.z, 8); hexa.rig.update?.(1); hexa.camera.position.set(place.x, 6, place.z + 6); const matin = marches(8.1), soir = marches(14); // le marché revient tout seul chaque matin, et remballe à 13 h
  // croissance : un quartier de niveau 1 passe par un chantier avant le niveau 2 ; la bulle d'information le dit
  const c2 = Q.quartiers().find(it => it.cell !== c).cell; Q.etat(c2, 'niveau1'); Q.croissance = () => 3; Q.update(0, hexa.time); Q.croissance = 0;
  const pousse = [c2.building.variant, c2.building.apres], info = Q.infos(c2);
  hexa.rig.focus(c.x, c.z, hexa.rig.maxDist); hexa.liaisons.update(); const masque = !hexa.liaisons.group.visible;
  // les catastrophes (Catastrophes.js) : l'entonnoir avance sur son trajet, tout s'efface une fois fini
  const K = hexa.catastrophes, cs = hexa.grid.cells.filter(x => x.h >= 0).slice(0, 12), avant = hexa.scene.children.length;
  K.eruption(hexa.grid.volcans[0]); K.eruption(cs[1], { force: 0.5, duree: 2 }); const tor = K.tornade(cs, { duree: 2 }); K.vague(cs, { duree: 2 });
  K.update(0.5, hexa.time); const p0 = tor.mesh.position.clone(); K.update(0.6, hexa.time);
  const catas = { volcan: !!hexa.grid.volcans[0]?.volcan && hexa.grid.volcans[0].biome === 'volcanic', bouge: tor.mesh.position.distanceTo(p0) > 0.1, visible: tor.mesh.material.opacity > 0 };
  for (let k = 0; k < 10; k++) K.update(0.3, hexa.time); catas.reste = K.actifs.length; catas.nettoye = hexa.scene.children.length === avant;
  // les secours (Secours.js) : l'hélicoptère va au-dessus du but et rentre ; la sirène s'éteint ; la forêt brûle, noircit puis repousse ; (camions et évacués : avenues.mjs)
  const Se = hexa.secours, vol = Se.helico(cs[0], cs[9]), M4 = Se.mCorps.matrixWorld.clone(), dist = (a) => { Se.mCorps.getMatrixAt(0, M4); return Math.hypot(M4.elements[12] - a.x, M4.elements[14] - a.z); };
  Se.sirene(cs.slice(0, 3), { duree: 3 }); Se.foret([cs[4]], [cs[5]]); const se = { noires: Se.mSol.count }; for (let t = 0; t < 2.2 * 2 + vol.aller + 1; t += 0.1) Se.update(0.1, t); se.sur = dist(cs[9]) < 0.01; for (let t = 0; t < 40; t += 0.1) Se.update(0.1, t);
  Se.foret([], []); se.fini = !Se.vols.length && !Se.mCorps.visible && !Se.mOndes.visible && !Se.mSol.visible; catas.secours = se;
  // la nuit et les animaux (Nocturne.js, Especes.js) : enseignes et passants la nuit seulement ; les bêtes bougent, le dauphin plonge ; tout s'enlève
  const No = hexa.nocturne, Es = hexa.especes, Am = hexa.ambiance, h0 = Am.hour, heure = (h) => { Am.setHour(h); Am.update(0.001, 0); }, d0 = hexa.rig.dist, ou = (k) => [...Es.vues[k].m.instanceMatrix.array.slice(12, 15)], vi = {}; hexa.rig.dist = 20; No.set([cs[0].i, cs[1].i]);
  heure(12); No.update(0.1, 1); vi.jour = No.gens.visible || No.nuits[0].visible; heure(23); No.update(0.1, 1); vi.nuit = No.gens.visible && No.nuits.every(x => x.visible); const g0 = [...No.gens.instanceMatrix.array]; No.update(0.1, 3); vi.marche = g0.some((x, k) => Math.abs(x - No.gens.instanceMatrix.array[k]) > 0.01) && g0.every(Number.isFinite); vi.halos = hexa.lights.extra.length;
  Es.set(['loutre', 'cigogne', 'dauphin', 'aigle', 'lynx'].map(espece => ({ espece, c: cs[2].i }))); const e0 = Es.vues.map((_, k) => ou(k)); Es.update(0.1, (hexa.time || 0) + 2); vi.betes = Es.vues.length === 5 && Es.vues.every((_, k) => ou(k).some((x, a) => Math.abs(x - e0[k][a]) > 0.001) && ou(k).every(Number.isFinite)); vi.sol = Es.vues.filter(v => v.id !== 'dauphin').every((v, k) => v.m.instanceMatrix.array[13] >= 0);
  No.set([]); Es.set([]); vi.fini = !No.group.children.length && !Es.group.children.length && !hexa.lights.extra.length; heure(h0); hexa.rig.dist = d0; catas.vivant = vi;
  // le bord de mer (Littoral.js) : l'eau, le mur de quai, la plage et la régate se posent puis s'enlèvent
  const Li = hexa.littoral, plage = hexa.grid.cells.find(c => c.h >= 0 && !c.building && !c.road && c.n.some(v => v?.h < 0) && hexa.grid.within(c, 9).filter(v => v.h < 0).length > 90), li = {}, fini = (m) => [...m.instanceMatrix.array].every(Number.isFinite), dv = hexa.rig.dist; hexa.rig.dist = 20;
  Li.set({ inondes: [plage.i], sureleves: [plage.i], digues: [plage.i], plages: [plage.i], regates: [plage.i] }); li.pose = !!Li.eau && !!Li.bain && !!Li.flotte && Li.group.children.length === 10 && Li.group.children.filter(o => o.isInstancedMesh).every(fini); const v0 = [...Li.flotte.coq.instanceMatrix.array]; Li.update(0.1, 9); li.voguent = v0.some((x, k) => Math.abs(x - Li.flotte.coq.instanceMatrix.array[k]) > 0.01) && fini(Li.flotte.coq);
  const premier = Li.group.children[0]; Li.set({ inondes: [plage.i], sureleves: [plage.i], digues: [plage.i], plages: [plage.i], regates: [plage.i] }); li.garde = Li.group.children[0] === premier; Li.set(); li.fini = !Li.group.children.length; hexa.rig.dist = dv;
  catas.littoral = li;
  // le grand froid (Hiver.js) et les réseaux (Reseaux.js) : congères, chasse-neige qui roulent, tuyau enterré, pylônes entre deux cases, canal (un pont où la route le traverse, rien où elle le longe, un quai contre un quartier) ; puis plus rien
  const hv = {}, hs = hexa.quartiersVie.quartiers('residentiel').map(x => x.cell), Hi = hexa.hiver, Re = hexa.reseaux, ru = hexa.grid.cells.filter(c => c.road && c.n.some(v => v?.road)), lo = hexa.grid.within(hs[0], 6).filter(c => c.h >= 0 && !c.mont).at(-1); hexa.rig.dist = 20; const tous = (g) => g.children.filter(o => o.isInstancedMesh).every(fini);
  Hi.set({ enneiges: [hs[0].i, hs[1].i], chasse: ru.slice(0, 3).map(c => c.i) }); hv.neige = Hi.group.children.length === 4 && tous(Hi.group) && Hi.engins.P.length === Math.min(3, ru.length); const h1 = [...Hi.engins.m.instanceMatrix.array]; Hi.update(0.1, 5); hv.roulent = h1.some((x, k) => Math.abs(x - Hi.engins.m.instanceMatrix.array[k]) > 0.01); Hi.set(); hv.fond = !Hi.group.children.length;
  Re.set({ tuyaux: [{ de: hs[0].i, vers: [lo.i], id: 'chaleur' }, { de: hs[1].i, vers: [], id: 'gaz' }], lignes: [hexa.grid.path(hs[0], lo, () => 1).map(c => c.i)] }); const ch = Re.chemin(hs[0], lo); hv.relie = ch.length > 3 && ch.every((s, k) => !k || Math.abs(Math.hypot(s.x - ch[k - 1].x, s.z - ch[k - 1].z) - 1) < 0.02) && tous(Re.group) && Re.group.children.some(o => o.isLineSegments); { const n = (g) => Re.group.children.filter(o => o.geometry === Re.geos[g]).reduce((s, o) => s + o.count, 0), D = hexa.grid.path(hs[0], lo, () => 1).slice(1, -1); hv.ligne = n('poste') === 2 && n('pylone') === Math.max(1, D.length - 1) && D.every(c => c.ligne) && hexa.grid.cells.filter(c => c.ligne).length === D.length; } hv.voisines = Re.chemin(hs[0], hs[0].n.find(Boolean)).length === 1; { // un canal de cinq bords au moins, loin de tout ; une route en travers, puis une route le long, puis des quartiers
    const G = hexa.grid, libre = (c) => c.h > 0 && !c.road && !c.building && !c.mont && !c.river && !c.rail && !c.tram, pl = (nom) => Re.group.children.filter(o => o.isInstancedMesh && o.geometry === Re.geos[nom]).reduce((n, o) => n + o.count, 0), vu = (a, b, routes = []) => { const T = hexa.roads.traces; for (const c of routes) { c.road = true; T.delete(c); } Re.set({ tuyaux: [{ de: a.i, vers: [b.i], id: 'eau' }] }); return { ponts: pl('arche'), arbres: pl('tronc'), bancs: pl('banc'), ok: tous(Re.group) }; };
    const a = G.cells.find(c => G.within(c, 5).length === 91 && G.within(c, 5).every(libre)) || G.cells.filter(c => G.within(c, 3).length === 37 && G.within(c, 3).every(libre))[0], b = a && [0, 1, 2].reduce(c => c.n[0], a); hv.place = !!b;
    if (b) { const L = Re.chemin(a, b), P = L.slice(1).map((s, k) => L[k].V.filter(v => s.V.includes(v))), m = P[P.length >> 1], seul = vu(a, b), croise = vu(a, b, m), long = (m[1].road = false, vu(a, b, [m[0]])); hv.seul = seul.ok && !seul.ponts && !seul.arbres; hv.croise = croise.ok && croise.ponts === 2; hv.longe = long.ok && !long.ponts && long.arbres > 0; hv.bords = [...Re.bords].every(([i, S]) => [...S].every(k => Re.bords.get(G.cells[i].n[k].i).has((k + 3) % 6))) && Re.bords.size > 2; m[0].road = false; } }
  Re.set(); hv.enleve = !Re.group.children.length && !Re.bords.size && !hexa.grid.cells.some(c => c.ligne); hexa.rig.dist = dv; catas.hiver = hv;
  // les mines et les rues (Gisements.js, Houlomoteur.js, Travaux.js) : se posent, bougent, restent sur la rue, puis s'enlèvent
  const ss = {}, Gi = hexa.gisements, Ho = hexa.houlomoteur, Tr = hexa.travaux; hexa.rig.dist = 20; const inst = (g) => g.children.flatMap(o => (o.isInstancedMesh ? [...o.instanceMatrix.array] : [])), bouge = (S) => { const a = inst(S.group); S.update(0.1, 31); const b = inst(S.group); return b.every(Number.isFinite) && b.some((x, k) => Math.abs(x - a[k]) > 0.001); };
  Gi.set([[lo.i, 'fer']]); ss.gisement = Gi.group.children.length === 1 && tous(Gi.group); Gi.set(); const large = hexa.grid.cells.find(c => c.h < 0 && c.n.every(v => v?.h < 0)); Ho.set([[large.i, 3, 'actif', 1]]); ss.vagues = bouge(Ho); Ho.set();
  Tr.set({ usees: ru.slice(0, 12).map(c => c.i), chantiers: [[ru[0].i, true]] }); ss.chantier = bouge(Tr); const pt = Tr.group.children[0].geometry.attributes.position, S = [...hexa.roads.traces.values()].filter(x => x.pieces).flatMap(x => x.pieces.flatMap(P => P.slice(1).map((q, k) => [P[k], q]))), loin = (x, z) => Math.min(...S.map(([a, b]) => { const u = b[0] - a[0], w = b[1] - a[1], k = Math.max(0, Math.min(1, ((x - a[0]) * u + (z - a[1]) * w) / (u * u + w * w || 1))); return Math.hypot(a[0] + u * k - x, a[1] + w * k - z); }));
  ss.surLaRue = !S.length || Array.from({ length: 200 }, (_, k) => Math.floor(k * pt.count / 200)).every(k => loin(pt.getX(k), pt.getZ(k)) < 0.07); Tr.set(); ss.fini = ![Gi, Ho, Tr].some(o => o.group.children.length); hexa.rig.dist = dv; catas.sousSol = ss;
  // la pêche, les ambiances de quartier (Ambiances.js) et le lancement raté : se posent, bougent, puis s'enlèvent
  const an = {}, A = hexa.ambiances, d1 = hexa.rig.dist; hexa.rig.dist = 20;
  Li.set({ peche: [[plage.i, 6, 0.8]] }); const Ch = Li.chaluts, c0 = [...Li.group.children].flatMap(o => (o.isInstancedMesh ? [...o.instanceMatrix.array] : [])); Li.update(0.1, 12); const c1 = [...Li.group.children].flatMap(o => (o.isInstancedMesh ? [...o.instanceMatrix.array] : []));
  an.chalutiers = Ch?.B.length === 6 && Ch.F.length > 0 && Ch.B.every(b => b.c.h < 0) && c1.every(Number.isFinite) && c1.some((x, k) => Math.abs(x - c0[k]) > 0.01); Li.set(); an.rentres = !Li.group.children.length;
  const R = ['residentiel', 'commerce', 'industrie'].flatMap(t => Q.quartiers(t)).filter(x => x.variant <= 2); A.set(['artiste', 'etudiant', 'marin', 'chic', 'populaire'].map((id, k) => ({ c: R[k % R.length].cell.i, id }))); an.ambiances = A.group.children.length > 0; A.set([]); an.fini = !A.group.children.length;
  A.set([{ c: R[0].cell.i, id: 'robots' }, { c: R[1].cell.i, id: 'rats' }]); an.cour = A.group.children.length === 2; A.set([]);
  Li.set({ mines: [plage.i] }); an.mine = Li.group.children.length === 1 && Li.forages[0].h < 0 && !Li.forages[0].building; Li.set(); an.fermee = !Li.group.children.length;
  const champ = hexa.grid.cells.find(x => x.h > 0 && x.h < 1 && !x.building && !x.road && !x.river && !x.rail); Q.batir(champ, 'moderne_q_spatioport', { duree: 0.01 }); Q.etat(champ, 'niveau1'); const pas = champ.building; an.rate = Q.evenement('lancement', pas.cell, { rate: true }) && pas.rate === true; Q.evenement('lancement', pas.cell); an.reussi = pas.rate === false; hexa.rig.dist = d1; catas.annee = an;
  return { pousse, info: !!info?.nom && info.etat === 'chantier' && info.chantier > 0 && Array.isArray(info.bonus), masque, voitures: hexa.vehicles.cars.length, matin, soir, ev, fetes, n1, n2, ruine, friche, chantier, apres, bonus: hexa.liaisons.n.bonus, banlieues: hexa.liaisons.n.banlieues, carte: Q.carte.children.length, pointe, nuit, catas };
});
await p.close();
p = await ouvrir('epoque=moderne&contenu=quartiers');
// voitures : combien passent par un quartier, et à quelle distance de ses rues (la plus proche des polylignes rueVers) elles roulent
const { autos, ecart } = await p.evaluate(async () => {
  const V = hexa.vehicles; V.cars.forEach(c => c.speed *= 20); const s = new Set(); let ecart = 0;
  const dSeg = (x, z, [x0, z0], [x1, z1]) => { const dx = x1 - x0, dz = z1 - z0, t = Math.max(0, Math.min(1, ((x - x0) * dx + (z - z0) * dz) / (dx * dx + dz * dz || 1))); return Math.hypot(x - x0 - dx * t, z - z0 - dz * t); };
  for (let k = 0; k < 40; k++) {
    await new Promise(r => setTimeout(r, 400));
    V.cars.forEach((c, i) => {
      const ici = c.t < 0.5 ? c.a : c.b; if (ici.road || !ici.building) return; s.add(i);
      const rues = [0, 1, 2, 3, 4, 5].map(j => ici.n[j] && V.rueVers(ici, ici.n[j])).filter(Boolean), { x, z } = c.g.position;
      ecart = Math.max(ecart, Math.min(...rues.flatMap(r => r.slice(1).map((q, j) => dSeg(x, z, r[j], q)))));
    });
  }
  return { autos: s.size, ecart };
});
await b.close();
const ok = !errs.length && r.ev.every(Boolean) && r.fetes.every(Boolean) && r.n1 === 0 && r.n2 === 1 && r.ruine === 4 && r.friche === 5 && r.chantier === 3 && r.apres === 1
  && r.bonus > 0 && r.banlieues > 0 && r.carte > 0 && r.pointe > r.nuit && autos > 0 && ecart < 0.05 && r.matin > 0 && r.soir === 0
  && r.pousse[0] === 3 && r.pousse[1] === 1 && r.info && r.masque && r.voitures > 0
  && r.catas.volcan && r.catas.bouge && r.catas.visible && r.catas.reste === 1 && r.catas.nettoye
  && r.catas.secours.sur && r.catas.secours.fini && r.catas.secours.noires === 2
  && !r.catas.vivant.jour && r.catas.vivant.nuit && r.catas.vivant.marche && r.catas.vivant.halos === 12 && r.catas.vivant.betes && r.catas.vivant.sol && r.catas.vivant.fini && Object.values(r.catas.littoral).every(Boolean) && Object.values(r.catas.annee).every(Boolean) && Object.values(r.catas.hiver).every(Boolean) && Object.values(r.catas.sousSol).every(Boolean);
console.log(ok ? 'OK ' : 'ÉCHEC', 'vie des quartiers' + (dense ? ' (dense)' : ''), JSON.stringify({ ...r, autosDansLesQuartiers: autos, ecartAuxRues: +ecart.toFixed(3) }), errs.slice(0, 3).join(' | '));
process.exit(ok ? 0 : 1);
