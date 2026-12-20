const nav=document.querySelector('nav');
const onScroll=()=>nav.classList.toggle('scrolled',scrollY>30);onScroll();addEventListener('scroll',onScroll);
const menu=document.querySelector('.menu');
document.querySelector('.burger').addEventListener('click',()=>menu.classList.toggle('open'));
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu.classList.remove('open')));
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('on');io.unobserve(x.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
const form=document.querySelector('#siparis');
if(form){form.addEventListener('submit',e=>{e.preventDefault();
 const f=new FormData(form);
 const t=`Merhaba, sipariş/talep iletmek istiyorum.%0AAd: ${encodeURIComponent(f.get('ad'))}%0AÜrün: ${encodeURIComponent(f.get('urun'))}%0AMiktar: ${encodeURIComponent(f.get('miktar'))}%0ANot: ${encodeURIComponent(f.get('not')||'-')}`;
 open('https://wa.me/905539307446?text='+t,'_blank','noopener');});}
