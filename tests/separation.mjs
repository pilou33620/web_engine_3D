// Les époques se chargent séparément : le noyau seul n'inscrit rien, chaque époque importée seule n'inscrit que ses périodes,
// et ses modèles se dessinent sans les autres. Un processus par cas (le catalogue est partagé dans un processus).
import { execFileSync } from 'node:child_process';
const SRC = new URL('../src/engine/', import.meta.url).href;
const cas = { noyau: [], antiquite: ['gaulois', 'romain'], revolution: ['ancien', 'lumieres', 'empire', 'industrie'], moderne: ['moderne'] };
let ok = true;
for (const [ep, attendues] of Object.entries(cas)) {
  const code = `
    ${ep === 'noyau' ? `await import('${SRC}index.js');` : `await import('${SRC}epoques/${ep}.js');`}
    const { CATALOG } = await import('${SRC}Buildings.js'), { MODELS } = await import('${SRC}models.js'), { makeRng } = await import('${SRC}noise.js');
    const per = [...new Set(Object.values(CATALOG).map(d => d.epoque || 'moderne'))].sort();
    let erreurs = 0; for (const id of Object.keys(CATALOG)) try { MODELS[id](makeRng(id), 0); } catch { erreurs++; }
    console.log(JSON.stringify({ per, n: Object.keys(CATALOG).length, erreurs }));`;
  const r = JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', code], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }));
  const bon = JSON.stringify(r.per) === JSON.stringify([...attendues].sort()) && !r.erreurs;
  ok &&= bon;
  console.log(`${bon ? 'OK ' : 'ÉCHEC'} ${ep.padEnd(10)} ${r.n} types, périodes : ${r.per.join(', ') || '—'}${r.erreurs ? `, ${r.erreurs} modèles en erreur` : ''}`);
}
if (!ok) process.exit(1);
