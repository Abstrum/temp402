function carStatic(g,cw,sd){if(carSandOn())return carSandStatic(g,cw,sd);const L=CAR.L,W=L+2*CAR.MR;g.setTransform(cw/W,0,0,cw/W,0,0);const fg=g.createLinearGradient(0,0,W,W);fg.addColorStop(0,'#7a4e26');fg.addColorStop(1,'#4a2d14');g.fillStyle=fg;g.fillRect(0,0,W,W);
 g.save();g.translate(W/2,W/2);g.rotate(((4-sd)%4)*Math.PI/2);g.translate(-L/2,-L/2);
 if(CAR.marble){const mg=g.createLinearGradient(0,0,L,L);mg.addColorStop(0,'#f4f1ea');mg.addColorStop(.5,'#e4e0d6');mg.addColorStop(1,'#f0ece3');g.fillStyle=mg;g.fillRect(0,0,L,L);
  let sd=7;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;g.save();g.beginPath();g.rect(0,0,L,L);g.clip();g.lineCap='round';
  for(let i=0;i<26;i++){let x=rn()*L,y=rn()*L,a=rn()*6.28;g.beginPath();g.moveTo(x,y);for(let k=0;k<9;k++){a+=(rn()-.5)*1.1;x+=Math.cos(a)*L*.07;y+=Math.sin(a)*L*.07;g.lineTo(x,y)}g.strokeStyle=i%5?'rgba(110,115,130,.13)':'rgba(70,75,90,.22)';g.lineWidth=i%5?1.2:2.2;g.stroke()}
  const gl=g.createLinearGradient(0,0,L,L*.6);gl.addColorStop(0,'rgba(255,255,255,.35)');gl.addColorStop(.35,'rgba(255,255,255,0)');gl.addColorStop(.7,'rgba(255,255,255,.12)');gl.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gl;g.fillRect(0,0,L,L);g.restore();g.strokeStyle='rgba(40,40,55,.6)'}
 else{g.fillStyle='#e9cf9c';g.fillRect(0,0,L,L);g.strokeStyle='rgba(60,35,10,.55)'}g.lineWidth=2;
 for(let k=0;k<4;k++){g.save();g.translate(L/2,L/2);g.rotate(k*Math.PI/2);g.translate(-L/2,-L/2);const y=L-CAR.BASE,r=CAR.RS+4;
  g.beginPath();g.moveTo(CAR.BX0,y-r);g.lineTo(L-CAR.BX0,y-r);g.moveTo(CAR.BX0,y+r);g.lineTo(L-CAR.BX0,y+r);g.moveTo(60*L/740,60*L/740);g.lineTo(200*L/740,200*L/740);g.stroke();
  [CAR.BX0,L-CAR.BX0].forEach(x=>{g.beginPath();g.arc(x,y,r,0,7);g.stroke();g.fillStyle='rgba(190,50,40,.8)';g.beginPath();g.arc(x,y,r-7,0,7);g.fill()});g.restore()}
 g.beginPath();g.arc(L/2,L/2,90*L/740,0,7);g.stroke();g.beginPath();g.arc(L/2,L/2,26*L/740,0,7);g.stroke();g.fillStyle='rgba(190,50,40,.8)';g.beginPath();g.arc(L/2,L/2,9,0,7);g.fill();
 CAR.PK.forEach(p=>{const rg=g.createRadialGradient(p[0],p[1],4,p[0],p[1],CAR.PR);rg.addColorStop(0,'#000');rg.addColorStop(1,'#2a2018');g.fillStyle=rg;g.beginPath();g.arc(p[0],p[1],CAR.PR,0,7);g.fill()});
 g.restore();g.fillStyle='rgba(0,0,0,.35)';g.fillRect(CAR.MR+8,W-CAR.MR+12,W-2*CAR.MR-16,10)}
