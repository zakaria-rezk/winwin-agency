/* =============================================================================
   Win Win Agency - interaction + motion layer
   Everything degrades: no JS -> static page, reduced motion -> no animation,
   ?screenshot -> final states immediately (used by the visual QA script).
   ========================================================================== */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var screenshot = new URLSearchParams(window.location.search).has('screenshot');
  var gsap = window.gsap;
  var ScrollTrigger = window.ScrollTrigger;
  var animate = Boolean(gsap && ScrollTrigger) && !reduce && !screenshot;
  var finePointer = window.matchMedia('(pointer: fine)').matches;
  var mmRef = null;

  if (gsap && ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
  if (screenshot) document.body.classList.add('screenshot');

  /* ---------- motion tokens (single source for easings + durations) -------- */
  var M = {
    out: 'expo.out',
    soft: 'power3.out',
    inOut: 'power2.inOut',
    d1: 0.35,
    d2: 0.7,
    d3: 1.1,
  };

  /* ---------- static helpers ---------------------------------------------- */
  var scope = document;
  var $ = function (sel, ctx) { return (ctx || scope).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || scope).querySelectorAll(sel)); };

  /* ---------- locale switching ------------------------------------------- */
  function currentLang() {
    return document.documentElement.getAttribute('data-lang') || 'en';
  }

  function teardown() {
    if (window.ScrollTrigger) ScrollTrigger.getAll().forEach(function (t) { t.kill(); });
    if (gsap) gsap.globalTimeline.getChildren(true, true, true).forEach(function (c) { c.kill(); });
    var cursor = document.querySelector('.cursor');
    if (cursor) cursor.remove();
    document.body.classList.remove('is-locked', 'menu-open');
    var menu = document.querySelector('.mmenu');
    if (menu) { menu.hidden = true; menu.classList.remove('is-open'); menu.style.visibility = ''; }
    var burgerBtn = document.querySelector('[data-burger]');
    if (burgerBtn) burgerBtn.setAttribute('aria-expanded', 'false');
  }

  function switchLocale(lang) {
    var h = document.documentElement;
    if (h.getAttribute('data-lang') === lang) return;
    try { localStorage.setItem('ww-lang', lang); } catch (e) {}
    h.setAttribute('data-lang', lang);
    h.lang = lang;
    h.dir = lang === 'ar' ? 'rtl' : 'ltr';
    teardown();
    boot();
    window.scrollTo(0, window.scrollY);
  }

  /* ---------- header: condense, hide on scroll down, progress ------------- */
  function boot() {
    scope = Array.prototype.filter.call(document.querySelectorAll('.locale'), function (el) { return getComputedStyle(el).display !== 'none'; })[0] || document;
    var dirSign = document.documentElement.dir === 'rtl' ? -1 : 1;
  var header = $('[data-header]');
  var progressBar = document.querySelector('[data-progress]');
  var lastY = window.scrollY;
  var ticking = false;

  function onScrollFrame() {
    var y = window.scrollY;
    if (header) {
      header.classList.toggle('is-scrolled', y > 24);
      var goingDown = y > lastY && y > 420;
      header.classList.toggle('is-hidden', goingDown && !document.body.classList.contains('is-locked'));
    }
    if (progressBar) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      progressBar.style.transform = 'scaleX(' + p + ')';
    }
    lastY = y;
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onScrollFrame); }
  }, { passive: true });
  onScrollFrame();

  /* ---------- mobile menu -------------------------------------------------- */
  var burger = $('[data-burger]');
  var mmenu = $('[data-mmenu]');
  var menuTl = null;

  function menuOpen() {
    if (!mmenu || !burger) return;
    mmenu.hidden = false;
    document.body.classList.add('is-locked', 'menu-open');
    burger.setAttribute('aria-expanded', 'true');
    if (animate) {
      menuTl = gsap.timeline()
        .set(mmenu, { visibility: 'visible' })
        .to(mmenu, { clipPath: 'inset(0 0 0% 0)', duration: 0.7, ease: M.out })
        .from('.mmenu__link', { yPercent: 60, opacity: 0, duration: 0.6, stagger: 0.06, ease: M.soft }, '-=0.35')
        .from('.mmenu__foot', { opacity: 0, y: 16, duration: 0.5 }, '-=0.4');
    } else {
      mmenu.classList.add('is-open');
      mmenu.style.clipPath = 'inset(0 0 0% 0)';
      mmenu.style.visibility = 'visible';
    }
  }

  function menuClose() {
    if (!mmenu || !burger) return;
    burger.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('is-locked', 'menu-open');
    var finish = function () {
      mmenu.hidden = true;
      mmenu.classList.remove('is-open');
      mmenu.style.visibility = '';
    };
    if (animate) {
      if (menuTl) menuTl.kill();
      gsap.to(mmenu, { clipPath: 'inset(0 0 100% 0)', duration: 0.5, ease: M.inOut, onComplete: finish });
    } else {
      finish();
    }
  }

  if (burger && mmenu) {
    burger.addEventListener('click', function () {
      if (burger.getAttribute('aria-expanded') === 'true') menuClose();
      else menuOpen();
    });
    $$('.mmenu__link', mmenu).forEach(function (a) { a.addEventListener('click', menuClose); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') { menuClose(); burger.focus(); }
    });
  }

  /* ---------- service accordions ------------------------------------------ */
  $$('[data-accordion]').forEach(function (btn) {
    var panel = document.getElementById(btn.getAttribute('aria-controls'));
    if (!panel) return;
    var label = $('.service__moreLabel', btn);
    btn.addEventListener('click', function () {
      var isOpen = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!isOpen));
      if (label) label.textContent = isOpen ? 'Learn more' : 'Show less';
      if (!animate) { panel.hidden = isOpen; return; }
      if (isOpen) {
        gsap.to(panel, {
          height: 0, opacity: 0, duration: M.d1, ease: M.inOut,
          onComplete: function () { panel.hidden = true; gsap.set(panel, { clearProps: 'height,opacity' }); }
        });
      } else {
        panel.hidden = false;
        gsap.fromTo(panel, { height: 0, opacity: 0 }, {
          height: 'auto', opacity: 1, duration: 0.45, ease: M.soft,
          onComplete: function () { gsap.set(panel, { clearProps: 'height,opacity' }); ScrollTrigger.refresh(); }
        });
      }
    });
  });

  /* ---------- portfolio filters + lightbox -------------------------------- */
  var tiles = $$('.tile');
  $$('.filter').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var value = btn.dataset.filter;
      $$('.filter').forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      tiles.forEach(function (tile) {
        var show = value === 'all' || tile.dataset.category === value;
        if (animate) {
          if (show) {
            tile.classList.remove('is-filtered');
            gsap.fromTo(tile, { opacity: 0, scale: 0.97 }, { opacity: 1, scale: 1, duration: 0.5, ease: M.soft });
          } else {
            gsap.to(tile, {
              opacity: 0, scale: 0.97, duration: 0.25, ease: M.inOut,
              onComplete: function () { tile.classList.add('is-filtered'); gsap.set(tile, { clearProps: 'opacity,scale' }); ScrollTrigger.refresh(); }
            });
          }
        } else {
          tile.classList.toggle('is-filtered', !show);
        }
      });
    });
  });

  var dialog = $('[data-lightbox-dialog]');
  if (dialog) {
    var dImg = $('[data-lightbox-img]', dialog);
    var dTitle = $('[data-lightbox-title]', dialog);
    var dThumbs = $('[data-lightbox-thumbs]', dialog);
    if (dThumbs) {
      dThumbs.addEventListener('click', function (e) {
        var b = e.target.closest('[data-src]');
        if (!b || !dImg) return;
        dImg.src = b.dataset.src;
        Array.prototype.forEach.call(dThumbs.querySelectorAll('.lightbox__thumb'), function (x) { x.classList.toggle('is-active', x === b); });
      });
    }
    $$('[data-lightbox]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var gallery = (btn.dataset.gallery || btn.dataset.img).split('|').filter(Boolean);
        if (dImg) { dImg.src = gallery[0]; dImg.alt = btn.dataset.title || ''; }
        if (dThumbs) {
          dThumbs.innerHTML = gallery.length > 1
            ? gallery.map(function (src, i) {
                return '<button class="lightbox__thumb' + (i === 0 ? ' is-active' : '') + '" type="button" data-src="' + src + '"><img src="' + src + '" alt="" loading="lazy"></button>';
              }).join('')
            : '';
        }
        if (dTitle) dTitle.textContent = btn.dataset.title ? btn.dataset.categoryLabel + ' - ' + btn.dataset.title : btn.dataset.categoryLabel;
        if (typeof dialog.showModal === 'function') dialog.showModal();
        if (animate) gsap.from(dialog.querySelector('.lightbox__inner'), { y: 24, opacity: 0, duration: 0.45, ease: M.soft });
      });
    });
    $('[data-lightbox-close]', dialog).addEventListener('click', function () { dialog.close(); });
    dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
  }

  /* ---------- contact form ------------------------------------------------ */
  var form = $('[data-form]');
  var status = $('[data-form-status]');

  function setStatus(msg) { if (status) status.textContent = msg; }

  function fieldError(name, msg) {
    var holder = $('[data-error-for="' + name + '"]');
    var input = form.elements[name];
    if (holder) holder.textContent = msg || '';
    if (input && input.closest('.field')) input.closest('.field').classList.toggle('has-error', Boolean(msg));
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var name = String(data.get('name') || '').trim();
      var email = String(data.get('email') || '').trim();
      var valid = true;
      fieldError('name', '');
      fieldError('email', '');
      if (name.length < 2) { fieldError('name', 'Please tell us your name.'); valid = false; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { fieldError('email', 'Please use a valid email address.'); valid = false; }
      if (!valid) { setStatus(form.dataset.msgCheck); return; }

      var endpoint = form.dataset.endpoint || '';
      if (!endpoint) {
        setStatus(form.dataset.msgNotconnected);
        return;
      }
      setStatus(form.dataset.msgSending);
      fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
        .then(function (res) {
          if (!res.ok) throw new Error('Request failed');
          form.reset();
          setStatus(form.dataset.msgSent.replace('{name}', name.split(' ')[0]));
        })
        .catch(function () { setStatus(form.dataset.msgFailed); });
    });
  }

  $$('[data-pending]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setStatus((form && form.dataset.msgWhatsapp) || '');
      var target = $('[data-form]');
      if (target) target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    });
  });

  /* ---------- custom cursor ---------------------------------------------- */
  if (animate && finePointer) {
    var cursor = document.createElement('div');
    cursor.className = 'cursor';
    cursor.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cursor);
    var cx = gsap.quickTo(cursor, 'x', { duration: 0.25, ease: 'power3' });
    var cy = gsap.quickTo(cursor, 'y', { duration: 0.25, ease: 'power3' });
    window.addEventListener('pointermove', function (e) {
      cursor.classList.add('is-visible');
      cx(e.clientX); cy(e.clientY);
    }, { passive: true });
    document.addEventListener('pointerover', function (e) {
      var hit = e.target.closest('a, button, .tile__button, input, select, textarea');
      cursor.classList.toggle('is-hover', Boolean(hit));
      cursor.classList.toggle('is-dark', Boolean(e.target.closest('.why, .contact, .footer, .mmenu')));
    });
    document.addEventListener('pointerleave', function () { cursor.classList.remove('is-visible'); });
  }

  /* ---------- motion ------------------------------------------------------ */
  if (!animate) return;

  var intro = document.querySelector('[data-intro]');
  var introDelay = 0;

  if (intro) {
    intro.classList.add('is-active');
    var introTl = gsap.timeline({
      onComplete: function () { intro.classList.remove('is-active'); intro.classList.add('is-done'); }
    });
    introTl
      .from('.intro__mark', { scale: 0.86, opacity: 0, duration: 0.7, ease: M.out })
      .from('.intro__rule', { scaleY: 0, transformOrigin: '50% 0%', duration: 0.4, ease: M.inOut }, '-=0.35')
      .from('.intro__tag', { opacity: 0, y: 10, duration: 0.4 }, '-=0.25')
      .to('.intro__inner', { opacity: 0, duration: 0.3, ease: M.inOut }, '+=0.15')
      .to(intro, { clipPath: 'inset(0 0 100% 0)', duration: 0.8, ease: M.out }, '-=0.1');
    introDelay = 0.75;
  }

  /* hero entrance */
  gsap.set('.hero__lineInner', { y: 0, yPercent: 110 });
  var heroTl = gsap.timeline({ delay: introDelay });
  heroTl
    .from('[data-hero="eyebrow"]', { y: 18, opacity: 0, duration: M.d2, ease: M.soft })
    .to('.hero__lineInner', { y: 0, yPercent: 0, duration: M.d3, stagger: 0.085, ease: M.out }, '-=0.45')
    .from('[data-hero="support"]', { y: 22, opacity: 0, duration: M.d2, ease: M.soft }, '-=0.75')
    .from('[data-hero="actions"] > *', { y: 16, opacity: 0, duration: 0.6, stagger: 0.08, ease: M.soft }, '-=0.55')
    .from('.visual__card, .visual__badge, .visual__chip', {
      opacity: 0, y: 28, scale: 0.9, rotate: '+=5', duration: M.d3, stagger: 0.07, ease: M.out
    }, '-=1.0');

  /* floating layers */
  $$('[data-float]').forEach(function (el, i) {
    gsap.to(el, {
      y: '-=' + (10 + i * 4),
      duration: 3.2 + i * 0.5,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1
    });
  });

  /* scroll reveals */
  gsap.set('[data-reveal]', { y: 26 });
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 88%',
    once: true,
    onEnter: function (batch) {
      gsap.to(batch, { opacity: 1, y: 0, duration: M.d2 + 0.2, stagger: 0.07, ease: M.soft, overwrite: true });
    }
  });

  /* image reveals with clip-path */
  $$('.tile__media, .about__figure').forEach(function (el) {
    var img = el.querySelector('img');
    gsap.fromTo(el, { clipPath: 'inset(0 0 100% 0)' }, {
      clipPath: 'inset(0 0 0% 0)', duration: 1.15, ease: M.out,
      scrollTrigger: { trigger: el, start: 'top 92%', once: true }
    });
    if (img) gsap.fromTo(img, { scale: 1.12 }, {
      scale: 1, duration: 1.3, ease: M.out,
      scrollTrigger: { trigger: el, start: 'top 92%', once: true }
    });
  });

  /* parallax depth */
  $$('[data-parallax]').forEach(function (el) {
    var amount = parseFloat(el.dataset.parallax) || 0.08;
    var section = el.closest('section') || el;
    gsap.to(el, {
      yPercent: amount * 100, ease: 'none',
      scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true }
    });
  });

  /* marquee reacts to scroll direction + velocity */
  var track = $('.marquee__track');
  if (track) {
    var loop = gsap.to(track, { xPercent: -50 * dirSign, duration: 34, ease: 'none', repeat: -1 });
    ScrollTrigger.create({
      trigger: '.marquee',
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: function (self) {
        var v = self.getVelocity();
        var ts = gsap.utils.clamp(-9, 9, v / 180);
        if (Math.abs(ts) < 0.2) ts = self.direction === 1 ? 1 : -1;
        loop.timeScale(ts);
      }
    });
  }

  /* counters, once per element */
  $$('[data-count]').forEach(function (el) {
    var target = Number(el.dataset.count) || 0;
    var state = { v: 0 };
    ScrollTrigger.create({
      trigger: el, start: 'top 92%', once: true,
      onEnter: function () {
        gsap.to(state, {
          v: target, duration: 0.75, ease: 'power2.out',
          onUpdate: function () { el.textContent = String(Math.round(state.v)).padStart(2, '0'); }
        });
      }
    });
  });

  /* process: pin + horizontal travel on desktop only */
  var mm = gsap.matchMedia();
  mmRef = mm;
  mm.add('(min-width: 861px)', function () {
    var pin = $('[data-process-pin]');
    var pTrack = $('[data-process-track]');
    if (!pin || !pTrack) return;
    /* scrollWidth is unreliable when content overflows to the left (RTL), so
       measure the children instead - this keeps the pin working in both directions. */
    var distance = function () {
      var kids = pTrack.children;
      var total = 0;
      for (var i = 0; i < kids.length; i++) total += kids[i].getBoundingClientRect().width;
      var gap = parseFloat(getComputedStyle(pTrack).columnGap || getComputedStyle(pTrack).gap) || 18;
      total += Math.max(0, kids.length - 1) * gap;
      return Math.max(0, Math.round(total - pTrack.clientWidth));
    };
    if (!distance()) return;
    var tween = gsap.to(pTrack, {
      x: function () { return -distance() * dirSign; },
      ease: 'none',
      scrollTrigger: {
        trigger: pin,
        start: 'top top',
        end: function () { return '+=' + (distance() + window.innerHeight * 0.35); },
        pin: true,
        scrub: 0.8,
        anticipatePin: 1,
        invalidateOnRefresh: true
      }
    });
    return function () { tween.scrollTrigger && tween.scrollTrigger.kill(); tween.kill(); gsap.set(pTrack, { clearProps: 'x' }); };
  });

  /* magnetic buttons */
  $$('.btn').forEach(function (btn) {
    var xTo = gsap.quickTo(btn, 'x', { duration: 0.4, ease: 'power3' });
    var yTo = gsap.quickTo(btn, 'y', { duration: 0.4, ease: 'power3' });
    btn.addEventListener('pointermove', function (e) {
      var r = btn.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * 0.16);
      yTo((e.clientY - (r.top + r.height / 2)) * 0.26);
    });
    btn.addEventListener('pointerleave', function () { xTo(0); yTo(0); });
  });

  /* active nav link */
  $$('main section[id]').forEach(function (section) {
    var link = $('.nav__link[href="#' + section.id + '"]');
    if (!link) return;
    ScrollTrigger.create({
      trigger: section,
      start: 'top 45%',
      end: 'bottom 45%',
      onToggle: function (self) { link.classList.toggle('is-active', self.isActive); }
    });
  });

  /* progress bar driven by GSAP for smoothness */
  if (progressBar) {
    gsap.fromTo(progressBar, { scaleX: 0 }, {
      scaleX: 1, ease: 'none',
      scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0.3 }
    });
  }

  /* ---------- card tilt (CSS custom properties, cheap) ------------------- */
  if (finePointer) {
    $$('.service, .tile__button').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty('--ry', (px * 6).toFixed(2) + 'deg');
        card.style.setProperty('--rx', (-py * 6).toFixed(2) + 'deg');
      });
      card.addEventListener('pointerleave', function () {
        card.style.setProperty('--ry', '0deg');
        card.style.setProperty('--rx', '0deg');
      });
    });
  }

  /* ---------- hero 3D: desktop, WebGL, lazy, after first paint ---------- */
  var heroCanvas = $('[data-hero-canvas]');
  var visual = $('.visual');
  var supportsWebGL = (function () {
    try {
      var c = document.createElement('canvas');
      return Boolean(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
    } catch (err) { return false; }
  })();
  var connection = navigator.connection || {};
  var wants3D = heroCanvas && visual && supportsWebGL && finePointer &&
    window.innerWidth >= 900 && !connection.saveData &&
    (navigator.hardwareConcurrency || 4) >= 4;

  if (wants3D) {
    var mount = function () {
      import('./hero3d.js')
        .then(function (mod) {
          try {
            mod.mountHero3D(heroCanvas, { textureUrl: './assets/img/logo-mark.png' });
            visual.classList.add('has-3d');
          } catch (err) { visual.classList.remove('has-3d'); }
        })
        .catch(function () { visual.classList.remove('has-3d'); });
    };
    if ('requestIdleCallback' in window) window.requestIdleCallback(mount, { timeout: 2500 });
    else window.setTimeout(mount, 1200);
  }

  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
  }

  boot();

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-lang-switch]');
    if (!btn) return;
    e.preventDefault();
    switchLocale(currentLang() === 'ar' ? 'en' : 'ar');
  });
})();
