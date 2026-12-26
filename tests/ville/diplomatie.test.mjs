// Le Négociant et le Diplomate (src/ville/ia/negociant.js, diplomate.js ; spécification des IA § 6 et 7) : prix selon le dirigeant et
// l'agenda, le Marchand commerce le plus, embargos entre IA, alliance commerciale, humeur lisible, choix pur, sauvegarde.
//   node tests/ville/diplomatie.test.mjs [mois]
import assert from 'assert/strict';
import { carteArchipel, ILES } from '../../src/archipel/carte.js';
import * as S from '../../src/ville/simulation.js';
import * as D from '../../src/ville/ia/dirigeants.js';
import { humeur, relations, decreter } from '../../src/ville/ia/diplomate.js';
import { choixNegociant } from '../../src/ville/ia/negociant.js';
const MOIS = Number(process.argv[2] || 120);
const grid = carteArchipel(), fl = new Set(grid.chains.flat()), carte = S.carteDepuisGrille(grid, ILES, c => fl.has(c.i));
const monde = (g) => { const m = S.creerMonde(carte, 0, g); D.attribuer(m); return m; };
const diriger = (ile, cle) => { ile.dirigeant = { cle, genes: { ...D.DIRIGEANTS[cle].genes } }; };

// ── les prix : un Conquérant vend plus cher qu'un Marchand ; voisin aimé −5 %, détesté +10 %
{
  const m = monde(1), j = m.iles[0], i = m.iles[1], k = S.cle(0, 1);
  m.rel[k] = 0; i.bilan.vin.solde = 20; j.tresor = i.tresor;
  const vend = () => S.prixIA(m, i, j, 'vin').vend;
  diriger(i, 'conquerant'); const conq = vend();
  diriger(i, 'marchand'); const neutre = vend();
  assert.ok(conq > neutre * 1.2, `le Conquérant vend plus cher (${conq} €) que le Marchand (${neutre} €)`);
  j.tresor = i.tresor * 10; const aime = vend(); j.tresor = i.tresor; // (le Marchand aime une île riche)
  m.memoire = { [`1>0>rupture`]: 10 }; const deteste = vend(); m.memoire = {}; // (… et déteste celle qui lui coupe le commerce)
  assert.ok(Math.abs(aime / neutre - 0.95) < 0.01 && Math.abs(deteste / neutre - 1.1) < 0.01, `voisin aimé ${aime} €, neutre ${neutre} €, détesté ${deteste} €`);
  m.alliances = [k]; assert.ok(Math.abs(vend() / neutre - 0.9) < 0.01, 'alliés : −10 %'); m.alliances = [];
  // réponses aux offres du joueur : le Marchand fait une contre-offre ; une offre insultante coûte 2 points ; 3 refus : 6 mois de pause
  j.tresor = 1e6; i.bilan.elec.solde = 50;
  const min = S.prixIA(m, i, j, 'elec').vend, r = S.proposer(m, { de: 1, vers: 0, res: 'elec', qte: 10, prix: 1, mois: 12 });
  assert.ok(!r.ok && r.contreOffre?.prix === min && m.propositions.some(p => p.auteur === 1), `contre-offre du Marchand (${r.raison})`);
  diriger(i, 'conquerant'); m.rel[k] = 0;
  const r2 = S.proposer(m, { de: 1, vers: 0, res: 'elec', qte: 10, prix: 1, mois: 12 });
  assert.ok(!r2.ok && !r2.contreOffre && S.relation(m, 0, 1) === -2, 'le Conquérant refuse, l’offre insultante coûte 2 points');
  m.propositions = [];
  for (let n = 0; n < 3; n++) { m.propositions.push({ id: 900 + n, de: 1, vers: 0, res: 'elec', qte: 1, prix: 1, mois: 12, auteur: 1, expire: m.mois + 3 }); S.refuserProposition(m, 900 + n); }
  assert.ok(i.pauseOffres === m.mois + 6 && S.relation(m, 0, 1) === -5, '3 refus : pause de 6 mois, le Conquérant baisse la relation de 3');
}

