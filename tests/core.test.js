import test from 'node:test';
import assert from 'node:assert/strict';
import { CATALOG, categoriesWithCounts, searchApis, getById, curlCommand, fetchSnippet, stats, validateUrl, parseKeyValues, applyQuery, responseKind, buildRequest } from '../src/core.js';
test('catalog exactly 115, no key, https, unique', () => {
  assert.equal(CATALOG.length, 115);
  assert.ok(CATALOG.every(a => a.auth === 'none' && a.endpoint.startsWith('https://')));
  assert.equal(new Set(CATALOG.map(a=>a.id)).size, 115);
  assert.equal(new Set(CATALOG.map(a=>a.name)).size, 115);
  for (const a of CATALOG) for (const k of ['name','what','category','docs']) assert.ok(a[k]?.length > 2, a.id+k);
});
test('categories 13 counts add up', () => { const c=categoriesWithCounts(); assert.equal(c.length,13); assert.equal(c.reduce((s,x)=>s+x.count,0),115); });
test('search, filter, sort', () => {
  assert.ok(searchApis('weather').length >= 3);
  assert.ok(searchApis('','Animals').every(a=>a.category==='Animals'));
  assert.equal(searchApis('').length,115); assert.equal(searchApis('zzzz-no').length,0);
  const d=searchApis('','All',CATALOG,'name-desc'); assert.ok(d[0].name.localeCompare(d.at(-1).name)>0);
  assert.ok(searchApis('cat picture').length>=0);
});
test('url validation rejects bad, non-http, credentials', () => {
  assert.equal(validateUrl('not a url').ok,false);
  assert.equal(validateUrl('javascript:alert(1)').ok,false);
  assert.equal(validateUrl('https://user:pass@example.com').ok,false);
  assert.equal(validateUrl('https://example.com/a?b=1').ok,true);
});
test('headers/query parsing and apply', () => {
  assert.deepEqual(parseKeyValues('Accept: application/json\nX-Test=1\nbad line\n# note'), {'Accept':'application/json','X-Test':'1'});
  assert.equal(applyQuery('https://example.com/a?x=1','y=hello world').url,'https://example.com/a?x=1&y=hello+world');
});
test('curl/fetch correct for method headers body and non-json', () => {
  const r=buildRequest({method:'POST',url:"https://example.com/a'b",headers:{'Content-Type':'application/json'},body:'{"x":1}'});
  const c=curlCommand(r); assert.ok(c.includes('-X POST') && c.includes("-H 'Content-Type: application/json'") && c.includes("--data '{\"x\":1}'"));
  const f=fetchSnippet(r); assert.ok(f.includes('method: "POST"') && f.includes('res.ok') && f.includes('application/json') && f.includes('res.text()'));
  assert.ok(!fetchSnippet(getById('open-meteo-forecast')).includes('const data = await res.json();\nconsole'));
  assert.equal(buildRequest({method:'GET',url:'https://e.com',body:'x'}).body,'');
});
test('response kind + stats', () => {
  assert.equal(responseKind('image/png'),'image'); assert.equal(responseKind('application/json; charset=utf-8'),'json'); assert.equal(responseKind('text/html'),'text');
  const s=stats(); assert.deepEqual([s.apis,s.categories,s.keysNeeded,s.price],[115,13,0,0]);
});
