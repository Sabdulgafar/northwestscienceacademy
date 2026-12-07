const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// Dark mode
const root=document.documentElement;
try{if(localStorage.getItem('nwsa-theme')==='dark')root.dataset.theme='dark'}catch(e){}
$('#theme').onclick=()=>{const d=root.dataset.theme==='dark';d?root.removeAttribute('data-theme'):root.dataset.theme='dark';try{localStorage.setItem('nwsa-theme',d?'light':'dark')}catch(e){}};
// Preloader + announcement popup
addEventListener('load',()=>setTimeout(()=>{$('#preloader').classList.add('gone');setTimeout(()=>{$('#popup').hidden=false},700)},900));
$$('[data-close]').forEach(b=>b.onclick=()=>b.closest('.modal').hidden=true);
$$('.modal').forEach(m=>m.onclick=e=>{if(e.target===m)m.hidden=true});
addEventListener('keydown',e=>{if(e.key==='Escape')$$('.modal').forEach(m=>m.hidden=true)});
// Mobile menu
const nav=$('#nav'),burger=$('#burger');
burger.onclick=()=>burger.setAttribute('aria-expanded',nav.classList.toggle('open'));
$$('#nav a').forEach(a=>a.onclick=()=>{nav.classList.remove('open');burger.setAttribute('aria-expanded',false)});
// Sticky header, back to top, active link
const links=$$('#nav a'),secs=links.map(a=>$(a.getAttribute('href')));
addEventListener('scroll',()=>{
  $('header').classList.toggle('sc',scrollY>40);$('#up').hidden=scrollY<500;
  let c=0;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<120)c=i});links.forEach((a,i)=>a.classList.toggle('act',i===c));
});
$('#up').onclick=()=>scrollTo({top:0,behavior:'smooth'});
// Hero slideshow
const sl=$$('.slide');let si=0;setInterval(()=>{sl[si].classList.remove('on');si=(si+1)%sl.length;sl[si].classList.add('on')},5000);
// Scroll reveal + counters
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
$$('.rv').forEach(el=>io.observe(el));
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);const el=e.target,to=+el.dataset.to,t0=performance.now();
  (function f(t){const p=Math.min((t-t0)/1500,1);el.textContent=Math.round(to*p);if(p<1)requestAnimationFrame(f)})(t0)}));
$$('[data-to]').forEach(el=>co.observe(el));
// Countdown (West Africa Time, UTC+1)
const target=new Date('2027-01-11T00:00:00+01:00');
function tick(){let s=Math.max(0,Math.floor((target-Date.now())/1000));
  $('#d').textContent=Math.floor(s/86400);$('#h').textContent=Math.floor(s%86400/3600);$('#m').textContent=Math.floor(s%3600/60);$('#s').textContent=s%60}
tick();setInterval(tick,1000);
// Calendar: January 2027 (1 Jan is a Friday)
const g=$('#grid');['Su','Mo','Tu','We','Th','Fr','Sa'].forEach(d=>g.insertAdjacentHTML('beforeend',`<span class="hd">${d}</span>`));
for(let i=0;i<5;i++)g.insertAdjacentHTML('beforeend','<span></span>');
for(let d=1;d<=31;d++)g.insertAdjacentHTML('beforeend',`<span${d===4?' class="t"':d===11?' class="st"':''}>${d}</span>`);
// Gallery lightbox
const items=$$('.gal button'),lb=$('#lb'),lbi=$('img',lb);let li=0;
const show=i=>{li=(i+items.length)%items.length;lbi.src=items[li].dataset.src;lb.hidden=false};
items.forEach((b,i)=>b.onclick=()=>show(i));$('.p',lb).onclick=()=>show(li-1);$('.n',lb).onclick=()=>show(li+1);
addEventListener('keydown',e=>{if(!lb.hidden){if(e.key==='ArrowLeft')show(li-1);if(e.key==='ArrowRight')show(li+1)}});
// Testimonial slider
const ts=$$('.t'),dots=$('#dots');let ti=0,tm;
ts.forEach((_,i)=>{const d=document.createElement('i');d.onclick=()=>{go(i);auto()};dots.append(d)});
function go(i){ti=i;ts.forEach((t,k)=>t.classList.toggle('on',k===i));[...dots.children].forEach((d,k)=>d.classList.toggle('on',k===i))}
function auto(){clearInterval(tm);tm=setInterval(()=>go((ti+1)%ts.length),6000)}
go(0);auto();
$('#yr').textContent=new Date().getFullYear();
