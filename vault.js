'use strict';
const vault=(()=>{
 const api=location.hostname==='slavtim998.github.io'?'https://orbit-school-3d14da.stunningcarousel256.chatgpt.site':'';
 const enc=new TextEncoder(),hex=buf=>Array.from(new Uint8Array(buf),n=>n.toString(16).padStart(2,'0')).join('');
 const hash=async text=>hex(await crypto.subtle.digest('SHA-256',enc.encode(text)));
 const random=n=>crypto.getRandomValues(new Uint8Array(n));
 async function post(path,body={}){
  const res=await fetch(api+'/api/'+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(22000)});
  if(!res.ok)throw Object.assign(new Error('Request failed'),{status:res.status});
  return res.json()
 }
 async function keys(email,password,signUp){
  const account=await hash('orbit:user:v1:'+email.trim().toLowerCase());
  const salt=signUp?hex(random(16)):(await post('salt',{account})).salt;
  if(!/^[a-f0-9]{32}$/.test(salt))throw Error('Invalid salt');
  const input=await crypto.subtle.importKey('raw',enc.encode(password),'PBKDF2',false,['deriveBits']);
  const secret=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:enc.encode('Orbit:v1:'+account+':'+salt),iterations:600000},input,512);
  const proof=hex(secret.slice(0,32));
  const key=await crypto.subtle.importKey('raw',secret.slice(32),'AES-GCM',false,['encrypt','decrypt']);
  return {account,proof,key,salt}
 }
 async function seal(user,data){
  const iv=random(12);
  const bytes=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:enc.encode(user.account)},user.key,enc.encode(JSON.stringify(data))));
  let raw=String.fromCharCode(...iv);
  for(let i=0;i<bytes.length;i+=16384)raw+=String.fromCharCode(...bytes.subarray(i,i+16384));
  const payload=btoa(raw);
  if(payload.length>1400000)throw Object.assign(Error('Too large'),{status:413});
  return payload
 }
 async function open(user,payload){
  const bytes=Uint8Array.from(atob(payload),c=>c.charCodeAt(0));
  const result=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(0,12),additionalData:enc.encode(user.account)},user.key,bytes.slice(12));
  return JSON.parse(new TextDecoder().decode(result))
 }
 async function enter(email,password,initial){
  const user=await keys(email,password,!!initial);
  const {account,proof,salt}=user;
  const answer=initial?await post('register',{account,proof,salt,payload:await seal(user,initial)}):await post('login',{account,proof});
  const data=initial||await open(user,answer.payload);
  if(!Number.isSafeInteger(answer.revision))throw Error('Invalid response');
  return {user:{...user,email,revision:answer.revision},data}
 }
 async function write(user,data){
  const {account,proof,revision}=user;
  const saved=await post('save',{account,proof,revision,payload:await seal(user,data)});
  if(saved.revision!==revision+1)throw Error('Invalid save');
  user.revision=saved.revision
 }
 return {enter,write,ready:async()=>!!(await post('ready')).ready}
})();
