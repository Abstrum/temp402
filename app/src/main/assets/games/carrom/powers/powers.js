const CPW={g:['𔓎','Poltergeist'],u:['𖤓','Ubique'],n:['⚛','Neutrino'],f:['𓁹','Fog of war']},CPR=24,CPT=45000;
function carClaimStep(P,d,T){const out=[];for(let n=1;n<=CAR.MAXSTEP;n++){const mv=carStep(P,out);if(P.some(p=>p.on&&p.id>0&&p.id!==99&&(p.vx||p.vy)&&carCol(p.id)===T&&Math.hypot(p.x-d.x,p.y-d.y)<p.r+CPR))return n;if(!mv)break}return -1}
function carSpawn(S){const L=CAR.L;for(let i=0;i<80;i++){const x=190+rnd(L-380),y=190+rnd(L-380);if(S.pcs.every(p=>Math.hypot(p[2]-x,p[3]-y)>CAR.RC+CPR+6))return{id:Date.now(),t:'gufn'[rnd(4)],x,y,left:CPT}}return null}
// your own art: drop ghost.png, ubique.png, fog.png into assets/games/carrom/powers/images (emoji is used if a file is missing)
const CPF={g:'ghost',u:'ubique',f:'fog',n:'neutrino'},CPI={};
for(const k in CPF){CPI[k]=new Image();CPI[k].src='games/carrom/powers/images/'+CPF[k]+'.png'}
const cpHas=k=>CPI[k].complete&&CPI[k].naturalWidth>0;
const cpIcon=k=>cpHas(k)?`<img src="${CPI[k].src}" alt="" style="width:20px;height:20px;object-fit:contain;vertical-align:middle">`:CPW[k][0];
const carWait=()=>8000+rnd(12000);
// tap once to arm, tap again (before the shot) to cancel and get the charge back
function carUse(S,si,p){const st=S.seats[si],inv=S.inv&&st&&S.inv[st.n];
 if(!S.pw||S.st!=='play'||S.turn!==si||S.fin||!CPW[p]||!inv)return false;
 const on=S.on&&S.on.si===si?S.on:(S.on={si}),nu=S.nu||(S.nu={});
 if(p==='n'?nu[st.n]:on[p]!==undefined){
  if(on.used&&on.used[p])return false;
  if(p==='n')delete nu[st.n];else{if(p==='f'&&S.fog)delete S.fog[on.f];delete on[p]}
  inv[p]=(inv[p]||0)+1;return true}
 if(!(inv[p]>0))return false;
 if(p==='f'){const n=S.seats.length;let j=(si+1)%n;for(let k=1;k<n&&carC(S,j)===carC(S,si);k++)j=(si+k+1)%n;
  S.fog=S.fog||{};if(S.seats[j].b||S.fog[j])return false;S.fog[j]=1;on.f=j;S.lg=st.n+' used Fog of war on '+S.seats[j].n}
 else if(p==='n')nu[st.n]=1;else on[p]=1;
 inv[p]--;return true}
// Neutrino coin came to rest on top of another: move it to the nearest free spot
function carSettle(P,a){a.pass=0;const L=CAR.L,free=(x,y)=>x>=a.r&&x<=L-a.r&&y>=a.r&&y<=L-a.r&&CAR.PK.every(k=>Math.hypot(x-k[0],y-k[1])>=CAR.PR)&&P.every(o=>o===a||!o.on||Math.hypot(x-o.x,y-o.y)>=a.r+o.r);
 if(P.every(o=>o===a||!o.on||Math.hypot(a.x-o.x,a.y-o.y)>=a.r+o.r))return;
 for(let r=1;r<L;r++)for(let k=0;k<48;k++){const t=k*Math.PI/24,x=a.x+r*Math.cos(t),y=a.y+r*Math.sin(t);if(free(x,y)){a.x=x;a.y=y;return}}}
