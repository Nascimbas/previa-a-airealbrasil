document.documentElement.classList.add('js');
(function(){
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header=document.getElementById('header'),bar=document.getElementById('progress');
  const burger=document.getElementById('burger'),nav=document.getElementById('nav');

  // Revelar ao rolar (conteúdo visível se IntersectionObserver não existir)
  const els=document.querySelectorAll('.rv');
  if('IntersectionObserver' in window&&!reduce){
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
    els.forEach(el=>io.observe(el));
  }else els.forEach(el=>el.classList.add('in'));

  // Menu mobile
  const close=()=>{nav.classList.remove('open');burger.setAttribute('aria-expanded','false')};
  burger.addEventListener('click',()=>{const o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
  addEventListener('keydown',e=>{if(e.key==='Escape')close()});

  // Parallax leve + cabeçalho + progresso
  const px=[...document.querySelectorAll('[data-speed]')];
  const scenes=[...document.querySelectorAll('.scene,.cta')];
  let tick=false;
  function update(){
    const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
    header.classList.toggle('solid',y>40);
    bar.style.width=(h>0?y/h*100:0)+'%';
    if(!reduce&&innerWidth>700)px.forEach(el=>{
      const r=el.getBoundingClientRect();
      if(r.bottom<-200||r.top>innerHeight+200)return;
      const off=(r.top+r.height/2-innerHeight/2)*parseFloat(el.dataset.speed);
      el.style.transform='translate3d(0,'+(-off).toFixed(1)+'px,0)';
    });
    if(!reduce){
      const vh=innerHeight,hero=document.querySelector('.hero');
      hero.style.setProperty('--h',Math.min(1,Math.max(0,y/(vh*.9))).toFixed(3));
      scenes.forEach(el=>{
        const r=el.getBoundingClientRect();
        if(r.top>vh*1.1||r.bottom<-50)return;
        let p=Math.min(1,Math.max(0,(vh-r.top)/(vh*.75)));
        p=1-Math.pow(1-p,3);
        el.style.setProperty('--p',p.toFixed(3));
      });
    }
    tick=false;
  }
  addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(update)}},{passive:true});
  addEventListener('resize',update);update();
})();
