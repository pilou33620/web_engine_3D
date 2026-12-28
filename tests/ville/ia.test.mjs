// Les IA des îles (Stratège, Bâtisseur, Urbaniste, plan de ville) : 3 graines × 10 ans (joueur île 0, catastrophes normales) ; population
// des IA au moins celle de l'ancienne IA, aucune faillite, au plus une île sous 30 de bonheur, moins de 15 s par partie ; le Pionnier
// occupe le plus de cases ; même graine, même partie ; sauvegarde relue à l'identique (et une sauvegarde d'avant, sans dirigeants) ;
// choixBatisseur ne modifie rien.   node tests/ville/ia.test.mjs [mois]
import assert from 'assert/strict';
import { carteArchipel, ILES } from '../../src/archipel/carte.js';
import * as S from '../../src/ville/simulation.js';
import * as G from '../../src/ville/gestion.js';
import { choixBatisseur } from '../../src/ville/ia/batisseur.js';
import { agenda, phraseAgenda } from '../../src/ville/ia/stratege.js';
import { zonePlan } from '../../src/ville/ia/urbaniste.js';
import { CLES } from '../../src/ville/ia/dirigeants.js';
import { conseils } from '../../src/ville/ia/conseiller.js';
import { RES } from '../../src/ville/donnees.js';
const MOIS = Number(process.argv[2] || 120);
const grid = carteArchipel(), fl = new Set(grid.chains.flat()), carte = S.carteDepuisGrille(grid, ILES, c => fl.has(c.i)), C = carte.cases;
const REFERENCE = { 1: 27611, 2: 31304, 3: 26230 }; // (l'ancienne IA, mesurée avant la réécriture)
const monde = (g) => S.creerMonde(carte, 0, g, { catastrophes: 'normales' });

// les dirigeants : tirés à la création, chacun des 6 avant qu'un autre revienne
{
  const m = monde(7), ia = m.iles.filter(i => i.ia);
  assert.ok(ia.every(i => CLES.includes(i.dirigeant?.cle)) && !m.iles[0].dirigeant, 'un dirigeant par île IA');
  assert.equal(new Set(ia.slice(0, 6).map(i => i.dirigeant.cle)).size, 6, 'les 6 dirigeants avant qu’un autre revienne');
}

// (le temps de calcul du jeu lui-même : ni les autres programmes de la machine, ni les fils auxiliaires de Node, compilation et mémoire)
const temps = (t0) => (process.threadCpuUsage || process.cpuUsage)(t0);
const parCle = {}, mondes = {};
for (const g of [1, 2, 3]) {
  const t0 = temps(), m = monde(g);
  const aides = new Set();
  for (let k = 0; k < MOIS; k++) {
    const avant = new Set(m.contrats.map(c => c.id)); S.avancer(m);
    assert.ok(m.contrats.every(c => c.qte > 0), `graine ${g} mois ${m.mois} : aucun contrat de quantité ≤ 0`);
    for (const c of m.contrats) if (!avant.has(c.id) && !c.crise && c.mois === 6 && c.prix === RES[c.res].prix) aides.add(c.id); // (l'aide après une catastrophe)
    const l = m.contrats.filter(c => aides.has(c.id)).map(c => `${c.de}>${c.vers}>${c.res}`); assert.equal(new Set(l).size, l.length, `graine ${g} mois ${m.mois} : une aide à la fois`);
  }
  const u = temps(t0), s = (u.user + u.system) / 1e6, ia = m.iles.filter(i => i.ia), pop = ia.reduce((x, i) => x + i.pop, 0) / ia.length;
  console.log(`graine ${g} : ${Math.round(pop)} hab. en moyenne (ancienne IA ${REFERENCE[g]}), ${s.toFixed(1)} s de calcul ; ` + ia.map(i => `${i.nom} (${i.dirigeant.cle}) ${i.pop} ☺${Math.round(i.bonheur)}`).join(', '));
  for (const i of ia) for (const v of [i.pop, i.tresor, i.bonheur]) assert.ok(Number.isFinite(v), `${i.nom} : nombre fini`);
  if (MOIS >= 120) assert.ok(pop >= REFERENCE[g], `graine ${g} : population moyenne ${Math.round(pop)} ≥ ${REFERENCE[g]}`);
  assert.ok(!ia.some(i => G.enFaillite(i)), `graine ${g} : aucune faillite`);
  assert.ok(ia.filter(i => i.bonheur < 30).length <= 1, `graine ${g} : au plus une île sous 30 de bonheur`);
  assert.ok(s < 15, `graine ${g} : ${s.toFixed(1)} s pour ${MOIS} mois`);
  for (const i of ia) (parCle[i.dirigeant.cle] ||= []).push(i.quartiers.length + i.routes.length);
  assert.ok(ia.every(i => i.plan && i.voie && i.pensees?.length), 'plan, voie et pensées');
  mondes[g] = m;
}
if (MOIS >= 120) assert.ok(Object.values(mondes).every(m => m.iles.some(i => i.ia && i.trains.length)), 'des villes de l’ordinateur ouvrent une ligne de train');
// les dirigeants se distinguent : le Pionnier occupe le plus de cases
const cases = Object.fromEntries(Object.entries(parCle).map(([k, l]) => [k, l.reduce((a, b) => a + b, 0) / l.length]));
console.log('cases occupées par dirigeant :', Object.entries(cases).map(([k, v]) => `${k} ${v.toFixed(1)}`).join(', '));
assert.equal(Object.keys(cases).sort((a, b) => cases[b] - cases[a])[0], 'pionnier', 'le Pionnier occupe le plus de cases');

