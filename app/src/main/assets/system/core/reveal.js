// ---- router ----
let first=true;
function reveal(){const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);e.target.classList.add('on');const n=$('[data-n]',e.target);if(n){const T=+n.dataset.n,d=+n.dataset.d;tween(1400,t=>n.textContent=(T*(1-Math.pow(1-t,3))).toLocaleString(undefined,{minimumFractionDigits:d,maximumFractionDigits:d}))}}),{threshold:.15});$$('.rv',app).forEach(e=>io.observe(e))}
