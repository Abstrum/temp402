// ---- sound effects (Web Audio synth, no files). Wordle and Buckshot keep their own sounds. ----
const SFX=(()=>{let ac=null,mu=false;const last={};try{mu=localStorage.getItem('sfx-mute')==='1'}catch(e){}
 const ctx=()=>{if(mu)return null;try{const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;ac=ac||new A();if(ac.state==='suspended')ac.resume();return ac}catch(e){return null}};
 const tone=(f,d,o={})=>{const c=ctx();if(!c)return;const t=c.currentTime+(o.at||0),os=c.createOscillator(),g=c.createGain(),v=o.v==null?.12:o.v;os.type=o.type||'sine';os.frequency.setValueAtTime(f,t);if(o.to)os.frequency.exponentialRampToValueAtTime(o.to,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,v),t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+d);os.connect(g);g.connect(c.destination);os.start(t);os.stop(t+d+.03)};
 const noise=(d,o={})=>{const c=ctx();if(!c)return;const t=c.currentTime+(o.at||0),n=Math.max(1,c.sampleRate*d|0),b=c.createBuffer(1,n,c.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n);const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=b;f.type=o.f||'bandpass';f.frequency.value=o.hz||1800;g.gain.value=o.v==null?.2:o.v;s.connect(f);f.connect(g);g.connect(c.destination);s.start(t)};
 const FX={};
 const GAP={hit:30,wall:45,step:70,pocket:80};
 const api={tone,noise,add(o){Object.assign(FX,o)},play(n,a){if(mu||!FX[n])return;const t=Date.now();if(t-(last[n]||0)<(GAP[n]||0))return;last[n]=t;try{FX[n](a)}catch(e){}},
  get muted(){return mu},toggle(){mu=!mu;try{localStorage.setItem('sfx-mute',mu?'1':'0')}catch(e){}if(!mu)ctx();return mu}};
 addEventListener('pointerdown',()=>{ctx()},{once:true,passive:true});return api})();
(()=>{const b=document.createElement('button');b.id='sfxb';b.type='button';b.setAttribute('aria-label','Sound on or off');const u=()=>{b.textContent=SFX.muted?'🔇':'🔊'};u();b.onclick=()=>{SFX.toggle();u();if(!SFX.muted)SFX.play('turn')};document.body.append(b)})();
