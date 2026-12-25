// shared globals, plus Quartz (10 per win against real players)
const BRK=['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt'],BN=['Pixel','Orbit','Nimbus','Sprocket','Zephyr','Comet'];
let uid=rid(10),R=null,L=null;const Net={cs:[]},bdShow=()=>{},gmNote=()=>{},gmLayout=()=>'cards';
const inLG=()=>['#/games','#/carrom','#/carrom-classic','#/karrom'].includes(location.hash);
function loadMqtt(cb){if(window.mqtt)return cb();let d=false;const f=()=>{if(!d){d=true;cb()}};const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/mqtt@5.10.1/dist/mqtt.min.js';s.onload=f;s.onerror=f;document.head.append(s);setTimeout(f,6000)}
const qzKey=()=>cloudOn()&&Acct.S?'qzC':'qzL';
// your own icon: system/core/quartz.png (falls back to the emoji until you add it)
const qzIcon='<img class="qzi" src="system/core/quartz.png" alt="💠">',qzMine=()=>10*(+store.get(qzKey())||0)+(+store.get(qzKey()+'G')||0);
// daily gift: 1-5 quartz once per calendar day, kept apart from win quartz so cloud sync never overwrites it
const qzDay=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')},qzClaimed=()=>(store.get(qzKey()+'D')||'')>=qzDay();
function qzClaim(){if(qzClaimed())return 0;const n=1+rnd(5),k=qzKey();store.set(k+'D',qzDay());store.set(k+'G',(+store.get(k+'G')||0)+n);qzShow();return n}
document.addEventListener('error',e=>{if(e.target.classList&&e.target.classList.contains('qzi'))e.target.replaceWith('💠')},true);
function qzShow(){const q=$('#qz'),n=qzMine();if(q._n!==n){q._n=n;q.innerHTML=qzIcon+' '+n}}
// 10 quartz fly from the board into the vault (the counter at the top)
function qzFly(){const cv=[...document.querySelectorAll('canvas.crc')].find(e=>e.offsetParent),b=cv?cv.getBoundingClientRect():{left:0,top:0,width:innerWidth,height:innerHeight};
 let to=$('#qz').getBoundingClientRect(),vault=null;
 if(!to.width||to.bottom<0||to.top>innerHeight){vault=document.createElement('div');vault.className='qzvault';vault.innerHTML=qzIcon+' '+qzMine();document.body.append(vault);to=vault.getBoundingClientRect()}
 for(let i=0;i<10;i++){const c=document.createElement('span');c.className='qzfly';c.innerHTML=qzIcon;document.body.append(c);
  const x=b.left+b.width*(.3+Math.random()*.4)-11,y=b.top+b.height*(.3+Math.random()*.4)-11;c.style.left=x+'px';c.style.top=y+'px';
  c.animate([{transform:'translate(0,0) scale(1.3)',opacity:1},{transform:`translate(${to.left+to.width/2-11-x}px,${to.top+to.height/2-11-y}px) scale(.6)`,opacity:1}],{duration:500,delay:i*60,easing:'cubic-bezier(.5,0,.9,.5)',fill:'both'}).onfinish=()=>c.remove()}
 if(vault)setTimeout(()=>vault.remove(),1800)}
async function qzSync(){if(cloudOn()&&Acct.S){const s=Acct.S,d=await Acct.get();if(d&&d.st)store.set('qzC',d.st.carrom[0]+Acct.qget().filter(x=>x.u===s.uid&&x.g==='carrom'&&x.r==='w').length)}qzShow()}
addEventListener('load',()=>{const add=Rec.add;Rec.add=(g,won,S)=>{if(won&&S&&S.seats&&!S.seats.some(x=>x.b)){const k=qzKey();store.set(k,(+store.get(k)||0)+1);toast('+10 Quartz');qzShow();qzFly()}add(g,won,S)};qzSync();setInterval(qzSync,30000);setInterval(qzShow,1000)});
