// Le mode spectateur (joueur null) : toutes les îles à l'IA, 20 ans sans erreur ; chaque île grandit, le journal de l'archipel parle de
// plusieurs îles (avec leur id), le classement donne un podium, aucune fin de partie liée à un joueur.   node tests/ville/spectateur.test.mjs [mois]
import assert from 'assert/strict';
import { carteArchipel, ILES } from '../../src/archipel/carte.js';
import * as S from '../../src/ville/simulation.js';
const MOIS = Number(process.argv[2] || 240);
const grid = carteArchipel(), fl = new Set(grid.chains.flat());
const carte = S.carteDepuisGrille(grid, ILES, c => fl.has(c.i));
const m = S.creerMonde(carte, null, 42, { catastrophes: 'frequentes' });
assert.ok(m.iles.every(i => i.ia && i.profil), 'toutes les îles à l’IA');
const ilesVues = new Set(), genres = new Set();
for (let k = 0; k < MOIS; k++) {
  S.avancer(m);
  for (const x of m.journal.filter(x => x.mois === m.mois)) { if (m.iles[x.ile]) ilesVues.add(x.ile); /* (null ou -1 : l'archipel) */ genres.add(x.texte.split(' ')[0]); }
}
for (const i of m.iles) for (const v of [i.pop, i.tresor, i.bonheur, i.opinion]) assert.ok(Number.isFinite(v), `${i.nom} : nombre fini`);
assert.ok(m.iles.every(i => i.pop > 1500 && i.quartiers.length > 5), 'chaque île joue et grandit : ' + m.iles.map(i => `${i.nom} ${i.pop}`).join(', '));
assert.ok(ilesVues.size >= 6, `le journal parle de plusieurs îles (${ilesVues.size})`);
assert.ok(m.journal.every(x => 'ile' in x), 'chaque nouvelle dit son île');
for (const g of ['Élections', 'Contrat', 'Découverte']) assert.ok(genres.has(g), `le journal parle de : ${g}`);
assert.ok(!m.victoire && !m.faillite && !m.objectifs.length && !m.propositions.length, 'ni objectifs, ni fin de partie, ni propositions');
const podium = S.classement(m).slice(0, 3);
assert.equal(new Set(podium).size, 3, 'un podium de trois îles');
assert.deepEqual(S.charger(S.sauver(m), carte).journal, m.journal, 'la sauvegarde se relit');
console.log(`spectateur ${MOIS} mois : ${ilesVues.size} îles au journal (${[...genres].slice(0, 12).join(', ')}) ; podium ${podium.map(i => `${i.nom} ${i.pop} hab.`).join(' / ')}`);
