// ---- themes ----
let theme='metal';const NAMES={default:'Scrap Paper',metal:'Metal Oxygen',marine:'Marine Breeze',holo:'Holographic',aero:'Frutiger Aero Eco',diesel:'Dieselpunk'};
function applyTheme(t){theme=NAMES[t]?t:'metal';document.documentElement.dataset.theme=theme;if(NAMES[t])store.set('ldTheme',theme);$$('.tbtn').forEach(b=>b.textContent='◐');setMark();$('meta[name=theme-color]').content={default:'#f6f4ee',metal:'#1d5cae',marine:'#57c5f2',holo:'#04080a',aero:'#4fb0ee',diesel:'#8d5722'}[theme];$$('.pc').forEach(c=>{c.classList.toggle('cur',c.dataset.t===theme);$('em',c).textContent=c.dataset.t===theme?'● Current':''})}
function setTheme(t,cb){const f=document.createElement('div');f.className='flash';document.body.append(f);setTimeout(()=>{applyTheme(t);route(true);if(cb)cb()},400);setTimeout(()=>f.remove(),950)}
const pick=$('#pick');
function showPick(){pSync();pick.classList.remove('gone');pick.offsetWidth;pick.classList.add('show');pLay()}
function hidePick(){pick.classList.remove('show');setTimeout(()=>pick.classList.add('gone'),520)}
const pst=$('#pst'),pcs=[...pst.children],pn=pcs.length;let ppos=0,pCur=-1,pAnim=0,pDrag=null,pWl=0;
const pStep=()=>(pcs[0].offsetWidth||260)*.45;
function pLay(){pcs.forEach((c,i)=>{let d=(((i-ppos)%pn)+pn)%pn;if(d>pn/2)d-=pn;const a=Math.abs(d),o=Math.max(0,1-.4*a);c.style.transform='translateX('+(d*32).toFixed(2)+'%) translateY('+(a*2).toFixed(1)+'%) scale('+(1-.1*Math.min(a,2.2)).toFixed(3)+')';c.style.opacity=o.toFixed(3);c.style.zIndex=20-Math.round(a*4);c.style.pointerEvents=o<.05?'none':''});
 const ci=((Math.round(ppos)%pn)+pn)%pn;if(ci!==pCur){pCur=ci;pcs.forEach((c,i)=>c.classList.toggle('mid',i===ci));$('#pnm').textContent=NAMES[pcs[ci].dataset.t]}}
function pSync(){ppos=Math.max(0,pcs.findIndex(c=>c.dataset.t===theme));pCur=-1;pcs.forEach(c=>c.classList.toggle('cur',c.dataset.t===theme));
 if(!$('.plg img')){const c=new Image();c.alt='';$('.plg').append(c);setMark()}}
function pGo(t){cancelAnimationFrame(pAnim);const a=ppos,t0=performance.now(),dur=Math.min(560,220+Math.abs(t-a)*140),f=now=>{let k=Math.min(1,(now-t0)/dur);k=1-Math.pow(1-k,3);ppos=a+(t-a)*k;pLay();if(k<1)pAnim=requestAnimationFrame(f)};pAnim=requestAnimationFrame(f)}
pst.onpointerdown=e=>{cancelAnimationFrame(pAnim);pDrag={x:e.clientX,p:ppos,lx:e.clientX,lt:performance.now(),v:0,m:0,c:e.target.closest('.pc')};try{pst.setPointerCapture(e.pointerId)}catch{}};
pst.onpointermove=e=>{const d=pDrag;if(!d)return;const dx=e.clientX-d.x,now=performance.now(),dt=now-d.lt;d.m=Math.max(d.m,Math.abs(dx));if(dt>0)d.v=.75*d.v+.25*((e.clientX-d.lx)/dt);d.lx=e.clientX;d.lt=now;ppos=d.p-dx/pStep();pLay()};
pst.onpointerup=pst.onpointercancel=()=>{const d=pDrag;if(!d)return;pDrag=null;
 if(d.m<6&&d.c){let q=(((pcs.indexOf(d.c)-ppos)%pn)+pn)%pn;if(q>pn/2)q-=pn;pGo(Math.round(ppos+q));return}
 pGo(Math.round(ppos+Math.max(-.3,Math.min(.3,-d.v*220/pStep()))))};
pst.addEventListener('wheel',e=>{e.preventDefault();if(pWl)return;const d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;if(Math.abs(d)<4)return;pWl=1;setTimeout(()=>pWl=0,260);pGo(Math.round(ppos)+(d>0?1:-1))},{passive:false});
addEventListener('keydown',e=>{if(!pick.classList.contains('show'))return;if(e.key==='ArrowRight')pGo(Math.round(ppos)+1);else if(e.key==='ArrowLeft')pGo(Math.round(ppos)-1);else if(e.key==='Enter'&&!e.target.closest('button'))$('#pent').click()});
$('#pent').onclick=()=>{if(!pick.classList.contains('show'))return;const t=pcs[pCur<0?0:pCur].dataset.t;store.set('ldTheme',t);const first=!pickDone;pickDone=true;if((first||t!==theme)&&!matchMedia('(prefers-reduced-motion:reduce)').matches){noPick=true;if(t!==theme){applyTheme(t);route(true)}playIntro();setTimeout(()=>{pick.classList.remove('show');pick.classList.add('gone')},950);return}hidePick();if(t!==theme)setTimeout(()=>setTheme(t),250)};
$$('.tbtn').forEach(b=>b.onclick=showPick);
applyTheme(store.get('ldTheme'));
let raf=0;addEventListener('pointermove',e=>{if(theme!=='holo'||raf||e.pointerType==='touch')return;raf=requestAnimationFrame(()=>{raf=0;const r=document.documentElement.style;r.setProperty('--sx',(e.clientX/innerWidth*2-1).toFixed(2));r.setProperty('--sy',(e.clientY/innerHeight*2-1).toFixed(2))})});
