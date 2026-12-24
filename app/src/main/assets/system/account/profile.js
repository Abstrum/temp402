// ---- auth, cookies, newsletter ----
const auth=$('#auth');let sfx='';
{const u=store.get('ldU');if(u&&!/^[A-Za-z0-9_]{1,8}\d{4}$/.test(u))store.del('ldU')}
// ---- profile: random polygram avatar + settings ----
const AV={
 mk(){const a=new Uint32Array(3);try{crypto.getRandomValues(a)}catch(e){for(let i=0;i<3;i++)a[i]=(Math.random()*4294967296)>>>0;a[2]=(a[2]^Date.now())>>>0}return[...a].map(x=>x.toString(16).padStart(8,'0')).join('')},
 seed(){let q=store.get('ldAv');if(!/^[0-9a-f]{24}$/.test(q||'')){q=AV.mk();store.set('ldAv',q)}return q},
 svg(q){let x=(parseInt(q.slice(0,8),16)^Math.imul(parseInt(q.slice(8,16),16),2654435761)^parseInt(q.slice(16,24),16))>>>0;
  const r=()=>{x=(x+0x6D2B79F5)>>>0;let t=Math.imul(x^(x>>>15),x|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296};
  const c=['#ff8a00','#ff1f6d','#1098fc','#ffc414','#f5222d','#00b8a9','#7b4dff','#0a5c78'];
  for(let i=c.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[c[i],c[j]]=[c[j],c[i]]}
  const spin=r()*360;let o=`<rect width="100" height="100" fill="${c[0]}"/>`;
  for(let i=1;i<4;i++){const d=spin+i*115+r()*40,m=34+i*11+r()*10,t=d*Math.PI/180;
   o+=`<rect width="100" height="100" fill="${c[i]}" transform="translate(${(Math.cos(t)*m).toFixed(1)} ${(Math.sin(t)*m).toFixed(1)}) rotate(${(r()*90).toFixed(1)} 50 50)"/>`}
  return`<svg viewBox="0 0 100 100" aria-hidden="true">${o}</svg>`}};
const prof=$('#prof'),cons=$('#cons'),delD=$('#del');
function renderAv(){const h=AV.svg(AV.seed());$('#pbav').innerHTML=h;$('#pfav').innerHTML=h}
function syncProf(){const loc=store.get('ldU')||'',cl=cloudOn(),ses=cl&&Acct.S,pn=pubName();
 $('#pfn').textContent=pn||'Guest';$('#pfu').textContent=loc?'Local name: '+loc:'No local name yet';$('#pfnm').textContent=loc?'New name':'Choose name';$('#pbtn').title=pn?'Profile · '+pn:'Profile';
 $('#pfcl').classList.toggle('hidden',!acctOn());
 if(acctOn()){const sh=(id,v)=>$(id).classList.toggle('hidden',!v);
  $('#pfct').textContent=!cl?'Off. Everything stays on this device: your name, avatar and settings. Turn cloud features on if you want your win and loss history saved to your own account on Google Firebase (an external server).':ses?'On. Cloud account: '+Acct.S.name+'. Your avatar and the results of games against real people are saved on Google Firebase. Only you can see them.':'On. Log in or create a cloud account to start saving your record.';
  sh('#pfon',!cl);sh('#pfli',cl&&!ses);sh('#pflo',!!ses);sh('#pfoff',cl);sh('#pfdel',!!ses);sh('#pfpub',!!ses);sh('#pfsec',!!ses)}
 const on=(id,at,v)=>$$('#'+id+' button').forEach(b=>b.classList.toggle('on',b.dataset[at]===v));on('pfpb','pub',store.get('ldPub')==='cloud'?'cloud':'local');on('pfs','snd',SFX.muted?'off':'on');on('pfl','gl',gmLayout());on('pfo','go',store.get('ldGO')==='recent'?'recent':'default');
 const sb=$('#sfxb');if(sb)sb.textContent=SFX.muted?'🔇':'🔊'}
function openProf(){syncProf();if(!prof.open)prof.showModal();loadStats()}
const setUser=()=>{syncProf()};renderAv();setUser();
$('#pbtn').onclick=openProf;
prof.addEventListener('click',e=>{if(e.target===prof){prof.close();return}const b=e.target.closest('button');if(!b)return;
 if(b.id==='pfx')prof.close();
 else if(b.id==='pfre'){store.set('ldAv',AV.mk());renderAv();if(cloudOn())Acct.setAv(store.get('ldAv'));const f=$('#pfav');f.classList.remove('pop');void f.offsetWidth;f.classList.add('pop')}
 else if(b.id==='pfnm'){prof.close();openAuth('local')}
 else if(b.id==='pfon'){prof.close();openCons()}
 else if(b.id==='pfli'){prof.close();openAuth('cloud')}
 else if(b.id==='pflo'){Acct.out();syncProf();toast('Logged out of the cloud account')}
 else if(b.id==='pfoff'){Acct.off();setUser();toast('Back to local only. Your cloud data stays saved until you delete it.');if(inLG())route(true)}
 else if(b.id==='pfdel'){prof.close();openDel()}
 else if(b.dataset.pub){store.set('ldPub',b.dataset.pub);syncProf();toast('Public name: '+(pubName()||'none'))}
 else if(b.dataset.snd){if(SFX.muted!==(b.dataset.snd==='off'))SFX.toggle();if(!SFX.muted)SFX.play('turn');syncProf()}
 else if(b.dataset.gl){store.set('ldGL',b.dataset.gl);syncProf();if(location.hash==='#/games')route(true)}
 else if(b.dataset.go){store.set('ldGO',b.dataset.go);syncProf();if(location.hash==='#/games')route(true)}});
$('#pfx').addEventListener('touchend',e=>{e.preventDefault();prof.close()});
// ---- consent + delete dialogs ----
function openCons(){$('#coc').checked=false;$('#cogo').disabled=true;if(!cons.open)cons.showModal()}
$('#coc').onchange=()=>{$('#cogo').disabled=!$('#coc').checked};
$('#cogo').onclick=()=>{if(!$('#coc').checked)return;store.set('ldCl','1');store.set('ldCons',String(Date.now()));cons.close();setUser();openAuth('cloud')};
const closeCons=()=>{if(cons.open)cons.close()};$('#cox').addEventListener('click',closeCons);$('#cox').addEventListener('touchend',e=>{e.preventDefault();closeCons()});cons.addEventListener('click',e=>{if(e.target===cons)closeCons()});
function openDel(){if(!Acct.S){toast('Log in to the cloud account first');return}$('#dlp').value='';$('#dle').textContent='';if(!delD.open)delD.showModal()}
const closeDel=()=>{if(delD.open)delD.close()};$('#dlx').addEventListener('click',closeDel);$('#dlx').addEventListener('touchend',e=>{e.preventDefault();closeDel()});delD.addEventListener('click',e=>{if(e.target===delD)closeDel()});
$('#delf').onsubmit=async e=>{e.preventDefault();const pw=$('#dlp').value,er=$('#dle'),btn=$('#dlgo');if(!pw){er.textContent='Enter your password to confirm.';return}
 btn.classList.add('busy');er.textContent='Deleting…';const r=await Acct.wipe(pw);btn.classList.remove('busy');
 if(r.err){er.textContent=r.err;return}
 $('#dlp').value='';closeDel();setUser();toast('Cloud data deleted. You are back to local only.');if(inLG())route(true)};
// ---- login dialogs (local name picker and cloud account) ----
const RESV=['admin','administrator','moderator','mod','system','currum','schlerium','support','staff','root','bot'];
let amode='in',akind='local';
const nameVal=()=>$('#an').value.replace(/[^A-Za-z0-9_]/g,'').slice(0,akind==='cloud'?12:8);
const closeAuth=()=>{if(auth.open)auth.close()};
function setAmode(m){amode=m;const up=m==='up';$$('#amode button').forEach(b=>b.classList.toggle('on',b.dataset.m===m));$('#at').textContent=up?'Create cloud account':'Log in to cloud';$('#as').textContent=up?'Create account':'Log in';$('#ap2').classList.toggle('hidden',!up);$('#ap').autocomplete=up?'new-password':'current-password';
 $('#ahint').textContent=up?'Pick a cloud username (3 to 12 letters, numbers or _). There is no password reset yet, so remember your password.':'Log in to save your win and loss history.';$('#aerr').textContent=''}
function openAuth(kind){
 if(kind!=='cloud'&&acctOn()&&cloudOn()&&!Acct.S&&!store.get('ldU'))kind='cloud';
 akind=kind==='cloud'&&acctOn()?'cloud':'local';
 if(akind==='cloud'){$('#amode').classList.remove('hidden');$('#apw').classList.remove('hidden');$('#apv').classList.add('hidden');$('#an').maxLength=12;$('#an').value='';$('#ap').value='';$('#ap2').value='';$('#as').classList.remove('busy');setAmode(store.get('ldHas')?'in':'up')}
 else{sfx=String(1000+rnd(9000));$('#amode').classList.add('hidden');$('#apw').classList.add('hidden');$('#ap2').classList.add('hidden');$('#apv').classList.remove('hidden');$('#ahint').textContent='Up to 8 letters or numbers. We add 4 random digits so your name stays unique (12 characters max). This name stays on your device.';$('#an').maxLength=8;$('#at').textContent='Pick your name';$('#as').textContent='Save name';$('#an').value='';$('#apv').innerHTML='Your name: <b>…'+sfx+'</b>';$('#aerr').textContent=''}
 if(!auth.open)auth.showModal();setTimeout(()=>$('#an').focus(),60)}
$('#ax').addEventListener('click',closeAuth);$('#ax').addEventListener('touchend',e=>{e.preventDefault();closeAuth()});
auth.addEventListener('click',e=>{if(e.target===auth)closeAuth()});
$('#amode').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setAmode(b.dataset.m)});
$('#aeye').onclick=()=>{const t=$('#ap').type==='password'?'text':'password';$('#ap').type=t;$('#ap2').type=t;$('#aeye').setAttribute('aria-pressed',t==='text')};
$('#an').oninput=()=>{const v=nameVal();$('#an').value=v;if(akind==='local')$('#apv').innerHTML='Your name: <b>'+esc(v||'…')+sfx+'</b>'};
$('#af').onsubmit=async e=>{e.preventDefault();const v=nameVal();
 if(akind==='local'){if(!v)return;store.set('ldU',v+sfx);closeAuth();setUser();toast('Welcome, '+v+sfx);if(inLG())route(true);return}
 if(!cloudOn()){closeAuth();return}
 const pw=$('#ap').value,up=amode==='up',er=$('#aerr'),btn=$('#as');er.textContent='';
 if(!/^[A-Za-z0-9_]{3,12}$/.test(v)){er.textContent='Username: 3 to 12 letters, numbers or _.';return}
 if(up&&RESV.includes(v.toLowerCase())){er.textContent='That username is reserved. Pick another.';return}
 if(pw.length<6||pw.length>64){er.textContent='Password must be 6 to 64 characters.';return}
 if(up&&pw!==$('#ap2').value){er.textContent='The two passwords do not match.';return}
 btn.classList.add('busy');
 const r=await Acct.auth(up?'signUp':'signInWithPassword',v,pw);
 if(r.err){btn.classList.remove('busy');er.textContent=r.err;return}
 store.set('ldHas','1');await Acct.sync();btn.classList.remove('busy');$('#ap').value='';$('#ap2').value='';closeAuth();setUser();toast(up?'Cloud account created: '+Acct.S.name:'Cloud login: '+Acct.S.name);if(inLG())route(true)};
