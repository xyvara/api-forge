#!/usr/bin/env node
// APIForge CLI: node run.js [search words] | node run.js --try <id>
import { CATALOG, searchApis, getById, curlCommand, stats, TESTED_ON } from './src/core.js';
const args = process.argv.slice(2);
if (args[0] === '--try') {
  const api = getById(args[1]);
  if (!api) { console.error('Unknown id. Run: node run.js'); process.exit(1); }
  console.log(api.name, '-', api.what); console.log(curlCommand(api));
  const res = await fetch(api.endpoint, { signal: AbortSignal.timeout(15000) });
  console.log('HTTP', res.status, res.headers.get('content-type') || '');
  if ((res.headers.get('content-type') || '').startsWith('image/')) console.log('[image response]');
  else console.log((await res.text()).slice(0, 800));
} else {
  const list = searchApis(args.join(' '));
  const s = stats();
  console.log(`APIForge — ${s.apis} free no-key APIs, ${s.categories} categories (live-tested ${TESTED_ON})`);
  for (const a of list) console.log(`[${a.category}] ${a.name} — ${a.what}\n  ${a.endpoint}  (id: ${a.id})`);
  console.log(`\n${list.length} shown. Try one: node run.js --try ${list[0]?.id || 'open-meteo-forecast'}`);
}
