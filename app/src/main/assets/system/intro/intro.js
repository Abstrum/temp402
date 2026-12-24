const mark='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="29" fill="#e9cf9c" stroke="#6b4019" stroke-width="6"/><circle cx="32" cy="32" r="12" fill="#d33a2c"/></svg>');
function setMark(){$('#nl').src=mark;const p=$('.plg img');if(p)p.src=mark}
const logoKey=()=>'l';
const intro=$('#intro'),app=$('#app');let playing=false,skip=false;
const KNOWN=['default','metal','marine','holo','aero','diesel'].includes(store.get('ldTheme'));
let noPick=KNOWN,pickDone=false;
function endIntro(){intro.classList.add('hide');if(!noPick)showPick();setTimeout(()=>{intro.style.display='none';playing=false;if(noPick){noPick=false;pick.classList.remove('show');pick.classList.add('gone')}},800)}
function playIntro(){if(playing)return;playing=true;const c=$('#cin');c.replaceWith(c.cloneNode(true));intro.style.display='grid';intro.offsetWidth;intro.classList.remove('hide');setTimeout(endIntro,3000)}
setMark();
$('#replay').onclick=e=>{e.preventDefault();$('#prof').close();playIntro()};