// ---- profile: win/loss record ----
async function loadStats(){const box=$('#pfst');
 if(!cloudOn()||!Acct.S)return;
 box.innerHTML='<p class="mut">Loading…</p>';
 const[d,rc]=await Promise.all([Acct.get(),Acct.recent()]);if(!Acct.S||!cloudOn())return;
 if(!d||d.missing){box.innerHTML='<p class="mut">'+(d?'No games yet. Play against other people and your record shows up here.':'Could not load your record. Check your connection.')+'</p>';return}
 const pc=(w,l)=>w+l?Math.round(w*100/(w+l))+'%':'–';let tw=0,tl=0,h='<div class="stg"><div class="h"><span>Game</span><span>W</span><span>L</span><span>Win</span></div>';
 for(const[k,nm]of GL.filter(g=>g[0]==='carrom')){const[w,l]=d.st[k];tw+=w;tl+=l;h+='<div><span>'+esc(nm)+'</span><span>'+w+'</span><span>'+l+'</span><span>'+pc(w,l)+'</span></div>'}
 h+='<div class="tot"><span>Total</span><span>'+tw+'</span><span>'+tl+'</span><span>'+pc(tw,tl)+'</span></div></div>';
 if(rc)rc.splice(0,rc.length,...rc.filter(x=>x.g==='carrom'));if(rc&&rc.length)h+='<p class="stl">Recent games</p><ul class="strc">'+rc.map(x=>{const nm=(GL.find(g=>g[0]===x.g)||[0,'?'])[1],dt=x.t?new Date(x.t).toLocaleDateString(undefined,{day:'numeric',month:'short'}):'';return'<li><span>'+esc(nm)+'</span><b class="'+(x.r==='w'?'w':'l')+'">'+(x.r==='w'?'Win':'Loss')+'</b><span class="mut">'+esc(dt)+'</span></li>'}).join('')+'</ul>';
 else if(tw+tl===0)h+='<p class="mut" style="margin-top:10px;font-size:13px">Play against other people and your record shows up here.</p>';
 box.innerHTML=h}
