function sfxMp(S,R,me,K){const p=R._sx,sg=a=>a.reduce((n,r)=>n+r.filter(v=>v>=0).length,0),pp=K&&K.name==='La Pipopipette',car=K===CRK||K===KRK;
 const cur={st:S.st,turn:S.turn,ln:pp&&S.H?sg(S.H)+sg(S.V):0,bx:pp&&S.O?sg(S.O):0};R._sx=cur;if(p&&me>=0&&p.st==='play'&&cur.st==='over'&&(K.bs||K.wd)&&typeof S.win==='number'&&S.win>=0)Rec.add(gkey(K),S.win===me,S);if(!p||K.wd||K.wc||K.bs||me<0)return;
 if(p.st==='play'&&cur.st==='over'){const won=car?carC(S,me)===S.win:(typeof S.win==='number'&&S.win>=0)?S.win===me:S.sc?S.sc[me]===Math.max(...S.sc):true;Rec.add(gkey(K),won,S);SFX.play(won?'win':'lose');return}
 if(cur.st!=='play')return;
 if(pp&&cur.bx>p.bx)SFX.play('box');else if(pp&&cur.ln>p.ln)SFX.play('line');
 else if(!car&&cur.turn!==p.turn&&cur.turn===me)SFX.play('turn')}
