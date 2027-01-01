
import { CATALOG, TESTED_ON, categoriesWithCounts, searchApis, getById, curlCommand, fetchSnippet, stats } from './src/core.js';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ICONS={'Weather':'🌦️','Crypto & Finance':'🪙','Countries & Geo':'🌍','Books':'📚','Jokes & Fun':'😂','Animals':'🐾','Dev Tools':'🛠️','Data & Knowledge':'🧠','Images':'🖼️','Space & Science':'🚀','Food & Drink':'🍽️','Games':'🎮','Entertainment':'🎬'};
export const icon=c=>ICONS[c]||'🔌';

// burger + reveal + counters (real numbers from catalog)
const b=$('#burger'),l=$('#links'); if(b) b.addEventListener('click',()=>{const o=l.classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'✕':'☰';});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.12});
$$('.reveal').forEach(el=>io.observe(el));
const st=stats();
$$('[data-count]').forEach(el=>{
  const target=st[el.dataset.count]??0; let cur=0; const step=Math.max(1,Math.ceil(target/40));
  const t=setInterval(()=>{cur+=step; if(cur>=target){cur=target;clearInterval(t);} el.textContent=cur;},28);
});
$$('[data-stat]').forEach(el=>el.textContent=st[el.dataset.stat]);
$$('[data-tested]').forEach(el=>el.textContent=TESTED_ON);

export function apiCard(api){
  return `<article class="card api reveal in">
    <span class="badge cat">${icon(api.category)} ${esc(api.category)}</span> <span class="badge">NO KEY</span>
    <h3>${esc(api.name)}</h3><p>${esc(api.what)}</p>
    <code title="${esc(api.endpoint)}">${esc(api.endpoint)}</code>
    <div class="row"><a class="btn primary" href="try.html?api=${api.id}">▶ Try live</a>
    <button class="btn" data-copy="${esc(curlCommand(api))}">Copy curl</button>
    <a class="btn" href="${esc(api.docs)}" target="_blank" rel="noopener">Docs ↗</a></div></article>`;
}
document.addEventListener('click',async e=>{
  const btn=e.target.closest('[data-copy]'); if(!btn) return;
  try{await navigator.clipboard.writeText(btn.dataset.copy); const old=btn.textContent; btn.textContent='Copied ✓'; setTimeout(()=>btn.textContent=old,1400);}catch{btn.textContent='Copy failed';}
});

// Home: marquee + featured + categories
const mq=$('#marquee'); if(mq){const names=CATALOG.map(a=>a.name); mq.innerHTML=[...names,...names].map(n=>`<span>⚡ ${esc(n)}</span>`).join('');}
const feat=$('#featured'); if(feat){const picks=['open-meteo-forecast','coingecko','rest-countries','dog-ceo','jsonplaceholder','pokemon-api','wikipedia-api','mealdb'];
  feat.innerHTML=picks.map(id=>getById(id)).filter(Boolean).map(apiCard).join('');}
const catsEl=$('#home-cats'); if(catsEl){catsEl.innerHTML=categoriesWithCounts().map(c=>`<a class="card tile reveal in" href="browse.html?cat=${encodeURIComponent(c.name)}"><div class="ico">${icon(c.name)}</div><h3>${esc(c.name)}</h3><p class="mut">${c.count} free APIs, no key</p><span class="go">Browse →</span></a>`).join('');}

// Browse
const grid=$('#browse-grid');
if(grid){
  const params=new URLSearchParams(location.search);
  let cat=params.get('cat')||'All', q=params.get('q')||'';
  const search=$('#search'), chips=$('#chips'), count=$('#count');
  search.value=q;
  const renderChips=()=>{chips.innerHTML=['All',...categoriesWithCounts().map(c=>c.name)].map(c=>`<button class="chip ${c===cat?'on':''}" data-cat="${esc(c)}">${c==='All'?'✨ All':icon(c)+' '+esc(c)}</button>`).join('');};
  const render=()=>{const list=searchApis(q,cat); count.textContent=`${list.length} of ${CATALOG.length} APIs`;
    grid.innerHTML=list.length?list.map(apiCard).join(''):`<div class="card"><h3>Nothing found</h3><p class="mut">Try a shorter word, like "weather", "cat" or "crypto".</p></div>`;};
  renderChips(); render();
  search.addEventListener('input',()=>{q=search.value;render();});
  chips.addEventListener('click',e=>{const c=e.target.closest('[data-cat]'); if(!c)return; cat=c.dataset.cat; renderChips(); render();});
}

