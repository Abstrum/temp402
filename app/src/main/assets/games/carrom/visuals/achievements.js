// ---- Carrom achievements: re-simulate the shot with tracking, then show badges one by one ----
const CARACH={
 combo:n=>({t:'Combo x'+n,s:n>=5?'Unstoppable!':n>=3?'On fire!':'Back to back!',e:n>=5?'🔥':n>=3?'⚡':'✨',c:'#ff9f1c'}),
 agent:{t:'Double Agent?',s:'That was the enemy\u2019s piece\u2026',e:'🕵️',c:'#7b5cff'},
 near:{t:'Near Miss',s:'So close to the hole!',e:'😬',c:'#3aa0ff'},
 romeo:{t:'Romeo Juliet!',s:'Scored, and paid for it',e:'💔',c:'#ff4f87'},
 fric:{t:'Friction Man',s:'Striker kissed the hole and lived',e:'🧈',c:'#19b394'},
 bird:{t:'1 Stone 2 Bird',s:'Two coins, one flick',e:'🐦',c:'#2bb24c'},
 meteor:{t:'1 Meteor All Dinosaur',s:'Extinction event',e:'☄️',c:'#e8431f'},
 back:{t:'Called Back',s:'Your piece was almost home\u2026 you pushed it away',e:'📞',c:'#3d7bff'},
 crab:{t:'Crab Mentality',s:'Pulled them back from the hole',e:'🦀',c:'#e5484d'},
 queen:{t:'Queen Has No Mood',s:'Her Majesty declined the hole',e:'👑',c:'#c026d3'},
 job:{t:'Inside Job',s:'The enemy\u2019s piece did your dirty work',e:'🕴️',c:'#8a5cf6'},
 slap:{t:'Got Slapped',s:'The coin came back for revenge',e:'🖐️',c:'#ff6b35'},
 think:{t:'What Were U Thinking?',s:'Foul!',e:'🤦',c:'#f43f5e'},
 first:{t:'First Attempt Clear',s:'Scored on the very first shot',e:'🥇',c:'#f5b301'},
 king:{t:'Early King',s:'Queen bagged with the board still full',e:'🤴',c:'#e0a800'},
 bull:{t:'Bullzye Poindexter',s:'Bank shot, still in!',e:'🎯',c:'#d4a017'}};
function carAnalyze(c,S){const r=S.rec;if(!r||!r.f)return[];
 const T=carC(S,r.si),P=carMk(r.f),stk=carStk(r.x,r.y,r.vx,r.vy);stk.gh=r.g||0;stk.nu=r.nu;P.push(stk);
 const st0={};P.forEach(p=>st0[p.id]=[p.x,p.y]);
 let wallFirst=false,coinHit=false,slap=false,sPre=0;const path={},wl={},pv={};P.forEach(p=>{path[p.id]=0;wl[p.id]=0;pv[p.id]=[p.x,p.y]});const out=[],mn={},hit={},chain=new Set(),direct=new Set(),dom=new Set(),own=id=>id!==0&&id!==99&&carCol(id)===T;
 CARHK={w:a=>{wl[a.id]++;if(a===stk){if(!coinHit)wallFirst=true}else if(hit[a.id]===1)hit[a.id]=2},
  h:(a,b)=>{if(a===stk||b===stk){const o=a===stk?b:a;if(hit[o.id]===2)slap=true;else if(hit[o.id]===undefined)hit[o.id]=1;
    if(!coinHit&&o.id!==0&&carCol(o.id)!==T)chain.add(o.id);coinHit=true;direct.add(o.id)}
   else{[[a,b],[b,a]].forEach(([x,y])=>{if(chain.has(x.id)){chain.add(y.id);if(own(y.id)&&!direct.has(y.id))dom.add(y.id)}})}}};
 try{let n=0;while(n<CAR.MAXSTEP){n++;const mv=carStep(P,out);
  P.forEach(a=>{const q=pv[a.id],d=Math.hypot(a.x-q[0],a.y-q[1]);path[a.id]+=d;if(a===stk&&!coinHit)sPre+=d;q[0]=a.x;q[1]=a.y});
  for(let i=0;i<P.length;i++){const a=P[i];if(!a.on)continue;for(let k=0;k<4;k++){const dx=a.x-CAR.PK[k][0],dy=a.y-CAR.PK[k][1],d=Math.sqrt(dx*dx+dy*dy);if(mn[a.id]===undefined||d<mn[a.id])mn[a.id]=d}}
  if(!mv)break}}finally{CARHK=null}
 const pk=out.filter(id=>id!==99),foul=out.includes(99),ownP=pk.filter(id=>carCol(id)===T),qP=pk.includes(0),enemy=pk.filter(id=>id!==0&&carCol(id)!==T);
 const scored=!foul&&(ownP.length>0||qP),list=[];
 // combo: consecutive scoring shots by the same player
 if(scored){const q=c.cst;c.cst={si:r.si,n:q&&q.si===r.si?q.n+1:1};if(c.cst.n>=2)list.push(CARACH.combo(c.cst.n))}else c.cst=null;
 if(enemy.length)list.push(CARACH.agent);
 if(pk.length>=3)list.push(CARACH.meteor);else if(pk.length===2)list.push(CARACH.bird);
 if(foul&&pk.length)list.push(CARACH.romeo);
 {const Lg=CAR.L,pl=ownP.concat(qP?[0]:[]);const fancy=wallFirst||sPre>=Lg||pl.some(id=>path[id]>=Lg*.7||wl[id]>=2);if(scored&&coinHit&&fancy)list.push(CARACH.bull)}
 if(ownP.some(id=>dom.has(id)))list.push(CARACH.job);
 if(slap&&!ownP.length&&!qP)list.push(CARACH.slap);
 if(foul)list.push(CARACH.think);
 if(scored&&r.k===1)list.push(CARACH.first);
 if(qP&&!foul&&P.filter(p=>p.on&&own(p.id)).length>=6)list.push(CARACH.king);
 if(!ownP.length&&!qP){const th=CAR.PR+CAR.RC*2;let near=false,qn=false;P.forEach(p=>{if(p.id===99||!p.on)return;if(!(p.id===0||carCol(p.id)===T))return;const o=st0[p.id],mvd=Math.hypot(p.x-o[0],p.y-o[1]);if(mvd>8&&mn[p.id]!==undefined&&mn[p.id]<th){if(p.id===0)qn=true;else near=true}});if(qn)list.push(CARACH.queen);if(near)list.push(CARACH.near)}
 {let bk=false,cb=false;const far=CAR.PR+CAR.RC*5;P.forEach(p=>{if(p.id===99||p.id===0||!p.on)return;const o=st0[p.id];let hi=-1,d0=1e9;CAR.PK.forEach((k,n)=>{const d=Math.hypot(o[0]-k[0],o[1]-k[1]);if(d<d0){d0=d;hi=n}});if(d0>=far)return;const d1=Math.hypot(p.x-CAR.PK[hi][0],p.y-CAR.PK[hi][1]);if(d1-d0>=CAR.RC*2){if(carCol(p.id)===T)bk=true;else cb=true}});if(bk)list.push(CARACH.back);if(cb)list.push(CARACH.crab)}
 if(!foul&&mn[99]!==undefined&&mn[99]>=CAR.PR&&mn[99]<CAR.PR+CAR.RC*2)list.push(CARACH.fric);
 return list}
