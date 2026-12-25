const carOn=(S,i,p)=>p==='n'?!!(S.nu&&S.seats[i]&&S.nu[S.seats[i].n]):!!(S.on&&S.on.si===i&&S.on[p]!==undefined);
const carLine=c=>c.S&&carOn(c.S,c.me,'u')?c.line||0:0;
const carAt=(sd,k,f)=>carRot(CAR.BX0+(CAR.L-2*CAR.BX0)*(k===2?1-f:f),CAR.L-CAR.BASE,(sd+k)%4);
function carPowUi(el,c,S,R,me){const b=el.querySelector('.cpow');if(!b)return;const mine=me>=0&&S.turn===me&&carLive(S),inv=me>=0&&S.inv&&S.inv[S.seats[me].n]||{},fog=me>=0&&S.fog&&S.fog[me];
 const k=JSON.stringify([S.pw,S.next,S.votes,S.seats.map(x=>[x.u,x.b,!!x.gone]),mine,inv,S.on,S.nu,fog,me,c.line]);const vb=document.getElementById('cvote');if(vb){let v='';if(me>=0){const o=S.votes||{},hu=S.seats.filter(x=>!x.b&&x.u&&!x.gone),nm=p=>p?'Magical':'Regular';v=`<p>Mode: <b>${nm(S.pw)}</b>${S.next!=null?' · next: <b>'+nm(S.next)+'</b>':''}</p><button type="button">${o[uid]?'Cancel vote':'Vote '+nm(!S.pw)} (${hu.filter(x=>o[x.u]).length}/${Math.floor(hu.length/2)+1})</button>`}if(vb._h!==v){vb._h=v;vb.innerHTML=v}vb.onclick=e=>{if(e.target.closest('button'))mpAct({t:'vote'})}}
 if(c.pk===k&&b.firstChild)return;c.pk=k;let h='';
 if(S.pw&&mine&&carOn(S,me,'u'))h+='<div>'+['My side','Left','Opposite','Right'].map((n,i)=>`<button type="button" data-l="${i}" class="${(c.line||0)===i?'on':''}">${n}</button>`).join('')+'</div>';
 if(S.pw&&me>=0)h+='<div>'+Object.keys(CPW).map(p=>{const n=inv[p]||0,a=carOn(S,me,p),used=a&&S.on&&S.on.si===me&&S.on.used&&S.on.used[p];return n||a?`<button type="button" data-p="${p}" class="${a?'on':''}"${!mine||used?' disabled':''}>${cpIcon(p)} ${CPW[p][1]}${a?(used?' active':' ready ✕'):' ×'+n}</button>`:''}).join('')+'</div>';
 if(S.pw&&fog)h+=`<p>${cpIcon('f')} Fog of war: your aiming line is hidden this turn.</p>`;
 b.innerHTML=h;
 b.onclick=e=>{const t=e.target.closest('button');if(!t)return;if(t.dataset.l){c.line=+t.dataset.l;c.dirty=true;carPowUi(el,c,c.S,R,c.me);carSend(c,true);return}
  if(t.dataset.p){if(t.dataset.p==='u')c.line=0;if(t.dataset.p==='f'&&!carOn(c.S,c.me,'f')){const n=c.S.seats.length,o=c.S.seats[(c.me+1)%n];if(o&&o.b){toast('Fog has no effect on a bot. Saved for later');return}}mpAct({t:'pow',p:t.dataset.p})}};
 }