function carDraw(c,t){const cv=c.cv,S=c.S,L=CAR.L,M=CAR.MR,W=L+2*M,cw=Math.round(Math.min(CAR.CW,(c.rw||cv.clientWidth)*Math.min(1.5,window.devicePixelRatio||1)));if(!cw)return;if(cv.width!==cw){cv.width=cw;cv.height=cw}
 if(!c.bg||c.bg.width!==cw||c.bsd!==c.sd){c.bg=document.createElement('canvas');c.bg.width=c.bg.height=cw;c.bsd=c.sd;carStatic(c.bg.getContext('2d'),cw,c.sd)}
 const g=c.x;g.setTransform(1,0,0,1,0,0);g.drawImage(c.bg,0,0);g.setTransform(cw/W,0,0,cw/W,0,0);
 g.save();g.translate(W/2,W/2);g.rotate(((4-c.sd)%4)*Math.PI/2);g.translate(-L/2,-L/2);
 if(carSandOn())g.drawImage(carTrailLayer(S),0,0,L,L);
 const an=c.an,stc=an?MPC[an.si]||'#888':'#888',list=an?an.P.filter(p=>p.on):carHeld(c)?c.held:S.pcs.map(p=>({id:p[0],t:p[1],x:p[2],y:p[3]}));
 {const d=an?(an.dp&&(an.dp.n<0||an.n<an.dp.n)?an.dp:null):S.pw?S.drop:null;if(d){const left=Math.max(0,(c.dend||0)-Date.now()),r=CPR+Math.sin(t/220)*2;
  const own=cpHas(d.t);g.save();if(!own){g.beginPath();g.arc(d.x,d.y,r,0,7);g.fillStyle='rgba(255,214,60,.85)';g.fill()}
  g.beginPath();g.arc(d.x,d.y,r+6,-Math.PI/2,-Math.PI/2+Math.PI*2*left/CPT);g.strokeStyle='#ff5a14';g.lineWidth=5;g.stroke();
  g.translate(d.x,d.y);g.rotate(c.sd*Math.PI/2);if(own)g.drawImage(CPI[d.t],-r,-r,r*2,r*2);else{g.font='28px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#000';g.fillText(CPW[d.t][0],0,2)}g.restore()}}
 list.forEach(p=>{carDot(g,p.x,p.y,p.t===3?CAR.RS:CAR.RC,p.t,stc);if(p.pass){g.beginPath();g.arc(p.x,p.y,CAR.RC+5,0,7);g.strokeStyle='#00d8ff';g.lineWidth=3;g.stroke()}});
 c.fx=c.fx.filter(f=>t-f.a<380);c.fx.forEach(f=>{const k=1-(t-f.a)/380;carDot(g,f.x,f.y,(f.t===3?CAR.RS:CAR.RC)*k,f.t,stc)});
 let pw=0;
 if(carLive(S)&&!an&&!carHeld(c)){
  if(S.turn===c.me){const s=carStrikerPos(c),r=CAR.RC+CAR.RS,bad=S.pcs.some(q=>{const ex=q[2]-s[0],ey=q[3]-s[1];return ex*ex+ey*ey<r*r}),col=MPC[c.me],a=c.aim;
   if(a)pw=carAimDraw(g,S,s,a.ox-a.cx,a.oy-a.cy,carOn(S,c.me,'g'),S.fog&&S.fog[c.me]);
   carDot(g,s[0],s[1],CAR.RS,3,col);if(bad){g.beginPath();g.arc(s[0],s[1],CAR.RS+4,0,7);g.strokeStyle='#e22';g.lineWidth=4;g.stroke()}
   if(a)carSend(c)}
  else{const sd=carSide(S,S.turn),rp=c.rp&&c.rp.sn===S.sn?c.rp:null,s=carAt(sd,rp?rp.l:0,rp?rp.f:.5);
   if(rp&&rp.a&&Date.now()-rp.t<1500)pw=carAimDraw(g,S,s,rp.a[0],rp.a[1],carOn(S,S.turn,'g'));
   g.globalAlpha=rp?.8:.35;carDot(g,s[0],s[1],CAR.RS,3,MPC[S.turn]||'#888');g.globalAlpha=1}}
 g.restore();
 if(pw>0){g.fillStyle='hsl('+(120-120*pw)+' 80% 45%)';g.fillRect(M+8,W-M+12,(W-2*M-16)*pw,10)}}
KS.cr=CRK;KS.kr=KRK;
