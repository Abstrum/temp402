const hue=s=>[...s].reduce((a,c)=>a+c.charCodeAt(0)*7,0)%360;
let timers=[];
