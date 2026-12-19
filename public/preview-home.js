/* Ported from approved preview index.html inline scripts (2026-12-16).
   Adaptations: waits for React mount, lazy-loads GSAP/Lenis/Three.js from the
   same CDNs the preview used, fixes a clock syntax error, honours reduced motion. */
(function(){
var reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function load(src){return new Promise(function(res){var done=false;function fin(){if(!done){done=true;res()}}var s=document.createElement('script');s.src=src;s.onload=fin;s.onerror=fin;setTimeout(fin,1500);document.head.appendChild(s)})}
function ready(){return document.querySelector('.hero')&&document.getElementById('loader')}
function clearLoader(){var l=document.getElementById('loader');if(l){l.classList.add('done');setTimeout(function(){l.style.display='none'},600)}}
var __revealPending=null;
function revealInView(){
 if(!__revealPending)__revealPending=[].slice.call(document.querySelectorAll('.reveal:not(.in)'));
 if(!__revealPending.length)return;
 __revealPending=__revealPending.filter(function(e){
  if(e.classList.contains('in'))return false;
  var r=e.getBoundingClientRect();
  if(r.top<innerHeight&&r.bottom>0){e.classList.add('in');return false}
  return true})}
function armReveal(){
 // Reveal must never depend on GSAP/CDN: IO now, plus in-view failsafe on
 // scroll/hash/interval so anchor jumps cannot leave sections invisible.
 if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
   if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},
   {threshold:0,rootMargin:'0px 0px 12% 0px'});
  document.querySelectorAll('.reveal').forEach(function(e){io.observe(e)});
 }else{document.querySelectorAll('.reveal').forEach(function(e){e.classList.add('in')})}
 revealInView();
 var rvTick=false;
 addEventListener('scroll',function(){if(rvTick)return;rvTick=true;
  requestAnimationFrame(function(){rvTick=false;revealInView()})},{passive:true});
 addEventListener('hashchange',function(){setTimeout(revealInView,60);setTimeout(revealInView,600)});
 var n=0,iv=setInterval(function(){revealInView();if(++n>24)clearInterval(iv)},500);
}

