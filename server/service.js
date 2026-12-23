const allowed = new Set(['https://slavtim998.github.io','https://orbit-school-3d14da.stunningcarousel256.chatgpt.site']);
const randomSalt = () => [...crypto.getRandomValues(new Uint8Array(16))].map(n=>n.toString(16).padStart(2,'0')).join('');
async function digest(text){
 const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text));
 return [...new Uint8Array(bytes)].map(n=>n.toString(16).padStart(2,'0')).join('');
}
async function limited(db,group,limit) {
 const now=Math.floor(Date.now()/1000), expires=now-now%600+600;
 const bucket=await digest(group+':'+expires);
 const counter=await db.prepare('INSERT INTO throttle (bucket,expires,hits) VALUES (?, ?, 1) ON CONFLICT(bucket) DO UPDATE SET hits=hits+1 RETURNING hits').bind(bucket,expires).first();
 if(Math.random()<0.02)await db.prepare('DELETE FROM throttle WHERE expires <= ?').bind(now).run();
 return counter.hits>limit
}
async function journal(request,db,op){
 const origin=request.headers.get('Origin');
 const headers={'Cache-Control':'no-store','Vary':'Origin','Content-Type':'application/json; charset=utf-8','X-Content-Type-Options':'nosniff'};
 const reply=(obj,status=200)=>new Response(JSON.stringify(obj),{status,headers});
 if(origin&&!allowed.has(origin))return reply({},403);
 if(origin)headers['Access-Control-Allow-Origin']=origin;
 if(request.method==='OPTIONS')return new Response(null,{status:204,headers:{...headers,'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type','Access-Control-Max-Age':'600'}});
 if(request.method!=='POST'||!['ready','salt','register','login','save'].includes(op))return reply({},404);
 if(!request.headers.get('Content-Type')?.startsWith('application/json'))return reply({},415);
 try{
  if(op==='ready'){
   await db.prepare('SELECT revision FROM journals LIMIT 1').first();
   return reply({ready:true});
  }
  const maxBytes=op==='save'||op==='register'?1401000:1024;
  if(Number(request.headers.get('Content-Length'))>maxBytes)return reply({},413);
  let body;
  try{
   const raw=await request.text();
   if(raw.length>maxBytes)return reply({},413);
   body=JSON.parse(raw)
  }catch{return reply({},400)}
  const {account,proof,salt,payload,revision}=body||{};
  const matches=(value,regex)=>typeof value==='string'&&regex.test(value);
  if(!matches(account,/^[a-f0-9]{64}$/))return reply({},400);
  const ip=request.headers.get('CF-Connecting-IP');
  if(ip&&await limited(db,'ip:'+op+':'+ip,op==='register'?30:op==='save'?900:300))return reply({},429);
  if(op==='salt'){
   const row=await db.prepare('SELECT salt FROM journals WHERE account=?').bind(account).first();
   return reply({salt:row?.salt||randomSalt()});
  }
  if(!matches(proof,/^[a-f0-9]{64}$/))return reply({},400);
  const check=await digest('orbit-v1:'+account+':'+proof);
  if(op==='login'){
   if(await limited(db,'login:'+account,30))return reply({},429);
   const row=await db.prepare('SELECT payload,revision FROM journals WHERE account=? AND verifier=?').bind(account,check).first();
   return row?reply(row):reply({},401);
  }
  if(typeof payload!=='string'||payload.length>1400000||payload.length<40||!/^[a-zA-Z0-9+/]+=*$/.test(payload))return reply({},400);
  if(op==='register'){
   if(!matches(salt,/^[a-f0-9]{32}$/))return reply({},400);
   const result=await db.prepare('INSERT INTO journals(account,salt,verifier,payload) VALUES(?,?,?,?) ON CONFLICT(account) DO NOTHING RETURNING revision').bind(account,salt,check,payload).first();
   return result?reply(result,201):reply({},409)
  }
  if(!Number.isSafeInteger(revision)||revision<1)return reply({},400);
  const result=await db.prepare('UPDATE journals SET payload=?,revision=revision+1 WHERE account=? AND verifier=? AND revision=? RETURNING revision').bind(payload,account,check,revision).first();
  return result?reply(result):reply({},409);
 }catch{return reply({},503)}
}
export default {
 async fetch(request,env){
  const path=new URL(request.url).pathname;
  if(path.startsWith('/api/'))return journal(request,env.DB,path.slice(5));
  const resource=files[path==='/'?'/index.html':path];
  if(!resource||!['GET','HEAD'].includes(request.method))return new Response('Not found',{status:404});
  return new Response(request.method==='HEAD'?null:resource.body,{headers:{'Content-Type':resource.mime+'; charset=utf-8','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"}})
 }
};