function carAchShow(c,list,who,delay){if(!list.length)return;setTimeout(()=>{if(!c.cv.isConnected)return;
 let box=document.getElementById('cachs');if(!box){box=document.createElement('div');box.id='cachs';document.body.append(box)}
 list.forEach((a,k)=>setTimeout(()=>{if(!c.cv.isConnected)return;const el=document.createElement('div');el.className='cach';el.style.setProperty('--ac',a.c);
  el.innerHTML='<span class="cae"></span><span class="cax"><b class="cat"></b><i class="cas"></i></span>';el.querySelector('.cae').textContent=a.e;el.querySelector('.cat').textContent=a.t;el.querySelector('.cas').textContent=(who?who+' \u00b7 ':'')+a.s;
  box.append(el);SFX.play(/Meteor/.test(a.t)?'win':'correct');
  setTimeout(()=>el.classList.add('out'),2600);setTimeout(()=>el.remove(),2900)},k*420))},Math.max(0,delay))}
const carLive=S=>S.st==='play'&&(S.ph==='aim'||S.ph==='anim');
function carAimIn(m){const c=CRC;if(!c||!c.S||MP.K!==CRK)return;const S=c.S,st=S.seats[S.turn];if(!st||st.u!==m.u||m.sn!==S.sn||!Number.isFinite(m.f))return;
 const a=Array.isArray(m.a)&&Number.isFinite(m.a[0])&&Number.isFinite(m.a[1])?[m.a[0],m.a[1]]:null;c.rp={l:[1,2,3].includes(m.l)?m.l:0,f:Math.min(1,Math.max(0,m.f)),a,t:Date.now(),sn:m.sn};c.dirty=true}
function carSend(c,fl){const now=Date.now();if(!fl&&now-c.ls<200)return;const S=c.S;if(!S||!MP.R||!carLive(S)||S.turn!==c.me)return;
 const sl=document.getElementById('cslide'),a=c.aim,f=sl?Math.round(sl.value)/1000:.5,v=a?[Math.round(a.ox-a.cx),Math.round(a.oy-a.cy)]:null,l=carLine(c),k=l+'|'+f+'|'+(v?v[0]+','+v[1]:'');if(!fl&&k===c.lk)return;c.lk=k;c.ls=now;
 Bus.pub(mpTop(MP.k,'r/'+MP.R.id),{k:'p',sn:S.sn,f,a:v,l})}
