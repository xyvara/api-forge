// Re-test every catalog endpoint. Usage: node scripts/retest.mjs
import { CATALOG } from '../src/core.js';
let ok = 0; const bad = [];
await Promise.all(CATALOG.map(async a => {
  try { const r = await fetch(a.endpoint, { signal: AbortSignal.timeout(15000), headers: { 'user-agent': 'APIForge-Checker/1.0' } });
    await r.arrayBuffer();
    if (r.status === 200) ok++; else bad.push(`${r.status} ${a.name}`);
  } catch { bad.push(`ERR ${a.name}`); }
}));
console.log(`${ok}/${CATALOG.length} endpoints answered HTTP 200`);
if (bad.length) console.log('Needs review:\n' + bad.join('\n'));
