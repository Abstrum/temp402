function mpInit(k){const K=KS[k],me=pubName();MP.k=k;MP.K=K;
 if(!me){sh('#mneed',true);$('#mname').onclick=openAuth;$('#mnet').textContent='name needed';return}
 sh('#mlobby',true);MP.L={rm:new Map(),me};MP.R=null;MP.sig='';const LB=mpTop(k,'lobby');
 Bus.sub(LB,m=>{if(!MP.L)return;if(m.k==='rm'&&m.id&&m.u!==uid){MP.L.rm.set(m.id,{...m,seen:Date.now()});mpList()}else if(m.k==='rx'){MP.L.rm.delete(m.id);mpList()}else if(m.k==='q'&&MP.R&&MP.R.host)mpAdvert()});
 MP.up=mode=>{const e=$('#mnet');if(e)e.textContent=mode==='mqtt'?'live · public lobby':mode==='local'?'offline · tabs on this device only':'connecting…';if(mode){Bus.pub(LB,{k:'q'});if(MP.R&&MP.R.host)mpPub()}};Bus.ups.add(MP.up);MP.up(Bus.mode);
 MP.tm.push(setInterval(mpList,2000));
 $('#mnew').onclick=mpCreate;const md=()=>$$('#mmode .chip').forEach(b=>b.classList.toggle('on',b.dataset.md===(store.get('crMode')||'0')));$('#mmode').onclick=e=>{const b=e.target.closest('[data-md]');if(b){store.set('crMode',b.dataset.md);md()}};md();$('#mleave').onclick=()=>mpLeave();
 $('#mdice').onclick=$('#mctl').onclick=e=>{const b=e.target.closest('button,#sdie.act');if(!b||b.disabled)return;if(b.id==='sdie')mpAct({t:'roll'});else if(b.id==='mbot')mpAct({t:'bot'});else if(b.id==='mgo')mpAct({t:'start'});else if(b.id==='mag')mpAct({t:'again'});else if(b.id==='mroll')mpAct({t:'roll'});else if(b.id==='mxf')mpAct({t:'xfer'});else if(b.dataset.n)mpAct({t:'opt',n:+b.dataset.n})};
 const say=v=>{const t=Date.now();if(!v||!MP.R||t-(MP.lc||0)<400)return false;MP.lc=t;mpChat(MP.L.me,v);Bus.pub(mpTop(MP.k,'r/'+MP.R.id),{k:'c',n:MP.L.me,t:v});return true};
 $('#mchf').onsubmit=e=>{e.preventDefault();const i=$('#mchi');if(say(i.value.trim().slice(0,120)))i.value=''};
 const qc=$('#mqc');const isC=gkey(K)==='carrom';qc.classList.toggle('hidden',!isC);$('#mtmp').classList.toggle('hidden',isC);qc.onclick=e=>{const b=e.target.closest('button');if(b)say(b.textContent)};
 $('#mboard').onclick=e=>{const l=e.target.closest('.pph');if(l)mpAct({t:'line',ln:l.dataset.t,r:+l.dataset.r,c:+l.dataset.c})}}
function mpList(){if(!MP.L||!$('#mrooms'))return;const now=Date.now(),a=[...MP.L.rm.values()].filter(r=>now-r.seen<10000);
 const can=r=>Array.isArray(r.back)&&r.back.includes(uid);const sig=a.map(r=>r.id+r.n+r.st+can(r)).join(',');if(sig===MP.sig&&$('#mrooms').innerHTML)return;MP.sig=sig;
 $('#mrooms').innerHTML=a.length?a.map(r=>`<div class="lrow${r.st!=='lobby'||r.n>=r.max?' open':''}"><span><b class="un" style="--uh:${uhue(r.hn)}">${esc(r.hn)}</b> · ${esc(r.nm)} · ${+r.n}/${+r.max}${r.st==='lobby'?'':' · in play'}</span>${r.st==='lobby'&&r.n<r.max?`<button class="btn sm pri" data-j="${esc(r.id)}">Join</button>`:can(r)?`<button class="btn sm pri" data-j="${esc(r.id)}">Rejoin</button>`:''}</div>`).join(''):'<p class="mut">No open rooms yet. Create one and add a bot, or wait for someone to join.</p>';
 $$('#mrooms [data-j]').forEach(b=>b.onclick=()=>mpJoin(b.dataset.j))}
