// ---- carrom host handover ----
const mpHeirs=(S,old)=>S.seats.filter(x=>!x.b&&x.u&&x.u!==old&&!x.gone);
function mpDrop(S,u){const i=S.seats.findIndex(x=>x.u===u);if(i<0)return;if(S.st==='lobby')S.seats.splice(i,1);else S.seats[i].gone=Date.now()}
function mpPromote(S){const R=MP.R,now=Date.now();R.host=true;R.in=true;R.hu=null;R.S=S;R.seen={};R.tt=now;R.end=0;R.ad=0;R.ov=0;
 S.h=uid;S.at=now-Math.max(0,(S.lim||0)-(S.rem||0));if(S.ph==='anim')S.at=now;
 S.seats.forEach(x=>{if(x.gone)x.gone=now});if(MP.K.promote)MP.K.promote(S,now);S.v=(S.v||0)+1;mpPub();toast('You are now the host')}
function mpDemote(m){const R=MP.R;R.host=false;R.hu=m.u;R.S=m.S;R.rx=Date.now();R.lt=0;R.ov=0;R.dl=Date.now()+(m.S.rem||0);
 if(!m.S.seats.some(x=>x.u===uid)){mpLeave('You were removed from the room');return}mpAsk(null);mpRender()}
function mpHost(m){const R=MP.R,S=R.S,K=MP.K;let ch=false;const si=S.seats.findIndex(s=>s.u===m.u);
 if(K.cont&&si>=0&&m.u!==uid&&m.t!=='leave'){(R.seen=R.seen||{})[m.u]=Date.now();
  if(S.seats[si].gone){delete S.seats[si].gone;if(S.ask&&S.ask.u===m.u){S.ask=null;S.at=Date.now()}ch=true}}
 switch(m.t){
  case 'hb':break;
  case 'join':if(si>=0)ch=true;else if((S.st==='lobby'||K.late||(S.st==='over'&&K.optsOver))&&S.seats.length<K.max){S.seats.push({qz:Math.max(0,+m.qz||0),u:m.u,n:String(m.n||'Guest').replace(/[^A-Za-z0-9_]/g,'').slice(0,13)||'Guest',b:0,av:/^[0-9a-f]{24}$/.test(m.av||'')?m.av:''});ch=true}break;
  case 'leave':if(K.cont?si>=0&&m.u!==uid:si>0){if(K.leave)ch=K.leave(S,si);else{if(S.st==='lobby')S.seats.splice(si,1);else{S.seats[si].u=null;S.seats[si].b=1}ch=true}}break;
  case 'opt':if(m.u===uid&&(S.st==='lobby'||(S.st==='over'&&K.optsOver))&&K.opt)ch=K.opt(S,m);break;
  case 'xfer':if(m.u===uid&&K.xfer&&S.seats.length===2&&S.seats[1].u&&!S.seats[1].b&&S.ph!=='load'){const to=S.seats[1].u;K.swap(S);S.v=(S.v||0)+1;mpXfer(to)}return;
  case 'bot':if(m.u===uid&&(S.st==='lobby'||(S.st==='over'&&K.optsOver))&&S.seats.length<K.max){const used=S.seats.map(s=>s.n);S.seats.push({u:null,n:BN.find(n=>!used.includes(n))||'Bot'+rnd(99),b:1});ch=true}break;
  case 'start':case 'again':if(m.u===uid&&!S.last&&S.seats.length>=2&&(S.st==='lobby'||S.st==='over')){K.start(S);ch=true}break;
  default:if(si>=0&&K.act(S,si,m))ch=true}
 if(ch){S.v=(S.v||0)+1;mpPub()}}
function mpAct(x){const R=MP.R;if(!R)return;if(R.host)mpHost({u:uid,...x});else{if(MP.K.opt1&&R.S&&R.in){const si=R.S.seats.findIndex(s=>s.u===uid);if(si>=0&&MP.K.act(R.S,si,x)){R.S.v=(R.S.v||0)+1;R.ov=R.S.v;R.ot=Date.now();mpRender()}}Bus.pub(mpTop(MP.k,'r/'+R.id),{k:'a',...x})}}
function mpPub(){const R=MP.R;if(!R||!R.host)return;const S=R.S,now=Date.now();S.rem=S.st==='play'&&S.ph!=='anim'?Math.max(0,S.lim-(now-S.at)):0;R.dl=now+S.rem;R.hb=now;if(MP.K.pub)MP.K.pub(S,now);Bus.pub(mpTop(MP.k,'r/'+R.id),{k:'s',S});mpAdvert();mpRender()}
function mpTick(){const R=MP.R;if(!R||!R.host)return;const S=R.S,now=Date.now();const gp=R.tt?now-R.tt:0;R.tt=now;if(gp>5000&&S.at)S.at+=gp;
 if(MP.K.cont){const seen=R.seen=R.seen||{};S.seats.forEach((s,i)=>{if(s.u===uid||s.b||!s.u)return;
   if(gp>5000){if(seen[s.u])seen[s.u]+=gp;if(s.gone)s.gone+=gp}
   if(!seen[s.u])seen[s.u]=now;if(S.st==='play'&&!s.gone&&now-seen[s.u]>10000){s.gone=seen[s.u];S.v=(S.v||0)+1}});
  // last match after a disconnect: show the result briefly, then end the room
  if(S.last&&S.st==='over'){if(!R.end)R.end=now+8000;else if(now>R.end){mpLeave('Match finished. Room closed',true);return}}}
 if(S.st==='play'&&MP.K.tick(S,now)){S.v=(S.v||0)+1;mpPub()}else if(now-R.hb>2000)mpPub();else if(now-R.ad>3000)mpAdvert()}
