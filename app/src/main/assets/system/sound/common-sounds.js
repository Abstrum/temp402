// ===== SHARED: your turn, game won, game lost =====
(({tone,noise,add})=>add({
  turn(){tone(740,.07,{v:.07});tone(988,.1,{at:.07,v:.07})},
  win(){[523,659,784,1047].forEach((f,i)=>tone(f,i===3?.5:.16,{type:'triangle',at:i*.13,v:.16}))},
  lose(){[392,330,262].forEach((f,i)=>tone(f,.22,{type:'sawtooth',at:i*.18,v:.07}))}
}))(SFX);