// Unconditional visibility failsafe: any animated element sitting in view
// at near-zero opacity for >700ms is forced visible, GSAP state aside.
var __seenAt=new WeakMap(),__fvList=null,__fvDone=new WeakSet();
function forceVisibleInView(){
 if(document.hidden)return;
 if(!__fvList)__fvList=[].slice.call(document.querySelectorAll('.stack span,.step,.post,.row,.card,.faq details,.about-grid > *,.why table tr,.contact > *,section h2,.reveal'));
 __fvList.forEach(function(e){
  var r=e.getBoundingClientRect();
  // Process cards: hard guarantee, checked every 300ms and NEVER marked
  // done early. (Old bug: failsafe armed before the GSAP CDN loaded, saw
  // cards at opacity 1, marked them done — then gsap.from() set opacity 0
  // and nothing ever forced them back.) Any .step in/near the viewport
  // for >1s is pinned to opacity 1 !important, GSAP state aside.
  if(e.classList.contains('step')){
   if(r.bottom<=-innerHeight*.25||r.top>=innerHeight*1.25){__seenAt.delete(e);return}
   var snow=Date.now();
   if(!__seenAt.has(e)){__seenAt.set(e,snow);return}
   if(snow-__seenAt.get(e)>1000){
    e.style.setProperty('opacity','1','important');
    e.style.setProperty('visibility','visible','important');
   }
   return}
  if(__fvDone.has(e))return;
  if(r.bottom<=0||r.top>=innerHeight){__seenAt.delete(e);return}
  var op=parseFloat(getComputedStyle(e).opacity);
  if(op>0.05){__seenAt.delete(e);__fvDone.add(e);return}
  var now=Date.now();
  if(!__seenAt.has(e)){__seenAt.set(e,now);return}
  if(now-__seenAt.get(e)>700){
   e.classList.add('in');__fvDone.add(e);
   e.style.setProperty('opacity','1','important');
   e.style.setProperty('transform','none','important');
   e.style.setProperty('visibility','visible','important');
  }});
}
// Manifesto split early (before CDN) + repair literal markup left by the
// old regex splitter in cached JS.
function splitManifesto(){
 var p=document.getElementById('manifesto-text');if(!p)return;
 if(p.textContent.indexOf('<span')>-1){
  p.innerHTML=p.textContent.replace(/<span class="hl">([^<]*)<\/span>/g,'<span class="hl">$1</span>');
 }
 if(p.dataset.split)return;p.dataset.split='1';
 var walker=document.createTreeWalker(p,NodeFilter.SHOW_TEXT),nodes=[];
 while(walker.nextNode())nodes.push(walker.currentNode);
 nodes.forEach(function(node){
  if(node.parentNode&&node.parentNode.classList&&node.parentNode.classList.contains('hl'))return;
  var frag=document.createDocumentFragment();
  node.textContent.split(/(\s+)/).forEach(function(part){
   if(!part)return;
   if(part.trim()){var sp=document.createElement('span');sp.className='w';sp.textContent=part;frag.appendChild(sp)}
   else frag.appendChild(document.createTextNode(part))});
  node.parentNode.replaceChild(frag,node)});
 p.querySelectorAll('.hl').forEach(function(h){h.classList.add('w','on')});
 var words=[].slice.call(p.querySelectorAll('.w'));
 function upd(){var r=p.getBoundingClientRect();
  var prog=Math.min(1,Math.max(0,(innerHeight*.9-r.top)/(r.height+innerHeight*.3)));
  var on=Math.max(1,Math.floor(prog*words.length));
  words.forEach(function(w,i){w.classList.toggle('on',i<on||w.classList.contains('hl'))})}
 var manTick2=false;
 addEventListener('scroll',function(){if(manTick2)return;manTick2=true;requestAnimationFrame(function(){manTick2=false;upd()})},{passive:true});upd();
}
function start(){
 armReveal();
 splitManifesto();
 setInterval(forceVisibleInView,300);
 // Fast preloader: ~0.15s counter + slide, 1s hard failsafe, never blocks.
 (function(){var n=0,el=document.getElementById('lpct');
  var iv=setInterval(function(){n+=24+Math.ceil(Math.random()*14);if(n>=100){n=100;clearInterval(iv);clearLoader()}if(el)el.textContent=n+'%'},30);
  setTimeout(function(){clearInterval(iv);if(el)el.textContent='100%';clearLoader()},1000)})();
 if(reduced){var l=document.getElementById('loader');if(l)l.classList.add('done');
  document.querySelectorAll('.reveal').forEach(function(e){e.classList.add('in')});return}
 // Animation libs idle-load after hero paint; load() times out at 1.5s so a
 // slow CDN can never stall the page (main() guards every lib).
 var idle0=window.requestIdleCallback?function(f){requestIdleCallback(f,{timeout:600})}:function(f){setTimeout(f,200)};
 idle0(function(){Promise.all([
  load('https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js'),
  load('https://cdn.jsdelivr.net/npm/lenis@1.1.14/dist/lenis.min.js')
 ]).then(function(){return load('https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js')})
 .then(function(){ try{main()}catch(e){clearLoader();document.querySelectorAll('.reveal').forEach(function(x){x.classList.add('in')})}
   globe(); // lightweight canvas globe, no Three.js download
 });});
}
function main(){

// .reveal IO + failsafe armed in start() before CDN loads (armReveal).


// scroll progress + cursor glow
const prog=document.getElementById('progress'),glow=document.getElementById('glow');
let progTick=false;
addEventListener('scroll',()=>{if(progTick)return;progTick=true;requestAnimationFrame(()=>{progTick=false;
 const h=document.documentElement;prog.style.transform='scaleX('+(h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight))+')'})},{passive:true});
let glowTick=false,gx=0,gy=0;
addEventListener('mousemove',e=>{gx=e.clientX;gy=e.clientY;if(glowTick)return;glowTick=true;
 requestAnimationFrame(()=>{glowTick=false;if(glow)glow.style.transform=`translate(${gx}px,${gy}px) translate(-50%,-50%)`})},{passive:true});
// 3D tilt: phone + cards follow the mouse
function tilt(el,max){let b=null,tick=false,cx=0,cy=0;
 el.addEventListener('mouseenter',()=>{b=el.getBoundingClientRect()});
 el.addEventListener('mousemove',e=>{cx=e.clientX;cy=e.clientY;if(tick)return;tick=true;requestAnimationFrame(()=>{tick=false;if(!b)b=el.getBoundingClientRect();const x=(cx-b.left)/b.width-.5,y=(cy-b.top)/b.height-.5;el.style.transform=`rotateY(${x*max}deg) rotateX(${-y*max}deg) translateY(-6px)`})});
 el.addEventListener('mouseleave',()=>{b=null;el.style.transform=''})}
