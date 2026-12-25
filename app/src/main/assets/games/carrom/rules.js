const CRK={name:'Carrom',max:4,
 pub(S,now){if(S.drop)S.drop.left=Math.max(0,CPT-(now-S.drop.at))},
 promote(S,now){if(S.drop)S.drop.at=now-(CPT-S.drop.left);S.dnext=now+carWait()},
 vote:1,
 init(S){S.lim=45000;S.pw=+(store.get('crMode')==='1');S.votes={};S.next=null},
 start(S){if(S.next!=null)S.pw=S.next;S.next=null;S.votes={};S.drop=null;S.on=null;S.fog={};
  for(const k in S.nu||{})if(S.inv&&S.inv[k])S.inv[k].n=(S.inv[k].n||0)+1;S.nu={}; // unused neutrino goes backS.dnext=Date.now()+6000;if(S.seats.length===3){const u=S.seats.map(s=>s.n);S.seats.push({u:null,n:BN.find(n=>!u.includes(n))||'Bot'+rnd(99),b:1})}
  S.pcs=carLayout();S.q={s:0,t:-1};S.owe=[0,0];S.adj=[0,0];S.fs=[0,0,0,0];if(!S.wl)S.wl=[0,0];S.mid=(S.mid||0)+1;S.flip=S.flip===undefined?rnd(2):1-S.flip;S.turn=S.flip;S.ph='aim';S.sn=0;S.rec=null;S.fin=0;S.win=-1;S.pts=0;S.ask=null;S.last=0;S.st='play';S.at=Date.now();S.lg=S.seats[S.turn].n+' plays white and breaks. Colours swap every rematch.'},
 act(S,si,m){if(m&&m.t==='vote'){const v=S.votes=S.votes||{};v[m.u]=!v[m.u];const h=S.seats.filter(x=>!x.b&&x.u&&!x.gone);S.next=h.filter(x=>v[x.u]).length>=Math.floor(h.length/2)+1?(S.pw?0:1):null;return true}
  if(m&&m.t==='pow')return carUse(S,si,m.p);
  if(!m||m.t!=='shot'||S.st!=='play'||S.turn!==si||S.fin||S.ask)return false;
  if(m.q&&S.lq===m.q)return true;
  if(S.ph!=='aim'&&!(S.ph==='anim'&&S.rec&&Date.now()-S.at>=S.rec.n*1000/240))return false;
  const x=m.x,y=m.y,vx=m.vx,vy=m.vy;if(![x,y,vx,vy].every(Number.isFinite))return false;
  const L=CAR.L,sd=carSide(S,si),T=carC(S,si),on=S.on&&S.on.si===si?S.on:{},gh=on.g?1:0,nu=!S.seats[si].b&&S.nu&&S.nu[S.seats[si].n]?T:null;
  if(!(on.u?[0,1,2,3]:[0]).some(k=>{const b=carRot(x,y,(8-sd-k)%4);return Math.abs(b[1]-(L-CAR.BASE))<=.5&&b[0]>=CAR.BX0-.5&&b[0]<=L-CAR.BX0+.5}))return false;
  const rr=CAR.RC+CAR.RS;if(S.pcs.some(p=>{const dx=p[2]-x,dy=p[3]-y;return dx*dx+dy*dy<rr*rr})){S.lg=S.seats[si].n+': the striker was touching a coin, shoot again';return true}
  const sp=Math.sqrt(vx*vx+vy*vy);if(sp<20)return false;const f=sp>CAR.VMAX?CAR.VMAX/sp:1,svx=vx*f,svy=vy*f;
  S.lq=m.q||'';const P=carMk(S.pcs);const sk=Object.assign(carStk(x,y,svx,svy),{gh,nu});P.push(sk);const rec={f:S.pcs.map(p=>p.slice()),x,y,vx:svx,vy:svy,si,g:gh,nu};let got='';
  if(S.pw&&S.drop&&Date.now()-S.drop.at<CPT){const d=S.drop,n=carClaimStep(carMk(S.pcs).concat([Object.assign(carStk(x,y,svx,svy),{gh,nu})]),d,T),st=S.seats[si],ok=n>0&&!st.b;
   rec.dp={t:d.t,x:d.x,y:d.y,n:ok?n:-1};if(ok){S.inv=S.inv||{};const v=S.inv[st.n]=S.inv[st.n]||{};v[d.t]=(v[d.t]||0)+1;got=st.n+' claimed '+CPW[d.t][1];S.drop=null;S.dnext=Date.now()+carWait()}}
  if(gh)delete on.g;delete on.u; /* both last one shot */const res=carRun(P);rec.n=res.n;if(!S.fs)S.fs=[0,0,0,0];rec.k=++S.fs[si];
  S.pcs=P.filter(p=>p.on&&p.id!==99).map(p=>[p.id,p.t,Math.round(p.x*100)/100,Math.round(p.y*100)/100]);
  const pk=res.out.filter(id=>id!==99),foul=res.out.includes(99),nm=S.seats[si].n,onb=c=>S.pcs.filter(p=>p[1]===c).length;
  const ownP=pk.filter(id=>carCol(id)===T),qP=pk.includes(0);let cont=false;const lg=[];
  lg.push(nm+(foul?' fouled: the striker went in':pk.length?' pocketed '+pk.length+(pk.length>1?' pieces':' piece')+(qP?' incl. the queen':''):' missed'));
  if(foul){pk.forEach(id=>carBack(S,id));if(S.q.s===1&&S.q.t===T){carBack(S,0);S.q={s:0,t:-1}}
   let g=null;for(let id=T?10:1,e=T?18:9;id<=e;id++)if(!S.pcs.some(p=>p[0]===id)){g=id;break}
   if(g!==null){carBack(S,g);lg.push('a coin returns as penalty')}else lg.push('no pocketed coin to return, no penalty')}
  else{
   const pend=!ownP.length&&((S.q.s===1&&S.q.t===T)||qP),opn=S.seats.filter((x,i)=>carC(S,i)!==T).map(x=>x.n).join(' & ');let gift=0;
   {const en=pk.filter(id=>id!==0&&carCol(id)!==T).length;if(en)lg.push(en+' opponent coin'+(en>1?'s':'')+' counted for '+opn)}
   if(qP)S.q=ownP.length?{s:2,t:T}:{s:1,t:T};
   else if(S.q.s===1&&S.q.t===T){if(ownP.length)S.q={s:2,t:T};else{carBack(S,0);S.q={s:0,t:-1};lg.push('queen not covered, back to centre')}}
   let kept=0;ownP.forEach(id=>{if(S.owe[T]>0){S.owe[T]--;carBack(S,id);lg.push('penalty coin returned')}else kept++});
   cont=kept>0||qP;
   for(const c of[0,1])if(!onb(c)&&S.q.s!==2){if(pend&&c!==T&&pk.some(id=>id!==0&&carCol(id)===c)){gift=1;lg.push('the last opponent coin was pocketed: it counts for '+opn);continue}const last=pk.filter(id=>carCol(id)===c).pop();if(last!==undefined){carBack(S,last);lg.push('queen must be covered first: last coin returns');if(c===T)cont=false}}
   if(!cont&&S.q.s===1&&S.q.t===T&&!gift){carBack(S,0);S.q={s:0,t:-1}}
   if(gift){const w=1-T;S.fin=1;S.win=w;if(!S.wl)S.wl=[0,0];S.wl[w^(S.flip||0)]++;S.pts=onb(T)}}
  const c0=!onb(0),c1=!onb(1);
  if(!S.fin&&(c0||c1)&&S.q.s===2){const w=c0&&c1?T:(c0?0:1);S.fin=1;S.win=w;if(!S.wl)S.wl=[0,0];S.wl[w^(S.flip||0)]++;S.pts=onb(1-w)+(S.q.t===w?3:0)}
  {const a=(S.adj||[0,0]).map(v=>v*.6),en=pk.filter(id=>id!==0&&carCol(id)!==T).length;if(foul)a[T]-=.8;a[1-T]+=.45*en;S.adj=a.map(v=>Math.round(v*100)/100)}
  S.turn=cont&&!S.fin?si:(si+1)%S.seats.length;
  if(sk.nuHit){delete S.nu[nm];lg.push(nm+' used Neutrino')}
  if(S.on&&S.on.si===si)S.on.used={u:!!S.on.u,f:S.on.f!==undefined};
  if(got)lg.push(got);if(S.turn!==si){S.on=null;if(S.fog)delete S.fog[si]}
  S.ph='anim';S.sn=(S.sn||0)+1;S.rec=rec;S.dur=res.n*1000/240+150;S.at=Date.now();S.lg=lg.join('. ');return true},
 pick(S){const si=S.turn,T=carC(S,si),sd=carSide(S,si),L=CAR.L,PK=CAR.PK,R2=CAR.RC+CAR.RS+1,xs=[];
  for(let i=0;i<=10;i++){const p=carRot(CAR.BX0+(L-2*CAR.BX0)*i/10,L-CAR.BASE,sd);if(S.pcs.every(q=>{const dx=q[2]-p[0],dy=q[3]-p[1];return dx*dx+dy*dy>=R2*R2}))xs.push(p)}
  if(!xs.length)return null;
  const tg=S.pcs.filter(p=>p[1]===T||(p[1]===2&&S.q.s===0)),cand=[];
  tg.forEach(q=>PK.forEach(pk=>{let ux=pk[0]-q[2],uy=pk[1]-q[3];const dd=Math.sqrt(ux*ux+uy*uy);ux/=dd;uy/=dd;const gx=q[2]-ux*(CAR.RC+CAR.RS),gy=q[3]-uy*(CAR.RC+CAR.RS);
   xs.forEach(s=>{let dx=gx-s[0],dy=gy-s[1];const ln=Math.sqrt(dx*dx+dy*dy);if(ln<1)return;dx/=ln;dy/=ln;const cut=dx*ux+dy*uy;if(cut<.45)return;cand.push({s,dx,dy,D:ln+dd,sc:cut*1000/(ln+dd*1.3)+Math.random()*3})})}));
  cand.sort((a,b)=>b.sc-a.sc);const tries=cand.slice(0,6).map(c=>{const a=(Math.random()-.5)*.2,co=Math.cos(a),si_=Math.sin(a);return{s:c.s,dx:c.dx*co-c.dy*si_,dy:c.dx*si_+c.dy*co,v:Math.min(CAR.VMAX,(1.5*c.D+320)*(.75+Math.random()*.5))}});
  for(let i=0;i<6;i++){const s=xs[rnd(xs.length)],dx=L/2-s[0]+(Math.random()-.5)*200,dy=L/2-s[1]+(Math.random()-.5)*200,ln=Math.sqrt(dx*dx+dy*dy)||1;tries.push({s,dx:dx/ln,dy:dy/ln,v:500+Math.random()*900})}
  if(Math.random()<.4){const t=tries[rnd(tries.length)];return{t:'shot',x:t.s[0],y:t.s[1],vx:t.dx*t.v,vy:t.dy*t.v}}
  let best=null,bs=-1e9;tries.forEach(t=>{const out=carTry(S.pcs,t.s[0],t.s[1],t.dx*t.v,t.dy*t.v);let v=Math.random()*14;out.forEach(id=>{v+=id===99?-40:id===0?8:carCol(id)===T?10:-9});if(v>bs){bs=v;best=t}});
  return best&&{t:'shot',x:best.s[0],y:best.s[1],vx:best.dx*best.v,vy:best.dy*best.v}},
 tick(S,now){if(S.st!=='play')return false;
  if(S.ph==='anim'){if(now-S.at>S.dur){S.ph='aim';S.at=now;if(S.fin){S.st='over';if(!S.seats.some(x=>x.b))S.seats.forEach((x,i)=>{if(carC(S,i)===S.win)x.qz=(x.qz||0)+10})}return true}return false}
  if(S.ask)return false;
  if(S.pw){if(S.drop){if(now-S.drop.at>=CPT){S.drop=null;S.dnext=now+carWait();return true}}
   else if(now>=(S.dnext||0)){const d=carSpawn(S);if(d){d.at=now;S.drop=d;return true}}}
  const seat=S.seats[S.turn];if(!seat)return false;
  // disconnected player: wait one full turn timer, play one poor shot, then ask the host
  if(!seat.b&&seat.gone){if(now-S.at<=S.lim||now-seat.gone<=S.lim)return false;
   const i=S.turn,nm=seat.n,u=seat.u,mv=carDumb(S);
   if(!(mv&&this.act(S,i,mv))){S.turn=(i+1)%S.seats.length;S.at=now}
   if(S.fin)S.last=1;else S.ask={u,n:nm};return true}
  if((seat.b&&now-S.at>700)||(!seat.b&&now-S.at>S.lim+(seat.u===uid?0:2500))){const mv=this.pick(S);if(mv)return this.act(S,S.turn,mv);S.turn=(S.turn+1)%S.seats.length;S.at=now;return true}return false},
 score(S,i){if(!S.pcs)return '';const t=carC(S,i);return(t?'⚫ ':'⚪ ')+(9-S.pcs.filter(p=>p[1]===t).length)+'/9'+(S.q&&S.q.s>0&&S.q.t===t?' ♛':'')},
 result(S){const w=S.win,n=S.seats.filter((s,i)=>carC(S,i)===w).map(s=>esc(s.n)).join(' & ');return n+' ('+(w?'black':'white')+') win by '+S.pts+' point'+(S.pts===1?'':'s')+'! 🎉'},
 ctl(S,me){return S.ph==='anim'?'<p class="mut sm2">Shot in play…</p>':''},
 render(S,R,el,me){let c=el._c;if(!c||!c.cv.isConnected){carMount(el);c=el._c}
  c.S=S;c.me=me;c.sd=me>=0?carSide(S,me):0;c.dirty=true;
  {const d=S.drop,k=d?d.id+':'+d.left:'';if(c.dk!==k){c.dk=k;c.dend=d?Date.now()+d.left:0}}
  carPowUi(el,c,S,R,me);
  {const sc=el.querySelector('.crsc');if(sc&&S.seats){const w=S.wl||[0,0];
   const side=t=>'<span class="cpfp">'+S.seats.map((x,i)=>carC(S,i)!==t?'':'<span class="cplr"><i>'+seatAv(x)+'</i><small>'+(t?'\u26ab ':'\u26aa ')+esc(x.n)+'</small><small>'+qzIcon+' '+(x.u===uid?qzMine():x.b?0:+x.qz||0)+'</small></span>').join('')+'</span>';
   const h=side(0)+'<b>'+w[S.flip||0]+' \u2013 '+w[1-(S.flip||0)]+'</b>'+side(1);if(sc._h!==h){sc._h=h;sc.innerHTML=h}}}
  {const host=el.querySelector('.crsc');let sw=el.querySelector('.cwin'),w=el.querySelector('.cpw');
   if(!sw&&host){sw=document.createElement('label');sw.className='cpsw cwin';sw.innerHTML='<span>Win chance counter</span><input type="checkbox" role="switch" aria-label="Win chance counter"><i></i>';host.after(sw);sw.querySelector('input').onchange=e=>{CARPROB=e.target.checked;store.set('carProb',CARPROB?'1':'0');carProbUi(el)}}
   if(!w&&sw){w=document.createElement('div');w.className='cpw';sw.after(w)}
   carProbUi(el)}
  {const k=carLive(S)&&S.turn===me?S.sn+'|'+S.turn:'';if(c.sk!==k){c.sk=k;el.querySelector('.crsw').innerHTML=k?'<input type="range" id="cslide" class="crs" min="0" max="1000" value="500" aria-label="Striker position">':''}}
  if(c.sn===undefined||S.sn<c.sn){c.sn=S.sn;c.asn=S.sn;c.cst=null;c.an=null;c.pre=null;c.held=null}
  else if(S.sn>c.sn){c.sn=S.sn;const r=S.rec,q=c.pre;if(r&&S.sn-1===c.asn){try{const sh=r.si===c.me,al=carAnalyze(c,S);carAchShow(c,al,sh?'':(S.seats[r.si]||{}).n,r.n*1000/240-(sh&&c.sent?Date.now()-c.sent:0))}catch(e){}}c.asn=S.sn;if(q&&r&&q.sn===S.sn-1&&q.x===r.x&&q.y===r.y&&q.vx===r.vx&&q.vy===r.vy&&q.g===(r.g||0)&&q.nu===(r.nu??null)){c.pre=null;c.held=null;if(c.an)c.an.pre=undefined}else{c.pre=null;c.held=null;c.an=S.rec&&S.ph==='anim'?{P:carMk(S.rec.f).concat([Object.assign(carStk(S.rec.x,S.rec.y,S.rec.vx,S.rec.vy),{gh:S.rec.g||0,nu:S.rec.nu})]),dp:S.rec.dp,out:[],n:0,tot:S.rec.n,acc:0,si:S.rec.si}:null}}}};
CRK.leave=function(S,si){const s=S.seats[si];
 if(S.st==='lobby')S.seats.splice(si,1);else if(S.st==='play'&&!s.b)s.gone=Date.now();else{s.u=null;s.b=1}return true};
// host's answer to the "player disconnected" popup: true = a bot finishes this match
CRK.cont=function(S){if(!S.ask)return false;const s=S.seats.find(x=>x.u===S.ask.u);
 if(s){s.u=null;s.b=1;delete s.gone}S.ask=null;S.last=1;S.at=Date.now();return true};
const KRK={...CRK,name:'Karrom'};
let CRC=null;
