// ---- Carrom live win chance (heuristic estimate, not an exact solve) ----
// animated thermometer: nodes are built once and only updated, so the fill slides and the number counts
function carWinUi(w,p,side,nm){
 if(p==null){w.style.display='none';return}
 w.style.display='';
 if(!w._f){w.innerHTML='<div class="cpl"><span class="cpn"></span><span class="cpv">0%</span></div><div class="cpt"><i class="cpbulb"></i><div class="cptube"><i class="cpf"></i></div></div>';
  w._f=w.querySelector('.cpf');w._bu=w.querySelector('.cpbulb');w._v=w.querySelector('.cpv');w._n=w.querySelector('.cpn');w._p=0;w._k=0}
 w._n.textContent='Win chance \u00b7 '+nm;
 const col='hsl('+Math.round(p*1.15)+' 85% 48%)';
 w._f.style.background=col;w._bu.style.background=col;
 requestAnimationFrame(()=>{w._f.style.width=p+'%'});
 const from=w._p,k=++w._k;w._p=p;
 tween(1100,t=>{if(w._k!==k)return;const e=1-Math.pow(1-t,3);w._v.textContent=Math.round(from+(p-from)*e)+'%'})}
let CARPROB=store.get('carProb')!=='0';
function carProbUi(el){const c=el._c,S=c&&c.S,sw=el.querySelector('.cwin'),w=el.querySelector('.cpw');if(sw)sw.querySelector('input').checked=CARPROB;if(!w||!S)return;const side=carC(S,S.turn);carWinUi(w,CARPROB?carWinP(S):null,side,S.seats.filter((x,i)=>carC(S,i)===side).map(x=>x.n).join(' & '))}
// how easy coin q is for the seat whose striker line is rotated by sd (0..1)
function carEase(S,q,sd){const L=CAR.L,R=CAR.RC;
 const clear=(ax,ay,bx,by,w)=>{const dx=bx-ax,dy=by-ay,l2=dx*dx+dy*dy||1;return S.pcs.every(o=>{if(o===q)return true;const t=Math.max(0,Math.min(1,((o[2]-ax)*dx+(o[3]-ay)*dy)/l2));return Math.hypot(o[2]-ax-dx*t,o[3]-ay-dy*t)>=w})};
 let best=0;CAR.PK.forEach(pk=>{let ux=pk[0]-q[2],uy=pk[1]-q[3];const d=Math.hypot(ux,uy)||1;ux/=d;uy/=d;
  if(!clear(q[2],q[3],pk[0],pk[1],2*R))return;const gx=q[2]-ux*(R+CAR.RS),gy=q[3]-uy*(R+CAR.RS);
  for(let i=0;i<=8;i++){const s=carRot(CAR.BX0+(L-2*CAR.BX0)*i/8,L-CAR.BASE,sd),dx=gx-s[0],dy=gy-s[1],ln=Math.hypot(dx,dy)||1,cut=(dx*ux+dy*uy)/ln;
   if(cut<.3||!clear(s[0],s[1],gx,gy,R+CAR.RS))continue;const e=cut*Math.max(.15,1-(ln+d)/(1.8*L));if(e>best)best=e}});
 return best}
function carWinP(S){
 if(!S||!S.pcs||S.st!=='play'||S.fin)return null;
 const side=carC(S,S.turn),opp=1-side,n=S.seats.length,ow=S.owe||[0,0],q=S.q||{s:0,t:-1},ad=S.adj||[0,0];
 const info=(c,seat)=>{const sd=carSide(S,seat),es=S.pcs.filter(p=>p[1]===c).map(p=>carEase(S,p,sd));
  return{need:es.reduce((a,e)=>a+1-.5*e,0)+ow[c],best:es.length?Math.max(...es):0,left:es.length+ow[c]}};
 const me=info(side,S.turn),them=info(opp,(S.turn+1)%n);
 let qb=0;if(q.s===1)qb=q.t===side?.4:-.4;else if(q.s===2)qb=q.t===side?.7:-.7;
 // a lead matters more when few coins remain
 const k=2.2/Math.sqrt(2+me.left+them.left);
 const x=k*(them.need-me.need)+1.1*me.best-.35*them.best+qb+.5*(ad[side]-ad[opp]);
 return Math.min(97,Math.max(3,Math.round(100/(1+Math.exp(-x)))));
}
// deliberately poor shot used when a player has disconnected
function carDumb(S){const L=CAR.L,sd=carSide(S,S.turn),R2=CAR.RC+CAR.RS+1;
 for(let i=0;i<40;i++){const p=carRot(CAR.BX0+(L-2*CAR.BX0)*Math.random(),L-CAR.BASE,sd);
  if(!S.pcs.every(c=>Math.hypot(c[2]-p[0],c[3]-p[1])>=R2))continue;
  const a=Math.atan2(L/2-p[1],L/2-p[0])+(Math.random()-.5),v=500+Math.random()*500;
  return{t:'shot',x:p[0],y:p[1],vx:Math.cos(a)*v,vy:Math.sin(a)*v}}
 return null}
