const nav=document.querySelector('#nav');
const menu=document.querySelector('.menu-toggle');
menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu?.setAttribute('aria-expanded','false');}));

const search=document.querySelector('#work-search');
const tiles=[...document.querySelectorAll('.ig-grid-tile')];
search?.addEventListener('input',()=>{
  const q=search.value.trim().toLowerCase();
  tiles.forEach((tile,i)=>{tile.hidden=!(('post '+String(i+1)+' instagram reel video').includes(q));});
});

const modal=document.querySelector('#post-modal');
const modalFrame=document.querySelector('#post-modal-frame');
const modalLink=document.querySelector('#post-modal-link');
const closeModal=()=>{
  modal?.classList.remove('open');
  modal?.setAttribute('aria-hidden','true');
  if(modalFrame) modalFrame.src='about:blank';
  document.body.classList.remove('modal-open');
};
tiles.forEach((tile,i)=>{
  tile.style.setProperty('--tile-delay',(i%4)*65+'ms');
  tile.addEventListener('click',()=>{
    if(!modal||!modalFrame)return;
    modalFrame.src=tile.dataset.embed;
    modalLink.href=tile.dataset.post;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden','false');
    document.body.classList.add('modal-open');
  });
});
modal?.querySelector('.post-modal-close')?.addEventListener('click',closeModal);
modal?.querySelector('[data-close-modal]')?.addEventListener('click',closeModal);
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();});

// Scroll progress and sticky glass header.
const progress=document.createElement('div');
progress.className='motion-progress';progress.setAttribute('aria-hidden','true');document.body.append(progress);
const header=document.querySelector('.header');let ticking=false;
const updateScrollMotion=()=>{
 const max=document.documentElement.scrollHeight-window.innerHeight;
 progress.style.transform='scaleX('+(max>0?window.scrollY/max:0)+')';
 header?.classList.toggle('scrolled',window.scrollY>24);ticking=false;
};
window.addEventListener('scroll',()=>{if(!ticking){window.requestAnimationFrame(updateScrollMotion);ticking=true;}},{passive:true});
updateScrollMotion();

const revealItems=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}
 }),{threshold:.08});
 revealItems.forEach(el=>observer.observe(el));
}else{revealItems.forEach(el=>el.classList.add('visible'));}
