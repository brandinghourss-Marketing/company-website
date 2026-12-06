// Branding Hours: menu, hero video, reveal on scroll, counters, TOC highlight. No libraries.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // mobile menu
  const burger = document.querySelector('.burger');
  const menu = document.getElementById('mmenu');
  if (burger && menu) {
    const set = open => {
      burger.setAttribute('aria-expanded', open);
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      menu.hidden = !open;
      document.body.classList.toggle('menu-open', open);
    };
    burger.addEventListener('click', () => set(menu.hidden));
    menu.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { set(false); burger.focus(); } });
    matchMedia('(min-width:1080px)').addEventListener('change', e => e.matches && set(false));
  }

  // hero video: portrait file on phones, landscape on wider screens
  const v = document.querySelector('.hero-video');
  if (v) {
    const mobile = matchMedia('(max-aspect-ratio: 4/5), (max-width: 699px)').matches;
    const base = mobile ? v.dataset.mobile : v.dataset.desktop;
    if (mobile) v.poster = v.dataset.posterMobile;
    if (!reduce) {
      for (const [ext, type] of [['webm', 'video/webm'], ['mp4', 'video/mp4']]) {
        const s = document.createElement('source'); s.src = `${base}.${ext}`; s.type = type; v.appendChild(s);
      }
      v.preload = 'auto'; v.load();
      v.play().catch(() => {});
    }
  }

  // counters
  const fmt = (n, dec) => n.toLocaleString('en-IN', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  const count = el => {
    const end = parseFloat(el.dataset.count), dec = +el.dataset.dec, pre = el.dataset.pre, suf = el.dataset.suf;
    const show = x => { el.textContent = pre + fmt(x, dec) + suf; };
    if (reduce) return show(end);
    const t0 = performance.now(), D = 1400;
    const tick = t => { const p = Math.min(1, (t - t0) / D); show(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
    setTimeout(() => show(end), D + 150); // guarantee the exact final figure
  };

  // reveal + counters on scroll
  const reveals = document.querySelectorAll('.reveal');
  const nums = document.querySelectorAll('[data-count]');
  if (!('IntersectionObserver' in window) || reduce) {
    reveals.forEach(el => el.classList.add('in'));
  } else {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      if (e.target.matches('[data-count]')) count(e.target); else e.target.classList.add('in');
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 70}ms`; io.observe(el); });
    nums.forEach(el => io.observe(el));
  }

  // article TOC: highlight the section in view
  const toc = document.querySelectorAll('.toc a');
  if (toc.length && 'IntersectionObserver' in window) {
    const map = new Map([...toc].map(a => [a.getAttribute('href').slice(1), a]));
    const tio = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { toc.forEach(a => a.classList.remove('on')); map.get(e.target.id)?.classList.add('on'); }
    }), { rootMargin: '-15% 0px -70% 0px' });
    map.forEach((_, id) => { const h = document.getElementById(id); if (h) tio.observe(h); });
  }
})();
