function metalize(k,title){if(theme!=='metal')return;let n=0;
 $$('.pagehead,.hero,.prose,#app section:not(.split),.card:not(.tile):not(.post),.split>div.rv:not(.card)',app).forEach(w=>{if(w.parentElement.closest('.win'))return;
  const h=$('h1,h2,h3',w),t=w.classList.contains('hero')?'Welcome to currum':w.classList.contains('pagehead')?'Channel · '+(k||'home'):$('#tx',w)?'New transmission':h?h.textContent.replace(/\s+/g,' '):'System status';
  w.classList.add('win');w.style.setProperty('--i',n++);w.insertAdjacentHTML('afterbegin','<div class="tb"><i class="grip"></i><span>'+t+'</span><i class="knob" title="Shade / unshade"></i></div>')});}
app.addEventListener('click',e=>{if(theme==='metal'&&e.target.classList.contains('knob'))e.target.closest('.win').classList.toggle('shade')});
app.addEventListener('dblclick',e=>{const t=e.target.closest('.tb');if(t&&theme==='metal')t.parentElement.classList.toggle('shade')});