document.querySelectorAll('.card').forEach(c=>tilt(c,14));
const phone=document.querySelector('.phone');
if(phone){phone.style.animation='none';tilt(phone,22)}
// animated counters
document.querySelectorAll('.stat b').forEach(el=>{const t=el.textContent;const m=t.match(/^(\d+)(.*)$/);if(!m)return;const end=+m[1],suf=m[2];let n=0;const iv=setInterval(()=>{n+=Math.ceil(end/28);if(n>=end){n=end;clearInterval(iv)}el.textContent=n+suf},45)});
// working project filters
document.querySelectorAll('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{
 document.querySelectorAll('[data-filter]').forEach(b=>b.classList.remove('on'));btn.classList.add('on');
 const f=btn.dataset.filter;
 document.querySelectorAll('.card').forEach(c=>c.classList.toggle('hide',f!=='all'&&c.dataset.cat!==f));
 // Reset horizontal offset so filtered cards are never off-screen (pin or native).
 var cardsEl=document.querySelector('.work .cards');
 if(cardsEl){cardsEl.scrollLeft=0;cardsEl.style.transform=''}
 if(window.__resetSkew)window.__resetSkew();
 document.querySelectorAll('.work .card').forEach(function(c){c.style.transform=''})
 if(window.__workTween){window.__workTween.scrollTrigger.scroll(window.__workTween.scrollTrigger.start);window.__workTween.progress(0)}
 if(window.ScrollTrigger)setTimeout(function(){ScrollTrigger.refresh()},60);
}));
// magnetic buttons
document.querySelectorAll('.btn,.ghost').forEach(b=>{let r=null,tick=false,cx=0,cy=0;
 b.addEventListener('mouseenter',()=>{r=b.getBoundingClientRect()});
 b.addEventListener('mousemove',e=>{cx=e.clientX;cy=e.clientY;if(tick)return;tick=true;requestAnimationFrame(()=>{tick=false;if(!r)r=b.getBoundingClientRect();b.style.transform=`translate(${(cx-r.left-r.width/2)*.18}px,${(cy-r.top-r.height/2)*.28}px)`})});
 b.addEventListener('mouseleave',()=>{r=null;b.style.transform=''})});


if(window.gsap && window.ScrollTrigger){
 gsap.registerPlugin(ScrollTrigger);
 // Hero entrance timeline
 gsap.timeline({defaults:{ease:'power3.out'}})
.from('.nav',{y:-70,opacity:0,duration:.8})
.from('.hero .tag',{x:-40,opacity:0,duration:.7},'-=.4')
.from('.hero p.lead',{y:34,opacity:0,duration:.8},'-=.3')
.from('.hero .cta > *',{y:26,opacity:0,stagger:.12,duration:.6},'-=.45')
.from('.stat',{y:30,opacity:0,stagger:.1,duration:.6},'-=.35')
 // Phone rotates + rises as you scroll (scrubbed 3D)
 gsap.to('.phone',{rotationY:14,rotationX:-5,y:-70,ease:'none',immediateRender:false,
 scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:.4}});
 gsap.to('.bigword',{x:-160,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:.4}});
 gsap.to('.badge-rot',{y:90,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:.4}});
 // Scroll-triggered entrances with IO + in-view failsafe: if ScrollTrigger
 // misses (anchor jump, pin offsets, CDN timing) the tween still plays, and
 // anything already in view is forced to its end state — never stuck at 0.
 function scrollFrom(targets,vars,trigger,start){
  vars.scrollTrigger={trigger:trigger,start:start,once:true};
  // Clear inline transform/opacity at end state so no entrance residue
  // (e.g. card rotationX) can linger sheared at rest.
  var userComplete=vars.onComplete;
  vars.onComplete=function(){gsap.set(targets,{clearProps:'transform,opacity'});if(userComplete)userComplete()};
  var tween=gsap.from(targets,vars);
  var trigEl=typeof trigger==='string'?document.querySelector(trigger):trigger;
  function ensure(force){
   if(!trigEl||tween.progress()>=1)return;
   var r=trigEl.getBoundingClientRect();
   if(r.top<innerHeight*1.15&&r.bottom>0){if(force)tween.progress(1);else{tween.play();setTimeout(function(){if(tween.progress()<1)tween.progress(1)},450)}}}
  if(trigEl&&'IntersectionObserver' in window){
   var io2=new IntersectionObserver(function(es){es.forEach(function(e){
    if(e.isIntersecting){ensure(false);io2.disconnect()}})},{threshold:0,rootMargin:'0px 0px 25% 0px'});
   io2.observe(trigEl)}
  addEventListener('hashchange',function(){setTimeout(function(){ensure(true)},450)});
  setTimeout(function(){ensure(true)},3500);
  var iv3=setInterval(function(){if(tween.progress()>=1){clearInterval(iv3);return}ensure(true)},400);
  setTimeout(function(){clearInterval(iv3)},20000);
  return tween}
 // Section headings rise with clip
 document.querySelectorAll('section h2').forEach(h=>{
 scrollFrom(h,{y:34,opacity:0,duration:.55,ease:'power3.out'},h,'top 94%');
 });
 // Service rows slide in one by one, slight 3D
 scrollFrom('.row',{x:-56,opacity:0,rotationY:5,stagger:.07,duration:.5,ease:'power3.out'},'.services','top 98%');
 // Work cards flip up in 3D stagger
 scrollFrom('.card',{y:54,opacity:0,rotationX:22,stagger:.08,duration:.6,ease:'power3.out'},'.cards','top 94%');
 // Process + blog cards pop with rotation
 // Process cards: transform-only entrance. Opacity is never animated on
 // .step — gsap.from() opacity:0 + a missed/late ScrollTrigger left them
 // invisible in real Chrome while headless (CDN blocked) looked fine.
 scrollFrom('.step',{y:70,rotation:-3,stagger:.12,duration:.8,ease:'back.out(1.6)'},'.process','top 92%');
 scrollFrom('.post',{y:70,opacity:0,stagger:.13,duration:.8,ease:'power3.out'},'.blog','top 92%');
 // FAQ rows fade-slide
 scrollFrom('.faq details',{x:60,opacity:0,stagger:.1,duration:.7,ease:'power2.out'},'.faq','top 92%');
 // About / why / contact blocks (reveal sections without group tweens)
 scrollFrom('.about-grid > *',{y:50,opacity:0,stagger:.12,duration:.8,ease:'power3.out'},'#about','top 94%');
 scrollFrom('.why table tr',{y:18,opacity:0,stagger:.05,duration:.45,ease:'power2.out'},'.why table','top 94%');
 scrollFrom('.why .stack span',{y:18,opacity:0,stagger:.04,duration:.45,ease:'power2.out'},'.stack','top 96%');
 scrollFrom('.contact > *',{y:50,opacity:0,stagger:.12,duration:.8,ease:'power3.out'},'#contact','top 92%');
 // Marquee speeds up with scroll velocity
 const track=document.querySelector('.marquee-track');
 if(track){let base=26,lastDur=26;ScrollTrigger.create({onUpdate:self=>{const v=Math.min(Math.abs(self.getVelocity())/220,4);const d=base/(1+v);if(Math.abs(d-lastDur)>.6){lastDur=d;track.style.animationDuration=d+'s'}}})}
}


