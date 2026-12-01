/* ============================================================
   Sayansh Coworks — main.js
   Vanilla JS, no dependencies.
   1. Fixed header      5. Counters on scroll   9.  Lightbox
   2. Mobile drawer     6. Scroll reveal        10. Forms + toast
   3. Hero slider       7. Pricing toggle       11. Misc
   4. Carousels         8. Gallery filter
   ============================================================ */
(() => {
  'use strict';

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const body = document.body;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const debounce = (fn, ms = 150) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };

  /* ---------- 0. Image fallback (if a photo URL fails to load) ---------- */
  const FALLBACK =
    'data:image/svg+xml;charset=UTF-8,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2A1A5E"/><stop offset="1" stop-color="#FF5B2E"/></linearGradient></defs><rect width="800" height="600" fill="url(#g)"/><text x="50%" y="52%" fill="rgba(255,255,255,.75)" font-family="sans-serif" font-size="34" text-anchor="middle">Sayansh Coworks</text></svg>'
    );
  const useFallback = (img) => { if (img.dataset.fallback) return; img.dataset.fallback = '1'; img.src = FALLBACK; };
  $$('img').forEach((img) => {
    img.setAttribute('draggable', 'false');
    if (img.complete && img.naturalWidth === 0 && img.src) useFallback(img);
    img.addEventListener('error', () => useFallback(img));
  });

  /* ---------- 1. Fixed header ---------- */
  const header = $('#siteHeader');
  const backTop = $('#backTop');
  const onScroll = () => {
    const y = window.scrollY;
    header && header.classList.toggle('is-scrolled', y > 40);
    backTop && backTop.classList.toggle('show', y > 600);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  backTop && backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

  /* ---------- 2. Mobile drawer (left side, app-like) ---------- */
  const drawer = $('#mobileDrawer');
  const openers = $$('[data-drawer-open]');
  const openDrawer = () => {
    if (!drawer) return;
    body.classList.add('drawer-open');
    drawer.setAttribute('aria-hidden', 'false');
    openers.forEach((b) => b.setAttribute('aria-expanded', 'true'));
    setTimeout(() => { const c = $('[data-drawer-close]', drawer); c && c.focus({ preventScroll: true }); }, 350);
  };
  const closeDrawer = () => {
    if (!drawer || !body.classList.contains('drawer-open')) return;
    body.classList.remove('drawer-open');
    drawer.setAttribute('aria-hidden', 'true');
    openers.forEach((b) => b.setAttribute('aria-expanded', 'false'));
  };
  openers.forEach((b) => b.addEventListener('click', openDrawer));
  $$('[data-drawer-close]').forEach((b) => b.addEventListener('click', closeDrawer));
  $$('.drawer-toggle').forEach((btn) =>
    btn.addEventListener('click', () => {
      const item = btn.closest('.drawer-item');
      const isOpen = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
    })
  );
  drawer && $$('a', drawer).forEach((a) => a.addEventListener('click', closeDrawer));
  window.addEventListener('resize', debounce(() => { if (window.innerWidth >= 1024) closeDrawer(); }));

  // Swipe left on the drawer to close; swipe right from the screen edge to open
  if (drawer) {
    let sx = null, sy = null, fromEdge = false;
    document.addEventListener('touchstart', (e) => {
      const t = e.touches[0];
      sx = t.clientX; sy = t.clientY;
      fromEdge = sx < 22 && !body.classList.contains('drawer-open') && window.innerWidth < 1024;
    }, { passive: true });
    document.addEventListener('touchend', (e) => {
      if (sx === null) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - sx, dy = Math.abs(t.clientY - sy);
      if (fromEdge && dx > 70 && dy < 60) openDrawer();
      if (body.classList.contains('drawer-open') && dx < -60 && dy < 60) closeDrawer();
      sx = sy = null;
    }, { passive: true });
  }

  /* ---------- 3. Hero slider (fade + Ken Burns) ---------- */
  $$('[data-hero]').forEach((root) => {
    const slides = $$('.hero-slide', root);
    if (slides.length < 2) return;
    const dotsWrap = $('[data-hero-dots]', root);
    const counter = $('[data-hero-count]', root);
    const delay = Number(root.dataset.autoplay) || 6500;
    let index = 0, timer = null;

    const dots = slides.map((_, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'hero-dot';
      b.setAttribute('aria-label', `Show slide ${i + 1}`);
      b.addEventListener('click', () => { show(i); restart(); });
      dotsWrap && dotsWrap.appendChild(b);
      return b;
    });

    const show = (i) => {
      index = (i + slides.length) % slides.length;
      slides.forEach((s, n) => {
        s.classList.toggle('is-active', n === index);
        s.setAttribute('aria-hidden', String(n !== index));
      });
      dots.forEach((d, n) => d.classList.toggle('active', n === index));
      if (counter) counter.textContent = String(index + 1).padStart(2, '0');
    };
    const start = () => { if (!reduceMotion) timer = setInterval(() => show(index + 1), delay); };
    const stop = () => clearInterval(timer);
    const restart = () => { stop(); start(); };

    $$('[data-hero-prev]', root).forEach((b) => b.addEventListener('click', () => { show(index - 1); restart(); }));
    $$('[data-hero-next]', root).forEach((b) => b.addEventListener('click', () => { show(index + 1); restart(); }));

    let sx = null;
    root.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
    root.addEventListener('touchend', (e) => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 50) { show(index + (dx < 0 ? 1 : -1)); restart(); }
      sx = null;
    }, { passive: true });
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : restart()));

    show(0);
    start();
  });

  /* ---------- 4. Generic carousel ----------
     <div data-slider data-per-view="1,2,2,3,4" data-gap="24" data-autoplay="4000">
       .slider-viewport > .slider-track > slides
       [data-prev] [data-next] .slider-dots
     per-view order: base, ≥640, ≥768, ≥1024, ≥1280                       */
  const BREAKPOINTS = [0, 640, 768, 1024, 1280];

  class Slider {
    constructor(root) {
      this.root = root;
      this.viewport = $('.slider-viewport', root);
      this.track = $('.slider-track', root);
      this.slides = [...this.track.children];
      this.gap = Number(root.dataset.gap ?? 24);
      this.perViewList = (root.dataset.perView || '1').split(',').map(Number);
      this.autoplay = Number(root.dataset.autoplay) || 0;
      this.dotsWrap = $('.slider-dots', root);
      this.index = 0;
      this.timer = null;

      // Arrows can live inside the slider, or anywhere with data-prev-for / data-next-for="<data-slider-id>"
      const id = root.dataset.sliderId;
      const prevs = [...$$('[data-prev]', root), ...(id ? $$(`[data-prev-for="${id}"]`) : [])];
      const nexts = [...$$('[data-next]', root), ...(id ? $$(`[data-next-for="${id}"]`) : [])];
      prevs.forEach((b) => b.addEventListener('click', () => { this.go(this.index - 1); this.restart(); }));
      nexts.forEach((b) => b.addEventListener('click', () => { this.go(this.index + 1); this.restart(); }));
      root.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') { this.go(this.index - 1); this.restart(); }
        if (e.key === 'ArrowRight') { this.go(this.index + 1); this.restart(); }
      });

      this.layout();
      window.addEventListener('resize', debounce(() => this.layout()));
      this.bindDrag();
      this.bindAutoplay();
    }

    perView() {
      const w = window.innerWidth;
      let p = this.perViewList[0];
      BREAKPOINTS.forEach((bp, i) => { if (w >= bp && this.perViewList[i] !== undefined) p = this.perViewList[i]; });
      return Math.max(1, Math.min(p, this.slides.length));
    }

    layout() {
      this.pv = this.perView();
      const cs = getComputedStyle(this.viewport);
      const vw = this.viewport.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      this.slideW = (vw - this.gap * (this.pv - 1)) / this.pv;
      this.track.style.gap = `${this.gap}px`;
      this.slides.forEach((s) => { s.style.width = `${this.slideW}px`; });
      this.max = Math.max(0, this.slides.length - this.pv);
      this.buildDots();
      this.go(Math.min(this.index, this.max), false);
    }

    buildDots() {
      if (!this.dotsWrap) return;
      this.dotsWrap.innerHTML = '';
      this.dots = [];
      if (this.max === 0) return;
      for (let i = 0; i <= this.max; i++) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'slider-dot';
        b.setAttribute('aria-label', `Go to slide ${i + 1}`);
        b.addEventListener('click', () => { this.go(i); this.restart(); });
        this.dotsWrap.appendChild(b);
        this.dots.push(b);
      }
    }

    offset(i) { return -i * (this.slideW + this.gap); }

    go(i, animate = true) {
      if (i < 0) i = this.max;
      if (i > this.max) i = 0;
      this.index = i;
      if (!animate) this.track.style.transition = 'none';
      this.track.style.transform = `translate3d(${this.offset(i)}px,0,0)`;
      if (!animate) { void this.track.offsetHeight; this.track.style.transition = ''; }
      (this.dots || []).forEach((d, n) => d.classList.toggle('active', n === i));
      this.slides.forEach((s, n) => {
        const visible = n >= i && n < i + this.pv;
        s.setAttribute('aria-hidden', String(!visible));
        $$('a,button', s).forEach((el) => (visible ? el.removeAttribute('tabindex') : el.setAttribute('tabindex', '-1')));
      });
    }

    bindDrag() {
      let startX = 0, startY = 0, dx = 0, dragging = false, decided = false, horizontal = false;
      const t = this.track;
      t.addEventListener('dragstart', (e) => e.preventDefault());
      t.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        dragging = true; decided = false; horizontal = false; dx = 0;
        startX = e.clientX; startY = e.clientY;
      });
      t.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const mx = e.clientX - startX, my = e.clientY - startY;
        if (!decided && (Math.abs(mx) > 6 || Math.abs(my) > 6)) {
          decided = true;
          horizontal = Math.abs(mx) > Math.abs(my);
          if (horizontal) { t.classList.add('is-dragging'); t.setPointerCapture(e.pointerId); this.stop(); }
        }
        if (!horizontal) return;
        dx = mx;
        t.style.transform = `translate3d(${this.offset(this.index) + dx}px,0,0)`;
      });
      const end = () => {
        if (!dragging) return;
        dragging = false;
        t.classList.remove('is-dragging');
        if (horizontal) {
          const threshold = Math.min(80, this.slideW / 4);
          if (dx < -threshold) this.go(this.index + 1);
          else if (dx > threshold) this.go(this.index - 1);
          else this.go(this.index);
          if (Math.abs(dx) > 6) {
            const block = (ev) => { ev.preventDefault(); ev.stopPropagation(); };
            t.addEventListener('click', block, { capture: true, once: true });
            setTimeout(() => t.removeEventListener('click', block, { capture: true }), 50);
          }
          this.restart();
        }
      };
      t.addEventListener('pointerup', end);
      t.addEventListener('pointercancel', end);
    }

    bindAutoplay() {
      if (!this.autoplay || reduceMotion) return;
      this.root.addEventListener('mouseenter', () => this.stop());
      this.root.addEventListener('mouseleave', () => this.start());
      this.root.addEventListener('focusin', () => this.stop());
      document.addEventListener('visibilitychange', () => (document.hidden ? this.stop() : this.start()));
      this.start();
    }
    start() { if (!this.autoplay || reduceMotion) return; this.stop(); this.timer = setInterval(() => this.go(this.index + 1), this.autoplay); }
    stop() { clearInterval(this.timer); }
    restart() { this.start(); }
  }
  $$('[data-slider]').forEach((el) => new Slider(el));

  /* ---------- 5. Counters (count up when scrolled into view) ---------- */
  const counters = $$('[data-count]');
  const formatNum = (n, dec) => n.toLocaleString('en-IN', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  const runCounter = (el) => {
    const target = parseFloat(el.dataset.count);
    const dec = (el.dataset.count.split('.')[1] || '').length;
    const duration = Number(el.dataset.duration) || 2200;
    if (reduceMotion) { el.textContent = formatNum(target, dec); return; }
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min((now - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = formatNum(target * eased, dec);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if ('IntersectionObserver' in window) {
    counters.forEach((el) => { el.textContent = formatNum(0, (el.dataset.count.split('.')[1] || '').length); });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { runCounter(en.target); io.unobserve(en.target); } });
    }, { threshold: 0.5 });
    counters.forEach((el) => io.observe(el));
  }

  /* ---------- 6. Scroll reveal ---------- */
  const revealEls = $$('[data-reveal]');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const ro = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-visible'); ro.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach((el) => ro.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- 7. Pricing toggle (monthly / yearly) ---------- */
  const billing = $('[data-billing-toggle]');
  if (billing) {
    const apply = (yearly) => {
      billing.setAttribute('aria-checked', String(yearly));
      $$('[data-monthly]').forEach((el) => {
        el.textContent = Number(yearly ? el.dataset.yearly : el.dataset.monthly).toLocaleString('en-IN');
      });
      $$('[data-billing-label]').forEach((el) => el.classList.toggle('text-brand', (el.dataset.billingLabel === 'yearly') === yearly));
      $$('[data-billing-note]').forEach((el) => (el.textContent = yearly ? 'per month, billed yearly' : 'per month'));
    };
    billing.addEventListener('click', () => apply(billing.getAttribute('aria-checked') !== 'true'));
    apply(false);
  }

  /* ---------- 8. Gallery filter ---------- */
  const filterBtns = $$('[data-filter]');
  const cells = $$('.gallery-cell');
  const setFilter = (f) => {
    filterBtns.forEach((b) => b.classList.toggle('active', b.dataset.filter === f));
    cells.forEach((c) => c.classList.toggle('is-hidden', f !== 'all' && c.dataset.cat !== f));
  };
  if (filterBtns.length) {
    filterBtns.forEach((b) => b.addEventListener('click', () => setFilter(b.dataset.filter)));
    const fromUrl = new URLSearchParams(location.search).get('filter');
    setFilter(filterBtns.some((b) => b.dataset.filter === fromUrl) ? fromUrl : 'all');
  }

  /* ---------- 9. Lightbox ---------- */
  const lbLinks = $$('[data-lightbox]');
  let closeLightbox = () => {};
  if (lbLinks.length) {
    const lb = document.createElement('div');
    lb.className = 'lightbox';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', 'Image viewer');
    lb.innerHTML = `
      <button type="button" class="lb-close absolute right-4 top-4 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white transition hover:bg-brand" aria-label="Close"><svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
      <button type="button" class="lb-prev absolute left-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition hover:bg-brand md:left-8" aria-label="Previous"><svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m15 18-6-6 6-6"/></svg></button>
      <figure class="flex max-w-5xl flex-col items-center">
        <img class="lb-img w-auto max-w-full rounded-2xl object-contain" alt="">
        <figcaption class="lb-cap mt-4 text-center text-sm text-white/80"></figcaption>
      </figure>
      <button type="button" class="lb-next absolute right-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition hover:bg-brand md:right-8" aria-label="Next"><svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m9 18 6-6-6-6"/></svg></button>`;
    body.appendChild(lb);
    const img = $('.lb-img', lb), cap = $('.lb-cap', lb);
    img.addEventListener('error', () => useFallback(img));
    let list = [], cur = 0;
    const render = () => {
      const a = list[cur];
      img.style.opacity = '0';
      setTimeout(() => {
        delete img.dataset.fallback;
        img.src = a.getAttribute('href');
        img.alt = a.dataset.caption || '';
        cap.textContent = `${a.dataset.caption || ''}  ·  ${cur + 1} / ${list.length}`;
        img.style.opacity = '1';
      }, 150);
    };
    const open = (a) => {
      list = lbLinks.filter((l) => !l.closest('.is-hidden'));
      cur = Math.max(0, list.indexOf(a));
      render();
      lb.classList.add('open');
      body.style.overflow = 'hidden';
    };
    closeLightbox = () => { lb.classList.remove('open'); body.style.overflow = ''; };
    const step = (d) => { cur = (cur + d + list.length) % list.length; render(); };
    lbLinks.forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); open(a); }));
    $('.lb-close', lb).addEventListener('click', closeLightbox);
    $('.lb-prev', lb).addEventListener('click', () => step(-1));
    $('.lb-next', lb).addEventListener('click', () => step(1));
    lb.addEventListener('click', (e) => { if (e.target === lb) closeLightbox(); });
    document.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    });
    let sx = null;
    lb.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', (e) => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
      sx = null;
    }, { passive: true });
  }

  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeDrawer(); closeLightbox(); } });

  /* ---------- 10. Forms (front-end only — connect to your backend / Formspree) ---------- */
  const toast = (msg) => {
    $$('.toast').forEach((t) => t.remove());
    const t = document.createElement('div');
    t.className = 'toast';
    t.setAttribute('role', 'status');
    t.innerHTML = `<span class="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand"><svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M20 6 9 17l-5-5"/></svg></span><span></span>`;
    t.lastElementChild.textContent = msg;
    body.appendChild(t);
    setTimeout(() => t.remove(), 4200);
  };
  $$('form[data-form]').forEach((form) =>
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      toast(form.dataset.success || 'Thank you! We will get back to you shortly.');
      form.reset();
    })
  );

  /* ---------- 11. Misc ---------- */
  $$('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));
})();