// Categories page
const catGrid=$('#cat-grid');
if(catGrid){catGrid.innerHTML=categoriesWithCounts().map(c=>{
  const names=CATALOG.filter(a=>a.category===c.name).slice(0,4).map(a=>a.name).join(' · ');
  return `<a class="card tile reveal in" href="browse.html?cat=${encodeURIComponent(c.name)}"><div class="ico">${icon(c.name)}</div><h3>${esc(c.name)}</h3><p class="mut"><b style="color:var(--txt)">${c.count} APIs</b><br>${esc(names)}…</p><span class="go">Open category →</span></a>`;}).join('');}

// Try It
const sel=$('#api-select');
if(sel){
  const params=new URLSearchParams(location.search);
  sel.innerHTML=CATALOG.map(a=>`<option value="${a.id}">${icon(a.category)} ${esc(a.name)} — ${esc(a.category)}</option>`).join('');
  sel.value=getById(params.get('api'))?params.get('api'):CATALOG[0].id;
  const out=$('#try-out'), meta=$('#try-meta'), ep=$('#try-endpoint');
  const show=()=>{const api=getById(sel.value); ep.textContent=api.endpoint;
    meta.innerHTML=`<span class="badge cat">${icon(api.category)} ${esc(api.category)}</span> <span class="badge">NO KEY · FREE</span> <span class="mut">${esc(api.what)}</span> · <a href="${esc(api.docs)}" target="_blank" rel="noopener">Official docs ↗</a>`;
    $('#copy-curl').dataset.copy=curlCommand(api); $('#copy-fetch').dataset.copy=fetchSnippet(api);
    out.innerHTML=`<span class="mut">Press <b>Run live request</b> — the real response from ${esc(api.name)} will show here.</span>`;};
  sel.addEventListener('change',show); show();
  const highlight=j=>esc(j).replace(/(&quot;(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\&])*?&quot;)(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g,m=>{
    if(m.startsWith('&quot;')) return m.endsWith(':')||m.includes('&quot;:')?`<span class="k">${m}</span>`:`<span class="s">${m}</span>`;
    return `<span class="n">${m}</span>`;});
  $('#run').addEventListener('click',async()=>{
    const api=getById(sel.value); const t0=performance.now();
    out.innerHTML=`<span class="spin"></span> <span class="mut">Calling ${esc(api.name)}…</span>`;
    try{
      const ctrl=new AbortController(); const timer=setTimeout(()=>ctrl.abort(),15000);
      const res=await fetch(api.endpoint,{signal:ctrl.signal}); clearTimeout(timer);
      const ms=Math.round(performance.now()-t0); const type=res.headers.get('content-type')||'';
      if(type.startsWith('image/')){const blob=await res.blob(); const url=URL.createObjectURL(blob);
        out.innerHTML=`<p class="ok"><b>HTTP ${res.status}</b> · ${ms} ms · image response</p><img src="${url}" alt="API response" style="max-width:100%;border-radius:14px">`; return;}
      const text=await res.text(); let pretty=text;
      try{pretty=JSON.stringify(JSON.parse(text),null,2);}catch{}
      const shown=pretty.length>12000?pretty.slice(0,12000)+'\n… (trimmed for display, full response in your code)':pretty;
      out.innerHTML=`<p class="${res.ok?'ok':'bad'}"><b>HTTP ${res.status}</b> · ${ms} ms · ${esc(type.split(';')[0]||'response')}</p><pre>${highlight(shown)}</pre>`;
    }catch(err){
      out.innerHTML=`<p class="bad"><b>Browser could not read this one.</b></p>
      <p class="mut">Honest reason: many APIs block browser reads (CORS) or need a header. The API itself was live-tested with curl on ${TESTED_ON} and answered fine. Use the curl / fetch snippet below in your own code — server-side it works.</p>
      <pre>${esc(curlCommand(api))}</pre>`;
    }
  });
}
