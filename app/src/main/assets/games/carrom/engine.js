// ---- Carrom: turn-based, host-resolved deterministic physics; every client replays the shot locally ----
let CARSND=false,CARHK=null;
const CAR={DT:1/240};
const CAR_C={mode:'c',L:740,RC:16,RS:20,PR:32,VMAX:2600,BASE:105,BX0:150,MAXSTEP:2900,PULL:230,MR:34,FK:.9953,FC:.6,WR:.78,CE:1.9,SM:2.6,PO:12,CW:600,hollow:0,marble:0,nf:0};
// Karrom (Pakistani style): bigger polished marble board, hollow ring striker, slower striker, slipperier everything
const CAR_K={mode:'k',L:900,RC:16,RS:31,PR:27,VMAX:2000,BASE:128,BX0:185,MAXSTEP:5200,PULL:290,MR:12,FK:.9974,FC:.28,WR:.86,CE:1.93,SM:2.9,PO:14,CW:900,hollow:1,marble:1,nf:1};
function carCfg(m){Object.assign(CAR,m==='k'?CAR_K:CAR_C);CAR.PK=[[CAR.PO,CAR.PO],[CAR.L-CAR.PO,CAR.PO],[CAR.PO,CAR.L-CAR.PO],[CAR.L-CAR.PO,CAR.L-CAR.PO]]}
carCfg('c');
const carCol=id=>id===0?2:(id<=9?0:1);
const carRot=(x,y,k)=>{const L=CAR.L;for(k=((k%4)+4)%4;k>0;k--){const t=x;x=L-y;y=t}return[x,y]};
// colour (0 white, 1 black) of a seat. S.flip swaps colours, so the host has no fixed colour
const carC=(S,i)=>(i%2)^(S.flip||0);
const carSide=(S,i)=>S.seats.length===2?(i?2:0):i;
const carMk=pcs=>pcs.map(p=>({id:p[0],t:p[1],x:p[2],y:p[3],vx:0,vy:0,r:CAR.RC,m:1,on:1}));
const carStk=(x,y,vx,vy)=>({id:99,t:3,x,y,vx,vy,r:CAR.RS,m:CAR.SM,on:1});
function carStep(P,out){const dt=CAR.DT,L=CAR.L,n=P.length;let mv=false;
 for(let i=0;i<n;i++){const a=P[i];if(!a.on)continue;a.x+=a.vx*dt;a.y+=a.vy*dt;
  if(!(CAR.nf&&a.id===99))for(let k=0;k<4;k++){const dx=a.x-CAR.PK[k][0],dy=a.y-CAR.PK[k][1];if(dx*dx+dy*dy<CAR.PR*CAR.PR){a.on=0;a.vx=0;a.vy=0;out.push(a.id);break}}
  if(!a.on)continue;const r=a.r;
  if(a.x<r){a.x=r;a.vx=Math.abs(a.vx)*CAR.WR;CARHK&&CARHK.w(a);CARSND&&SFX.play('wall',Math.min(1,a.vx/CAR.VMAX*2))}else if(a.x>L-r){a.x=L-r;a.vx=-Math.abs(a.vx)*CAR.WR;CARHK&&CARHK.w(a);CARSND&&SFX.play('wall',Math.min(1,-a.vx/CAR.VMAX*2))}
  if(a.y<r){a.y=r;a.vy=Math.abs(a.vy)*CAR.WR;CARHK&&CARHK.w(a);CARSND&&SFX.play('wall',Math.min(1,a.vy/CAR.VMAX*2))}else if(a.y>L-r){a.y=L-r;a.vy=-Math.abs(a.vy)*CAR.WR;CARHK&&CARHK.w(a);CARSND&&SFX.play('wall',Math.min(1,-a.vy/CAR.VMAX*2))}
  const s2=a.vx*a.vx+a.vy*a.vy;if(s2>0){const s=Math.sqrt(s2),q=s*CAR.FK-CAR.FC;if(q<=5){a.vx=0;a.vy=0}else{const f=q/s;a.vx*=f;a.vy*=f;mv=true}}}
 {const g=P[n-1];if(g&&g.gh&&g.gh!==1&&(!g.gh.on||Math.hypot(g.x-g.gh.x,g.y-g.gh.y)>=g.r+g.gh.r))g.gh=0}
 for(let i=0;i<n;i++){const a=P[i];if(!a.on)continue;for(let j=i+1;j<n;j++){const b=P[j];if(!b.on||(a.vx===0&&a.vy===0&&b.vx===0&&b.vy===0))continue;
  const dx=b.x-a.x,dy=b.y-a.y,rr=a.r+b.r,d2=dx*dx+dy*dy;if(d2>=rr*rr)continue;
  {const g=a.id===99?a:b.id===99?b:null;if(g&&g.gh){const o=g===a?b:a;if(g.gh===1)g.gh=o;if(g.gh===o)continue}}
  if((a.pass||b.pass)&&a.id!==99&&b.id!==99)continue; // neutrino coin goes through coins
  // the striker's first real contact decides the neutrino: own coin uses it, anything else keeps it
  {const g=a.id===99?a:b.id===99?b:null;if(g&&g.nu!=null){const o=g===a?b:a;if(carCol(o.id)===g.nu){o.pass=1;g.nuHit=1}g.nu=null}}
  let d=Math.sqrt(d2),nx=1,ny=0;if(d>1e-6){nx=dx/d;ny=dy/d}
  const ia=1/a.m,ib=1/b.m,ov=rr-d,sm=ia+ib;a.x-=nx*ov*ia/sm;a.y-=ny*ov*ia/sm;b.x+=nx*ov*ib/sm;b.y+=ny*ov*ib/sm;
  const rv=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(rv<0){CARHK&&CARHK.h(a,b);CARSND&&SFX.play('hit',Math.min(1,-rv/CAR.VMAX*2));const J=-CAR.CE*rv/sm;a.vx-=J*nx*ia;a.vy-=J*ny*ia;b.vx+=J*nx*ib;b.vy+=J*ny*ib;mv=true}}}
 for(const a of P)if(a.on&&a.pass&&!a.vx&&!a.vy)carSettle(P,a); // after all pushes of this step
 return mv}