function seatAv(s){const q=s.u===uid?AV.seed():s.av;if(!s.b&&/^[0-9a-f]{24}$/.test(q||''))return AV.svg(q);return'<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4.2"/><path d="M3.5 21c0-5 4-8 8.5-8s8.5 3 8.5 8z"/></svg>'}
function mpRender(){const R=MP.R,K=MP.K;if(!R||!R.S||!R.in||!$('#mseats'))return;const S=R.S,me=S.seats.findIndex(s=>s.u===uid);
 if(S.rn!==undefined){if(R.rn!==undefined&&S.rn!==R.rn&&S.st==='play'){R.dh=Date.now()+1300;R.dn=true}R.rn=S.rn}
 const hold=R.dh>Date.now();if(hold){clearTimeout(R.dt);R.dt=setTimeout(()=>{if(MP.R===R)mpRender()},R.dh-Date.now()+40)}
 sh('#mlobby',false);sh('#mroom',true);sh('#mtop',!!K.social);sh('#marena',!!K.social);sh('#mchatw',true);$('#mt').textContent=S.nm;{const cd=document.querySelector('#mroom .card');if(cd)cd.style.maxWidth=K.bs?'980px':'560px'}
 setH($('#mseats'),S.seats.map((s,i)=>`<div class="lrow${S.st==='play'&&S.turn===i?' turn':''}"><span><span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:${MPC[i]}"></span> <b class="un" style="--uh:${uhue(s.n)}">${esc(s.n)}</b>${s.b?' 🤖':''}${s.u===uid?' (you)':''}</span><span class="mut">${K.score(S,i)}</span></div>`).join(''));
 if(K.social){const ar=(x,i)=>`<div class="arow" data-s="${i}" style="--pc:${MPC[i]}"><div class="apr"><div class="av">${seatAv(x)}</div><b class="un aname" style="--uh:${uhue(x.n)}">${esc(x.n)}${x.b?' 🤖':''}</b></div></div>`;
  setH($('#marena'),`<div class="acol">${S.seats.map((x,i)=>i).filter(i=>i!==me).map(i=>ar(S.seats[i],i)).join('')}</div><div class="acol r">${me>=0?ar(S.seats[me],me):''}</div>`);
  $$('#marena .arow').forEach(e=>e.classList.toggle('turn',S.st==='play'&&+e.dataset.s===S.turn));$('#mlog').textContent=S.st==='play'&&!hold?(S.lg||''):''}
 let c='';
 if(S.st==='lobby')c=R.host?`${K.opts?K.opts(S):''}<div class="ppb" style="margin-top:12px"><button class="btn sm" id="mbot"${S.seats.length>=K.max?' disabled':''}>+ Bot</button><button class="btn pri sm" id="mgo"${S.seats.length<2?' disabled':''}>Start</button></div><p class="mut" style="margin-top:8px">${S.seats.length<2?'Add a bot or wait for players to join':'Ready when you are'}</p>${K.xferBtn?K.xferBtn(S,R):''}`:'<p class="mut" style="margin-top:8px">Waiting for the host to start…</p>';
 else if(S.st==='over')c=`<p style="margin-top:10px"><b>${K.result(S)}</b></p>`+(R.host?(S.last?'<p class="mut">Room closing…</p>':K.optsOver?bsOverCtl(S,K):'<button class="btn pri" id="mag">Rematch</button>'):'<p class="mut">Waiting for the host to start a rematch</p>');
 else if(K.wd||K.lg)c='';else if(K.wc)c=K.xferBtn(S,R);
 else if(K.bs)c=`<p style="margin-top:10px"><b>Match ${S.mn}</b> · ${S.items?'with items':'without items'} · ${esc(S.seats[0].n)} vs ${esc(S.seats[1]?S.seats[1].n:'')}</p>`;
 else{const t=S.seats[S.turn];c=`<p style="margin-top:10px"><b class="un" style="--uh:${uhue(t.n)}">${esc(t.n)}</b>${t.u===uid?' (you)':''}'s turn <span class="mut" id="mtm"></span></p>${K.social?'':K.ctl(S,me)}${K.social||(!K.vote&&(!S.lg||hold))?'':`<div class="mrow"><p class="mut">${hold?'':esc(S.lg||'')}</p>${K.vote?'<div id="cvote"></div>':''}</div>`}`}
 if(K.vote&&S.st==='over')c+='<div class="mrow"><div id="cvote"></div></div>';
 mpAsk(R);if(S.ask&&S.st==='play')c+='<p class="mut">Player disconnected. Waiting for the host…</p>';
 setH($('#mctl'),c);setH($('#mdice'),K.social&&S.st==='play'?K.ctl(S,me):'');if(R.dn){R.dn=false;dFace('#sdie',S.die)}
 if(S.st!=='lobby')sfxMp(S,R,me,K);
 if(S.st==='lobby')sh('#mboard',false);else{sh('#mboard',true);K.render(S,R,$('#mboard'),me)}}
