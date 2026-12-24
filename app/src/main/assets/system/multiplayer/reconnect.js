// ---- coming back from another app / a call: stay in the room, reconnect, carry on ----
let hidAt=0;
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){hidAt=Date.now();return}
 const now=Date.now(),away=hidAt?now-hidAt:0;hidAt=0;
 if(L){if(R){R.rx=now;if(R.host&&R.seen){Object.keys(R.seen).forEach(u=>R.seen[u]=now);R.t0=now}}
  if(Net.mode==='mqtt'||!Net.cs.length){if(!Net.cs.length||away>15000)netRecon();else beat()}}
 if(MP.R){MP.R.rx=now;if(MP.R.host)MP.R.hb=0}
 if(MP.k&&!Bus.busy&&Bus.mode!=='local'||(MP.k&&!Bus.c&&!Bus.busy)){if(!Bus.c||away>15000){if(Bus.c){const c=Bus.c;Bus.c=null;try{c.end(true)}catch{}}Bus.start()}}
});

loadMqtt(()=>Bus.start());
let _ig=false;setInterval(()=>{const g=!!inGame();if(g!==_ig){_ig=g;document.body.classList.toggle('ingame',g)}},250);