function mpAdvert(){const R=MP.R;if(!R||!R.host||!MP.L)return;const S=R.S;Bus.pub(mpTop(MP.k,'lobby'),{k:'rm',id:R.id,nm:S.nm,hn:MP.L.me,n:S.seats.length,max:MP.K.max,st:((S.st==='over'&&MP.K.optsOver)||MP.K.late)?'lobby':S.st,back:S.seats.filter(s=>s.gone).map(s=>s.u)});R.ad=Date.now()}
function mpEnter(){sh('#mlobby',false);sh('#mroom',true);const R=MP.R;
 MP.rt.push(setInterval(()=>{const R=MP.R;if(!R)return;if(R.host)mpTick();else if(R.in){const nw=Date.now();if(MP.K.cont&&nw-(R.ping||0)>3000){R.ping=nw;Bus.pub(mpTop(MP.k,'r/'+R.id),{k:'a',t:'hb'})}if(R.lt&&nw-R.lt>3000)R.rx=nw;R.lt=nw;if(MP.K.cont&&R.S&&Bus.mode){const old=R.hu,r=mpHeirs(R.S,old).findIndex(x=>x.u===uid);
    if(r>=0&&nw-R.rx>12000+r*6000){const S=JSON.parse(JSON.stringify(R.S));S.ep=(S.ep||0)+1;mpDrop(S,old);mpPromote(S);return}}
   if(nw-R.rx>300000)mpLeave('Host disconnected')};
  const e=$('#mtm');if(e&&R.S&&R.S.st==='play'&&R.S.ph!=='anim')e.textContent='· '+Math.ceil(Math.max(0,R.dl-Date.now())/1e3)+'s'},300))}
function mpCreate(){if(MP.R)return;const me=MP.L.me,id=rid(5),S={nm:me+"'s room",st:'lobby',seats:[{u:uid,n:me,b:0,av:AV.seed(),qz:qzMine()}],lim:30000,turn:0,lg:''};if(MP.K.init)MP.K.init(S);
 MP.R={id,host:true,S,rx:Date.now(),dl:0,hb:0,ad:0,in:true};Bus.sub(mpTop(MP.k,'r/'+id),mpOnRoom);mpEnter();mpPub()}
function mpJoin(id){if(MP.R)return;const r=MP.L.rm.get(id);if(!r)return;const tp=mpTop(MP.k,'r/'+id),R=MP.R={id,host:false,S:null,rx:Date.now(),dl:0,in:false,hu:r.u};
 Bus.sub(tp,mpOnRoom);mpEnter();$('#mt').textContent=r.nm;const me=MP.L.me,sj=()=>Bus.pub(tp,{k:'a',t:'join',n:me,av:AV.seed(),qz:qzMine()});sj();
 R.jr=setInterval(()=>{if(MP.R===R&&!R.in)sj();else clearInterval(R.jr)},1200);R.jt=setTimeout(()=>{if(MP.R===R&&!R.in)mpLeave('Room did not respond')},7000)}
function mpOnRoom(m){const R=MP.R;if(!R)return;
 if(m.k==='c'){if(m.u!==uid)mpSocial(m);return}
 if(m.k==='g'){if(m.u!==uid)bsIn(m);return}
 if(m.k==='p'){if(m.u!==uid)carAimIn(m);return}
 if(R.host){if(m.k==='a')mpHost(m);else if(MP.K.cont&&m.k==='s'&&m.S&&m.u!==uid&&(m.S.ep||0)>(R.S.ep||0))mpDemote(m);return}
 if(m.k==='x'&&m.S&&m.u===R.hu){mpTakeover(m);return}
 if(m.k!=='s'||!m.S)return;
 if(MP.K.cont&&R.in&&R.S&&(m.S.ep||0)<(R.S.ep||0))return;
 if(MP.K.cont&&R.in&&R.S&&(m.S.ep||0)>(R.S.ep||0))R.hu=m.u;
 if(m.u!==R.hu)return;const S=m.S;
 // the host left and named us as the next one
 if(MP.K.cont&&R.in&&S.h===uid&&S.st!=='closed'){mpPromote(S);return}
 if(S.st==='closed'){mpLeave('The host closed the room');return}
 if(!R.in){if(S.seats.some(s=>s.u===uid)){R.in=true}else{if(S.seats.length>=MP.K.max||(S.st!=='lobby'&&!MP.K.late&&!(S.st==='over'&&MP.K.optsOver)))mpLeave('That room is full or already started');return}}
 else if(!S.seats.some(s=>s.u===uid)){mpLeave('You were removed from the room');return}
 R.rx=Date.now();if(R.ov){if(S.v<R.ov&&Date.now()-R.ot<2500)return;R.ov=0}R.S=S;R.dl=Date.now()+(S.rem||0);mpRender()}