// Animated thread canvas behind hero (subtle, human, not neon)
(function(){const c=document.getElementById('thread');if(!c||innerWidth<900||matchMedia('(pointer:coarse)').matches)return;const x=c.getContext('2d');
const DPR=Math.min(devicePixelRatio||1,1.25);let w,h,t=0,mx=.5,my=.5,visible=true,running=false,lastT=0;
function size(){w=c.width=c.offsetWidth*DPR;h=c.height=c.offsetHeight*DPR}size();addEventListener('resize',size);
addEventListener('mousemove',e=>{mx=e.clientX/innerWidth;my=e.clientY/innerHeight},{passive:true});
function draw(now){if(!visible||document.hidden){running=false;return}running=true;if(now&&now-lastT<33){requestAnimationFrame(draw);return}lastT=now||0;t+=.016;x.clearRect(0,0,w,h);
 for(let k=0;k<3;k++){x.beginPath();x.strokeStyle=`rgba(92,107,60,${.34-k*.09})`;x.lineWidth=1.4*DPR;
 for(let i=0;i<=60;i++){const px=i/60*w;const py=h*(.62+k*.09)+Math.sin(i*.24+t*2+k*1.7)*34*DPR+(my-.5)*70*DPR*Math.sin(i/60*Math.PI);i?x.lineTo(px,py):x.moveTo(px,py)}x.stroke()}
 const i=(t*9)%60,px=i/60*w,py=h*.62+Math.sin(i*.24+t*2)*34*DPR;
 x.beginPath();x.fillStyle='#8a6d1f';x.arc(px,py,5*DPR,0,7);x.fill();
 requestAnimationFrame(draw)}
function kick(){if(!running&&visible&&!document.hidden)requestAnimationFrame(draw)}
new IntersectionObserver(es=>{visible=es[0].isIntersecting;kick()}).observe(c);
document.addEventListener('visibilitychange',kick);kick();
})();
// Scramble effect on section tags when they enter
(function(){const chars='ABCDEFGHIJKLMNOPQRSTUVWXYZ·—';const io=new IntersectionObserver(es=>es.forEach(e=>{
 if(!e.isIntersecting)return;const el=e.target,orig=el.textContent;let frame=0;
 const iv=setInterval(()=>{frame++;el.textContent=orig.split('').map((ch,i)=>i<frame*1.6?ch:(ch===' '?' ':chars[Math.random()*chars.length|0])).join('');
 if(frame*1.6>=orig.length){el.textContent=orig;clearInterval(iv)}},34);io.unobserve(el)}),{threshold:.6});
 document.querySelectorAll('section .tag').forEach(el=>{el.classList.add('scramble');io.observe(el)})})();
// Horizontal scroll for work cards (desktop, GSAP pinned)
if(window.gsap&&window.ScrollTrigger&&innerWidth>900&&document.querySelector('.work .cards')){
 const cards=document.querySelector('.work .cards');
 const dist=()=>cards?cards.scrollWidth-innerWidth+120:0;
 window.__workTween=gsap.to(cards,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:'.work',start:'top top',end:()=>'+='+Math.round(dist()*.45),scrub:.3,pin:true,anticipatePin:1,invalidateOnRefresh:true}});
}


// Preloader counter now runs in start() before CDN loads (failsafe).
// Smooth scrolling (Lenis) + GSAP sync
if(window.Lenis){const lenis=new Lenis({lerp:.18,smoothWheel:true,syncTouch:false,wheelMultiplier:1.05});
 function raf(t){lenis.raf(t);requestAnimationFrame(raf)}requestAnimationFrame(raf);
 if(window.ScrollTrigger)lenis.on('scroll',ScrollTrigger.update);}
