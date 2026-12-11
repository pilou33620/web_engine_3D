// L'état-major militaire des îles IA (spécification des IA, § 9 ; src/ville/militaire.js) : 30 ans de spectateur en difficile
// (campagnes de chaque type, guerres déclarées par les seules îles guerrières, jamais deux campagnes sur la même île en mode « plusieurs »),
// l'abandon d'une campagne trop affaiblie, le déterminisme, et sans l'option militaire rien ne change (comparé au militaire.js d'avant).
//   node tests/ville/etatmajor.test.mjs [mois]
import assert from 'assert/strict';
import { execSync } from 'child_process';
import { cpSync, writeFileSync, rmSync } from 'fs';
import { fileURLToPath } from 'url';
import { carteArchipel, ILES } from '../../src/archipel/carte.js';
import * as S from '../../src/ville/simulation.js';
import * as Mil from '../../src/ville/militaire.js';
const MOIS = Number(process.argv[2] || 360);
const grid = carteArchipel(), fl = new Set(grid.chains.flat()), carte = S.carteDepuisGrille(grid, ILES, c => fl.has(c.i));
const cleD = (m, id) => m.iles[id].dirigeant?.cle;

// ── 30 ans de spectateur militaire en difficile
const m = S.creerMonde(carte, null, 42, { difficulte: 'difficile', catastrophes: 'normales', militaire: true });
const declarees = {}, vues = new Set(); let sauve120 = null, max = 0;
for (let k = 0; k < MOIS; k++) {
  S.avancer(m);
  if (k === 119) sauve120 = S.sauver(m);
  for (const g of m.guerres) { const id = `${g.a}|${g.b}|${g.debut}`; if (!vues.has(id)) { vues.add(id); declarees[cleD(m, g.a)] = (declarees[cleD(m, g.a)] || 0) + 1; } }
  for (const i of m.iles) {
    const cs = i.etatMajor.campagnes; max = Math.max(max, cs.length);
    assert.ok(cs.every(c => Mil.STRATEGIES[c.type] && ['rassembler', 'marcher', 'executer'].includes(c.phase)), JSON.stringify(cs));
    if (i.etatMajor.mode === 'plusieurs') assert.equal(new Set(cs.map(c => c.cible)).size, cs.length, `${i.nom} : deux campagnes sur la même île (${cs.map(c => c.type + '→' + c.cible)})`);
    else assert.ok(cs.filter(c => Mil.STRATEGIES[c.type].offensive).length <= 1, `${i.nom} (mode une) : une seule offensive`);
    assert.ok(cs.length <= 4);
  }
}
const A = m.annales, C = A.campagnes;
for (const i of m.iles) for (const x of [i.pop, i.tresor, i.armee.puissance]) assert.ok(Number.isFinite(x), `${i.nom} : nombre fini`);
for (const t of ['assaut', 'siege', 'raid', 'defense', 'escorte']) assert.ok(C[t] >= 1, `au moins une campagne « ${t} » : ${JSON.stringify(C)}`);
assert.ok(declarees.conquerant >= 1, 'un Conquérant déclare des guerres : ' + JSON.stringify(declarees));
assert.ok(!declarees.savante, 'une Savante ne déclare jamais la guerre : ' + JSON.stringify(declarees));
assert.ok(m.iles.every(i => i.etatMajor.mode === (cleD(m, i.id) === 'conquerant' ? 'plusieurs' : 'une')), 'mode « plusieurs » pour un Conquérant');
assert.ok(m.iles.every(i => i.pop > 1500 && i.quartiers.filter(q => q.etat === 'ruine').length < i.quartiers.length / 4), 'aucune île anéantie : ' + m.iles.map(i => `${i.nom} ${i.pop}`).join(', '));
assert.ok(m.guerres.every(g => g.paix != null || m.mois - g.debut <= Mil.MAX_GUERRE), 'des guerres limitées dans le temps');
assert.ok(m.iles.some(i => i.pensees?.some(p => p.ia === 'etat-major' && /Nouvelle campagne/.test(p.texte))), 'l’état-major note ses décisions');
console.log(`état-major ${MOIS} mois : guerres ${A.guerres} (déclarées par ${JSON.stringify(declarees)}), campagnes ${JSON.stringify(C)}, abandons ${A.abandons}, au plus ${max} à la fois`);

// ── l'abandon : une campagne tombée sous 40 % de sa force de départ après 3 mois rentre en réserve
{
  const ile = m.iles.find(i => i.armee.unites.length), autre = m.iles.find(i => i !== ile), em = ile.etatMajor, u = ile.armee.unites.find(x => x.ou !== 'mission') || ile.armee.unites[0];
  em.campagnes.unshift({ id: 'cx', type: 'raid', cible: autre.id, mission: 'raid', force: 9999, score: 9, debut: m.mois - 5, depuis: m.mois - 5, phase: 'executer', unites: [u.id], depart: 9999, mi: null });
  const avant = A.abandons; S.avancer(m);
  assert.ok(!em.campagnes.some(c => c.id === 'cx'), 'la campagne affaiblie est abandonnée');
  assert.ok(A.abandons > avant); assert.ok(em.repos[`raid|${autre.id}`] >= m.mois - 1, 'pas de reprise tout de suite');
  assert.ok(ile.pensees.some(p => /^Abandon : raid/.test(p.texte) && p.refus), 'l’abandon est noté');
}

// ── déterminisme : la même graine rejoue la même partie (et la sauvegarde la même suite)
{
  const b = S.creerMonde(carte, null, 42, { difficulte: 'difficile', catastrophes: 'normales', militaire: true });
  for (let k = 0; k < 120; k++) S.avancer(b);
  assert.equal(S.sauver(b), sauve120, 'même graine, même partie');
  const copie = S.charger(sauve120, carte); for (let k = 0; k < 6; k++) { S.avancer(b); S.avancer(copie); }
  assert.equal(S.sauver(copie), S.sauver(b), 'la sauvegarde rejoue la même suite');
}

// ── sans l'option militaire : rien ne change (le monde est celui du militaire.js d'avant l'état-major)
{
  const RACINE = fileURLToPath(new URL('../..', import.meta.url)), git = (c) => execSync(`git ${c}`, { cwd: RACINE, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  const jouer = (Sim) => { const w = Sim.creerMonde(carte, 2, 42, { catastrophes: 'frequentes', difficulte: 'difficile' }); for (let k = 0; k < 60; k++) Sim.avancer(w); return Sim.sauver(w); };
  const nouveau = jouer(S);
  assert.ok(!/etatMajor|campagnes|armee/.test(nouveau), 'sans l’option : aucune trace de l’état-major dans la sauvegarde');
  let ancien = null;
  try { const l = git('log --format=%H --grep=^État-major').split('\n').filter(Boolean); ancien = git(`show ${l.length ? l.at(-1) + '^' : 'HEAD'}:src/ville/militaire.js`); } catch { ancien = null; }
  if (ancien) {
    const dir = new URL('../../src/.etatmajor_avant/', import.meta.url);
    try {
      cpSync(new URL('../../src/ville/', import.meta.url), dir, { recursive: true }); writeFileSync(new URL('militaire.js', dir), ancien);
      assert.equal(nouveau, jouer(await import(new URL('simulation.js', dir))), 'sans l’option : le même monde qu’avec le militaire.js d’avant');
    } finally { rmSync(dir, { recursive: true, force: true }); }
  } else console.log('(git absent : comparaison avec le militaire.js d’avant sautée)');
  console.log('sans l’option militaire : même monde');
}