function carAimDraw(g,S,s,dx,dy,ghost,fog){const L=CAR.L,ln=Math.sqrt(dx*dx+dy*dy);if(!(ln>6))return 0;const ux=dx/ln,uy=dy/ln,pw=Math.min(1,ln/CAR.PULL);
 let best=1600,R=CAR.RC+CAR.RS;const hs=[];S.pcs.forEach(q=>{const fx=q[2]-s[0],fy=q[3]-s[1],pr=fx*ux+fy*uy;if(pr<=0)return;const d2=fx*fx+fy*fy-pr*pr;if(d2>R*R)return;const tt=pr-Math.sqrt(R*R-d2);if(tt>0)hs.push(tt)});hs.sort((a,b)=>a-b);if(hs.length>(ghost?1:0))best=Math.min(best,hs[ghost?1:0]);
 const rs=CAR.RS,tx=ux>0?(L-rs-s[0])/ux:ux<0?(rs-s[0])/ux:1e9,ty=uy>0?(L-rs-s[1])/uy:uy<0?(rs-s[1])/uy:1e9,e=Math.min(best,tx,ty);
 g.save();if(!fog){g.setLineDash([12,10]);g.strokeStyle='rgba(30,20,10,.75)';g.lineWidth=3;g.beginPath();g.moveTo(s[0],s[1]);g.lineTo(s[0]+ux*e,s[1]+uy*e);g.stroke();g.setLineDash([]);g.beginPath();g.arc(s[0]+ux*e,s[1]+uy*e,rs,0,7);g.strokeStyle='rgba(30,20,10,.6)';g.stroke()}
 g.strokeStyle='hsl('+(120-120*pw)+' 80% 40%)';g.lineWidth=7;g.lineCap='round';g.beginPath();g.moveTo(s[0],s[1]);g.lineTo(s[0]-ux*pw*110,s[1]-uy*pw*110);g.stroke();g.restore();return pw}
function carStrikerPos(c){const sl=document.getElementById('cslide'),f=sl?(+sl.value)/1000:.5;return carAt(c.sd,carLine(c),f)}
function carHeld(c){return !!c.held&&c.hs===c.S.sn}
function carFire(c,m){const S=c.S;SFX.play('flick');m.q=uid.slice(0,4)+Date.now().toString(36);c.sent=Date.now();
 const sp=Math.sqrt(m.vx*m.vx+m.vy*m.vy),f=sp>CAR.VMAX?CAR.VMAX/sp:1,vx=m.vx*f,vy=m.vy*f,gh=carOn(S,c.me,'g')?1:0,nu=carOn(S,c.me,'n')?carC(S,c.me):null,mk=()=>carMk(S.pcs).concat([Object.assign(carStk(m.x,m.y,vx,vy),{gh,nu})]);
 c.an={P:mk(),out:[],n:0,tot:carRun(mk()).n,acc:0,si:c.me,pre:S.sn};c.pre={sn:S.sn,x:m.x,y:m.y,vx,vy,g:gh,nu};if(S.pw&&S.drop){const d=S.drop;c.an.dp={t:d.t,x:d.x,y:d.y,n:carClaimStep(mk(),d,carC(S,c.me))}}c.held=null;c.dirty=true;
 let tries=0;const chk=()=>{if(!c.pre||c.S.sn!==c.pre.sn)return;if(++tries>8){c.an=null;c.pre=null;c.held=null;c.dirty=true;toast('Shot was not received, try again');return}mpAct(m);setTimeout(chk,700)};
 mpAct(m);setTimeout(chk,700)}
