import { CATALOG, TESTED_ON, categoriesWithCounts, searchApis, getById, curlCommand, fetchSnippet, stats, validateUrl, parseKeyValues, applyQuery, responseKind, buildRequest } from './src/core.js';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n;};
async function copyText(text,btn){
  const old=btn.textContent;
  try{ await navigator.clipboard.writeText(text); btn.textContent='Copied ✓'; }
  catch{
    const ta=document.createElement('textarea'); ta.value=text; ta.style.position='fixed'; ta.style.opacity='0';
    document.body.append(ta); ta.select();
    let ok=false; try{ ok=document.execCommand('copy'); }catch{}
    ta.remove(); btn.textContent=ok?'Copied ✓':'Copy failed';
  }
  setTimeout(()=>{btn.textContent=old;},1400);
}
const burger=$('#burger'),links=$('#links');
if(burger&&links&&!burger.dataset.bound){burger.dataset.bound='1';burger.addEventListener('click',()=>{const o=links.classList.toggle('open');burger.setAttribute('aria-expanded',String(o));burger.textContent=o?'✕':'☰';});}
const st=stats();
$$('[data-stat]').forEach(n=>{n.textContent=st[n.dataset.stat]??'';});
$$('[data-tested]').forEach(n=>{n.textContent=TESTED_ON;});

function apiCard(api){
  const card=el('article','card api');
  const badges=el('div'); badges.append(el('span','badge method','GET'),document.createTextNode(' '),el('span','badge',api.category),document.createTextNode(' '),el('span','badge ok','No key'));
  const code=el('code',null,api.endpoint); code.title=api.endpoint;
  const row=el('div','row');
  const tryA=el('a','btn primary small','Try live'); tryA.href='try.html?api='+encodeURIComponent(api.id);
  const copyB=el('button','btn small','Copy curl'); copyB.type='button';
  copyB.addEventListener('click',()=>copyText(curlCommand(api),copyB));
  const docs=el('a','btn small','Docs ↗'); docs.href=api.docs; docs.target='_blank'; docs.rel='noopener noreferrer';
  row.append(tryA,copyB,docs);
  card.append(badges,el('h3',null,api.name),el('p',null,api.what),code,row);
  return card;
}
function catTile(c,detail){
  const a=el('a','card tile'); a.href='browse.html?cat='+encodeURIComponent(c.name);
  a.append(el('h3',null,c.name),el('p',null,detail||(c.count+' free APIs, no key')),el('span','go','Browse →'));
  return a;
}
const feat=$('#featured');
if(feat){const picks=['open-meteo-forecast','coingecko','rest-countries','dog-ceo','jsonplaceholder','pokemon-api','wikipedia-api','mealdb'];
  feat.replaceChildren(...picks.map(id=>getById(id)).filter(Boolean).map(apiCard));}
const homeCats=$('#home-cats');
if(homeCats) homeCats.replaceChildren(...categoriesWithCounts().map(c=>catTile(c)));
const catGrid=$('#cat-grid');
if(catGrid) catGrid.replaceChildren(...categoriesWithCounts().map(c=>{
  const names=CATALOG.filter(a=>a.category===c.name).slice(0,4).map(a=>a.name).join(' · ');
  return catTile(c,c.count+' APIs — '+names+'…');
}));

const grid=$('#browse-grid');
if(grid){
  const params=new URLSearchParams(location.search);
  let cat=params.get('cat')||'All', q=params.get('q')||'', sort='name';
  if(cat!=='All'&&!categoriesWithCounts().some(c=>c.name===cat)) cat='All';
  const search=$('#search'),chips=$('#chips'),count=$('#count'),sortSel=$('#sort');
  search.value=q;
  const renderChips=()=>{chips.replaceChildren(...['All',...categoriesWithCounts().map(c=>c.name)].map(c=>{
    const b=el('button','chip'+(c===cat?' on':''),c); b.type='button'; b.dataset.cat=c;
    b.setAttribute('aria-pressed',String(c===cat)); return b;}));};
  const render=()=>{const list=searchApis(q,cat,CATALOG,sort);
    count.textContent=list.length+' of '+CATALOG.length+' APIs'+(cat!=='All'?' in '+cat:'');
    if(list.length) grid.replaceChildren(...list.map(apiCard));
    else{const d=el('div','card');d.append(el('h3',null,'Nothing found'),el('p','mut','Try a shorter word, like weather, cat or crypto.'));grid.replaceChildren(d);}};
  renderChips(); render();
  let deb; search.addEventListener('input',()=>{clearTimeout(deb);deb=setTimeout(()=>{q=search.value;render();},120);});
  sortSel.addEventListener('change',()=>{sort=sortSel.value;render();});
  chips.addEventListener('click',e=>{const c=e.target.closest('[data-cat]');if(!c)return;cat=c.dataset.cat;renderChips();render();});
}

