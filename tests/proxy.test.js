import test from 'node:test'; import assert from 'node:assert/strict';
import {validateTarget,isPrivateIp,proxyFetch} from '../src/proxy-core.js';
const pub=async()=>[{address:'93.184.216.34'}];
test('private ip detection',()=>{for(const ip of['127.0.0.1','10.0.0.1','192.168.1.1','172.16.0.1','169.254.169.254','::1','fe80::1'])assert.ok(isPrivateIp(ip),ip);assert.ok(!isPrivateIp('8.8.8.8'))});
test('validate blocks http/local/private/creds',async()=>{
 assert.equal((await validateTarget('http://example.com',pub)).ok,false);
 assert.equal((await validateTarget('https://localhost/x',pub)).ok,false);
 assert.equal((await validateTarget('https://127.0.0.1/x',pub)).ok,false);
 assert.equal((await validateTarget('https://user:pass@example.com',pub)).ok,false);
 assert.equal((await validateTarget('https://example.com',async()=>[{address:'10.0.0.5'}])).ok,false);
 assert.equal((await validateTarget('https://example.com',pub)).ok,true);});
test('proxy passthrough + redirect revalidate',async()=>{
 const fake=async()=>new Response('{"ok":true}',{status:200,headers:{'content-type':'application/json'}});
 const r=await proxyFetch('https://example.com/a',{fetchImpl:fake,lookup:pub});
 assert.equal(r.status,200);assert.equal(r.body.toString(),'{"ok":true}');
 const redir=async()=>new Response(null,{status:302,headers:{location:'https://127.0.0.1/secret'}});
 const r2=await proxyFetch('https://example.com/a',{fetchImpl:redir,lookup:pub});
 assert.equal(r2.status,400);});
test('transient network error retried once, instant AbortError is not timeout',async()=>{
 let n=0;const flaky=async()=>{n++;if(n===1){const e=new Error('socket reset');e.name='AbortError';throw e}return new Response('{"ok":true}',{status:200,headers:{'content-type':'application/json'}})};
 const r=await proxyFetch('https://example.com/a',{fetchImpl:flaky,lookup:pub});
 assert.equal(r.status,200);assert.equal(n,2);});
test('real deadline expiry is 504',async()=>{
 const hang=(u,o)=>new Promise((_,rej)=>o.signal.addEventListener('abort',()=>{const e=new Error('aborted');e.name='AbortError';rej(e)}));
 const r=await proxyFetch('https://example.com/a',{fetchImpl:hang,lookup:pub,timeoutMs:300});
 assert.equal(r.status,504);assert.ok(r.ms>=250&&r.ms<3000,r.ms);});
