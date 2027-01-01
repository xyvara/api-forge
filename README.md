![Vanilla JS](https://img.shields.io/badge/vanilla-JS-f7df1e) ![No build](https://img.shields.io/badge/build-none-22d3ee) ![APIs](https://img.shields.io/badge/free_APIs-82-ff7a18) ![Keys](https://img.shields.io/badge/API_keys_needed-0-34d399) ![License](https://img.shields.io/badge/license-MIT-blue)

# APIFORGE

### Playground proxy

The playground runs requests through `/api/proxy?url=<https-url>` (Vercel serverless, GET only, https only, private/local hosts blocked, 12s timeout, 2 MB limit), so browser CORS walls do not break live tests. Real upstream status and timing are shown.

Pages: Home, Categories, APIs (browse), Playground (`playground.html?api=<slug>`), Guide — each on its own page.

## Playground

The web playground sends real requests from your browser: GET, POST, PUT, PATCH, DELETE and HEAD, editable URL, query parameters, custom headers and request body. It shows status, response time and response headers, formats JSON, previews images only on successful responses, and generates matching curl and fetch code. Requests time out after 15 seconds including body reading. Never paste secret keys — requests go directly from your browser to the API.

## Every free API. One forge.

*82 real free APIs that need no key and no signup — every endpoint live-tested on 1 Jan 2027, with a browser playground so you see the real response before you write a line of code.*

## The Problem We're Solving

Every side project starts the same way: you need weather, prices, jokes, country data — and you burn an evening hunting for an API.

- The famous lists are graveyards. We tested **106 candidate "free, no-key" endpoints** on 1 Jan 2027: **24 were dead, key-walled, geo-blocked, erroring or duplicated** — almost 1 in 4.
- Marketplaces fix discovery but add an account, a key, and per-call billing after a small free tier — heavy machinery for data that is already free.
- Even when you find an endpoint, you cannot see what it returns until you wire it into code. Wrong field names cost another hour.

APIForge is the shortcut: only the keyless shelf, verified alive on a stated date, testable in one click.

## Why a Verified Catalog, Not Another List

> A list tells you an API exists. A forge hands you one that works.

Every entry here answered **HTTP 200 with no key** when we called it. Dead ones were thrown out, not marked with a warning icon. And the Try page runs the real request in your browser — status code, timing, real JSON — with an honest CORS message when a browser read is blocked instead of a fake result.

## Demo / Live Link

**https://xyvara-api-forge.vercel.app**

- **Home** — animated hero, real counters (82 APIs, 13 categories, 0 keys), featured APIs, category shelves
- **Browse** — instant search + category chips over the whole catalog
- **Try It** — pick any API, run it live, copy curl or fetch code
- **Categories / Guide / Pricing** — shelves, the 2-minute guide, and the honest ₹0

## System Architecture

```mermaid
graph LR
  A[106 candidate endpoints] -->|curl live-test 1 Jan 2027| B{HTTP 200, no key?}
  B -->|yes: 82| C[src/core.js catalog]
  B -->|no: 24| X[thrown out]
  C --> D[Browse search + filter]
  C --> E[Try It live fetch]
  C --> F[CLI run.js]
  E --> G[real response + status + ms]
  E -->|CORS blocked| H[honest message + curl copy]
  style C fill:#ff7a18,color:#fff
  style X fill:#fb7185,color:#fff
  style G fill:#34d399,color:#000
```

## Data Flow: What Happens to a Single API Call

```mermaid
sequenceDiagram
  participant U as You
  participant T as Try page
  participant A as Free API (no key)
  U->>T: pick API, press Run
  T->>A: fetch(endpoint) — no key, no header
  A-->>T: HTTP 200 + JSON / image
  T-->>U: status, ms, highlighted response
  Note over T,U: CORS blocked? honest message + curl command that works server-side
```

## Pipeline / How It Works Deep Dive

| Module | What it does | Key output |
|---|---|---|
| `src/core.js` | The catalog (82 APIs: name, what, category, endpoint, auth, docs) + `searchApis`, `categoriesWithCounts`, `getById`, `curlCommand`, `fetchSnippet`, `stats` | One source of truth for site, CLI and tests |
| `app.js` | Renders cards/chips/categories, animated counters from real stats, live Try fetch with timeout, image + JSON handling, CORS-honest fallback | The whole website, no framework |
| `run.js` | CLI: search the catalog, or `--try <id>` to call an endpoint live | Terminal-first access |
| `scripts/retest.mjs` | Re-calls every endpoint and reports which still answer 200 | Keeps the "live-tested" claim honest |
| `data/catalog.json` | Machine-readable copy of the catalog | Reuse in your own tools |
| `data/research.md` | How 106 candidates became 82, with every rejection reason | Proof, not marketing |

### Catalog by category (real counts)

| Category | APIs | Category | APIs |
|---|---:|---|---:|
| Dev Tools | 14 | Space & Science | 5 |
| Data & Knowledge | 11 | Entertainment | 5 |
| Images | 8 | Countries & Geo | 4 |
| Jokes & Fun | 7 | Games | 4 |
| Animals | 7 | Books | 3 |
| Crypto & Finance | 6 | Food & Drink | 3 |
| Weather | 5 | **Total** | **82** |

## Data / Corpus / Inputs

- 106 candidate endpoints collected across 13 categories, each with official docs link.
- Live-test: `curl` with 12s timeout on 1 Jan 2027; kept only HTTP 200, https, auth=none.
- Rejected with reasons in `data/research.md` (timeouts, 401/403/429/451/503 walls, plain-http, duplicates).

## Test Scenarios

`npm test` — **11/11 passing** (node:test, zero dependencies):

- Catalog size ≥ 60, every API auth=none, every endpoint https
- Unique ids and names; every entry has name/what/category/docs
- ≥10 categories and counts sum to catalog size
- Search, category filter, combined filter, no-match case
- `getById`, curl/fetch snippet generation, stats match the real catalog

Plus the live endpoint test itself: 82/82 catalog endpoints answered HTTP 200 on 1 Jan 2027. Re-run anytime with `npm run retest`.

## Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Site | Vanilla HTML/CSS/JS, 6 pages | Lightweight, instant, no build step |
| Catalog/logic | `src/core.js` ES module | Shared by site, CLI and tests |
| Tests | `node --test` | Zero dependencies |
| Hosting | Vercel static | Free, fast, global |
| CI | GitHub Actions, Node 20 | `npm test` on every push |

## Project Structure

```
api-forge/
├── index.html          # Home: hero, counters, featured, categories
├── browse.html         # Search + category filter
├── try.html            # Live playground
├── categories.html     # Category shelves
├── guide.html          # 2-minute guide, CORS, rate limits
├── pricing.html        # ₹0, honestly
├── style.css           # Forge theme, animations, responsive
├── app.js              # Rendering + live fetch logic
├── src/core.js         # Catalog + search/filter/stats
├── run.js              # CLI search and live try
├── scripts/retest.mjs  # Re-verify every endpoint
├── data/               # catalog.json + research.md
├── tests/core.test.js  # 11 tests
└── sample-output.txt   # Real CLI output
```

## Getting Started

```bash
git clone https://github.com/xyvara/api-forge
cd api-forge
npm test                 # 11/11
node run.js weather      # search the catalog
node run.js --try cat-facts   # call one live
# website: open index.html, or any static server
npx serve .
```

No install step — there are no dependencies.

## Sample Output

```
$ node run.js weather
APIForge — 82 free no-key APIs, 13 categories (live-tested 1 Jan 2027)
[Weather] Open-Meteo Forecast — Weather forecast for any coordinates, no key
  https://api.open-meteo.com/v1/forecast?latitude=28.61&longitude=77.20&current=temperature_2m,wind_speed_10m  (id: open-meteo-forecast)
...
5 shown. Try one: node run.js --try open-meteo-forecast

$ node run.js --try cat-facts
Cat Facts - Random cat facts
curl "https://catfact.ninja/fact"
HTTP 200
{"fact":"There are approximately 60,000 hairs per square inch on the back of a cat...","length":125}
```

Full real output in `sample-output.txt`.

## What Makes APIForge Different

| | public-apis list | RapidAPI | APIForge |
|---|---|---|---|
| Account / key | mixed, many need keys | account + key required | **none, ever** |
| Dead links | common | n/a | **removed — 82/82 verified 1 Jan 2027** |
| Try before coding | no | dashboard test | **one click, real response** |
| Price | free list | per-call after free tier | **₹0** |
| Size | thousands | thousands | 82 curated that actually work |

## Roadmap

- Scheduled monthly re-test; auto-drop endpoints that die
- More categories (sports, music, transport) with the same 200-or-out rule
- "Works in browser" badge per API from real CORS checks
- Submit-an-API form with the same live-test gate

## Team / Acknowledgments

Built by **Xyvara Labs** · MIT License.
All APIs belong to their owners; check each docs page for rate limits, attribution and terms. If you run one of these APIs: thank you — you keep the free web alive. ⭐ Star the repo if it saved you an evening.