function mpAsk(R){let d=$('#mdc');const a=R&&R.host&&R.S.st==='play'&&R.S.ph!=='anim'&&R.S.ask;
 if(!a){if(d)d.remove();return}if(d)return;
 d=document.createElement('div');d.id='mdc';d.setAttribute('role','dialog');d.style.cssText='position:fixed;inset:0;z-index:9999;display:grid;place-items:center;background:rgba(0,0,0,.6);padding:20px';
 d.innerHTML='<div class="card" style="max-width:340px;text-align:center;background:#161616;color:#fff"><h3>Player disconnected</h3><p style="margin:10px 0 16px"></p><div class="ppb" style="justify-content:center"><button class="btn sm pri" data-y="1">Yes, continue</button><button class="btn sm" data-y="0" style="color:#fff">No, end room</button></div></div>';
 d.querySelector('p').textContent=a.n+' left. Continue with a bot? The room closes after this match.';
 d.onclick=e=>{const b=e.target.closest('button');if(!b||MP.R!==R)return;d.remove();
  if(b.dataset.y==='1'){if(MP.K.cont(R.S)){R.S.v=(R.S.v||0)+1;mpPub()}}else mpLeave('Room ended',true)};
 document.body.append(d)}
function mpLeave(msg,close){const R=MP.R;if(!R)return;mpAsk(null);MP.rt.forEach(clearInterval);MP.rt=[];clearInterval(R.jr);clearTimeout(R.jt);const tp=mpTop(MP.k,'r/'+R.id);
 const heir=R.host&&!close&&MP.K.cont&&mpHeirs(R.S,uid)[0];
 if(heir){const S=R.S;S.h=heir.u;S.ep=(S.ep||0)+1;mpDrop(S,uid);S.v=(S.v||0)+1;S.rem=S.st==='play'&&S.ph!=='anim'?Math.max(0,S.lim-(Date.now()-S.at)):0;Bus.pub(tp,{k:'s',S})}
 else if(R.host){R.S.st='closed';Bus.pub(tp,{k:'s',S:R.S});Bus.pub(mpTop(MP.k,'lobby'),{k:'rx',id:R.id})}else if(R.in)Bus.pub(tp,{k:'a',t:'leave'});
 Bus.unsub(tp);MP.R=null;MP.bs=null;MP.gq=[];{const ch=$('#mchat'),ar=$('#marena'),dc=$('#mdice');if(ch)ch.innerHTML='';if(ar){ar.innerHTML='';ar._h=null}if(dc){dc.innerHTML='';dc._h=null}}if(MP.L)MP.L.rm.delete(R.id);sh('#mroom',false);const b=$('#mboard');if(b){b.innerHTML='';b._h=null;b._k=null;b._pv=null;delete b.dataset.b}const sd=$('#mseats'),ct=$('#mctl');if(sd)sd._h=null;if(ct)ct._h=null;
 if(MP.L){sh('#mlobby',true);MP.sig='';Bus.pub(mpTop(MP.k,'lobby'),{k:'q'});mpList()}if(msg)toast(msg)}
function mpStop(){if(MP.R)mpLeave();if(MP.k)Bus.unsub(mpTop(MP.k,'lobby'));if(MP.up)Bus.ups.delete(MP.up);MP.up=null;MP.tm.forEach(clearInterval);MP.tm=[];MP.L=null;MP.k=null;MP.K=null}
addEventListener('pagehide',()=>{if(MP.R&&(!MP.R.S||MP.R.S.st==='lobby'))mpLeave()});
