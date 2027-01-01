import dns from 'node:dns/promises';
import net from 'node:net';
export const MAX_BYTES=2*1024*1024, TIMEOUT_MS=12000;
export function isPrivateIp(ip){
  if(net.isIPv4(ip)){const[a,b]=ip.split('.').map(Number);
    return a===0||a===10||a===127||(a===169&&b===254)||(a===172&&b>=16&&b<=31)||(a===192&&b===168)||(a===100&&b>=64&&b<=127)||a>=224;}
  const s=ip.toLowerCase();
  return s==='::1'||s==='::'||s.startsWith('fe80:')||s.startsWith('fc')||s.startsWith('fd')||s.startsWith('::ffff:127.')||s.startsWith('::ffff:10.')||s.startsWith('::ffff:192.168.');
}
export async function validateTarget(raw,lookup=dns.lookup){
  let u; try{u=new URL(raw)}catch{return{ok:false,error:'Invalid URL'}}
  if(u.protocol!=='https:')return{ok:false,error:'Only https URLs are allowed'};
  if(u.username||u.password)return{ok:false,error:'URLs with credentials are not allowed'};
  const host=u.hostname.toLowerCase().replace(/^\[|\]$/g,'');
  if(host==='localhost'||host.endsWith('.local')||host.endsWith('.internal'))return{ok:false,error:'Local hosts are blocked'};
  if(net.isIP(host)){ if(isPrivateIp(host))return{ok:false,error:'Private IPs are blocked'}; return{ok:true,url:u}; }
  let addrs; try{addrs=await lookup(host,{all:true})}catch{return{ok:false,error:'DNS lookup failed for '+host}}
  if(!addrs.length||addrs.some(a=>isPrivateIp(a.address)))return{ok:false,error:'Host resolves to a private address'};
  return{ok:true,url:u};
}
export async function proxyFetch(raw,{fetchImpl=fetch,lookup,timeoutMs=TIMEOUT_MS}={}){
  let current=raw; const t0=Date.now(); const deadline=t0+timeoutMs; let retried=false;
  for(let hop=0;hop<=3;hop++){
    const v=await validateTarget(current,lookup);
    if(!v.ok)return{status:400,headers:{'content-type':'application/json'},body:Buffer.from(JSON.stringify({error:v.error})),upstreamStatus:null,ms:Date.now()-t0};
    const remaining=deadline-Date.now();
    if(remaining<=0)return{status:504,headers:{'content-type':'application/json'},body:Buffer.from(JSON.stringify({error:'Upstream timed out after '+Math.round(timeoutMs/1000)+' seconds'})),upstreamStatus:null,ms:Date.now()-t0};
    const ctrl=new AbortController(); let timedOut=false; const timer=setTimeout(()=>{timedOut=true;ctrl.abort()},remaining);
    try{
      const res=await fetchImpl(v.url,{method:'GET',redirect:'manual',signal:ctrl.signal,headers:{accept:'application/json,text/plain,*/*','user-agent':'APIForge/1.0 (+https://xyvara-api-forge.vercel.app)'}});
      if([301,302,303,307,308].includes(res.status)&&res.headers.get('location')){
        if(hop===3)return{status:502,headers:{'content-type':'application/json'},body:Buffer.from('{"error":"Too many redirects"}'),upstreamStatus:res.status};
        current=new URL(res.headers.get('location'),v.url).href; continue;
      }
      const buf=Buffer.from(await res.arrayBuffer());
      if(buf.length>MAX_BYTES)return{status:502,headers:{'content-type':'application/json'},body:Buffer.from('{"error":"Response larger than 2 MB"}'),upstreamStatus:res.status};
      return{status:res.status,headers:{'content-type':res.headers.get('content-type')||'text/plain'},body:buf,upstreamStatus:res.status,ms:Date.now()-t0,finalUrl:v.url.href};
    }catch(e){
      if(!timedOut&&!retried&&deadline-Date.now()>1000){retried=true;clearTimeout(timer);await new Promise(r=>setTimeout(r,300));hop--;continue}
      return{status:timedOut?504:502,headers:{'content-type':'application/json'},body:Buffer.from(JSON.stringify({error:timedOut?'Upstream timed out after '+Math.round(timeoutMs/1000)+' seconds':'Upstream fetch failed: '+e.message})),upstreamStatus:null,ms:Date.now()-t0};
    }finally{clearTimeout(timer)}
  }
}