// Custom cursor with trailing ring
(function(){const d=document.getElementById('cdot'),ring=document.getElementById('cring');let x=0,y=0,rx=0,ry=0,ringRun=false;
 function ringLoop(){rx+=(x-rx)*.16;ry+=(y-ry)*.16;
  ring.style.transform=`translate(${rx}px,${ry}px) translate(-50%,-50%)`;
  if(Math.abs(x-rx)>.4||Math.abs(y-ry)>.4)requestAnimationFrame(ringLoop);else ringRun=false}
 addEventListener('mousemove',e=>{x=e.clientX;y=e.clientY;
  d.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%)`;
  if(!ringRun){ringRun=true;requestAnimationFrame(ringLoop)}},{passive:true});
 document.querySelectorAll('a,button,.card,.filters span,summary').forEach(el=>{
 el.addEventListener('mouseenter',()=>ring.classList.add('big'));
 el.addEventListener('mouseleave',()=>ring.classList.remove('big'));});})();
// Service rows: floating preview follows mouse
(function(){const prev=document.getElementById('svc-preview');
 const data=[['Websites that rank','#39412c'],['Android, real screens','#20241d'],['AI replies in seconds','#5c6b3c'],['Google + AI answers','#8a6d1f']];
 document.querySelectorAll('.row').forEach((row,i)=>{
 row.addEventListener('mouseenter',()=>{prev.textContent=data[i][0];prev.style.background=data[i][1];prev.classList.add('show')});
 row.addEventListener('mouseleave',()=>prev.classList.remove('show'));});
 let pvTick=false,pvx=0,pvy=0;addEventListener('mousemove',e=>{pvx=e.clientX;pvy=e.clientY;if(pvTick)return;pvTick=true;requestAnimationFrame(()=>{pvTick=false;prev.style.left='0';prev.style.top='0';prev.style.translate=(pvx+26)+'px '+(pvy-100)+'px'})},{passive:true});})();
// Manifesto words light up as you scroll
(function(){const p=document.getElementById('manifesto-text');if(!p||p.dataset.split)return;
 const walker=document.createTreeWalker(p,NodeFilter.SHOW_TEXT),textNodes=[];
 while(walker.nextNode())textNodes.push(walker.currentNode);
 textNodes.forEach(node=>{const frag=document.createDocumentFragment();
  node.textContent.split(/(\s+)/).forEach(part=>{if(!part)return;
   if(part.trim()){const sp=document.createElement('span');sp.className='w';sp.textContent=part;frag.appendChild(sp)}
   else frag.appendChild(document.createTextNode(part))});
  node.parentNode.replaceChild(frag,node)});
 p.querySelectorAll('.hl').forEach(h=>h.classList.add('w'));
 const words=[...p.querySelectorAll('.w')];
 let lastOn=-1,manTick=false;
 function upd(){const r=p.getBoundingClientRect();const prog=Math.min(1,Math.max(0,(innerHeight*.85-r.top)/(r.height+innerHeight*.35)));
 const on=Math.floor(prog*words.length);if(on===lastOn)return;
 const lo=Math.min(on,lastOn),hi=Math.max(on,lastOn);
 for(let i=Math.max(0,lo);i<hi;i++)words[i].classList.toggle('on',i<on);
 lastOn=on}
 addEventListener('scroll',()=>{if(manTick)return;manTick=true;requestAnimationFrame(()=>{manTick=false;upd()})},{passive:true});upd();})();


// Scroll velocity skew (throttled, desktop fine-pointer only).
// Decay is time-based, not velocity-exact: once scrolling has been still
// for >90ms the target is 0 and skew eases back every frame until it snaps
// to exactly 0 and inline transforms are cleared. The loop only idle-stops
// AFTER reaching 0 — Lenis sub-pixel glide (v never exactly 0) can no
// longer leave elements sheared at rest.
if(matchMedia('(pointer:fine)').matches)(function(){let last=scrollY,skew=0,skewRun=false,lastMove=0;
 const els=document.querySelectorAll('.row,.post');
 const visEls=new Set();
 els.forEach(e=>e.classList.add('skewable'));
 if('IntersectionObserver' in window){const sio=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting)visEls.add(en.target);else{visEls.delete(en.target);if(en.target.style.transform.indexOf('skewY')>-1)en.target.style.transform=''}}));els.forEach(e=>sio.observe(e))}else els.forEach(e=>visEls.add(e));
 function clearSkew(){skew=0;els.forEach(e=>{if(e.style.transform.indexOf('skewY')>-1)e.style.transform=''});
  document.querySelectorAll('.work .card').forEach(c=>{if(c.style.transform.indexOf('skewY')>-1)c.style.transform=''})}
 window.__resetSkew=function(){clearSkew()};
 function loop(){const now=performance.now(),v=scrollY-last;last=scrollY;
  if(Math.abs(v)>.5)lastMove=now;
  const idle=now-lastMove>90;
  const target=idle?0:Math.max(-1.4,Math.min(1.4,v*.022));
  skew+=(target-skew)*(idle?.2:.14);
  if(idle&&Math.abs(skew)<.01){clearSkew();skewRun=false;return}
  visEls.forEach(e=>e.style.transform=`skewY(${skew.toFixed(3)}deg)`);
  requestAnimationFrame(loop)}
 function kick(){lastMove=performance.now();if(!skewRun){skewRun=true;last=scrollY;requestAnimationFrame(loop)}}
 addEventListener('scroll',kick,{passive:true});
 addEventListener('scrollend',function(){lastMove=0;kick()},{passive:true});
 addEventListener('resize',function(){clearSkew();last=scrollY},{passive:true});
 addEventListener('blur',clearSkew);
 document.addEventListener('visibilitychange',function(){if(document.hidden)clearSkew()});
})();
// Phone chat: typing dots, then a new message appears, loop
(function(){const box=document.getElementById('chat-typing');if(!box)return;
 const msgs=['<b>WhatsApp AI:</b> Order confirm ho gaya, kal delivery hai.','<b>WhatsApp AI:</b> Price list bhej di hai, aur kuch chahiye?','<b>WhatsApp AI:</b> Appointment book kar di, reminder bhej doon ga.'];
 let i=0;function cycle(){box.innerHTML='<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>';
 setTimeout(()=>{box.innerHTML=msgs[i%msgs.length];i++;setTimeout(cycle,3400)},1500)}
 setTimeout(cycle,2200)})();
// Footer giant name fills letter by letter on scroll into view
if(window.gsap&&window.ScrollTrigger){
 var fbTween=gsap.from('.footer-big',{y:90,opacity:0,letterSpacing:'0.35em',duration:1.2,ease:'power3.out',
 scrollTrigger:{trigger:'.footer-big',start:'top 92%',once:true}});
 setTimeout(function(){var fb=document.querySelector('.footer-big');
  if(fb&&fb.getBoundingClientRect().top<innerHeight)fbTween.progress(1)},3500);
 // Process steps stack like cards while scrolling — scale only. Scrub
 // opacity control on .step is removed entirely: it held cards as faint
 // ghosts (0.64-0.88) and fought the entrance tween over the same prop.
 document.querySelectorAll('.step').forEach((s,i)=>{
 gsap.fromTo(s,{scale:1},{scale:1-i*.03,ease:'none',immediateRender:false,
 scrollTrigger:{trigger:s,start:'top 30%',end:'bottom top',scrub:.4}});});
}


// Live clock in the availability badge
(function(){const el=document.getElementById('isb-clock');if(!el)return;
 function tick(){el.textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Karachi',hour:'2-digit',minute:'2-digit',second:'2-digit'})+' PKT'}
 tick();setInterval(tick,1000)})();
// Headline words bounce in a wave when hovered
document.querySelectorAll('h1 .word').forEach((w,i)=>{
 w.addEventListener('mouseenter',()=>{
 document.querySelectorAll('h1 .word').forEach((o,j)=>{
 o.animate([{transform:'translateY(0)'},{transform:`translateY(${-14+Math.abs(j-i)*3}px) rotate(${(j-i)*2}deg)`},{transform:'translateY(0)'}],
 {duration:520,delay:Math.abs(j-i)*55,easing:'cubic-bezier(.2,1.4,.3,1)'})})})});
// Click anywhere: small ochre/olive particle burst
addEventListener('click',e=>{const cols=['#8a6d1f','#5c6b3c','#d9b45c','#20241d'];
 for(let i=0;i<16;i++){const s=document.createElement('div');s.className='burst';
 s.style.background=cols[i%4];s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';document.body.appendChild(s);
 const a=Math.random()*Math.PI*2,d=55+Math.random()*95;
 s.animate([{transform:'translate(0,0) rotate(0)',opacity:1},
 {transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d+42}px) rotate(${Math.random()*540}deg)`,opacity:0}],
 {duration:780+Math.random()*320,easing:'cubic-bezier(.2,.8,.3,1)'}).onfinish=()=>s.remove()}});