function carAim(c){const S=c.S;return !!S&&carLive(S)&&S.turn===c.me&&!c.an&&!carHeld(c)&&Date.now()-c.sent>900}
function carMount(el){el.innerHTML='<div class="crsc"></div><canvas class="crc" width="600" height="600"></canvas><div class="crsw"></div><div class="cpow"></div>';
 const cv=el.querySelector('canvas'),c={cv,x:cv.getContext('2d'),S:null,me:-1,sd:0,sn:undefined,an:null,fx:[],aim:null,sent:0,last:0,ls:0,lk:'',rp:null,held:null,hs:-1,pre:null,dirty:true,lw:0,bg:null,bsd:-1};el._c=c;CRC=c;el.oninput=e=>{if(e.target.id==='cslide'){c.dirty=true;carSend(c)}};
 const pt=e=>{const r=cv.getBoundingClientRect(),W=CAR.L+2*CAR.MR;return carRot((e.clientX-r.left)/r.width*W-CAR.MR,(e.clientY-r.top)/r.height*W-CAR.MR,c.sd)};
 cv.onpointerdown=e=>{if(!carAim(c))return;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch{}const p=pt(e);c.aim={ox:p[0],oy:p[1],cx:p[0],cy:p[1]};c.dirty=true};
 cv.onpointermove=e=>{if(!c.aim)return;const p=pt(e);c.aim.cx=p[0];c.aim.cy=p[1];c.dirty=true};
 cv.onpointercancel=()=>{c.aim=null;c.dirty=true;carSend(c,true)};
 cv.onpointerup=e=>{const a=c.aim;c.aim=null;c.dirty=true;if(a)carSend(c,true);if(!a||!carAim(c))return;const dx=a.ox-a.cx,dy=a.oy-a.cy,ln=Math.sqrt(dx*dx+dy*dy);if(ln<14)return;
  const p=Math.min(1,ln/CAR.PULL),sp=CAR.VMAX*(.5*p+.5*p*p),s=carStrikerPos(c),r=CAR.RC+CAR.RS;
  if(c.S.pcs.some(q=>{const ex=q[2]-s[0],ey=q[3]-s[1];return ex*ex+ey*ey<r*r})){toast('Striker is touching a coin: slide it along the line first');return}
  carFire(c,{t:'shot',x:s[0],y:s[1],vx:dx/ln*sp,vy:dy/ln*sp})};
 try{new ResizeObserver(()=>{c.rw=cv.clientWidth;c.dirty=true}).observe(cv)}catch{}
 const loop=t=>{if(!cv.isConnected)return;requestAnimationFrame(loop);const w=c.rw||0;
  if(c.dirty||c.an||c.aim||c.fx.length||(c.rp&&Date.now()-c.rp.t<1700)||(c.S&&c.S.drop&&t-(c.last2||0)>100)){c.last2=t;c.dirty=false;c.lw=w;carFrame(c,t)}c.last=t};requestAnimationFrame(loop)}
function carFrame(c,t){if(!c.S)return;const dtr=Math.min(.05,Math.max(0,(t-(c.last||t))/1000));const an=c.an;
 if(an){if(!an.tp&&carSandOn())carTrail(c,an);an.acc+=dtr;while(an.acc>=CAR.DT&&an.n<an.tot){const k=an.out.length;CARSND=true;carStep(an.P,an.out);CARSND=false;an.n++;if(an.dp&&an.n===an.dp.n)SFX.play('correct');an.acc-=CAR.DT;if(carSandOn())carTrail(c,an);for(let i=k;i<an.out.length;i++){const p=an.P.find(q=>q.id===an.out[i]);if(p){c.fx.push({x:p.x,y:p.y,t:p.t,a:t});SFX.play('pocket')}}}if(an.n>=an.tot){c.an=null;c.dirty=true;if(an.pre!==undefined){c.held=an.P.filter(p=>p.on&&p.id!==99).map(p=>({id:p.id,t:p.t,x:p.x,y:p.y}));c.hs=an.pre}}}
 carDraw(c,t)}
function carDot(g,x,y,r,t,col){if(CAR.hollow&&t===3){g.beginPath();g.arc(x+1.5,y+2.5,r,0,7);g.arc(x+1.5,y+2.5,r*.62,0,7,true);g.fillStyle='rgba(0,0,0,.3)';g.fill('evenodd');
  g.beginPath();g.arc(x,y,r,0,7);g.arc(x,y,r*.62,0,7,true);g.fillStyle=col;g.fill('evenodd');
  g.lineWidth=2;g.strokeStyle='#fff';g.beginPath();g.arc(x,y,r,0,7);g.stroke();g.strokeStyle='rgba(0,0,0,.55)';g.beginPath();g.arc(x,y,r*.62,0,7);g.stroke();
  g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=1.5;g.beginPath();g.arc(x,y,r*.81,Math.PI*1.1,Math.PI*1.7);g.stroke();return}
 g.beginPath();g.arc(x+1.5,y+2,r,0,7);g.fillStyle='rgba(0,0,0,.28)';g.fill();g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=t===3?col:['#f4efe2','#2b2622','#d33a2c'][t];g.fill();g.lineWidth=2;g.strokeStyle=t===1?'#000':t===3?'#fff':'#8a6a3a';g.stroke();g.beginPath();g.arc(x,y,r*.6,0,7);g.strokeStyle=t===1?'#666':t===2?'#7a1010':t===3?'rgba(255,255,255,.7)':'#b9a77f';g.lineWidth=1.5;g.stroke()}
