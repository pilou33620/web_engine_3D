// ─────────────────────────────────────────────────────────────
//  La campagne habitée (option « vie ») : quand la ville grandit, des hameaux et des moulins naissent seuls hors des quartiers, sur les terres libres de l'île.
//  Rien à régler, et rien ne gêne : ils ne comptent pas dans la ville, et laissent la place dès qu'on bâtit ou qu'une route passe. Dessinés par engine/Campagne.js.
//  État : ile.campagne = [{ c : la case, t : 'hameau' | 'moulin', n : le mois de sa naissance }].
// ─────────────────────────────────────────────────────────────
/** pop : les habitants qu'il faut pour un lieu de plus ; max : par île ; rythme : les mois entre deux naissances ; pres, loin : la distance à la ville, en cases (d'abord là où l'on va à pied, sans passer le fleuve) ; ecart : entre deux lieux. */
export const CAMPAGNE = { pop: 1800, max: 9, rythme: 4, pres: 2, loin: 5, ecart: 3 };
const dist = (a, b) => (Math.abs(a.q - b.q) + Math.abs(a.q + a.r - b.q - b.r) + Math.abs(a.r - b.r)) / 2, hasard = ({ q, r }) => { const x = Math.sin(q * 12.9898 + r * 78.233) * 43758.5453; return x - Math.floor(x); };
/** Le mois d'une île : les lieux pris par la ville s'en vont, un nouveau naît s'il y a assez d'habitants. */
export function mois(m, ile) {
  const C = m.carte.cases, pris = new Set(m.iles.flatMap(i => [...i.quartiers.map(q => q.c), ...i.routes, ...(i.trains || []).flatMap(t => t.cases)])), L = (ile.campagne || []).filter(x => !pris.has(x.c)); if (ile.campagne || L.length) ile.campagne = L;
  if (m.mois % CAMPAGNE.rythme !== ile.id % CAMPAGNE.rythme || L.length >= Math.min(CAMPAGNE.max, Math.floor(ile.pop / CAMPAGNE.pop))) return;
  const pas = new Map(), file = []; for (const c of [...ile.quartiers.map(q => q.c), ...ile.routes]) if (C[c].sol) { pas.set(c, 0); file.push(c); } for (const c of file) if (pas.get(c) < CAMPAGNE.loin) for (const n of C[c].v) if (C[n].sol && !pas.has(n)) { pas.set(n, pas.get(c) + 1); file.push(n); }
  const ville = ile.quartiers.map(q => C[q.c]), note = (c) => { const k = C[c]; if (!k.sol || k.ile !== ile.id || k.foret || k.cote || k.bordFleuve || k.volcan || m.sousSol?.[c] || pris.has(c)) return -1; if (L.some(x => dist(C[x.c], k) < CAMPAGNE.ecart)) return -1; const d = Math.min(...ville.map(v => dist(v, k))); return d < CAMPAGNE.pres || d > CAMPAGNE.loin ? -1 : hasard(k) + (k.fertile ? 1 : 0) + (pas.has(c) ? 2 : 0); };
  const [n, c] = m.carte.iles[ile.id].cases.reduce((a, c) => { const n = note(c); return n > a[0] ? [n, c] : a; }, [-1, -1]); if (n < 0) return;
  ile.campagne = [...L, { c, t: L.length % 3 === 1 ? 'moulin' : 'hameau', n: m.mois }];
}
/** Les maisons d'un hameau : trois à sa naissance, une de plus tous les deux ans, six au plus. */
export const maisons = (m, x) => Math.min(6, 3 + Math.floor((m.mois - x.n) / 24));