// ── 9 graines × 10 ans : le Marchand a nettement le plus de contrats et de ferries ; des embargos entre IA ; des alliances
const par = {}, t0 = Date.now(); let embIA = 0, alliances = 0, m;
for (const g of [1, 2, 3, 4, 5, 6, 7, 8, 9]) { // (sur 3 parties, l'écart des ferries tenait au hasard)
  m = monde(g);
  const vus = new Set(), fer = new Set(), nC = {}, nF = {};
  for (let k = 0; k < MOIS; k++) {
    const avant = { ...m.embargos }; S.avancer(m);
    for (const c of m.contrats) if (!c.crise) for (const id of [c.de, c.vers]) nC[id] = (nC[id] || 0) + 1 / MOIS; // (contrats en cours en moyenne : un contrat de 24 mois compte autant que deux de 12 ; sans les contrats courts de la crise)
    for (const f of m.ferries) if (!fer.has(f)) { fer.add(f); for (const id of f.split('|')) nF[id] = (nF[id] || 0) + 1; }
    for (const x in m.embargos) if (m.embargos[x] > 0 && !(avant[x] > 0) && !x.split('|').includes('0')) embIA++;
    alliances = Math.max(alliances, m.alliances.length);
  }
  for (const i of m.iles.filter(i => i.ia)) { const p = (par[i.dirigeant.cle] ||= { n: 0, c: 0, f: 0 }); p.n++; p.c += nC[i.id] || 0; p.f += nF[i.id] || 0; }
}
const moy = Object.fromEntries(Object.entries(par).map(([k, v]) => [k, { c: v.c / v.n, f: v.f / v.n }]));
console.log(`${MOIS} mois × 9 graines (${((Date.now() - t0) / 1000).toFixed(1)} s) : contrats / ferries par île : ${Object.entries(moy).map(([k, v]) => `${k} ${v.c.toFixed(1)}/${v.f.toFixed(1)}`).join(' · ')} ; embargos entre IA ${embIA} ; alliances (au plus) ${alliances}`);
for (const [k, v] of Object.entries(moy)) if (k !== 'marchand') assert.ok(moy.marchand.c > 1.2 * v.c && moy.marchand.f > 1.2 * v.f, `le Marchand commerce nettement plus (+20 %) que ${k}`);
assert.ok(embIA > 0, 'des embargos entre îles IA');
assert.ok(alliances > 0, 'des alliances commerciales');

// ── choixNegociant est pur, et donne ses raisons
{
  const avant = S.sauver(m), a = m.alea;
  const choix = m.iles.map(i => choixNegociant(m, i)).flat();
  assert.equal(S.sauver(m), avant, 'choixNegociant ne modifie pas le monde'); assert.equal(m.alea, a, '… ni le hasard');
  assert.ok(choix.length && choix.every(c => ['contrat', 'ferry', 'proposition'].includes(c.action) && typeof c.raison === 'string' && c.raison.length > 10), `des propositions avec leur raison (${choix[0]?.raison})`);
}

// ── l'humeur envers le joueur : dirigeant, agenda, 2 raisons lisibles
{
  const i = m.iles[1]; m.memoire[`1>0>pollution`] = 30;
  const h = humeur(m, i, m.iles[0]);
  console.log(`humeur de ${i.nom} : ${JSON.stringify(h)}`);
  assert.equal(h.dirigeant, D.DIRIGEANTS[i.dirigeant.cle].nom);
  assert.ok(h.agenda.length > 10 && h.raisons.length === 2 && h.raisons.every(r => typeof r === 'string' && r.length > 8) && h.raisons.includes('vos rejets polluent nos plages'), 'deux raisons lisibles');
  for (const x of m.iles.filter(x => x.ia)) assert.equal(humeur(m, x, m.iles[0]).raisons.length, 2);
}

// ── l'alliance commerciale naît au-dessus de 60 et refuse l'embargo contre l'une d'elles
{
  const [a, b, c] = m.iles.filter(i => i.ia && !S.embargo(m, i.id, 0)).slice(0, 3);
  for (const [x, y] of [[a, b], [a, c], [b, c]]) delete m.embargos[S.cle(x.id, y.id)];
  m.rel[S.cle(a.id, b.id)] = 90; m.rel[S.cle(a.id, c.id)] = -90; m.rel[S.cle(b.id, c.id)] = 0;
  relations(m);
  assert.ok(m.alliances.includes(S.cle(a.id, b.id)), 'alliance née');
  assert.equal(decreter(m, c, a), 'alliance', 'l’alliée refuse l’embargo'); assert.ok(!S.embargo(m, a.id, c.id));
  m.alliances = [S.cle(a.id, b.id)]; m.rel[S.cle(b.id, c.id)] = -80; assert.equal(decreter(m, c, a), ''); assert.ok(S.embargo(m, a.id, c.id), 'sans égard pour l’alliée : embargo');
}

// ── la sauvegarde (mémoire, alliances, refus) relue à l'identique, et la suite rejouée pareil
{
  const copie = S.charger(S.sauver(m), carte);
  assert.equal(S.sauver(copie), S.sauver(m), 'sauvegarde relue à l’identique');
  assert.ok(Object.keys(copie.memoire).length && copie.alliances.length, 'mémoire et alliances sauvegardées');
  for (let k = 0; k < 12; k++) { S.avancer(m); S.avancer(copie); }
  assert.equal(S.sauver(copie), S.sauver(m), 'la suite est la même');
}
console.log('diplomatie : ok');
