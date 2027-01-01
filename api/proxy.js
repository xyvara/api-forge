import {proxyFetch} from '../src/proxy-core.js';
export default async function handler(req,res){
  res.setHeader('Access-Control-Allow-Origin','*');
  res.setHeader('Access-Control-Allow-Methods','GET,OPTIONS');
  res.setHeader('Access-Control-Expose-Headers','x-upstream-status,x-proxy-ms,x-final-url');
  if(req.method==='OPTIONS')return res.status(204).end();
  if(req.method!=='GET')return res.status(405).json({error:'GET only'});
  const url=req.query?.url||new URL(req.url,'https://x').searchParams.get('url');
  if(!url)return res.status(400).json({error:'Missing ?url='});
  const r=await proxyFetch(url);
  res.setHeader('content-type',r.headers['content-type']);
  if(r.upstreamStatus)res.setHeader('x-upstream-status',String(r.upstreamStatus));
  if(r.ms!=null)res.setHeader('x-proxy-ms',String(r.ms));
  if(r.finalUrl)res.setHeader('x-final-url',r.finalUrl);
  res.setHeader('cache-control','no-store');
  return res.status(r.status).send(r.body);
}