// Background colour slowly morphs per section while scrolling
(function(){const secs=[...document.querySelectorAll('main section')];
 const cols=['#f7f3ea','#f3eee0','#20241d','#f7f3ea','#f1ead9','#f7f3ea','#efe8d8','#f7f3ea'];
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){
 const i=secs.indexOf(e.target);document.body.style.backgroundColor=cols[i%cols.length]}}),{threshold:.35});
 secs.forEach(s=>io.observe(s))})();
// Back-to-top button
(function(){const b=document.getElementById('totop');
 let btTick=false;addEventListener('scroll',()=>{if(btTick)return;btTick=true;requestAnimationFrame(()=>{btTick=false;b.classList.toggle('show',scrollY>700)})},{passive:true});
 b.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}))})();


// Side dot navigation with active section tracking
(function(){const secs=[...document.querySelectorAll('main section[id]')];const nav=document.getElementById('dots');
 secs.forEach(s=>{const a=document.createElement('a');a.href='#'+s.id;a.title=s.id;nav.appendChild(a)});
 const links=[...nav.children];
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){
 links.forEach(l=>l.classList.toggle('on',l.getAttribute('href')==='#'+e.target.id))}}),{threshold:.35});
 secs.forEach(s=>io.observe(s))})();
// Copy email + toast
(function(){const el=document.getElementById('copy-email'),toast=document.getElementById('toast');if(!el)return;
 el.addEventListener('click',async()=>{try{await navigator.clipboard.writeText('hello@moaviaseo.com')}catch(e){}
 toast.textContent='Email copied: hello@moaviaseo.com';toast.classList.add('show');
 setTimeout(()=>toast.classList.remove('show'),2600)})})();
