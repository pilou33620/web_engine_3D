// ─────────────────────────────────────────────────────────────
//  La démo des modèles (modeles.html) : l'archipel en terrasses, ses fleuves et sa mer dans les centres-villes (archipel/fleuves.js), ses
//  villes, et les quartiers et la nature dessinés par src/modeles. Sans construction : modules de src/ par importmap (à servir à la racine).
//  ?ville=Lille : la ville de départ ; ?qualite=basse|moyenne|haute|ultra. window.modeles : installerModeles.
// ─────────────────────────────────────────────────────────────
import { creerVille } from '../engine/Ville.js';
import { setSaison } from '../engine/Epoques.js';
import { carteArchipel, villesArchipel, ILES } from '../archipel/carte.js';
import { tracerEaux, raccorderEaux } from '../archipel/fleuves.js';
import { installerModeles } from '../modeles/index.js';
import { Diagnostic } from '../engine/Diagnostic.js';

const P = new URLSearchParams(location.search), nav = document.querySelector('nav');
const g = carteArchipel({ terrasses: true }); tracerEaux(g);
const e = window.hexa = creerVille(document.getElementById('app'), g, { quality: P.get('qualite') || 'haute' });
new Diagnostic(e); // (touche I)
raccorderEaux(e); e.ambiance.setHour(10);
villesArchipel(e, g);
window.modeles = installerModeles(e, ILES);

e.rig.bulle(); e.rig.tilt = e.rig.goalTilt = 0.5; // (vue plongeante ; la bulle tourne et incline)
const viser = (v) => e.rig.focus(v.cell.x, v.cell.z, 18, v.cell.h);
const villes = ILES.filter(v => v.cell && !v.decor);
for (const v of villes) { const b = nav.appendChild(document.createElement('button')); b.textContent = v.nom; b.onclick = () => viser(v); }
const choix = (l, val, faire) => { const s = nav.appendChild(document.createElement('select')); l.forEach(([k, t]) => s.add(new Option(t, k, false, k === val))); s.onchange = () => faire(+s.value); };
choix([[6, 'Matin'], [10, 'Jour'], [19, 'Soir'], [23, 'Nuit']], 10, (h) => e.ambiance.setHour(h));
choix([[0, 'Hiver'], [1, 'Printemps'], [2, 'Été'], [3, 'Automne']], 2, (s) => setSaison(e, s));
viser(villes.find(v => v.nom === P.get('ville')) || villes[0]);
