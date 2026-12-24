// shared globals, plus Quartz (10 per win against real players)
const BRK=['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt'],BN=['Pixel','Orbit','Nimbus','Sprocket','Zephyr','Comet'];
let uid=rid(10),R=null,L=null;const Net={cs:[]},bdShow=()=>{},gmNote=()=>{},gmLayout=()=>'cards';
const inLG=()=>['#/games','#/carrom','#/carrom-classic','#/karrom'].includes(location.hash);
function loadMqtt(cb){if(window.mqtt)return cb();let d=false;const f=()=>{if(!d){d=true;cb()}};const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/mqtt@5.10.1/dist/mqtt.min.js';s.onload=f;s.onerror=f;document.head.append(s);setTimeout(f,6000)}
const qzKey=()=>cloudOn()&&Acct.S?'qzC':'qzL';
function qzShow(){$('#qz').textContent='💠 '+10*(+store.get(qzKey())||0)}
async function qzSync(){if(cloudOn()&&Acct.S){const s=Acct.S,d=await Acct.get();if(d&&d.st)store.set('qzC',d.st.carrom[0]+Acct.qget().filter(x=>x.u===s.uid&&x.g==='carrom'&&x.r==='w').length)}qzShow()}
addEventListener('load',()=>{const add=Rec.add;Rec.add=(g,won,S)=>{if(won&&S&&S.seats&&!S.seats.some(x=>x.b)){const k=qzKey();store.set(k,(+store.get(k)||0)+1);toast('+10 Quartz 💠');qzShow()}add(g,won,S)};qzSync();setInterval(qzSync,30000);setInterval(qzShow,1000)});
