// ---- Marine Breeze sand board (classic Carrom only) ----
const carSandOn=()=>theme==='marine'&&CAR.mode==='c';
const CARTR={k:'',cv:null};
function carTrailLayer(S){const k=(MP.R?MP.R.id:'')+'|'+(S.mid||0);if(CARTR.k!==k||!CARTR.cv){CARTR.k=k;CARTR.cv=document.createElement('canvas');CARTR.cv.width=CARTR.cv.height=CAR.L}return CARTR.cv}
function carTrail(c,an){const g=carTrailLayer(c.S).getContext('2d');if(!an.tp)an.tp={};
 an.P.forEach(p=>{const q=an.tp[p.id];if(!q){an.tp[p.id]=[p.x,p.y];return}const dx=p.x-q[0],dy=p.y-q[1],d=Math.hypot(dx,dy);if(d<(p.on&&an.n<an.tot?7:.5))return;
  const r=p.id===99?CAR.RS:CAR.RC,nx=-dy/d,ny=dx/d,line=(o,col,w)=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(q[0]+nx*o,q[1]+ny*o);g.lineTo(p.x+nx*o,p.y+ny*o);g.stroke()};
  line(0,'rgba(150,100,35,.09)',r*1.5);line(r*.75,'rgba(255,250,225,.22)',2.5);line(-r*.75,'rgba(120,75,20,.16)',2.5);q[0]=p.x;q[1]=p.y})}
function carSandStatic(g,cw,sd){const L=CAR.L,M=CAR.MR,W=L+2*M,k=L/740;g.setTransform(cw/W,0,0,cw/W,0,0);
 let z=11;const rn=()=>(z=(z*16807)%2147483647)/2147483647;
 const wd=g.createLinearGradient(0,0,W,W);wd.addColorStop(0,'#d9914a');wd.addColorStop(1,'#8f4f1c');g.fillStyle=wd;g.fillRect(0,0,W,W);
 g.strokeStyle='rgba(90,45,10,.35)';g.lineWidth=1.5;for(let i=0;i<4;i++){g.save();g.translate(W/2,W/2);g.rotate(i*Math.PI/2);g.translate(-W/2,-W/2);for(let y=6;y<M;y+=8){g.beginPath();g.moveTo(y,y);g.bezierCurveTo(W*.3,y+rn()*6-3,W*.7,y+rn()*6-3,W-y,y);g.stroke()}g.restore()}
 g.save();g.translate(W/2,W/2);g.rotate(((4-sd)%4)*Math.PI/2);g.translate(-L/2,-L/2);
 const sg=g.createRadialGradient(L/2,L/2,60,L/2,L/2,L*.75);sg.addColorStop(0,'#f7e3ac');sg.addColorStop(1,'#e5c47e');g.fillStyle=sg;g.fillRect(0,0,L,L);
 for(let y=24;y<L;y+=46){const p=rn()*6;[[0,'rgba(165,115,45,.13)'],[4,'rgba(255,249,222,.35)']].forEach(([o,col])=>{g.strokeStyle=col;g.lineWidth=4;g.beginPath();for(let x=0;x<=L;x+=20){const v=y+o+Math.sin(x/70+p)*8;x?g.lineTo(x,v):g.moveTo(x,v)}g.stroke()})}
 for(let i=0;i<9000;i++){g.fillStyle=['rgba(140,95,35,.32)','rgba(255,250,230,.6)','rgba(190,135,60,.3)'][i%3];const d=.8+rn()*1.7;g.fillRect(rn()*L,rn()*L,d,d)}
 const groove=draw=>{[[1.8,'rgba(255,250,228,.85)'],[0,'rgba(140,90,30,.7)']].forEach(([o,col])=>{g.save();g.translate(o,o);g.strokeStyle=col;g.lineWidth=2.5;g.beginPath();draw();g.stroke();g.restore()})};
 const y=L-CAR.BASE,r=CAR.RS+4;
 for(let i=0;i<4;i++){g.save();g.translate(L/2,L/2);g.rotate(i*Math.PI/2);g.translate(-L/2,-L/2);
  groove(()=>{g.moveTo(CAR.BX0,y-r);g.lineTo(L-CAR.BX0,y-r);g.moveTo(CAR.BX0,y+r);g.lineTo(L-CAR.BX0,y+r);g.moveTo(60*k,60*k);g.lineTo(200*k,200*k)});
  [CAR.BX0,L-CAR.BX0].forEach(x=>{groove(()=>g.arc(x,y,r,0,7));g.fillStyle='#e8734a';g.beginPath();g.arc(x,y,r-7,0,7);g.fill()});g.restore()}
 groove(()=>g.arc(L/2,L/2,90*k,0,7));groove(()=>g.arc(L/2,L/2,102*k,0,7));
 g.fillStyle='rgba(10,154,168,.35)';for(let i=0;i<16;i++){const a=i*Math.PI/8;g.beginPath();g.arc(L/2+Math.cos(a)*96*k,L/2+Math.sin(a)*96*k,3.5,0,7);g.fill()}
 CAR.PK.forEach(p=>{const h=g.createRadialGradient(p[0],p[1],3,p[0],p[1],CAR.PR+9);h.addColorStop(0,'#2a1604');h.addColorStop(.7,'#6b4416');h.addColorStop(.8,'#b98a42');h.addColorStop(1,'rgba(229,196,126,0)');g.fillStyle=h;g.beginPath();g.arc(p[0],p[1],CAR.PR+9,0,7);g.fill()});
 g.restore();g.fillStyle='rgba(60,30,5,.35)';g.fillRect(M+8,W-M+12,W-2*M-16,10)}
