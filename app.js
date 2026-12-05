/* McCrawAI Demo, (c) 2026 McCrawAI LLC. Unlicensed concept; not for use without a paid McCrawAI agreement. */
(function(){
var WA="https://wa.me/84865732832", MAIL="sm@hunganhhotel.com", WT={"en": "Hi Delicate Hotel, I'd like to book a room. Check-in: ___  Check-out: ___  Guests: ___  Room type: ___", "vi": "Chào Delicate Hotel, tôi muốn đặt phòng. Nhận phòng: ___  Trả phòng: ___  Số khách: ___  Loại phòng: ___"}, MS={"en": "Room booking request – Delicate Hotel", "vi": "Yêu cầu đặt phòng – Delicate Hotel"};
var root=document.documentElement;
function setLang(l){
  root.lang=l;
  document.querySelectorAll('[data-en]').forEach(function(el){var v=el.getAttribute('data-'+l); if(v!==null) el.textContent=v;});
  document.querySelectorAll('[data-alt-en]').forEach(function(el){el.alt=el.getAttribute('data-alt-'+l);});
  document.querySelectorAll('.lang button').forEach(function(b){b.setAttribute('aria-pressed', b.dataset.lang===l);});
  document.querySelectorAll('.js-wa').forEach(function(a){a.href=WA+'?text='+encodeURIComponent(WT[l]);});
  document.querySelectorAll('.js-mail').forEach(function(a){a.href='mailto:'+MAIL+'?subject='+encodeURIComponent(MS[l]);});
  document.title='Delicate Hotel Da Nang — Rooftop pool near My Khe Beach · McCrawAI Demo';
  try{localStorage.setItem('dh-lang',l);}catch(e){}
}
document.querySelectorAll('.lang button').forEach(function(b){b.addEventListener('click',function(){setLang(b.dataset.lang);});});
var q=new URLSearchParams(location.search).get('lang'), saved=null;
try{saved=localStorage.getItem('dh-lang');}catch(e){}
var start=q||saved||((navigator.language||'').toLowerCase().indexOf('vi')===0?'vi':'en');
if(start==='vi') setLang('vi');
var bar=document.getElementById('bar');
function onS(){bar.classList.toggle('solid', window.scrollY>40);}
onS(); window.addEventListener('scroll',onS,{passive:true});
if(!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window){
  root.classList.add('fx');
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -8%  0px'});
  document.querySelectorAll('.sec .head, .sec figure, .q-grid, .facts').forEach(function(el){io.observe(el);});
}
function imgOnly(ev){ if(ev.target && ev.target.tagName==='IMG') ev.preventDefault(); }
document.addEventListener('contextmenu', imgOnly);
document.addEventListener('dragstart', imgOnly);
})();
