/* ALLUS · site institucional · menu, tema e entrada suave (respeita prefers-reduced-motion) */
(function(){
  const b=document.querySelector('.menu-btn'),m=document.getElementById('menu');
  if(b&&m){
    const close=()=>{m.classList.remove('open');b.setAttribute('aria-expanded','false');b.textContent='Menu';};
    b.addEventListener('click',()=>{const o=m.classList.toggle('open');b.setAttribute('aria-expanded',String(o));b.textContent=o?'Fechar':'Menu';});
    m.addEventListener('click',e=>{if(e.target.closest('a')&&m.classList.contains('open'))close();});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&m.classList.contains('open')){close();b.focus();}});
  }
  // tema: segue o sistema do visitante; a escolha manual vale durante a visita (sessionStorage)
  const d=document.documentElement,tb=document.querySelector('.theme-btn');
  const apply=t=>{d.setAttribute('data-theme',t);if(tb){tb.setAttribute('aria-pressed',String(t==='dark'));tb.setAttribute('aria-label',t==='dark'?'Usar tema claro':'Usar tema escuro');}};
  apply(d.getAttribute('data-theme')||'light');
  if(tb)tb.addEventListener('click',()=>{const t=d.getAttribute('data-theme')==='dark'?'light':'dark';apply(t);try{sessionStorage.setItem('allus-tema',t)}catch(e){}});
  const top=document.querySelector('.top');
  if(top){const f=()=>top.classList.toggle('scrolled',scrollY>8);f();addEventListener('scroll',f,{passive:true});}

  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const els=document.querySelectorAll('.reveal');
  if(calm||!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'));return;}
  const io=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;en.target.classList.add('in');io.unobserve(en.target);}),{threshold:.12,rootMargin:'0px 0px -40px 0px'});
  // o topo aparece sempre ao carregar, sem depender do observador
  setTimeout(()=>document.querySelectorAll('.hero .reveal,.page-top .reveal').forEach(e=>{e.classList.add('in');io.unobserve(e);}),60);
  els.forEach(e=>io.observe(e));
})();
