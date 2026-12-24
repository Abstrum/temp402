// ---- persistent bus (social + new games) ----
const SOC='schlerium/v1/social',TAGS=['art','code','games','scraps'];
const uhue=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))>>>0;return h%360};
const inGame=()=>!!R||!!MP.R;
const Bus={c:null,bc:null,subs:new Map(),seen:new Set(),sq:0,mode:'',bi:0,busy:false,ups:new Set(),
 start(){if(this.c||this.busy)return;this.busy=true;this.bi=0;this.next()},
 next(){if(!window.mqtt||this.bi>=BRK.length)return this.fb();const url=BRK[this.bi++];let c,t,done=false;
  try{c=mqtt.connect(url,{clientId:'sb_'+uid+'_'+rid(4),clean:true,connectTimeout:5000,reconnectPeriod:0,keepalive:30})}catch{return this.next()}
  const fail=()=>{if(done)return;done=true;clearTimeout(t);try{c.end(true)}catch{}this.next()};
  t=setTimeout(fail,6500);
  c.on('connect',()=>{if(done)return;done=true;clearTimeout(t);this.c=c;this.busy=false;this.mode='mqtt';this.subs.forEach((f,tp)=>c.subscribe(tp));this.fire()});
  c.on('message',(tp,p)=>{try{this.rx(tp,JSON.parse(p.toString()))}catch{}});
  c.on('error',()=>fail());
  c.on('close',()=>{if(!done)return fail();if(this.c===c){this.c=null;this.mode=this.bc?'local':'';this.fire();setTimeout(()=>this.start(),3000)}})},
 fb(){this.busy=false;if(!this.bc){try{this.bc=new BroadcastChannel('schlerium-v2');this.bc.onmessage=e=>{const d=e.data;if(d&&d.t)this.rx(d.t,d.m)}}catch{}}this.mode=this.bc?'local':'';this.fire();setTimeout(()=>{if(!this.c)this.start()},15000)},
 rx(tp,m){if(!m||typeof m!=='object')return;if(m.i){if(this.seen.has(m.i))return;this.seen.add(m.i);if(this.seen.size>600)this.seen.delete(this.seen.values().next().value)}const f=this.subs.get(tp);if(f)f(m,tp)},
 fire(){this.ups.forEach(f=>{try{f(this.mode)}catch{}})},
 sub(tp,f){this.subs.set(tp,f);if(this.c)this.c.subscribe(tp)},
 unsub(tp){this.subs.delete(tp);if(this.c)this.c.unsubscribe(tp)},
 pub(tp,m){m={...m,u:uid,i:uid+'.'+(++this.sq)};if(this.c&&this.c.connected)this.c.publish(tp,JSON.stringify(m));else if(this.bc)this.bc.postMessage({t:tp,m})}};
