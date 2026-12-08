/* MENU RESPONSIVO E ANIMAÇÕES */
const navbar=document.getElementById('navbar');
const navToggle=document.getElementById('navToggle');
const navLinksEl=document.getElementById('navLinks');
if(navToggle&&navLinksEl){
 navToggle.addEventListener('click',()=>{
  const open=navLinksEl.classList.toggle('open');
  navToggle.classList.toggle('active',open);
  navToggle.setAttribute('aria-expanded',String(open));
 });
 navLinksEl.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
  navLinksEl.classList.remove('open'); navToggle.classList.remove('active');
  navToggle.setAttribute('aria-expanded','false');
 }));
}
const updateNavbar=()=>{if(navbar)navbar.classList.toggle('scrolled',window.scrollY>40)};
updateNavbar(); window.addEventListener('scroll',updateNavbar,{passive:true});
const revealItems=document.querySelectorAll('.reveal,.reveal-stagger');
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add('in');observer.unobserve(e.target)}
 }),{threshold:.12,rootMargin:'0px 0px -50px 0px'});
 revealItems.forEach(item=>observer.observe(item));
}else revealItems.forEach(item=>item.classList.add('in'));
const backTop=document.getElementById('backTop');
if(backTop){
 window.addEventListener('scroll',()=>backTop.classList.toggle('show',window.scrollY>600),{passive:true});
 backTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
}
const lightbox=document.getElementById('lightbox');
if(lightbox){
 lightbox.addEventListener('click',e=>{if(e.target===lightbox){lightbox.classList.remove('open');document.body.style.overflow=''}});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){lightbox.classList.remove('open');document.body.style.overflow=''}});
}