// le plan de ville : l'industrie dans sa zone (sous le vent), les logements hors de cette zone (l'étendue des logements, pour information)
{
  const n = { ind: 0, indZ: 0, hab: 0, habZ: 0 }, etendue = {};
  for (const m of Object.values(mondes)) for (const i of m.iles.filter(x => x.ia)) {
    const o = C[i.quartiers[0].c], d = i.quartiers.filter(q => q.type === 'residentiel').map(q => S.dist(C[q.c], o));
    (etendue[i.dirigeant.cle] ||= []).push(d.reduce((a, b) => a + b, 0) / d.length);
    for (const q of i.quartiers) {
      const z = zonePlan(m, i, q.c) === 'industrie';
      if (q.type === 'industrie') { n.ind++; n.indZ += z; }
      if (q.type === 'residentiel') { n.hab++; n.habZ += z; }
    }
  }
  const e = Object.fromEntries(Object.entries(etendue).map(([k, l]) => [k, l.reduce((a, b) => a + b, 0) / l.length])), rang = Object.keys(e).sort((a, b) => e[a] - e[b]);
  console.log(`plan : ${Math.round(n.indZ / n.ind * 100)} % des zones industrielles dans leur zone, ${Math.round(n.habZ / n.hab * 100)} % des logements ; logements à (cases du centre) : ${rang.map(k => `${k} ${e[k].toFixed(1)}`).join(', ')}`);
  assert.ok(n.indZ / n.ind > 2 * n.habZ / n.hab, 'l’industrie suit le plan (sous le vent), pas les logements');
}

// l'agenda et sa phrase ; choixBatisseur ne modifie rien et explique ses choix
{
  const m = mondes[1], avant = S.sauver(m);
  for (const i of m.iles.filter(x => x.ia)) {
    assert.ok(phraseAgenda(m, i).includes('aime'), 'la phrase de l’agenda');
    for (const a of m.iles) assert.ok([-1, 0, 1].includes(agenda(m, i, a)), 'agenda : −1, 0 ou +1');
    const l = choixBatisseur(m, i);
    assert.ok(l.length && l.every((p, k) => typeof p.raison === 'string' && p.raison.length > 10 && (!k || p.score <= l[k - 1].score)), `${i.nom} : propositions triées et expliquées`);
  }
  const j = m.iles[0]; j._conseil = 'marchand'; assert.ok(choixBatisseur(m, j).length, 'le conseiller fait tourner le Bâtisseur sur l’île du joueur'); delete j._conseil;
  assert.equal(S.sauver(m), avant, 'choixBatisseur ne modifie pas le monde');
  console.log('conseil pour', m.iles[1].nom, ':', choixBatisseur(m, m.iles[1]).slice(0, 3).map(p => p.raison).join(' / '));
}