// Form submit success animation (preview only)
(function(){const form=document.querySelector('form');if(!form)return;
 form.addEventListener('submit',e=>{e.preventDefault();const btn=form.querySelector('.btn');
 btn.textContent='Sending…';btn.disabled=true;
 setTimeout(()=>{btn.textContent='✓ Message Sent — reply within 24 hrs';btn.classList.add('sent');
 const toast=document.getElementById('toast');toast.textContent='Shukriya! Message mil gaya.';
 toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),3000)},1100)})})();
// Marquee pauses on hover, drag to scrub
(function(){const m=document.querySelector('.marquee'),t=document.querySelector('.marquee-track');if(!m)return;
 m.addEventListener('mouseenter',()=>t.style.animationPlayState='paused');
 m.addEventListener('mouseleave',()=>t.style.animationPlayState='running')})();


// Rotating benefit words with flip animation
(function(){const el=document.getElementById('rot-word');if(!el)return;
 const words=['more customers.','more WhatsApp orders.','higher Google rankings.','cited by ChatGPT.','apps people keep.'];
 let i=0;setInterval(()=>{el.animate([{transform:'translateY(0) rotateX(0)',opacity:1},
 {transform:'translateY(-16px) rotateX(80deg)',opacity:0}],{duration:340,easing:'ease-in'}).onfinish=()=>{
 i=(i+1)%words.length;el.textContent=words[i];
 el.animate([{transform:'translateY(16px) rotateX(-80deg)',opacity:0},
 {transform:'translateY(0) rotateX(0)',opacity:1}],{duration:420,easing:'cubic-bezier(.2,1.4,.3,1)'})}},2600)})();
// Card glare follows mouse
document.querySelectorAll('.card').forEach(c=>{const g=document.createElement('div');g.className='glare';c.appendChild(g);
 let b=null,tick=false,cx=0,cy=0;
 c.addEventListener('mouseenter',()=>{b=c.getBoundingClientRect()});
 c.addEventListener('mousemove',e=>{cx=e.clientX;cy=e.clientY;if(tick)return;tick=true;requestAnimationFrame(()=>{tick=false;if(!b)b=c.getBoundingClientRect();
 c.style.setProperty('--gx',((cx-b.left)/b.width*100)+'%');
 c.style.setProperty('--gy',((cy-b.top)/b.height*100)+'%')})});
 c.addEventListener('mouseleave',()=>{b=null})});


// FINAL PACK: button ripples
document.querySelectorAll('.btn').forEach(b=>b.addEventListener('click',e=>{
 const r=b.getBoundingClientRect(),s=document.createElement('span');s.className='ripple';
 const d=Math.max(r.width,r.height);s.style.width=s.style.height=d+'px';
 s.style.left=(e.clientX-r.left-d/2)+'px';s.style.top=(e.clientY-r.top-d/2)+'px';
 b.appendChild(s);setTimeout(()=>s.remove(),700)}));
// Cursor sparkle trail (throttled, desktop fine-pointer only)
if(matchMedia('(pointer:fine)').matches)(function(){let last=0;addEventListener('mousemove',e=>{const now=performance.now();if(now-last<90)return;last=now;
 const s=document.createElement('div');s.className='trail';s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';
 document.body.appendChild(s);
 s.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:.8},{transform:'translate(-50%,-190%) scale(.2)',opacity:0}],
 {duration:720,easing:'ease-out'}).onfinish=()=>s.remove()})})();
// Hero depth parallax: layers move at different speeds with mouse
(function(){const hero=document.querySelector('.hero');if(!hero)return;
 const layers=[[document.querySelector('.bigword'),14],[document.querySelector('.badge-rot'),26],
 [document.querySelector('.cube-a'),38],[document.querySelector('.cube-b'),52],[document.querySelector('.stage'),10]];
 let parTick=false,parX=0,parY=0;
 hero.addEventListener('mousemove',e=>{parX=e.clientX/innerWidth-.5;parY=e.clientY/innerHeight-.5;
  if(parTick)return;parTick=true;requestAnimationFrame(()=>{parTick=false;
  layers.forEach(([el,d])=>{if(el)el.style.translate=`${-parX*d}px ${-parY*d}px`})})},{passive:true})})();
