import test from 'node:test';
import assert from 'node:assert/strict';
import { CATALOG, categoriesWithCounts, searchApis, getById, curlCommand, fetchSnippet, stats } from '../src/core.js';

test('catalog has at least 60 APIs', () => assert.ok(CATALOG.length >= 60, CATALOG.length));
test('every API needs no key', () => assert.ok(CATALOG.every(a => a.auth === 'none')));
test('every endpoint is https', () => assert.ok(CATALOG.every(a => a.endpoint.startsWith('https://'))));
test('ids and names are unique', () => {
  assert.equal(new Set(CATALOG.map(a => a.id)).size, CATALOG.length);
  assert.equal(new Set(CATALOG.map(a => a.name)).size, CATALOG.length);
});
test('every API has name, what, category, docs', () => {
  for (const a of CATALOG) for (const k of ['name','what','category','docs']) assert.ok(a[k] && a[k].length > 2, a.id + ' ' + k);
});
test('at least 10 categories, counts add up', () => {
  const cats = categoriesWithCounts();
  assert.ok(cats.length >= 10);
  assert.equal(cats.reduce((s,c)=>s+c.count,0), CATALOG.length);
});
test('search finds weather APIs', () => {
  const r = searchApis('weather');
  assert.ok(r.length >= 3 && r.every(a => JSON.stringify(a).toLowerCase().includes('weather') || a.category === 'Weather'));
});
test('category filter works', () => {
  const r = searchApis('', 'Animals');
  assert.ok(r.length >= 5 && r.every(a => a.category === 'Animals'));
});
test('search + category combine, empty query returns all', () => {
  assert.equal(searchApis('').length, CATALOG.length);
  assert.equal(searchApis('zzzz-no-match').length, 0);
});
test('getById, curl and fetch snippets', () => {
  const api = getById('open-meteo-forecast');
  assert.ok(api && api.category === 'Weather');
  assert.equal(getById('nope'), null);
  assert.ok(curlCommand(api).startsWith('curl "https://'));
  assert.ok(fetchSnippet(api).includes('await fetch('));
});
test('stats are real catalog numbers', () => {
  const s = stats();
  assert.equal(s.apis, CATALOG.length); assert.equal(s.keysNeeded, 0); assert.equal(s.price, 0);
});