// même graine, même partie ; sauvegarde relue à l'identique ; une sauvegarde d'avant (sans dirigeants) se relit
{
  const a = monde(5), b = monde(5); for (let k = 0; k < 24; k++) { S.avancer(a); S.avancer(b); }
  assert.equal(S.sauver(a), S.sauver(b), 'même graine, même partie');
  const m = mondes[2], m2 = S.charger(S.sauver(m), carte);
  assert.equal(S.sauver(m2), S.sauver(m), 'sauvegarde relue à l’identique');
  assert.deepEqual(m2.iles[3].plan, m.iles[3].plan, 'le plan est sauvegardé');
  S.avancer(m); S.avancer(m2); assert.equal(S.sauver(m2), S.sauver(m), 'même suite après relecture');
  const vieux = JSON.parse(S.sauver(m)); for (const i of vieux.iles) { delete i.dirigeant; delete i.plan; delete i.voie; delete i.pensees; }
  const m3 = S.charger(JSON.stringify(vieux), carte);
  assert.ok(m3.iles.filter(i => i.ia).every(i => CLES.includes(i.dirigeant?.cle)), 'sauvegarde d’avant : des dirigeants');
  for (let k = 0; k < 3; k++) S.avancer(m3);
  assert.ok(m3.iles.filter(i => i.ia).every(i => i.plan && i.voie), 'sauvegarde d’avant : plan et voie au fil des mois');
}
// le premier port est pressant passé 3 000 habitants ; le conseiller : un libellé par action, pas de vente au-dessus du prix d'achat de l'IA
{
  const m = monde(7); for (let k = 0; k < 24; k++) S.avancer(m);
  const ports = m.iles.filter(i => i.ia && !S.port(i) && i.pop > 3000).map(i => choixBatisseur(m, i).find(x => x.type === 'port')).filter(Boolean);
  assert.ok(ports.length && ports.every(p => p.besoin >= 0.8), 'le premier port, passé 3 000 habitants : ' + ports.map(p => p.besoin));
  const x = mondes[3], J = 2, j = x.iles[J]; x.joueur = J; j.ia = false; for (const k of ['dirigeant', 'prio', 'plan', 'etatMajor', 'pensees', 'voie', 'specIA']) delete j[k]; j.profil = null;
  for (const c of [...j.routes]) S.demolir(x, j, c); for (const q of j.quartiers.filter(q => ['transports', 'gare', 'aerodrome'].includes(q.type))) S.demolir(x, j, q.c); // (les routes saturent : des arrêts conseillés)
  for (const q of j.quartiers) delete q.arret; S.calculer(x, j);
  for (const i of x.iles) if (i !== j) x.rel[S.cle(J, i.id)] = -25; // (relations froides : le joueur vendeur demanderait plus que l'IA ne paie)
  const l = CLES.flatMap(st => conseils(x, j, st));
  assert.ok(l.every(c => c.texte !== c.action?.action), 'chaque conseil a son libellé : ' + l.map(c => c.texte).join(' / '));
  assert.ok(l.every(c => c.action?.action !== 'contrat' || c.action.de !== J || c.action.prix <= S.prixIA(x, x.iles[c.action.vers], j, c.action.res).achete), 'le conseiller ne vend pas au-dessus du prix d’achat de l’IA');
}
// un voisinage devenu invivable : l'île démolit le quartier au lieu de le laisser se vider et se remplir sans fin, et personne ne reste coupé du centre ;
// une ville malheureuse se vide peu à peu, jamais d'un seul coup
{
  const m = monde(7); m.joueur = null; m.iles[0].ia = true; let vides = 0;
  for (let k = 0; k < 96; k++) {
    const avant = new Map(m.iles.flatMap(i => i.quartiers.map(q => [q, q.etat]))); S.avancer(m);
    for (const i of m.iles) for (const q of i.quartiers) if (q.etat === 'friche' && avant.get(q) !== 'friche' && q.cadre < -14) vides++;
  }
  assert.ok(vides <= 2, `presque aucun quartier abandonné pour son voisinage : ${vides} en 8 ans`); // (14 avant)
  const i = m.iles.slice().sort((a, b) => b.quartiers.length - a.quartiers.length)[0], n = () => i.quartiers.filter(q => q.etat === 'friche').length; i.ia = false; const d = n(), max = Math.ceil(i.quartiers.length / 20);
  for (let k = 0; k < 4; k++) { i.bonheur = 5; const x = n(); S.avancer(m); assert.ok(n() - x <= max + i.quartiers.filter(q => !i._t.serv.has(q.c)).length, `au plus ${max} quartiers vidés par mois`); assert.ok(i.quartiers.every(q => q.malus <= 2), 'la fiche annonce encore un mois au moins'); }
  assert.ok(n() > d, 'une ville malheureuse perd bien des quartiers');
}
console.log('OK  ia');
