if(matchMedia('(prefers-reduced-motion:reduce)').matches){intro.style.display='none';playing=false;if(!KNOWN)setTimeout(showPick,300);setTimeout(bdShow,350)}else{playing=false;playIntro()}
addEventListener('hashchange',()=>route());route();