const sel=$('#api-select');
if(sel){
  const params=new URLSearchParams(location.search);
  for(const a of CATALOG){const o=el('option',null,a.name+' — '+a.category);o.value=a.id;sel.append(o);}
  sel.value=getById(params.get('api'))?params.get('api'):CATALOG[0].id;
  const out=$('#try-out'),meta=$('#try-meta'),urlIn=$('#req-url'),methodSel=$('#req-method'),
        queryIn=$('#req-query'),headersIn=$('#req-headers'),bodyIn=$('#req-body'),bodyField=$('#body-field'),
        runBtn=$('#run'),copyResp=$('#copy-response');
  let objectUrl=null,lastResponseText='',inFlight=null;
  const revoke=()=>{if(objectUrl){URL.revokeObjectURL(objectUrl);objectUrl=null;}};
  const currentRequest=()=>{
    const applied=applyQuery(urlIn.value,queryIn.value);
    if(!applied.ok) return applied;
    return {ok:true,req:buildRequest({method:methodSel.value,url:applied.url,headers:parseKeyValues(headersIn.value),body:bodyIn.value})};
  };
  const syncBody=()=>{bodyField.style.display=['GET','HEAD'].includes(methodSel.value)?'none':'';};
  const showApi=()=>{
    const api=getById(sel.value); if(!api) return;
    urlIn.value=api.endpoint; methodSel.value='GET'; queryIn.value=''; headersIn.value=''; bodyIn.value=''; syncBody();
    meta.replaceChildren(el('span','badge',api.category),document.createTextNode(' '),el('span','badge ok','No key · Free'),document.createTextNode(' '+api.what+' · '));
    const d=el('a',null,'Official docs ↗'); d.href=api.docs; d.target='_blank'; d.rel='noopener noreferrer'; meta.append(d);
    revoke(); lastResponseText=''; copyResp.disabled=true;
    out.replaceChildren(el('p','mut','Press Send — the real response will show here.'));
  };
  sel.addEventListener('change',showApi);
  methodSel.addEventListener('change',syncBody);
  $('#copy-curl').addEventListener('click',e=>{const c=currentRequest();copyText(c.ok?curlCommand(c.req):'Invalid URL — fix it first.',e.currentTarget);});
  $('#copy-fetch').addEventListener('click',e=>{const c=currentRequest();copyText(c.ok?fetchSnippet(c.req):'Invalid URL — fix it first.',e.currentTarget);});
  copyResp.addEventListener('click',e=>copyText(lastResponseText,e.currentTarget));
  const highlightJson=text=>{
    const pre=el('pre'); const re=/("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g;
    let last=0,m;
    while((m=re.exec(text))){
      if(m.index>last) pre.append(document.createTextNode(text.slice(last,m.index)));
      pre.append(el('span',m[1]?(m[2]?'k':'s'):'n',m[0])); last=m.index+m[0].length;
    }
    if(last<text.length) pre.append(document.createTextNode(text.slice(last)));
    return pre;
  };
  runBtn.addEventListener('click',async()=>{
    const c=currentRequest();
    revoke(); lastResponseText=''; copyResp.disabled=true;
    if(!c.ok){out.replaceChildren(el('p','bad',c.error));return;}
    if(inFlight) inFlight.abort();
    const ctrl=new AbortController(); inFlight=ctrl;
    const timer=setTimeout(()=>ctrl.abort(new Error('timeout')),15000);
    runBtn.disabled=true; runBtn.textContent='Sending…';
    const loading=el('p','mut'); loading.append(el('span','spin'),document.createTextNode(' Sending '+c.req.method+' request…'));
    out.replaceChildren(loading);
    const t0=performance.now();
    try{
      const res=await fetch(c.req.url,{method:c.req.method,headers:c.req.headers,body:c.req.body||undefined,signal:ctrl.signal});
      const type=res.headers.get('content-type')||'';
      const kind=responseKind(type);
      let bodyNode,rawText='';
      if(kind==='image'&&res.ok){
        const blob=await res.blob();
        objectUrl=URL.createObjectURL(blob);
        const img=el('img','resp'); img.src=objectUrl; img.alt='API image response';
        bodyNode=img; rawText='[image response: '+type+']';
      }else{
        rawText=await res.text();
        let shown=rawText;
        if(kind==='json'){try{shown=JSON.stringify(JSON.parse(rawText),null,2);}catch{shown=rawText+'\n\n[Note: server said JSON but the body is not valid JSON.]';}}
        if(shown.length>20000) shown=shown.slice(0,20000)+'\n… trimmed for display';
        bodyNode=kind==='json'?highlightJson(shown):el('pre',null,shown||'(empty response body)');
      }
      const ms=Math.round(performance.now()-t0);
      const head=el('div','resp-head');
      head.append(el('span',res.ok?'ok':'bad','HTTP '+res.status+(res.statusText?' '+res.statusText:'')),
        el('span','mut',ms+' ms'),el('span','mut',type.split(';')[0]||'no content-type'));
      const table=el('table'); const hr=el('tr'); hr.append(el('th',null,'Response header'),el('th',null,'Value')); table.append(hr);
      res.headers.forEach((v,k)=>{const tr=el('tr');tr.append(el('td',null,k),el('td',null,v));table.append(tr);});
      const details=el('details'); details.append(el('summary','mut small','Response headers'),table);
      out.replaceChildren(head,bodyNode,details);
      lastResponseText=rawText; copyResp.disabled=!rawText;
    }catch(err){
      const timedOut=err&&err.message==='timeout'||ctrl.signal.aborted&&err&&err.name==='AbortError'&&performance.now()-t0>=14900;
      const title=timedOut?'Request timed out after 15 seconds.':'Browser could not read this response.';
      const why=timedOut?'The server was too slow to finish sending the body. Try again, or run the curl command in a terminal.'
        :'Common causes: the API blocks browser reads (CORS), the network is down, or the host does not exist. Catalog APIs were live-tested with curl on '+TESTED_ON+'. The curl command below works server-side.';
      const pre=el('pre',null,curlCommand(c.req));
      out.replaceChildren(el('p','bad',title),el('p','mut',why),pre);
    }finally{
      clearTimeout(timer); if(inFlight===ctrl) inFlight=null;
      runBtn.disabled=false; runBtn.textContent='Send';
    }
  });
  showApi();
}
