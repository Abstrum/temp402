// ---- views ----
// Firebase web config: paste apiKey and projectId from the Firebase console (see FIREBASE-SETUP.md). Leave empty to keep the old local-name login.
const FB={key:'AIzaSyDt-e7G6V-yJEhv6zHguDXlcb3quy6ZUDA',pid:'schlerium-01'};
const acctOn=()=>!!(FB.key&&FB.pid);
const cloudOn=()=>acctOn()&&store.get('ldCl')==='1';
// ---- accounts + win/loss history (Firebase REST: Auth + Firestore, no SDK) ----
const GL=[['dice','Dice'],['pipopipette','La Pipopipette'],['snake','Snake & Ladder'],['buckshot','Buckshot Roulette'],['carrom','Carrom'],['wordduel','Wordle']];
const GKN={'La Pipopipette':'pipopipette','Snake & Ladder':'snake','Buckshot Roulette':'buckshot','Carrom':'carrom','Karrom':'carrom','Word Duel':'wordduel','Word Chase':'wordduel'};
const gkey=K=>GKN[K&&K.name]||'';
const mkid=()=>{const a=new Uint8Array(12);try{crypto.getRandomValues(a)}catch(e){for(let i=0;i<12;i++)a[i]=Math.random()*256}return Array.from(a,b=>'abcdefghijklmnopqrstuvwxyz0123456789'[b%36]).join('')};
const Acct={
 S:null,fl:0,avT:0,
 DB(){return'https://firestore.googleapis.com/v1/projects/'+FB.pid+'/databases/(default)/documents'},
 DN(){return'projects/'+FB.pid+'/databases/(default)/documents'},
 async fx(url,o){const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),12000);try{const r=await fetch(url,{...(o||{}),signal:ac.signal});let j={};try{j=await r.json()}catch(e){}return{ok:r.ok,s:r.status,j}}catch(e){return{ok:false,s:0,j:{}}}finally{clearTimeout(tm)}},
 json(url,body,t){return Acct.fx(url,{method:'POST',headers:Object.assign({'Content-Type':'application/json'},t?{Authorization:'Bearer '+t}:{}),body:JSON.stringify(body)})},
 err(r){const m=String(r.j&&r.j.error&&r.j.error.message||'');if(!r.s)return'No connection. Check your internet and try again.';
  if(/EMAIL_EXISTS/.test(m))return'That username is taken. Try another one.';
  if(/INVALID_LOGIN_CREDENTIALS|EMAIL_NOT_FOUND|INVALID_PASSWORD/.test(m))return'Wrong username or password.';
  if(/TOO_MANY_ATTEMPTS/.test(m))return'Too many tries. Wait a few minutes and try again.';
  if(/WEAK_PASSWORD/.test(m))return'That password is too weak. Use 6 or more characters.';
  if(/OPERATION_NOT_ALLOWED|ADMIN_ONLY/.test(m))return'Accounts are not switched on yet (Email/Password sign-in is off in Firebase).';
  if(/API.?KEY/i.test(m))return'Setup problem: the Firebase API key was rejected.';
  try{console.warn('auth error',m)}catch(e){}return'Something went wrong. Try again.'},
 keep(){const s=Acct.S;if(s){store.set('ldS',JSON.stringify({u:s.uid,n:s.name,r:s.rt}))}else store.del('ldS')},
 boot(){try{const j=JSON.parse(store.get('ldS')||'null');if(j&&/^[A-Za-z0-9_]{3,12}$/.test(j.n||'')&&typeof j.u==='string'&&typeof j.r==='string'){Acct.S={uid:j.u,name:j.n,rt:j.r,idt:'',exp:0};return}}catch(e){}Acct.S=null;store.del('ldS')},
 async auth(kind,name,pw){const r=await Acct.json('https://identitytoolkit.googleapis.com/v1/accounts:'+kind+'?key='+encodeURIComponent(FB.key),{email:name.toLowerCase()+'@users.schlerium.app',password:pw,returnSecureToken:true});
  if(!r.ok||!r.j.idToken)return{err:Acct.err(r)};
  Acct.S={uid:r.j.localId,name,rt:r.j.refreshToken,idt:r.j.idToken,exp:Date.now()+(+r.j.expiresIn||3600)*1000};Acct.keep();return{ok:1}},
 out(expired){Acct.S=null;Acct.keep();setUser();if(expired)toast('Cloud session expired. Please log in again.');if(inLG())route(true)},
 off(){Acct.S=null;Acct.keep();Acct.qset([]);store.del('ldCl')},
 async tok(){const s=Acct.S;if(!s)return'';if(s.idt&&Date.now()<s.exp-60000)return s.idt;
  const r=await Acct.fx('https://securetoken.googleapis.com/v1/token?key='+encodeURIComponent(FB.key),{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'grant_type=refresh_token&refresh_token='+encodeURIComponent(s.rt)});
  if(r.ok&&r.j.id_token){s.idt=r.j.id_token;s.rt=r.j.refresh_token||s.rt;s.exp=Date.now()+(+r.j.expires_in||3600)*1000;Acct.keep();return s.idt}
  if(r.s===400&&/TOKEN_EXPIRED|USER_DISABLED|USER_NOT_FOUND|INVALID_REFRESH_TOKEN|CREDENTIAL_TOO_OLD/.test(String(r.j.error&&r.j.error.message||'')))Acct.out(1);
  return''},
 num(f,k){const v=f&&f[k];return v&&v.integerValue!=null?+v.integerValue||0:0},
 parse(d){const f=d&&d.fields||{},st={};for(const[k]of GL)st[k]=[Acct.num(f,k+'W'),Acct.num(f,k+'L')];return{name:f.name&&f.name.stringValue||'',av:f.av&&f.av.stringValue||'',st}},
 async get(){const t=await Acct.tok();if(!t||!Acct.S)return null;const r=await Acct.fx(Acct.DB()+'/users/'+Acct.S.uid,{headers:{Authorization:'Bearer '+t}});if(r.ok)return Acct.parse(r.j);if(r.s===404)return{missing:1};return null},
 async recent(){const t=await Acct.tok();if(!t||!Acct.S)return null;const r=await Acct.json(Acct.DB()+'/users/'+Acct.S.uid+':runQuery',{structuredQuery:{from:[{collectionId:'matches'}],orderBy:[{field:{fieldPath:'t'},direction:'DESCENDING'}],limit:12}},t);
  if(!r.ok||!Array.isArray(r.j))return null;return r.j.filter(x=>x.document).map(x=>{const f=x.document.fields||{};return{g:f.g&&f.g.stringValue,r:f.r&&f.r.stringValue,t:f.t&&f.t.timestampValue}})},
 async commit(w){const t=await Acct.tok();if(!t)return{ok:false,s:0,j:{}};return Acct.json(Acct.DB()+':commit',{writes:w},t)},
 ts(f){return{fieldPath:f,setToServerValue:'REQUEST_TIME'}},
 async sync(){const s=Acct.S;if(!s||!cloudOn())return;const d=await Acct.get();if(!d)return;
  if(d.missing){await Acct.commit([{update:{name:Acct.DN()+'/users/'+s.uid,fields:{name:{stringValue:s.name},av:{stringValue:AV.seed()}}},updateMask:{fieldPaths:['name','av']},updateTransforms:[Acct.ts('created'),Acct.ts('upd')],currentDocument:{exists:false}}]);Acct.flush();return}
  if(d.name&&d.name!==s.name&&d.name.toLowerCase()===s.name.toLowerCase()){s.name=d.name;Acct.keep();setUser()}
  if(/^[0-9a-f]{24}$/.test(d.av)){if(d.av!==store.get('ldAv')){store.set('ldAv',d.av);renderAv()}}else Acct.setAv(AV.seed(),1);
  Acct.flush()},
 setAv(seed,now){const s=Acct.S;if(!s||!cloudOn())return;clearTimeout(Acct.avT);Acct.avT=setTimeout(()=>{Acct.commit([{update:{name:Acct.DN()+'/users/'+s.uid,fields:{av:{stringValue:seed}}},updateMask:{fieldPaths:['av']},updateTransforms:[Acct.ts('upd')]}])},now?0:1200)},
 qget(){try{const a=JSON.parse(store.get('ldQ')||'[]');return Array.isArray(a)?a:[]}catch(e){return[]}},
 qset(a){store.set('ldQ',JSON.stringify(a.slice(-40)))},
 q(e){if(!cloudOn()||!Acct.S)return;const a=Acct.qget();a.push({id:mkid(),u:Acct.S.uid,g:e.g,r:e.r,n:e.n,k:0});Acct.qset(a);Acct.flush()},

 async wipe(pw){const s=Acct.S;if(!s)return{err:'Log in to the cloud first.'};if(Acct.fl)return{err:'Busy saving a result. Try again in a moment.'};Acct.fl=1;
  try{const r=await Acct.json('https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key='+encodeURIComponent(FB.key),{email:s.name.toLowerCase()+'@users.schlerium.app',password:pw,returnSecureToken:true});
   if(!r.ok||!r.j.idToken||r.j.localId!==s.uid)return{err:Acct.err(r)};
   s.idt=r.j.idToken;s.rt=r.j.refreshToken||s.rt;s.exp=Date.now()+(+r.j.expiresIn||3600)*1000;
   for(let i=0;i<30;i++){const q=await Acct.json(Acct.DB()+'/users/'+s.uid+':runQuery',{structuredQuery:{from:[{collectionId:'matches'}],limit:400}},s.idt);
    if(!q.ok||!Array.isArray(q.j))return{err:'Could not reach the server. Try again.'};
    const names=q.j.filter(x=>x.document).map(x=>x.document.name);if(!names.length)break;
    const c=await Acct.json(Acct.DB()+':commit',{writes:names.map(n=>({delete:n}))},s.idt);if(!c.ok)return{err:'Could not delete your match history ('+(c.s||'offline')+'). Nothing else was removed.'}}
   const d=await Acct.json(Acct.DB()+':commit',{writes:[{delete:Acct.DN()+'/users/'+s.uid}]},s.idt);if(!d.ok)return{err:'Could not delete your profile ('+(d.s||'offline')+').'};
   const a=await Acct.json('https://identitytoolkit.googleapis.com/v1/accounts:delete?key='+encodeURIComponent(FB.key),{idToken:s.idt});
   if(!a.ok)return{err:'Your records were deleted but removing the login failed. Press delete again to finish.'};
   Acct.qset(Acct.qget().filter(x=>x&&x.u!==s.uid));Acct.off();return{ok:1}}
  finally{Acct.fl=0}},
 async flush(){if(Acct.fl||!Acct.S||!cloudOn())return;Acct.fl=1;
  try{for(let guard=0;guard<45;guard++){const a=Acct.qget(),e=a.find(x=>x&&x.u===Acct.S.uid);if(!e)break;
   const drop=()=>Acct.qset(Acct.qget().filter(x=>!x||x.id!==e.id));
   if(!GL.some(g=>g[0]===e.g)||(e.r!=='w'&&e.r!=='l')||!/^[a-z0-9]{12}$/.test(e.id||'')){drop();continue}
   const base=Acct.DN()+'/users/'+Acct.S.uid,n=Math.max(2,Math.min(4,+e.n||2));
   const r=await Acct.commit([{update:{name:base,fields:{}},updateMask:{fieldPaths:[]},updateTransforms:[{fieldPath:e.g+(e.r==='w'?'W':'L'),increment:{integerValue:'1'}},Acct.ts('upd')]},
    {update:{name:base+'/matches/'+e.id,fields:{g:{stringValue:e.g},r:{stringValue:e.r},n:{integerValue:String(n)}}},updateTransforms:[Acct.ts('t')],currentDocument:{exists:false}}]);
   if(r.ok||r.s===409){drop();if(r.ok&&Acct.onStat)Acct.onStat();continue}
   if(r.s===401&&Acct.S)Acct.S.idt='';
   if(r.s===403){e.k=(e.k||0)+1;if(e.k>=3)drop();else Acct.qset(Acct.qget().map(x=>x&&x.id===e.id?e:x))}
   else if(r.s>=400&&r.s<500&&r.s!==401&&r.s!==429)drop();
   break}}finally{Acct.fl=0}}
};
const Rec={add(g,won,S){try{if(!cloudOn()||!Acct.S||!g||!S||!Array.isArray(S.seats)||S.seats.length<2||S.seats.some(s=>s&&s.b))return;Acct.q({g,r:won?'w':'l',n:Math.min(4,S.seats.length)})}catch(e){}}};

// public name: the local name by default; the cloud username only if the player picks it
const pubName=()=>{const l=store.get('ldU')||'',c=cloudOn()&&Acct.S?Acct.S.name:'';return store.get('ldPub')==='cloud'?(c||l):(l||c)};
if(cloudOn())Acct.boot();
