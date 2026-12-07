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
const revealItems=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}
    });
  },{threshold:.12});
  revealItems.forEach(el=>observer.observe(el));
}else{revealItems.forEach(el=>el.classList.add('visible'));}
