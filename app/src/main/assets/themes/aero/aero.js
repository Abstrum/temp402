function aeroize(k){
 const ad=$('#addr');if(ad)ad.innerHTML='<i></i><span class="dm">currum.net/</span><b>'+(k||'home')+'</b>';
 if(theme!=='aero')return;let n=0;
 $$('.pagehead,.hero,.prose,#app section:not(.split),.card:not(.tile):not(.post),.split>div.rv:not(.card)',app).forEach(w=>{if(w.parentElement.closest('.ap'))return;
  const h=$('h1,h2,h3',w),t=w.classList.contains('hero')?'Welcome':w.classList.contains('pagehead')?(k||'home'):$('#tx',w)?'New post':h?h.textContent.replace(/\s+/g,' ').slice(0,30):'Status';
  w.classList.add('ap');w.style.setProperty('--i',n++);w.insertAdjacentHTML('afterbegin','<button class="al" type="button"><i></i>'+t+'<s>▾</s></button>')})}
app.addEventListener('click',e=>{const b=e.target.closest('.al');if(b&&theme==='aero')b.parentElement.classList.toggle('fold')});
$('#ob').onclick=()=>history.back();$('#of').onclick=()=>history.forward();
addEventListener('pointerdown',e=>{if(theme!=='aero')return;for(let i=0;i<3;i++){const b=document.createElement('i'),s=8+rnd(16);b.className='bub';b.style.cssText=`left:${e.clientX-s/2+rnd(30)-15}px;top:${e.clientY-s/2}px;width:${s}px;height:${s}px;--dx:${rnd(60)-30}px;animation-delay:${i*70}ms`;document.body.append(b);setTimeout(()=>b.remove(),1900)}});
