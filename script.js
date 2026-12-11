const nav=document.querySelector('.nav'), menu=document.querySelector('.menu');
menu?.addEventListener('click',()=>nav.classList.toggle('open'));
document.querySelectorAll('.nav nav a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const glow=document.querySelector('.cursor-glow');
window.addEventListener('pointermove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px'});
document.querySelectorAll('.stats strong').forEach(el=>{
  const text=el.textContent, match=text.match(/(\d+)/);
  if(!match)return; const target=+match[1]; let n=0;
  const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){const t=setInterval(()=>{n=Math.min(target,n+1);el.textContent=n+'+';if(n===target)clearInterval(t)},70);io.disconnect()}});
  io.observe(el);
});
