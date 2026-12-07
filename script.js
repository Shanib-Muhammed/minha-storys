const nav=document.querySelector('#nav');
const menu=document.querySelector('.menu-toggle');
menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu?.setAttribute('aria-expanded','false');}));

const search=document.querySelector('#work-search');
const cards=[...document.querySelectorAll('.reel-card')];
search?.addEventListener('input',()=>{
  const q=search.value.trim().toLowerCase();
  cards.forEach((card,i)=>{
    const haystack=(card.textContent+' '+card.querySelector('iframe')?.title+' '+String(i+1)).toLowerCase();
    card.hidden=!haystack.includes(q);
  });
});

// Thin reading-progress line and glassy header on scroll.
const progress=document.createElement('div');
progress.className='motion-progress';
progress.setAttribute('aria-hidden','true');
document.body.append(progress);
const header=document.querySelector('.header');
let ticking=false;
const updateScrollMotion=()=>{
  const max=document.documentElement.scrollHeight-window.innerHeight;
  progress.style.transform='scaleX('+(max>0?window.scrollY/max:0)+')';
  header?.classList.toggle('scrolled',window.scrollY>24);
  ticking=false;
};
window.addEventListener('scroll',()=>{
  if(!ticking){window.requestAnimationFrame(updateScrollMotion);ticking=true;}
},{passive:true});
updateScrollMotion();

// Reveal sections as they enter view, with a subtle stagger for project cards.
const revealItems=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}
    });
  },{threshold:.12});
  revealItems.forEach(el=>observer.observe(el));
}else{revealItems.forEach(el=>el.classList.add('visible'));}
if('IntersectionObserver' in window){
  const cardObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        const index=cards.indexOf(entry.target);
        entry.target.style.transitionDelay=(Math.max(0,index%4)*90)+'ms';
        entry.target.classList.add('visible');
        cardObserver.unobserve(entry.target);
      }
    });
  },{threshold:.08});
  cards.forEach(card=>{card.classList.add('reveal');cardObserver.observe(card);});
}

// Gentle pointer tilt on desktop only; never interferes with tapping or video playback.
if(matchMedia('(hover:hover) and (pointer:fine)').matches){
  cards.forEach(card=>{
    card.addEventListener('pointermove',event=>{
      const rect=card.getBoundingClientRect();
      const x=(event.clientX-rect.left)/rect.width-.5;
      const y=(event.clientY-rect.top)/rect.height-.5;
      card.style.transform='perspective(900px) rotateX('+(-y*2.2)+'deg) rotateY('+(x*2.8)+'deg) translateY(-5px)';
    });
    card.addEventListener('pointerleave',()=>{card.style.transform='';});
  });
}
