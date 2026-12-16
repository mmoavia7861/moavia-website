/* Preview inner-page animation pack — ported from approved preview inner pages
   (2026-12-16). Creates the same loader/marquee/cursor/footer/chat elements the
   preview inner pages carry, lazy-loads GSAP/Lenis from the preview CDNs, and
   honours prefers-reduced-motion. AI widget is a labelled Demo. */
(function () {
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function el(html) { var d = document.createElement('div'); d.innerHTML = html; return d.firstElementChild; }
  var marqueeItems = ['Web Development','Android Apps','WhatsApp AI Chatbots','SEO','AEO','GEO','Worldwide'];
  var track = marqueeItems.concat(marqueeItems).map(function (t) { return '<span>' + t + ' <b>✦</b></span>'; }).join('');
  var nodes = [
    '<div id="loader"><div><div class="lname">Moavia <span>Hassan</span></div><div class="lpct" id="lpct">0%</div></div></div>',
    '<div id="progress"></div>',
    '<div class="cursor-dot" id="cdot"></div><div class="cursor-ring" id="cring"></div>',
    '<div id="toast">Email copied</div>',
    '<div id="wipe">Moavia Hassan</div>',
    '<button id="totop" title="Back to top">↑</button>',
    '<div id="chat-widget"><div id="chat-panel"><header>Moavia AI Assistant<small>Demo — asal website par aap ke business ke jawab dega</small></header><div id="chat-log"><div class="msg bot">Assalam-o-Alaikum! Main Moavia ka AI assistant demo hoon. Website, Android app, AI chatbot ya SEO — kis baray mein poochna hai?</div></div><form id="chat-form"><input id="chat-input" placeholder="Apna sawal likhen…" autocomplete="off"><button type="submit">➤</button></form></div><button id="chat-btn" title="AI Assistant Demo">🤖</button></div>'
  ];
  nodes.forEach(function (n) { var d = document.createElement('div'); d.innerHTML = n; while (d.firstElementChild) document.body.appendChild(d.firstElementChild); });
  var header = document.querySelector('header');
  if (header && !document.querySelector('.marquee')) {
    header.insertAdjacentElement('afterend', el('<div class="marquee"><div class="marquee-track">' + track + '</div></div>'));
  }
  var footer = document.querySelector('footer');
  if (footer && !document.querySelector('.footer-big')) {
    footer.insertAdjacentElement('beforebegin', el('<div class="footer-big">MOAVIA HASSAN</div>'));
  }
  // Reveal targets: preview inner pages mark sections .reveal
  document.querySelectorAll('main section, main > .wrap > section').forEach(function (s) { s.classList.add('reveal'); });
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal').forEach(function (n) { io.observe(n); });
  // Failsafe: anything in/above view becomes visible even if IO/CDN/anchor
  // jump misbehaves — sections must never stay stuck at opacity 0.
  function revealInView() { document.querySelectorAll('.reveal:not(.in)').forEach(function (n) {
    var r = n.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) n.classList.add('in'); }); }
  revealInView();
  var rvTick = false;
  addEventListener('scroll', function () { if (rvTick) return; rvTick = true;
    requestAnimationFrame(function () { rvTick = false; revealInView(); }); }, { passive: true });
  addEventListener('hashchange', function () { setTimeout(revealInView, 60); setTimeout(revealInView, 600); });
  var rn = 0, riv = setInterval(function () { revealInView(); if (++rn > 24) clearInterval(riv); }, 500);
  // Force-visible failsafe for GSAP-animated headings in view.
  var seenAt = new WeakMap();
  setInterval(function () { document.querySelectorAll('h2,.reveal').forEach(function (e) {
    var r = e.getBoundingClientRect();
    if (r.bottom <= 0 || r.top >= innerHeight) { seenAt.delete(e); return; }
    if (parseFloat(getComputedStyle(e).opacity) > 0.05) { seenAt.delete(e); return; }
    var now = Date.now();
    if (!seenAt.has(e)) { seenAt.set(e, now); return; }
    if (now - seenAt.get(e) > 700) { e.classList.add('in');
      e.style.setProperty('opacity','1','important');
      e.style.setProperty('transform','none','important'); }
  }); }, 350);
  if (reduced) {
    document.getElementById('loader').classList.add('done');
    document.querySelectorAll('.reveal').forEach(function (n) { n.classList.add('in'); });
  } else {
    // Preloader counter (preview inner)
    (function () { var n = 0, pct = document.getElementById('lpct'), loader = document.getElementById('loader');
      var iv = setInterval(function () { n += 24 + Math.ceil(Math.random() * 14);
        if (n >= 100) { n = 100; clearInterval(iv); loader.classList.add('done'); }
        pct.textContent = n + '%'; }, 30);
      setTimeout(function () { clearInterval(iv); pct.textContent = '100%'; loader.classList.add('done'); }, 1000); })();
    function load(src) { return new Promise(function (res) { var s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = res; document.head.appendChild(s); }); }
    var idle = window.requestIdleCallback || function (f) { setTimeout(f, 500); };
    idle(function () {
      Promise.all([
        load('https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js'),
        load('https://cdn.jsdelivr.net/npm/lenis@1.1.14/dist/lenis.min.js')
      ]).then(function () { return load('https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js'); })
      .then(function () {
        if (window.Lenis) { var lenis = new Lenis({ lerp: .14, smoothWheel: true, syncTouch: false });
          (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(performance.now());
          if (window.ScrollTrigger) lenis.on('scroll', ScrollTrigger.update); }
        if (window.gsap && window.ScrollTrigger) { gsap.registerPlugin(ScrollTrigger);
          gsap.from('header', { y: -70, opacity: 0, duration: .8, ease: 'power3.out' });
          document.querySelectorAll('h2').forEach(function (h) {
            var tween = gsap.from(h, { y: 56, opacity: 0, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: h, start: 'top 88%', once: true } });
            // IO + timeout failsafe so headings never stay invisible.
            if ('IntersectionObserver' in window) { var io2 = new IntersectionObserver(function (es) {
              es.forEach(function (e) { if (e.isIntersecting) { tween.play(); io2.disconnect(); } }); },
              { threshold: 0, rootMargin: '0px 0px -10% 0px' }); io2.observe(h); }
            setTimeout(function () { var r = h.getBoundingClientRect();
              if (r.top < innerHeight && r.bottom > 0) tween.progress(1); }, 3500);
          });
          var trackEl = document.querySelector('.marquee-track');
          if (trackEl) { var lastDur = 26; ScrollTrigger.create({ onUpdate: function (self) { var v = Math.min(Math.abs(self.getVelocity()) / 220, 4); var d = 26 / (1 + v); if (Math.abs(d - lastDur) > .6) { lastDur = d; trackEl.style.animationDuration = d + 's'; } } }); }
        }
      });
    });
    // Progress + cursor + trail (preview inner)
    var prog = document.getElementById('progress');
    var progTick = false;
    addEventListener('scroll', function () { if (progTick) return; progTick = true;
      requestAnimationFrame(function () { progTick = false; var h = document.documentElement;
        prog.style.transform = 'scaleX(' + (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) + ')'; }); }, { passive: true });
    (function () { var d = document.getElementById('cdot'), ring = document.getElementById('cring'), x = 0, y = 0, rx = 0, ry = 0, last = 0, ringRun = false;
      function ringLoop() { rx += (x - rx) * .16; ry += (y - ry) * .16;
        ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px) translate(-50%,-50%)';
        if (Math.abs(x - rx) > .4 || Math.abs(y - ry) > .4) requestAnimationFrame(ringLoop); else ringRun = false; }
      addEventListener('mousemove', function (e) { x = e.clientX; y = e.clientY;
        d.style.transform = 'translate(' + x + 'px,' + y + 'px) translate(-50%,-50%)';
        if (!ringRun) { ringRun = true; requestAnimationFrame(ringLoop); }
        var now = performance.now(); if (now - last > 90) { last = now; var s = document.createElement('div'); s.className = 'trail';
          s.style.left = x + 'px'; s.style.top = y + 'px'; document.body.appendChild(s);
          s.animate([{ transform: 'translate(-50%,-50%) scale(1)', opacity: .8 }, { transform: 'translate(-50%,-190%) scale(.2)', opacity: 0 }], { duration: 720, easing: 'ease-out' }).onfinish = function () { s.remove(); }; } }, { passive: true });
      document.querySelectorAll('a,button,summary').forEach(function (n) {
        n.addEventListener('mouseenter', function () { ring.classList.add('big'); });
        n.addEventListener('mouseleave', function () { ring.classList.remove('big'); }); }); })();
    // Headline words animate in (preview inner)
    document.querySelectorAll('h1').forEach(function (h) {
      if (h.querySelector('.word')) return;
      // Split text nodes only, so <em>/<i> markup in headlines stays intact
      // (the preview regex broke tags; same visual result, correct DOM).
      var walker = document.createTreeWalker(h, NodeFilter.SHOW_TEXT), texts = [];
      while (walker.nextNode()) texts.push(walker.currentNode);
      texts.forEach(function (node) {
        var frag = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach(function (w) {
          if (w.trim()) { var sp = document.createElement('span'); sp.className = 'word'; sp.textContent = w; frag.appendChild(sp); }
          else frag.appendChild(document.createTextNode(w)); });
        node.parentNode.replaceChild(frag, node); });
      h.querySelectorAll('.word').forEach(function (w, i) { w.style.animationDelay = (i * .09) + 's'; }); });
    // Scramble tags (preview inner)
    (function () { var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ·—';
      var obs = new IntersectionObserver(function (es) { es.forEach(function (e) {
        if (!e.isIntersecting) return; var n = e.target, orig = n.textContent, f = 0;
        var iv = setInterval(function () { f++;
          n.textContent = orig.split('').map(function (ch, i) { return i < f * 1.6 ? ch : (ch === ' ' ? ' ' : chars[Math.random() * chars.length | 0]); }).join('');
          if (f * 1.6 >= orig.length) { n.textContent = orig; clearInterval(iv); } }, 34);
        obs.unobserve(n); }); }, { threshold: .6 });
      document.querySelectorAll('.tag,.premium-kicker').forEach(function (n) { if (n.children.length === 0) obs.observe(n); }); })();
    // 3D tilt cards + magnetic buttons + ripples + click burst (preview inner)
    function tilt(n, max) { n.addEventListener('mousemove', function (e) { var b = n.getBoundingClientRect(),
        x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5;
        n.style.transform = 'rotateY(' + (x * max) + 'deg) rotateX(' + (-y * max) + 'deg) translateY(-6px)'; });
      n.addEventListener('mouseleave', function () { n.style.transform = ''; }); }
    document.querySelectorAll('.card,.step,[class*="-card"]').forEach(function (c) { tilt(c, 13); });
    document.querySelectorAll('.btn,button[type="submit"]').forEach(function (b) {
      b.addEventListener('mousemove', function (e) { var r = b.getBoundingClientRect();
        b.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * .18) + 'px,' + ((e.clientY - r.top - r.height / 2) * .28) + 'px)'; });
      b.addEventListener('mouseleave', function () { b.style.transform = ''; });
      b.addEventListener('click', function (e) { var r = b.getBoundingClientRect(), s = document.createElement('span'); s.className = 'ripple';
        var d = Math.max(r.width, r.height); s.style.width = s.style.height = d + 'px';
        s.style.left = (e.clientX - r.left - d / 2) + 'px'; s.style.top = (e.clientY - r.top - d / 2) + 'px';
        b.appendChild(s); setTimeout(function () { s.remove(); }, 700); }); });
    addEventListener('click', function (e) { var cols = ['#8a6d1f', '#5c6b3c', '#d9b45c', '#20241d'];
      for (var i = 0; i < 14; i++) { var s = document.createElement('div'); s.className = 'burst';
        s.style.background = cols[i % 4]; s.style.left = e.clientX + 'px'; s.style.top = e.clientY + 'px'; document.body.appendChild(s);
        var a = Math.random() * Math.PI * 2, d = 50 + Math.random() * 90;
        (function (s, a, d) { s.animate([{ transform: 'translate(0,0) rotate(0)', opacity: 1 },
          { transform: 'translate(' + (Math.cos(a) * d) + 'px,' + (Math.sin(a) * d + 40) + 'px) rotate(' + (Math.random() * 540) + 'deg)', opacity: 0 }],
          { duration: 760 + Math.random() * 300, easing: 'cubic-bezier(.2,.8,.3,1)' }).onfinish = function () { s.remove(); }; })(s, a, d); } });
    // Scroll velocity skew (preview inner) — time-based idle decay: target
    // is 0 once scrolling is still >90ms; loop stops only after skew snaps
    // to exactly 0 and transforms are cleared (never sheared at rest).
    (function () { var last = scrollY, skew = 0, skewRun = false, lastMove = 0, els = document.querySelectorAll('h2');
      function clearSkew() { skew = 0; els.forEach(function (n) { if (n.style.transform.indexOf('skewY') > -1) n.style.transform = ''; }); }
      function loop() { var now = performance.now(), v = scrollY - last; last = scrollY;
        if (Math.abs(v) > .5) lastMove = now;
        var idle = now - lastMove > 90;
        var target = idle ? 0 : Math.max(-3.5, Math.min(3.5, v * .05));
        skew += (target - skew) * (idle ? .2 : .12);
        if (idle && Math.abs(skew) < .01) { clearSkew(); skewRun = false; return; }
        els.forEach(function (n) { n.style.transform = 'skewY(' + skew.toFixed(3) + 'deg)'; }); requestAnimationFrame(loop); }
      function kick() { lastMove = performance.now(); if (!skewRun) { skewRun = true; last = scrollY; requestAnimationFrame(loop); } }
      addEventListener('scroll', kick, { passive: true });
      addEventListener('scrollend', function () { lastMove = 0; kick(); }, { passive: true });
      addEventListener('resize', function () { clearSkew(); last = scrollY; }, { passive: true });
      addEventListener('blur', clearSkew);
      document.addEventListener('visibilitychange', function () { if (document.hidden) clearSkew(); }); })();
  }
  // Back to top (preview inner)
  (function () { var b = document.getElementById('totop');
    addEventListener('scroll', function () { b.classList.toggle('show', scrollY > 600); }, { passive: true });
    b.addEventListener('click', function () { scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }); }); })();
  // AI assistant demo widget (labelled demo, keyword answers — same as preview)
  (function () { var btn = document.getElementById('chat-btn'), panel = document.getElementById('chat-panel'),
      log = document.getElementById('chat-log'), form = document.getElementById('chat-form'), input = document.getElementById('chat-input');
    btn.addEventListener('click', function () { panel.classList.toggle('open'); if (panel.classList.contains('open')) input.focus(); });
    function add(text, who) { var d = document.createElement('div'); d.className = 'msg ' + who; d.textContent = text; log.appendChild(d); log.scrollTop = log.scrollHeight; return d; }
    function answer(q) { q = q.toLowerCase();
      if (q.includes('price') || q.includes('cost') || q.includes('qeemat')) return 'Price project dekh kar batayi jati hai — contact form bhar dein, 24 ghantay mein jawab mile ga. Website par prices nahi dikhayi jatin.';
      if (q.includes('seo') || q.includes('rank') || q.includes('google')) return 'Moavia SEO, AEO aur GEO teeno karta hai — Google rankings, AI Overviews aur ChatGPT answers mein visibility, worldwide clients ke liye.';
      if (q.includes('android') || q.includes('app')) return 'Android apps Kotlin mein banti hain, asal screens aur Play Store delivery ke saath. MealVerse case study work section mein dekhen.';
      if (q.includes('chatbot') || q.includes('whatsapp') || q.includes('ai')) return 'WhatsApp AI chatbot aap ki asal prices aur policies se jawab deta hai, din raat, Roman Urdu aur English dono mein. Ye widget usi ka chhota demo hai.';
      if (q.includes('web') || q.includes('website')) return 'Websites fast, mobile-first aur SEO/AEO/GEO ke saath banti hain — business aur e-commerce dono.';
      if (q.includes('salam') || q.includes('hello') || q.includes('hi')) return 'Wa-Alaikum-Assalam! Batayen, website, app, chatbot ya SEO — kis mein madad karun?';
      return 'Samajh gaya. Behtareen jawab ke liye contact form bhar dein — Moavia khud 24 ghantay mein reply kare ga. Ya poochen: website, Android, chatbot, SEO.'; }
    form.addEventListener('submit', function (e) { e.preventDefault(); var q = input.value.trim(); if (!q) return;
      add(q, 'user'); input.value = ''; var t = add('…', 'bot');
      setTimeout(function () { t.textContent = answer(q); log.scrollTop = log.scrollHeight; }, 850); }); })();
})();