function carRun(P){const out=[];let n=0;while(n<CAR.MAXSTEP){n++;if(!carStep(P,out))break}P.forEach(p=>{p.vx=0;p.vy=0});return{n,out}}
function carTry(pcs,x,y,vx,vy){const P=carMk(pcs);P.push(carStk(x,y,vx,vy));return carRun(P).out}
// Fair, shuffled carrom layouts. Every shape is point-symmetric about the queen, so a coin
// at p and its twin at -p are always opposite colours: both seated players face the identical position.
function carLayout(){
 const c=CAR.L/2,d=2*CAR.RC+.8,TAU=Math.PI*2,s3=Math.sqrt(3)/2,PI=Math.PI;
 const pol=(r,a)=>[r*Math.cos(a),r*Math.sin(a)],ring=(n,r,o)=>Array.from({length:n},(_,k)=>pol(r,(o||0)+k*TAU/n));
 const arms=(n,o,from,to,extra)=>{const o2=[];for(let m=0;m<n;m++)for(let k=from;k<=to;k++)o2.push(pol(k,(o||0)+m*TAU/n));return o2};
 const SH={
  classic:()=>[...ring(6,1,PI/2),...ring(6,2,PI/2),...ring(6,Math.sqrt(3),PI/2+PI/6)],
  rings:()=>[...ring(6,1,0),...ring(12,2,PI/12)],
  circle:()=>ring(18,3.02,0),
  hexagon:()=>{const o=[];for(let m=0;m<6;m++){const a=pol(3,m*PI/3),b=pol(3,(m+1)*PI/3);for(let k=0;k<3;k++)o.push([a[0]+(b[0]-a[0])*k/3,a[1]+(b[1]-a[1])*k/3])}return o},
  snowflake:()=>arms(6,0,1,3),
  plus:()=>[...arms(4,0,1,4),[1,1],[-1,-1]],
  cross:()=>[...arms(4,PI/4,1,4),pol(5,PI/4),pol(5,PI/4+PI)],
  brick:()=>{const o=[];for(let i=1;i<=3;i++){o.push([i,0],[-i,0])}for(const y of[-s3,s3])for(let i=0;i<3;i++){o.push([i+.5,y],[-i-.5,y])}return o},
  twin:()=>{const o=[];for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){o.push([2.45+i,j],[-2.45-i,-j])}return o},
  galaxy:()=>{const a=[];let th=0;const rr=t=>1.05+.42*t;for(let k=0;k<9;k++){a.push(pol(rr(th),th));let s=0,t2=th;while(s<1.06){t2+=.01;s=Math.hypot(pol(rr(t2),t2)[0]-a[k][0],pol(rr(t2),t2)[1]-a[k][1])}th=t2}return a.flatMap(p=>[p,[-p[0],-p[1]]])},
  scatter:()=>{for(let tr=0;tr<400;tr++){const s=[];let ok=true;for(let k=0;k<9&&ok;k++){let f=0;for(let q=0;q<300&&!f;q++){const r=1.5+Math.sqrt(Math.random())*2.9,a=Math.random()*TAU,p=pol(r,a);if(s.every(u=>Math.hypot(u[0]-p[0],u[1]-p[1])>1.08&&Math.hypot(u[0]+p[0],u[1]+p[1])>1.08)){s.push(p);f=1}}if(!f)ok=false}if(ok&&s.length===9)return s.flatMap(p=>[p,[-p[0],-p[1]]])}return SH.classic()}
 };
 const names=Object.keys(SH);return carLayout.build(SH[names[rnd(names.length)]](),c,d)}
