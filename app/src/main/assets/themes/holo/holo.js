function holoize(k){if(theme!=='holo')return;let n=0;
 $$('.pagehead,.hero,.prose,#app section:not(.split),.card:not(.tile):not(.post),.split>div.rv:not(.card)',app).forEach(w=>{if(w.parentElement.closest('.hp'))return;
  const h=$('h1,h2,h3',w),t=w.classList.contains('hero')?'WELCOME TO CURRUM':w.classList.contains('pagehead')?'CHANNEL // '+(k||'home'):$('#tx',w)?'NEW TRANSMISSION':h?h.textContent.replace(/\s+/g,' ').slice(0,28):'SYSTEM STATUS';
  w.classList.add('hp');w.style.setProperty('--i',n);w.insertAdjacentHTML('afterbegin','<div class="hh"><span>'+t.toUpperCase()+' // '+(214+n*37)+'</span><i class="st">ACT</i></div>');n++});
 $$('.pagehead h1,.hero h1,h2',app).forEach(scramble)}
function scramble(el){const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),ns=[];let x;while(x=w.nextNode())ns.push([x,x.nodeValue]);const G='01<>/#_+=-',T=26;let f=0;
 const id=setInterval(()=>{f++;ns.forEach(([nd,o])=>{nd.nodeValue=[...o].map((c,i)=>c===' '||i<o.length*f/T?c:G[rnd(G.length)]).join('')});if(f>=T){clearInterval(id);ns.forEach(([nd,o])=>nd.nodeValue=o)}},32)}
app.addEventListener('click',e=>{const b=e.target.closest('.st');if(!b||theme!=='holo')return;const p=b.closest('.hp'),on=p.classList.toggle('stby');b.textContent=on?'STBY':'ACT'});
app.addEventListener('pointermove',e=>{if(theme!=='holo'||e.pointerType==='touch')return;const t=e.target.closest('.hp,.tile');
 $$('.hp,.tile',app).forEach(x=>{if(x!==t&&x.style.getPropertyValue('--ry')){x.style.removeProperty('--rx');x.style.removeProperty('--ry')}});
 if(!t)return;const r=t.getBoundingClientRect();t.style.setProperty('--ry',(((e.clientX-r.left)/r.width-.5)*6).toFixed(2)+'deg');t.style.setProperty('--rx',(-((e.clientY-r.top)/r.height-.5)*6).toFixed(2)+'deg')});
