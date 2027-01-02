// Vérifie l'équipe d'adjoints (adjoints.js) et les couleurs du réseau (transports.js, livree) sur la vraie carte.
//   node tests/ville/adjoints.test.mjs
import assert from 'assert/strict';
import { carteArchipel, ILES } from '../../src/archipel/carte.js';
import * as S from '../../src/ville/simulation.js';
import * as Ad from '../../src/ville/adjoints.js';
import { TYPES } from '../../src/ville/donnees.js';
const grid = carteArchipel(), fl = new Set(grid.chains.flat()), carte = S.carteDepuisGrille(grid, ILES, c => fl.has(c.i)), C = carte.cases;
const monde = (o = {}) => S.creerMonde(carte, 0, 7, { catastrophes: 'aucune', ...o });
const poser = (m, i, type, o = {}) => { const c = i.quartiers.flatMap(q => C[q.c].v).find(n => C[n].sol && C[n].ile === i.id && !S.quartierEn(m, n)), q = { type, c, niveau: 1, etat: 'actif', specs: [], bon: 0, malus: 0, ...o }; i.quartiers.push(q); S.changer(m); S.calculer(m, i); return q; };

// 1. personne par défaut, rien ne change ; engager, régler, remercier
{
  const m = monde(), i = m.iles[0], q = poser(m, i, 'commerce', { etat: 'ruine' }); i.tresor = 50000; Ad.mois(m); assert.equal(q.etat, 'ruine'); assert.ok(!i.adjoints); assert.deepEqual(Ad.conseilsAdjoints(m, i), []);
  assert.match(Ad.engager(i, 'bouffon', true), /Inconnu/); assert.equal(Ad.engager(i, 'travaux', true), ''); Ad.engager(i, 'travaux', true); assert.deepEqual(i.adjoints, { qui: ['travaux'], max: 2000, reste: 0 });
  Ad.reglerAdjoints(i, 99999); assert.equal(i.adjoints.max, Ad.EQUIPE.max); Ad.reglerAdjoints(i, 1); assert.equal(i.adjoints.max, Ad.EQUIPE.min); assert.ok(Ad.reglerAdjoints(i, NaN));
  Ad.engager(i, 'travaux', false); assert.ok(!i.adjoints, 'plus personne : plus rien dans la sauvegarde'); assert.ok(Ad.reglerAdjoints(i, 1000));
}
// 2. les travaux : dans la limite, jamais sous la réserve du trésor ; un quartier confié à un maire n'est pas touché ; ce qui est trop cher est conseillé, et se fait d'un oui
{
  const m = monde(), i = m.iles[0], q = poser(m, i, 'commerce', { etat: 'ruine' }), cout = Math.round(TYPES.commerce.cout * 0.4); Ad.engager(i, 'travaux', true);
  i.tresor = 3000 + cout - 1; Ad.mois(m); assert.equal(q.etat, 'ruine', 'la réserve reste au trésor');
  i.tresor = 50000; q.maire = { cle: 'batisseur', max: 0, reste: 0 }; Ad.mois(m); assert.equal(q.etat, 'ruine', 'c’est l’affaire du maire du quartier'); delete q.maire;
  const r = i.adjoints.reste; Ad.mois(m); assert.equal(q.etat, 'chantier'); assert.equal(i.tresor, 50000 - cout); assert.equal(i.adjoints.reste, Math.min(6 * 2000, r + 2000) - cout); assert.match(i.adjoints.fait[0], /reconstruire : .*−/); assert.match(m.journal[0].texte ?? JSON.stringify(m.journal), /adjoints/);
  assert.deepEqual(S.charger(S.sauver(m), carte).iles[0].adjoints, i.adjoints);
  const h = poser(m, i, 'hopital', { etat: 'ruine' }); Ad.reglerAdjoints(i, 500); const gros = Math.round(TYPES.hopital.cout * 0.4), cher = gros > 3000; if (!cher) { TYPES.hopital.cout *= 4; }
  Ad.mois(m); assert.equal(h.etat, 'ruine', 'trop cher pour l’équipe'); const [x] = Ad.conseilsAdjoints(m, i); assert.ok(x.cher && /reconstruire/.test(x.texte)); const t = i.tresor; assert.equal(Ad.suivreAdjoint(m, i, 'travaux'), ''); assert.equal(h.etat, 'chantier'); assert.equal(i.tresor, t - x.cout); assert.match(Ad.suivreAdjoint(m, i, 'travaux'), /plus lieu/); if (!cher) TYPES.hopital.cout /= 4;
}
// 3. la vie quotidienne : les rats chassés seuls ; un prêt à rembourser, seulement conseillé ; les trois tâches par mois au plus
{
  const m = monde(), i = m.iles[0]; i.tresor = 90000; Ad.engager(i, 'quotidien', true); i.adjoints.reste = 12000; m.mois = 5; const L = Array.from({ length: 5 }, () => poser(m, i, 'residentiel', { rats: 2 })); i.prets = [{ id: 1, reste: 5000, taux: 4, mois: 20, mensualite: 260 }];
  Ad.mois(m); assert.equal(L.filter(q => q.rats).length, 5 - Ad.EQUIPE.taches); assert.equal(i.prets.length, 1); const [x] = Ad.conseilsAdjoints(m, i); assert.ok(x.conseil && !x.cher && /prêt/.test(x.texte)); assert.equal(Ad.suivreAdjoint(m, i, 'quotidien'), ''); assert.equal(i.prets.length, 0);
}
// 4. dix ans avec les quatre : la ville tient, jamais d'impôt, de loi, de billet ni de quartier démoli de leur fait ; les îles de l'IA n'en ont pas
{
  const jouer = (avec) => { const m = monde({ catastrophes: 'frequentes', vie: true }), i = m.iles[0]; i.tresor = 60000; for (const t of ['residentiel', 'residentiel', 'commerce', 'campus', 'industrie']) poser(m, i, t, { niveau: 2 }); if (avec) { for (const k of Object.keys(Ad.ADJOINTS)) Ad.engager(i, k, true); Ad.reglerAdjoints(i, 1500); } const lu = () => JSON.stringify([i.taux, i.impots, i.lois, i.transports.billet, i.transports.camions]), avant = lu(); let fait = 0; for (let k = 0; k < 120; k++) { S.avancer(m); fait += i.adjoints?.fait.length || 0; assert.ok(!avec || i.adjoints.reste >= 0 && i.adjoints.reste <= 9000); Ad.conseilsAdjoints(m, i); } assert.equal(lu(), avant); assert.ok(m.iles.slice(1).every(x => !x.adjoints)); return { fait, ruines: i.quartiers.filter(q => q.etat === 'ruine' || q.degats > 0).length, n: i.quartiers.length, i }; };
  const [a, b] = [jouer(true), jouer(false)]; assert.ok(a.fait >= 10, `${a.fait} tâches en dix ans`); assert.ok(a.ruines <= b.ruines, `${a.ruines} quartiers abîmés avec eux, ${b.ruines} sans`); console.log(`dix ans : ${a.fait} tâches, ${a.ruines} quartier(s) abîmé(s) avec l’équipe, ${b.ruines} sans`);
}
// 5. les couleurs du réseau : deux différentes pour chaque île, sans rien choisir ; choisies, elles sont gardées avec la partie
{
  const m = monde(), i = m.iles[0]; for (const x of m.iles) { const L = S.livree(x); assert.ok(S.LIVREES[L.bus] && S.LIVREES[L.tram] && L.bus !== L.tram, JSON.stringify(L)); } assert.ok(new Set(m.iles.map(x => S.livree(x).bus)).size > 3);
  assert.ok(S.reglerLivree(i, 'bus', 'rose')); assert.ok(S.reglerLivree(i, 'train', 'bleu')); assert.equal(S.reglerLivree(i, 'tram', 'bleu'), ''); assert.equal(S.reglerLivree(i, 'bus', 'vert'), ''); assert.deepEqual(S.livree(S.charger(S.sauver(m), carte).iles[0]), { bus: 'vert', tram: 'bleu' });
}
console.log('adjoints et couleurs du réseau : tout va bien');