carLayout.build=function(pts,c,d){
 const used=new Array(pts.length).fill(0),reps=[];
 for(let i=0;i<pts.length;i++){if(used[i])continue;let j=-1;for(let k=0;k<pts.length;k++)if(k!==i&&!used[k]&&Math.hypot(pts[i][0]+pts[k][0],pts[i][1]+pts[k][1])<1e-6){j=k;break}
  if(j<0)continue;used[i]=used[j]=1;let p=pts[i],q=pts[j],a=Math.atan2(p[1],p[0]);if(a<0||a>=Math.PI-1e-9){const t=p;p=q;q=t;a=Math.atan2(p[1],p[0])}reps.push({p,q,a:Math.round(a*1e4)/1e4,r:Math.hypot(p[0],p[1])})}
 reps.sort((u,v)=>u.a-v.a||u.r-v.r);
 const flip=rnd(2),mir=rnd(2)?-1:1,ang=Math.random()*Math.PI*2,sc=1+Math.random()*.12,co=Math.cos(ang),si=Math.sin(ang),W=[],B=[];
 reps.forEach((e,i)=>{const w=(i+flip)%2?e.q:e.p,b=(i+flip)%2?e.p:e.q;W.push(w);B.push(b)});
 const T=p=>{const x=p[0]*d*sc,y=p[1]*mir*d*sc;return[c+x*co-y*si,c+x*si+y*co]};
 const out=[[0,2,c,c]];W.forEach((p,i)=>{const t=T(p);out.push([1+i,0,t[0],t[1]])});B.forEach((p,i)=>{const t=T(p);out.push([10+i,1,t[0],t[1]])});
 return out.map(q=>[q[0],carCol(q[0]),Math.round(q[2]*100)/100,Math.round(q[3]*100)/100]).sort((a,b)=>a[0]-b[0])};
function carBack(S,id){const c=CAR.L/2,m=2*CAR.RC+1,free=(x,y)=>S.pcs.every(p=>{const dx=p[2]-x,dy=p[3]-y;return dx*dx+dy*dy>=m*m});let pos=null;
 if(free(c,c))pos=[c,c];else for(let r=18;r<=260&&!pos;r+=18){const n=Math.max(6,Math.round(r*.35));for(let k=0;k<n;k++){const a=k/n*2*Math.PI,x=c+r*Math.cos(a),y=c+r*Math.sin(a);if(free(x,y)){pos=[x,y];break}}}
 if(!pos)pos=[c,c];S.pcs.push([id,carCol(id),Math.round(pos[0]*100)/100,Math.round(pos[1]*100)/100]);S.pcs.sort((a,b)=>a[0]-b[0])}
