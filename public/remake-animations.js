/* Remake animation pack (2026-12-16). Vanilla + IntersectionObserver only:
   no animation library download, transform/opacity effects, reduced-motion
   respected, pointer effects mouse-only. */
(function(){
'use strict';
var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var fine=window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* Preloader (skipped for reduced motion / repeat views in same session) */
if(!reduced && !sessionStorage.getItem('rm-seen')){
  sessionStorage.setItem('rm-seen','1');
  var loader=document.createElement('div');loader.id='rm-loader';loader.setAttribute('aria-hidden','true');
  loader.innerHTML='<div><div class="rm-name">Moavia <span>Hassan</span></div><div class="rm-pct">0%</div></div>';
  document.body.appendChild(loader);
  var pct=loader.querySelector('.rm-pct'),n=0;
  var iv=setInterval(function(){n+=Math.ceil(Math.random()*18);if(n>=100){n=100;clearInterval(iv);
    setTimeout(function(){loader.classList.add('done');setTimeout(function(){loader.remove()},950)},160);}
    pct.textContent=n+'%';},60);
}

/* Scroll progress + back-to-top */
var prog=document.createElement('div');prog.id='rm-progress';document.body.appendChild(prog);
var top=document.createElement('button');top.id='rm-totop';top.type='button';top.title='Back to top';
top.setAttribute('aria-label','Back to top');top.textContent='↑';document.body.appendChild(top);
top.addEventListener('click',function(){window.scrollTo({top:0,behavior:reduced?'auto':'smooth'})});
var ticking=false;
window.addEventListener('scroll',function(){if(ticking)return;ticking=true;
  requestAnimationFrame(function(){var h=document.documentElement;
    var max=h.scrollHeight-h.clientHeight;
    prog.style.width=(max>0?(h.scrollTop/max)*100:0)+'%';
    top.classList.toggle('show',window.scrollY>650);ticking=false;});},{passive:true});

/* Marquee strip after header (homepage + static pages) */
if(!document.querySelector('.rm-marquee')){
  var items=['Web Development','Android Apps','WhatsApp AI Chatbots','SEO','AEO','GEO','Working Worldwide'];
  var track=items.concat(items).map(function(t){return '<span>'+t+' <b>✦</b></span>'}).join('');
  var mq=document.createElement('div');mq.className='rm-marquee';mq.setAttribute('aria-hidden','true');
  mq.innerHTML='<div class="rm-marquee-track">'+track+'</div>';
  var header=document.querySelector('header');
  if(header&&header.parentNode)header.parentNode.insertBefore(mq,header.nextSibling);
}

/* Headline word entrance (first h1 only, keeps LCP text in DOM) */
if(!reduced){
  var h1=document.querySelector('h1');
  if(h1 && !h1.querySelector('.rm-word')){
    var walker=document.createTreeWalker(h1,NodeFilter.SHOW_TEXT),nodes=[],node;
    while((node=walker.nextNode()))nodes.push(node);
    var wi=0;
    nodes.forEach(function(textNode){
      var frag=document.createDocumentFragment();
      textNode.textContent.split(/(\s+)/).forEach(function(part){
        if(part.trim()){var s=document.createElement('span');s.className='rm-word';
          s.style.animationDelay=(wi++*0.08)+'s';s.textContent=part;frag.appendChild(s);}
        else frag.appendChild(document.createTextNode(part));
      });
      textNode.parentNode.replaceChild(frag,textNode);
    });
  }
}

/* Scroll reveals */
var revealEls=document.querySelectorAll('section, .card, .step, details, .premium-skill-card, .premium-project-card, .premium-more-item');
if(reduced || !('IntersectionObserver' in window)){
  revealEls.forEach(function(el){el.classList.add('rm-in')});
}else{
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    if(e.isIntersecting){e.target.classList.add('rm-in');io.unobserve(e.target);}})},{threshold:.1,rootMargin:'0px 0px -6% 0px'});
  revealEls.forEach(function(el){el.classList.add('rm-reveal');io.observe(el)});
}

/* Scramble section kickers/tags */
if(!reduced && 'IntersectionObserver' in window){
  var chars='ABCDEFGHIJKLMNOPQRSTUVWXYZ·—';
  var sio=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return;var el=e.target,orig=el.textContent,f=0;
    var iv2=setInterval(function(){f++;
      el.textContent=orig.split('').map(function(ch,i){
        return i<f*1.6?ch:(ch===' '?' ':chars[Math.random()*chars.length|0]);}).join('');
      if(f*1.6>=orig.length){el.textContent=orig;clearInterval(iv2);}},32);
    sio.unobserve(el);})},{threshold:.55});
  document.querySelectorAll('.premium-kicker,.tag,.eyebrow').forEach(function(el){sio.observe(el)});
}