if(acctOn()){Acct.onStat=()=>{if(prof.open)loadStats()};addEventListener('online',()=>Acct.flush());if(cloudOn())Acct.sync();else if(Acct.S)Acct.off()}
if(!store.get('ldCk'))$('#cookie').classList.remove('hidden');
$$('[data-ck]').forEach(b=>b.onclick=()=>{store.set('ldCk',b.dataset.ck);$('#cookie').classList.add('hidden');toast(b.dataset.ck==='1'?'Preferences saved':'Declined. Nothing tracked anyway')});

{const pf=$('#prof');const tab=t=>{$('#pfme').classList.toggle('hidden',t!=='me');$('#pfinfo').classList.toggle('hidden',t!=='info');$$('#pft button').forEach(b=>b.classList.toggle('on',b.dataset.pt===t));pf.scrollTop=0};
$('#pft').onclick=e=>{const b=e.target.closest('[data-pt]');if(b)tab(b.dataset.pt)};
$('#pfinfo').addEventListener('click',e=>{if(e.target.closest('a'))setTimeout(()=>pf.close(),0)});
pf.addEventListener('close',()=>tab('me'));$('#pfbld').textContent=(navigator.userAgent.match(/currum\/([\d.]+)/)||[])[1]||'dev'}
$$('a[data-s]').forEach(a=>a.addEventListener('click',()=>setTimeout(()=>$('#cf')?.scrollIntoView({behavior:'smooth'}),400)));
