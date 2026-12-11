/* Builds the page from config.js. You normally don't need to edit this file. */
(function () {
  var S = window.SITE || {};
  var T = S.theme || {};
  var on = S.sections || {};
  var root = document.documentElement;

  /* ---------- loading screen ---------- */
  var afterLoad = [], loaded = false;
  function whenLoaded(fn) { if (loaded) fn(); else afterLoad.push(fn); }
  function markLoaded() { if (loaded) return; loaded = true; afterLoad.splice(0).forEach(function (fn) { fn(); }); }
  (function () {
    var ld = document.getElementById('loader');
    if (!ld) { markLoaded(); return; }
    if ((S.theme || {}).loadingScreen === false) { ld.remove(); markLoaded(); return; }
    var start = (window.performance && performance.now) ? performance.now() : 0;
    var tc = ld.querySelector('.ld-tc'), live = true;
    function pad(n) { return (n < 10 ? '0' : '') + n; }
    (function tick() {  // running timecode HH:MM:SS:FF at 25 fps
      if (!live) return;
      var ms = (performance.now ? performance.now() : Date.now()) - start;
      var f = Math.floor(ms / 40), s = Math.floor(f / 25);
      tc.textContent = '00:' + pad(Math.floor(s / 60)) + ':' + pad(s % 60) + ':' + pad(f % 25);
      requestAnimationFrame(tick);
    })();
    ld.classList.add('js');
    var enter = ld.querySelector('.ld-enter');
    var minShow = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches ? 300 : 1400;
    var finished = false;
    function close() {
      ld.classList.add('done'); ld.setAttribute('aria-busy', 'false'); markLoaded();
      setTimeout(function () { live = false; ld.remove(); }, 700);
    }
    function finish() {
      if (finished) return; finished = true;
      var wait = Math.max(0, minShow - ((performance.now ? performance.now() : 0) - start));
      setTimeout(function () {
        ld.classList.add('finish');
        if (!enter) { setTimeout(close, 320); return; }
        // loading done: wait for the visitor's tap. That tap is what lets the showreel play with sound later.
        setTimeout(function () {
          ld.classList.add('ready'); live = false;
          var t = ld.querySelector('.ld-text'); if (t) t.innerHTML = '<b>KVisuals</b> is ready';
          enter.hidden = false; enter.focus({ preventScroll: true });
          enter.addEventListener('click', function () {
            var rv = document.querySelector('#reel video');
            if (rv) {  // a short silent start/stop inside the tap counts as the reel's permission (needed on iPhone)
              rv.muted = true;
              var pr = rv.play();
              var stop = function () { rv.pause(); rv.currentTime = 0; rv.muted = false; };
              if (pr && pr.then) pr.then(stop, function () { rv.muted = false; }); else stop();
            }
            document.dispatchEvent(new CustomEvent('kv-enter'));
            close();
          });
        }, 320);
      }, wait);
    }
    if (document.readyState === 'complete') finish();
    else { window.addEventListener('load', finish); setTimeout(finish, 5000); }
  })();

  /* ---------- helpers ---------- */
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function show(key) { return on[key] !== false; }
  function darken(hex, amt) {
    var m = /^#?([0-9a-f]{6})$/i.exec(hex || '');
    if (!m) return hex;
    var n = parseInt(m[1], 16);
    function f(v) { return ('0' + Math.round(v * (1 - amt)).toString(16)).slice(-2); }
    return '#' + f((n >> 16) & 255) + f((n >> 8) & 255) + f(n & 255);
  }
  var ICONS = {
    play: '<svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14"><path d="M3 1.5v11l9-5.5z" fill="currentColor"/></svg>',
    soundOff: '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="m22 9-6 6M16 9l6 6"/></svg>',
    soundOn: '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>',
    pause: '<svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14"><path d="M3 1.5h3v11H3zM8 1.5h3v11H8z" fill="currentColor"/></svg>',
    phone: '<svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
    whatsapp: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.6z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .9a4.6 4.6 0 0 1-2.8-2.8l.9-1-1-2z" fill="#fff" stroke-width=".8"/></svg>',
    instagram: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/></svg>',
    linkedin: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10.5V16M8 7.5v.01M12 16v-5.5M12 13a2.5 2.5 0 0 1 5 0v3"/></svg>',
    youtube: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="4"/><path d="M10 9.5v5l4.5-2.5z" fill="currentColor"/></svg>',
    vimeo: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.5l1.5 1.5C6 8.6 7 8 7.6 9.6l2 7c.6 1.8 1.6 2.6 2.8 1.6 2-1.6 6-6.6 7-10.6.8-3-1.6-4.2-4.6-2"/></svg>'
  };

  /* Turns a YouTube / Vimeo link into an embeddable player address */
  function embedUrl(url) {
    var m = /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{6,})/.exec(url);
    if (m) return 'https://www.youtube-nocookie.com/embed/' + m[1] + '?autoplay=1&rel=0';
    m = /vimeo\.com\/(?:video\/)?(\d+)/.exec(url);
    if (m) return 'https://player.vimeo.com/video/' + m[1] + '?autoplay=1';
    return null;
  }

  /* ---------- theme ---------- */
  var light = String(T.mode).toLowerCase() === 'light';
  if (light) root.setAttribute('data-theme', 'light');
  var accent = T.accent || '#E8B04B';
  root.style.setProperty('--accent', accent);
  root.style.setProperty('--accent-ink', light ? darken(accent, 0.42) : accent);
  var fonts = {
    'Space Grotesk': ["'Space Grotesk', system-ui, sans-serif", 'Space+Grotesk:wght@500;700'],
    'Syne': ["'Syne', system-ui, sans-serif", 'Syne:wght@600;700'],
    'Archivo': ["'Archivo', system-ui, sans-serif", 'Archivo:wght@500;700'],
    'Playfair Display': ["'Playfair Display', Georgia, serif", 'Playfair+Display:ital,wght@0,500;0,600;0,700;1,500']
  };
  var hf = fonts[T.headingFont] || fonts['Space Grotesk'];
  root.style.setProperty('--head', hf[0]);
  // the default (Playfair Display) is already requested in index.html; only fetch another font if config asks for one
  var link = document.createElement('link');
  if (hf === fonts['Playfair Display']) link = null; else link.rel = 'stylesheet';
  if (link) {
    link.href = 'https://fonts.googleapis.com/css2?family=' + hf[1] + '&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap';
    document.head.appendChild(link);
  }
  var size = String(T.headingSize || 'medium').toLowerCase();
  root.style.setProperty('--h1', { small: 'clamp(40px, 5vw, 72px)', large: 'clamp(52px, 7.4vw, 112px)' }[size] || 'clamp(44px, 6.2vw, 92px)');
  root.style.setProperty('--h2', { small: 'clamp(32px, 4.5vw, 40px)', large: 'clamp(40px, 6vw, 60px)' }[size] || 'clamp(36px, 5vw, 48px)');
  var cols = String(T.workColumns || 'auto');
  root.style.setProperty('--cols', cols === '2' ? 'repeat(auto-fit, minmax(min(100%, 460px), 1fr))' : cols === '3' ? 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))' : 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))');
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = light ? '#F6F1E7' : '#0E0D0B';

  /* ---------- SEO ---------- */
  if (S.seo) {
    if (S.seo.title) document.title = S.seo.title;
    var d = document.querySelector('meta[name="description"]');
    if (d && S.seo.description) d.content = S.seo.description;
  }

  /* ---------- header ---------- */
  var nav = '';
  if (show('work') && (S.projects || []).length) nav += '<a href="#work">Work</a>';
  if (show('services')) nav += '<a href="#services">Services</a>';
  if (show('about')) nav += '<a href="#about">About</a>';
  if (show('contact')) nav += '<a class="hire" href="#contact">Hire me</a>';
  var hd = document.getElementById('site-header'); hd.classList.add('glass'); hd.innerHTML =
    '<a class="brand" href="#top">' + (S.logo ? '<img src="' + esc(S.logo) + '" alt="" width="44" height="44">' : '') + '<span>' + esc(S.brand) + '</span></a>' +
    '<button class="menu-btn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="site-nav"><span></span><span></span><span></span></button>' +
    '<nav class="nav" id="site-nav" aria-label="Main">' + nav + '</nav>';
  // phone menu: open / close, close on link, outside tap, Escape or when the screen gets wider
  (function () {
    var btn = hd.querySelector('.menu-btn'), navEl = hd.querySelector('.nav');
    function set(open) {
      hd.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }
    btn.addEventListener('click', function (e) { e.stopPropagation(); set(!hd.classList.contains('open')); });
    navEl.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
    document.addEventListener('click', function (e) { if (!hd.contains(e.target)) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && hd.classList.contains('open')) { set(false); btn.focus(); } });
    window.addEventListener('resize', function () { if (window.innerWidth > 700) set(false); });
  })();

  /* ---------- sections ---------- */
  var h = '';
  var hl = S.headline || {};
  var eyebrow = [S.role, S.location, S.availability].filter(Boolean).map(esc).join(' · ');
  h += '<section id="top" class="wrap hero"><div class="hero-text" data-reveal="left">' +
    '<p class="eyebrow">' + eyebrow + '</p>' +
    '<h1>' + esc(hl.before) + '<span class="accent">' + esc(hl.highlight) + '</span>' + esc(hl.after) + '</h1>' +
    (S.intro ? '<p class="intro">' + esc(S.intro) + '</p>' : '') +
    '<div class="actions">' +
      (show('showreel') && S.showreel ? '<a class="btn primary" href="#reel">' + ICONS.play + 'Watch showreel</a>' : '') +
      (show('contact') ? '<a class="btn glass" href="#contact">Start a project</a>' : '') +
    '</div></div>' +
    (S.heroPhoto ? '<div class="hero-photo" data-reveal="right" style="--d:.15s"><span class="halo" aria-hidden="true"></span><span class="ring glass" aria-hidden="true"></span>' +
      '<img src="' + esc(S.heroPhoto) + '" alt="' + esc(S.name) + ', ' + esc(S.role) + '" width="578" height="1000" fetchpriority="high"></div>' : '') +
    '</section>';

  if (show('showreel') && S.showreel && S.showreel.video) {
    var r = S.showreel, emb = embedUrl(r.video);
    h += '<section id="reel" class="wrap reel"><div class="reel-frame" data-reveal="zoom">' +
      (emb ? '<div style="aspect-ratio:16/9"><iframe src="' + esc(emb.replace('autoplay=1', 'autoplay=0')) + '" title="Showreel" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen loading="lazy" style="width:100%;height:100%;border:0"></iframe></div>'
           : '<video src="' + esc(r.video) + '" poster="' + esc(r.poster) + '" loop playsinline preload="none" aria-label="Showreel"></video>' +
              '<button class="reel-sound" type="button" aria-pressed="true"><span class="ico">' + ICONS.soundOn + '</span><span class="txt">Sound on</span></button>' +
              '<div class="reel-progress" aria-hidden="true"><span></span></div>') +
      (r.label ? '<div class="reel-label"><span class="dot" aria-hidden="true"></span>' + esc(r.label) + '</div>' : '') +
      '</div><div class="timeline" aria-hidden="true" data-reveal style="--d:.2s">' +
      '<span style="background:var(--accent);opacity:.9"></span><span style="background:#8A5CF6;opacity:.8"></span><span style="background:var(--accent);opacity:.55"></span>' +
      '<span style="background:#C2703D;opacity:.85"></span><span style="background:#8A5CF6;opacity:.55"></span><span style="background:var(--accent);opacity:.75"></span>' +
      '</div></section>';
  }

  var P = S.projects || [];
  if (show('work') && P.length) {
    h += '<section id="work" class="wrap work"><div class="section-head" data-reveal><h2 class="h2">Selected work</h2>' +
      '<p class="count">' + (P.length < 10 ? '0' : '') + P.length + ' projects</p></div><div class="grid">';
    P.forEach(function (p, i) {
      h += '<article class="card glass" data-reveal style="--d:' + ((i % 3) * 0.1).toFixed(1) + 's"><div class="media" data-i="' + i + '">' +
        (p.poster ? '<img class="poster" src="' + esc(p.poster) + '" alt="" loading="lazy" decoding="async">' : '') +
        '<button class="play" type="button" data-i="' + i + '" aria-label="Play ' + esc(p.title) + '"><span>' + ICONS.play + '</span></button>' +
        '</div><div class="row"><h3>' + esc(p.title) + '</h3><span class="tag">' + esc(p.tag) + '</span></div>' +
        (p.details ? '<span class="details">' + esc(p.details) + '</span>' : '') + '</article>';
    });
    h += '</div></section>';
  }

  var SV = S.services || [];
  if (show('services') && SV.length) {
    h += '<section id="services" class="wrap services"><h2 class="h2" data-reveal>What I do</h2><div class="svc-grid">';
    SV.forEach(function (s, i) {
      h += '<div class="svc glass" data-reveal style="--d:' + (i * 0.08).toFixed(2) + 's"><p class="num">' + (i < 9 ? '0' : '') + (i + 1) + '</p><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p></div>';
    });
    h += '</div></section>';
  }

  if (show('about') && S.about) {
    var pars = S.about.paragraphs || [];
    h += '<section id="about" class="wrap about">' +
      (S.about.photo ? '<img data-reveal="left" src="' + esc(S.about.photo) + '" alt="Portrait of ' + esc(S.name) + '" loading="lazy" decoding="async" width="440" height="550">' : '') +
      '<div class="about-text glass" data-reveal="right" style="--d:.1s"><h2 class="h2">About</h2>' +
      pars.map(function (t, i) { return '<p class="' + (i === 0 ? 'lead' : 'more') + '">' + esc(t) + '</p>'; }).join('') +
      (show('toolkit') && (S.toolkit || []).length ? '<p class="eyebrow" style="margin-bottom:14px">Toolkit</p><div class="chips">' +
        S.toolkit.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div>' : '') +
      '</div></section>';
  }

  var C = S.contact || {};
  var socials = (S.socials || []).map(function (s) {
    return '<a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + (ICONS[s.icon] || '') + esc(s.name) + '</a>';
  }).join('');
  h += '<section id="contact" class="contact"><div class="wrap"><div class="contact-card glass" data-reveal="zoom">' +
    (show('contact') ?
      '<p class="eyebrow">' + esc(C.heading) + '</p>' +
      (C.email ? '<a class="email" href="mailto:' + esc(C.email) + '">' + esc(C.email) + '</a>' : '') +
      '<div class="reach">' +
        (C.phone ? '<a class="phone" href="tel:' + esc(String(C.phone).replace(/[^\d+]/g, '')) + '">' + ICONS.phone + esc(C.phone) + '</a>' : '') +
        (C.whatsapp ? '<a class="wa" href="https://wa.me/' + esc(String(C.whatsapp).replace(/\D/g, '')) + '" target="_blank" rel="noopener"><span class="ico">' + ICONS.whatsapp + '</span>Chat on WhatsApp</a>' : '') +
      '</div>' : '') +
    '<div class="footer"' + (show('contact') ? '' : ' style="margin-top:0;border-top:0;padding-top:0"') + '><span>© ' + new Date().getFullYear() + ' ' + esc(S.brand) + '</span>' +
    '<div class="socials">' + socials + '</div></div></div></div></section>';

  document.getElementById('main').innerHTML = h;

  /* ---------- scroll effects ---------- */
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (T.scrollEffects !== false && !reduce && 'IntersectionObserver' in window) {
    var bar = document.createElement('div'); bar.className = 'progress'; bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
    root.classList.add('fx');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          var el = en.target; el.classList.add('in'); io.unobserve(el);
          setTimeout(function () { el.style.transitionDelay = '0s'; el.style.setProperty('--d', '0s'); }, 1200);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    whenLoaded(function () { Array.prototype.forEach.call(document.querySelectorAll('[data-reveal]'), function (el) { io.observe(el); }); });
    var photo = document.querySelector('.hero-photo img');
    var ticking = false;
    function onScroll() {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () {
        var y = window.scrollY || 0;
        var max = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
        if (photo) photo.style.transform = 'translateY(' + (Math.min(y, 1000) * 0.12).toFixed(1) + 'px)';
        ticking = false;
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- showreel: no buttons, plays itself with sound when 60% is on screen ---------- */
  var reel = { userPaused: false };
  (function () {
    var v = document.querySelector('#reel video');
    if (!v) return;
    var bar = v.parentNode.querySelector('.reel-progress span'), snd = v.parentNode.querySelector('.reel-sound');
    var wantsSound = true;  // sound on by default; the visitor's choice wins after that
    function showSound() {
      var on = !v.muted;
      snd.setAttribute('aria-pressed', String(on));
      snd.querySelector('.ico').innerHTML = on ? ICONS.soundOn : ICONS.soundOff;
      snd.querySelector('.txt').textContent = on ? 'Sound on' : 'Sound off';
    }
    v.addEventListener('volumechange', showSound);
    snd.addEventListener('click', function () {
      wantsSound = v.muted;
      v.muted = !wantsSound;
      if (wantsSound && v.paused) v.play().catch(function () {});
    });
    v.addEventListener('timeupdate', function () { if (v.duration && bar) bar.style.transform = 'scaleX(' + (v.currentTime / v.duration) + ')'; });
    function playWithSound() {
      v.muted = !wantsSound;
      var pr = v.play();
      // the browser refused sound because the visitor hasn't clicked yet: play muted for now
      if (pr && pr.catch) pr.catch(function () { v.muted = true; v.play().catch(function () {}); });
    }
    reel.playWithSound = function () { wantsSound = true; playWithSound(); };
    // the visitor's first click, tap or key press anywhere (the reel included) turns the sound on
    function unlock(e) {
      if (e && e.target && e.target.closest && e.target.closest('.reel-sound')) return;  // the button decides for itself
      if (v.muted && wantsSound) { v.muted = false; if (!v.paused) v.play().catch(function () {}); }
      ['pointerdown', 'keydown', 'touchend'].forEach(function (t) { document.removeEventListener(t, unlock, true); });
    }
    ['pointerdown', 'keydown', 'touchend'].forEach(function (t) { document.addEventListener(t, unlock, true); });
    document.addEventListener('kv-enter', function () { wantsSound = true; });
    if (!('IntersectionObserver' in window)) { v.preload = 'auto'; return; }
    // start downloading the reel only when the visitor scrolls near it (saves ~16 MB for people who never get there)
    var near = new IntersectionObserver(function (entries) {
      if (entries.some(function (en) { return en.isIntersecting; })) { v.preload = 'auto'; v.load(); near.disconnect(); }
    }, { rootMargin: '600px 0px' });
    whenLoaded(function () { near.observe(v); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.intersectionRatio >= 0.6) {
          var busy = Array.prototype.some.call(document.querySelectorAll('.card video'), function (x) { return !x.paused; });
          if (v.paused && !busy) playWithSound();
        } else if (!v.paused) {
          v.pause();
        }
      });
    }, { threshold: [0, 0.6] });
    whenLoaded(function () { io.observe(v); });
  })();

  /* ---------- only one video plays at a time ---------- */
  function restoreEmbeds(except) {  // YouTube / Vimeo players can't be paused from here, so put their cover back
    Array.prototype.forEach.call(document.querySelectorAll('.card .media'), function (m) {
      if (m === except || !m.querySelector('iframe')) return;
      var i = +m.getAttribute('data-i'), p = P[i];
      m.innerHTML = (p.poster ? '<img class="poster" src="' + esc(p.poster) + '" alt="">' : '') +
        '<button class="play" type="button" data-i="' + i + '" aria-label="Play ' + esc(p.title) + '"><span>' + ICONS.play + '</span></button>';
    });
  }
  function syncCard(v) {
    var media = v.parentNode, btn = media && media.querySelector('.play');
    if (!btn) return;
    var playing = !v.paused && !v.ended, p = P[+btn.getAttribute('data-i')] || {};
    media.classList.toggle('playing', playing);
    btn.querySelector('span').innerHTML = playing ? ICONS.pause : ICONS.play;
    btn.setAttribute('aria-label', (playing ? 'Pause ' : 'Play ') + (p.title || ''));
  }
  ['play', 'pause', 'ended'].forEach(function (type) {
    document.addEventListener(type, function (e) {
      if (e.target && e.target.tagName === 'VIDEO' && e.target.closest('.card')) syncCard(e.target);
    }, true);
  });
  document.addEventListener('play', function (e) {
    if (!e.target || e.target.tagName !== 'VIDEO') return;
    Array.prototype.forEach.call(document.querySelectorAll('video'), function (v) { if (v !== e.target && !v.paused) v.pause(); });
    restoreEmbeds(null);
  }, true);  // 'play' doesn't bubble, so listen while it travels down

  /* ---------- play a project only when clicked (keeps the page fast) ---------- */
  document.addEventListener('click', function (e) {
    // "Watch showreel": scroll to the reel and start it in the same click (browsers allow sound only then)
    var watch = e.target.closest && e.target.closest('a[href="#reel"]');
    if (watch) {
      var rv = document.querySelector('#reel video');
      if (rv) {
        reel.playWithSound();
      } else {
        var rf = document.querySelector('#reel iframe');
        if (rf && rf.src.indexOf('autoplay=0') > -1) rf.src = rf.src.replace('autoplay=0', 'autoplay=1');
      }
      return;  // the link itself still scrolls to the reel
    }
    var btn = e.target.closest && e.target.closest('.play');
    if (!btn) return;
    var media = btn.parentNode;
    var p = P[+btn.getAttribute('data-i')];
    var v = media.querySelector('video');
    if (v) {  // already loaded: click = play / pause
      if (v.paused) { if (v.ended) v.currentTime = 0; v.play().catch(function () {}); } else v.pause();
      return;
    }
    var emb = embedUrl(p.video || '');
    Array.prototype.forEach.call(document.querySelectorAll('video'), function (x) { x.pause(); });
    restoreEmbeds(media);
    if (emb) {  // YouTube / Vimeo keep their own player
      media.innerHTML = '<iframe src="' + esc(emb) + '" title="' + esc(p.title) + '" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>';
      return;
    }
    // our own video: no player bar, the whole picture is the play / pause button
    v = document.createElement('video');
    v.src = p.video; if (p.poster) v.poster = p.poster;
    v.playsInline = true; v.preload = 'auto'; v.setAttribute('playsinline', '');
    v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1;
    media.insertBefore(v, media.firstChild);
    var img = media.querySelector('.poster'); if (img) img.remove();
    var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
  });
})();