// Nav click page-wipe transition
document.querySelectorAll('.menu a[href^="#"],#dots a').forEach(a=>a.addEventListener('click',e=>{
 const target=document.querySelector(a.getAttribute('href'));if(!target)return;e.preventDefault();
 const wipe=document.getElementById('wipe');
 wipe.animate([{transform:'scaleY(0)',transformOrigin:'bottom'},{transform:'scaleY(1)',transformOrigin:'bottom'}],
 {duration:420,easing:'cubic-bezier(.8,0,.2,1)'}).onfinish=()=>{
 target.scrollIntoView({behavior:'instant'});
 wipe.animate([{transform:'scaleY(1)',transformOrigin:'top'},{transform:'scaleY(0)',transformOrigin:'top'}],
 {duration:520,delay:180,easing:'cubic-bezier(.8,0,.2,1)',fill:'forwards'})}}));

}
function globe(){
// Lightweight canvas wireframe globe (replaces ~600KB Three.js, same gold/olive look)
(function(){const cv=document.getElementById('gl');if(!cv)return;const x=cv.getContext('2d');
const DPR=Math.min(devicePixelRatio||1,1.25);let W,H,mx=0,my=0,tx=0,ty=0,vis=true,run=false,last=0;
const stars=[];for(let i=0;i<140;i++)stars.push([Math.random(),Math.random(),Math.random()*1.6+.4]);
function size(){W=cv.width=cv.clientWidth*DPR;H=cv.height=cv.clientHeight*DPR}size();addEventListener('resize',size);
addEventListener('mousemove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5},{passive:true});
function ell(cx,cy,rx,ry,rot,col,lw){x.beginPath();x.strokeStyle=col;x.lineWidth=lw;x.ellipse(cx,cy,Math.abs(rx),Math.abs(ry),rot,0,7);x.stroke()}
function draw(t){if(!vis||document.hidden){run=false;return}requestAnimationFrame(draw);if(t-last<33)return;last=t;
 const s=t*.001;tx+=(mx-tx)*.05;ty+=(my-ty)*.05;x.clearRect(0,0,W,H);
 const cx=W*.58+tx*30*DPR,cy=H*.5+Math.sin(s*1.1)*14*DPR+ty*24*DPR,R=Math.min(W,H)*.34;
 stars.forEach(function(p,i){x.beginPath();x.fillStyle='rgba(138,109,31,.55)';x.arc((p[0]*W+s*6*DPR*(i%3+1))%W,p[1]*H,p[2]*DPR,0,7);x.fill()});
 // orbiting ring
 ell(cx,cy,R*1.38,R*.42,-.42+Math.sin(s*.3)*.06,'rgba(138,109,31,.8)',1.6*DPR);
 // latitudes
 for(let i=-3;i<=3;i++){const f=i/3.6,ry=R*Math.sqrt(1-f*f);ell(cx,cy+f*R,ry,ry*.22,0,'rgba(92,107,60,.5)',1.1*DPR)}
 // meridians rotating
 for(let i=0;i<7;i++){const ph=s*.22+i*Math.PI/7;ell(cx,cy,R*Math.cos(ph),R,0,'rgba(92,107,60,.5)',1.1*DPR)}
 // inner core
 for(let i=0;i<4;i++){const ph=-s*.4+i*Math.PI/4;ell(cx,cy,R*.48*Math.cos(ph),R*.48,0,'rgba(138,109,31,.85)',1.2*DPR)}
 ell(cx,cy,R,R,0,'rgba(92,107,60,.65)',1.4*DPR);
}
function kick(){if(!run&&vis&&!document.hidden){run=true;requestAnimationFrame(draw)}}
new IntersectionObserver(es=>{vis=es[0].isIntersecting;kick()}).observe(cv);
document.addEventListener('visibilitychange',kick);kick();
})();
// Drag the phone to spin it in 3D, springs back on release
(function(){const phone=document.querySelector('.phone');if(!phone)return;let down=false,sx=0,ry=-18;
 phone.addEventListener('pointerdown',e=>{down=true;sx=e.clientX;phone.setPointerCapture(e.pointerId)});
 phone.addEventListener('pointermove',e=>{if(!down)return;ry=-18+(e.clientX-sx)*.55;
 phone.style.transform=`rotateY(${ry}deg) rotateX(4deg) scale(1.04)`});
 const end=()=>{if(!down)return;down=false;phone.style.transition='transform.9s cubic-bezier(.2,1.6,.3,1)';
 phone.style.transform='';setTimeout(()=>phone.style.transition='transform.35s ease-out',950)};
 phone.addEventListener('pointerup',end);phone.addEventListener('pointercancel',end);})();



}
var tries=0;(function wait(){if(ready())start();else if(tries++<200)setTimeout(wait,50)})();
})();
