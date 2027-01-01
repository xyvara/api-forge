# APIForge research notes (checked 1 Jan 2027)

## How the catalog was built
- 106 candidate free/no-key API endpoints collected across 13 categories.
- Every endpoint called live with curl on 1 Jan 2027 (12s timeout, JSON accept header).
- Kept only HTTP 200 with no key and no signup. 24 candidates were dropped:
  dead/timeouts (CoinCap, Quotable, SpaceX, Jikan, Numbers API, WorldTimeAPI, NASA DEMO_KEY),
  key/geo walls (Binance 451, OpenAQ 401, Lorem Flickr 401, BreweryDB 403, RoboHash 403),
  errors (Official Joke 503, Unsplash Source 503, Google Books 429, Semantic Scholar 429,
  Shibe 404, Spanish dictionary 404, Holiday Nager 204 for IN), plain-http endpoints
  (ip-api, Open Notify — mixed-content blocked in browsers), and 2 duplicates.
- Result: 82 APIs, 13 categories, all https, all auth=none.
- Re-test anytime: `node scripts/retest.mjs`

## Why this exists (alternatives, checked 1 Jan 2027)
- public-apis (GitHub list): huge and useful, but a raw README table — many entries
  need keys, dead links are common, and there is no live test or copy-paste playground.
- RapidAPI: marketplace with account + key + per-call billing after small free tiers.
  Right for commercial APIs, heavy for data that is already free and keyless.
- APIForge: only the keyless shelf, every endpoint verified alive on a stated date,
  live browser playground, curl/fetch copy buttons, honest CORS message.

## 33 unique APIs added — 1 Jan 2027
Boss-supplied list (33 entries) live-tested direct + via proxy: all 33 answered HTTP 200.
Binance main host returned 451 (geo-restricted) direct and via proxy, so its official public
market-data host data-api.binance.vision is used instead (200 both ways). MyMemory/OpenAlex
rate-limited direct but 200 via proxy; Art Institute/CheapShark direct fetch failed but 200 via proxy.
Catalog: 82 -> 115.