if(fine && !reduced){
  /* 3D tilt cards */
  document.querySelectorAll('.card,.premium-skill-card,.premium-project-card,.step').forEach(function(el){
    el.classList.add('rm-tilt');
    el.addEventListener('mousemove',function(e){var b=el.getBoundingClientRect();
      var x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;
      el.style.transform='perspective(900px) rotateY('+(x*11)+'deg) rotateX('+(-y*11)+'deg) translateY(-5px)';});
    el.addEventListener('mouseleave',function(){el.style.transform='';});
  });
  /* Magnetic buttons + ripples */
  document.querySelectorAll('.btn,.action,.premium-button,.premium-header-cta').forEach(function(b){
    b.classList.add('rm-ripple-host');
    b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();
      b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.16)+'px,'+((e.clientY-r.top-r.height/2)*.26)+'px)';});
    b.addEventListener('mouseleave',function(){b.style.transform='';});
    b.addEventListener('click',function(e){var r=b.getBoundingClientRect(),s=document.createElement('span');
      s.className='rm-ripple';var d=Math.max(r.width,r.height);
      s.style.width=s.style.height=d+'px';
      s.style.left=(e.clientX-r.left-d/2)+'px';s.style.top=(e.clientY-r.top-d/2)+'px';
      b.appendChild(s);setTimeout(function(){s.remove()},700);});
  });
  /* Cursor sparkle trail + click burst (throttled, transform/opacity) */
  var last=0;
  window.addEventListener('mousemove',function(e){var now=performance.now();
    if(now-last<54)return;last=now;
    var s=document.createElement('div');s.className='rm-trail';
    s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';document.body.appendChild(s);
    s.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:.75},
      {transform:'translate(-50%,-190%) scale(.2)',opacity:0}],{duration:700,easing:'ease-out'})
      .onfinish=function(){s.remove()};},{passive:true});
  window.addEventListener('click',function(e){
    if(e.target.closest('input,textarea,select,a,button'))return;
    var cols=['#8A6D1F','#5C6B3C','#D9B45C','#20241D'];
    for(var i=0;i<12;i++){var s=document.createElement('div');s.className='rm-burst';
      s.style.background=cols[i%4];s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';
      document.body.appendChild(s);
      var a=Math.random()*Math.PI*2,d=48+Math.random()*86;
      (function(el){el.animate([{transform:'translate(0,0) rotate(0)',opacity:1},
        {transform:'translate('+(Math.cos(a)*d)+'px,'+(Math.sin(a)*d+38)+'px) rotate('+(Math.random()*480)+'deg)',opacity:0}],
        {duration:740+Math.random()*280,easing:'cubic-bezier(.2,.8,.3,1)'}).onfinish=function(){el.remove()};})(s);
    }});
}

/* AI assistant demo widget (clearly labelled demo, keyword answers only) */
var chat=document.createElement('div');chat.id='rm-chat';
chat.innerHTML='<div id="rm-chat-panel" role="dialog" aria-label="AI assistant demo">'
 +'<header>Moavia AI Assistant<small>Demo — on a client site this answers from your real business information</small></header>'
 +'<div id="rm-chat-log"><div class="rm-msg bot">Assalam-o-Alaikum! I am a demo of the AI assistant Moavia builds. Ask about websites, Android apps, chatbots or SEO.</div></div>'
 +'<form id="rm-chat-form"><input id="rm-chat-input" placeholder="Type your question…" autocomplete="off" aria-label="Your question"><button type="submit" aria-label="Send">➤</button></form></div>'
 +'<button id="rm-chat-btn" type="button" title="AI assistant demo" aria-label="Open AI assistant demo">🤖</button>';
document.body.appendChild(chat);
var panel=chat.querySelector('#rm-chat-panel'),log=chat.querySelector('#rm-chat-log'),
    form=chat.querySelector('#rm-chat-form'),input=chat.querySelector('#rm-chat-input');
chat.querySelector('#rm-chat-btn').addEventListener('click',function(){
  panel.classList.toggle('open');if(panel.classList.contains('open'))input.focus();});
function addMsg(text,who){var d=document.createElement('div');d.className='rm-msg '+who;
  d.textContent=text;log.appendChild(d);log.scrollTop=log.scrollHeight;return d;}
function answer(q){q=q.toLowerCase();
  if(/price|cost|qeemat|charges/.test(q))return 'Prices are quoted after your project is understood — no prices are listed on this website. Send the contact form and Moavia replies within 24 hours.';
  if(/seo|rank|google|aeo|geo/.test(q))return 'Moavia does SEO, AEO and GEO together: Google rankings, AI Overview answers and ChatGPT-style citations, with honest reporting and no guaranteed rankings.';
  if(/android|app/.test(q))return 'Android apps are built with Kotlin and Jetpack Compose, shown with real screens and honest live/demo/prototype labels. See the Android page and MealVerse case study.';
  if(/chatbot|whatsapp|automation|ai/.test(q))return 'WhatsApp AI chatbots answer from your real prices and policies, day and night, in Roman Urdu and English — and hand over to a human when needed. This widget is a small demo.';
  if(/web|website|store|e-?commerce/.test(q))return 'Websites are fast, mobile-first and built with SEO/AEO/GEO inside from day one — business sites and e-commerce stores.';
  if(/salam|hello|hi\b/.test(q))return 'Wa-Alaikum-Assalam! Website, Android app, chatbot or SEO — what can I help with?';
  if(/contact|email|hire/.test(q))return 'Use the contact page or email hello@moaviaseo.com — reply within 24 hours.';
  return 'Understood. For a proper answer, send the contact form — Moavia replies personally within 24 hours. Or ask about: website, Android, chatbot, SEO.';}
form.addEventListener('submit',function(e){e.preventDefault();
  var q=input.value.trim();if(!q)return;addMsg(q,'user');input.value='';
  var t=addMsg('…','bot');
  setTimeout(function(){t.textContent=answer(q);log.scrollTop=log.scrollHeight;},800);});
})();
