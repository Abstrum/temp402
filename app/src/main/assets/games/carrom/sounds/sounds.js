// ===== CARROM / KARROM: collisions, wall bounce, pocketed, striker flick =====
(({tone,noise,add})=>add({
  hit(v){v=v==null?.5:v;tone(1100+Math.random()*300,.05,{type:'triangle',to:700,v:.05+.2*v});noise(.03,{hz:3000,v:.06+.14*v})},
  wall(v){v=v==null?.5:v;tone(300,.06,{to:200,v:.05+.12*v})},
  pocket(){tone(520,.2,{to:150,v:.2});noise(.1,{hz:500,v:.15});tone(260,.06,{type:'triangle',at:.22,v:.1})},
  flick(){noise(.06,{hz:2500,v:.2});tone(240,.08,{type:'triangle',to:120,v:.2})}
}))(SFX);
