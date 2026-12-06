/* Flick stage engine (Branding Hours). No libraries.
 *
 * A stage is <section class="fstage" data-kind="press|card|count|palm|spark" style="--n:N">, built by fstage() in build.mjs.
 * It is N x 100svh tall; .fs-pin is sticky and 100svh tall. The step index comes from scroll position
 * (rAF + passive scroll listener, no scroll-jacking). One wheel flick or swipe lands on the next step through
 * settle() below (CSS scroll-snap traps single wheel ticks on 100svh steps in Chrome). The .fs-snap markers (one per
 * step, scroll-snap-align:start) stay in the markup; add class "flick-snap" to <html> to turn CSS snapping on instead.
 * On every step change: hand pose crossfade/move, orbit tiles rotate (active one lifts), beams rotate,
 * headline lines slide up through a mask, sub/info swap, numerals slide, counter + dots update.
 *
 * ---------------- VISUAL SLOT API ----------------
 * Each step can carry one visual. In build.mjs pass step.visual:
 *   { type: 'card',  img, alt }          screenshot in a glass card held by the hand-hold-card pose
 *   { type: 'card',  letter: 'E' }       letter tile in the same card
 *   { type: 'html',  html }              any HTML/SVG string (e.g. scene('seo') from scenes.mjs)
 *   { type: 'slot',  key: 'seo' }        empty <div data-visual="seo"> filled at runtime by a registered visual
 *   step.pose = null                     hides the hand for that step (full-bleed visual)
 * Markup: <div class="fs-vis" data-step="i" data-visual="key">. With JS it is moved into .fs-slots inside the
 * 4:5 visual box (a size container: use cqw/cqh units for positions); without JS it stays inline in its step.
 * Classes on each .fs-vis: .is-on (current step), .is-past (before current), none (after). Restart CSS
 * animations off .is-on.
 * Runtime registration (call before or after this file loads):
 *   (window.FlickVisuals ||= {})['seo'] = { mount(el, ctx) {}, enter(el, ctx) {}, leave(el, ctx) {} };
 *   or window.Flick.register('seo', def) once flick.js has run.
 *   mount runs once per slot; enter/leave on activation. ctx = { stage, index, step (the .fs-step article), reduced }.
 * Events (bubble from the section): 'flick:ready' { stage, count } and 'flick:change' { stage, index, prev, step, vis }.
 * Scene stages (service heroes): fstage({ scene: renderScene(key) }) puts ONE <svg class="sc"> in .fs-scene; every step
 * change sets svg.dataset.step = index (scenes.css crossfades). Stages without a hand use step.pose = null.
 * URL: ?step=N (1-based) jumps the first stage to step N on load; ?fs=K picks stage K (1-based) instead.
 * -------------------------------------------------
 */
(() => {
  const stages = [...document.querySelectorAll('.fstage')];
  const live = document.documentElement.classList.contains('flick');
  window.Flick = window.Flick || {};
  const reg = window.FlickVisuals = window.FlickVisuals || {};
  if (!stages.length || !live) return;
  // real sticky-header height -> --head-h (hero stages slide up under it, pinned content starts below it)
  const head = document.querySelector('.site-head');
  const setHead = () => { if (head) document.documentElement.style.setProperty('--head-h', head.offsetHeight + 'px'); };
  setHead();

  const TAU = Math.PI * 2;
  // per-kind geometry, in % of the 4:5 visual box width (cqw). ax/ay = beam + glow centre.
  const KIND = {
    press: { ax: 50, ay: 38, layout: 'ring', cx: 50, cy: 40, rx: 40, ry: 17, ts: 11, act: 155 },
    card: { ax: 46, ay: 30, layout: 'none' },
    count: { ax: 50, ay: 34, layout: 'ring', cx: 50, cy: 92, rx: 27, ry: 6, ts: 9, act: 120 },
    palm: { ax: 50, ay: 34, layout: 'row', pts: [[29, 33], [50, 31], [71, 33]], ts: 13 },
    spark: { ax: 50, ay: 56, layout: 'ring', cx: 50, cy: 58, rx: 38, ry: 12, ts: 9, act: 140 },
  };
  // small hand drift per step so the same pose still moves between steps: x%, y%, scale, deg
  const MOVES = [[0, 0, 1, 0], [-2.5, 1.2, 1.02, -2.5], [2.2, -1, .985, 2], [-1.5, -1.8, 1.03, 1.2], [2.6, 1.6, 1, -1.8], [-2.8, -.6, .99, 2.6]];
  const easeOut = t => 1 - Math.pow(1 - t, 4);

  const S = stages.map((el, si) => {
    const kind = KIND[el.dataset.kind] || KIND.press;
    const steps = [...el.querySelectorAll('.fs-step')];
    const box = el.querySelector('.fs-vis-box');
    const slots = el.querySelector('.fs-slots');
    const poses = new Map([...el.querySelectorAll('.fs-pose')].map(p => [p.dataset.pose, p]));
    const tiles = [...el.querySelectorAll('.fs-tile')].map(t => ({ el: t, for: (t.dataset.for || '').split(' ').filter(Boolean).map(Number) }));
    const dots = [...el.querySelectorAll('.fs-dot')];
    const nums = [...el.querySelectorAll('.fs-nums span')];
    const ctr = el.querySelector('.fs-ctr b');
    const press = el.querySelector('.fs-press');
    const scenes = [...el.querySelectorAll('.fs-scene .sc')];
    const pressIc = press ? [...press.querySelectorAll('.ic')] : [];
    box.style.setProperty('--ax', kind.ax + 'cqw');
    box.style.setProperty('--ay', kind.ay + 'cqw');
    // move per-step visuals into the box
    const vis = steps.map((st, i) => {
      const v = st.querySelector('.fs-vis');
      if (v) { v.dataset.step = i; slots.appendChild(v); }
      return v || null;
    });
    const o = { el, si, kind, steps, box, vis, poses, tiles, dots, nums, ctr, press, pressIc, scenes, cur: -1, ring: 0, ringTo: 0, raf: 0, mounted: new Set() };
    dots.forEach((d, i) => d.addEventListener('click', () => go(o, i, true)));
    // keyboard: arrows on the dots move one step
    el.querySelector('.fs-dots')?.addEventListener('keydown', e => {
      const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!d) return; e.preventDefault();
      const n = Math.max(0, Math.min(steps.length - 1, o.cur + d)); go(o, n, true); dots[n].focus();
    });
    splitTitles(o);
    return o;
  });

  // ----- headline: wrap words in masks, number the visual lines -----
  function splitTitles(o) {
    o.el.querySelectorAll('.fs-title').forEach(h => {
      if (h.dataset.split) return; h.dataset.split = 1;
      const words = h.textContent.trim().split(/\s+/);
      h.setAttribute('aria-label', h.textContent.trim());
      h.innerHTML = words.map(w => `<span class="w" aria-hidden="true"><span>${w.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</span></span>`).join(' ');
    });
  }
  function lineIndex() {
    S.forEach(o => o.el.querySelectorAll('.fs-title').forEach(h => {
      let top = null, l = -1;
      h.querySelectorAll('.w').forEach(w => { const t = w.offsetTop; if (t !== top) { top = t; l++; } w.style.setProperty('--l', l); });
    }));
  }

  // ----- orbit -----
  function placeTiles(o, pos) {
    const k = o.kind;
    if (k.layout === 'row') {
      o.tiles.forEach((t, i) => { const p = k.pts[i % k.pts.length]; t.el.style.transform = `translate3d(${p[0]}cqw,${p[1]}cqw,0)`; t.el.style.zIndex = 3; });
      return;
    }
    if (k.layout !== 'ring') return;
    const n = o.tiles.length; if (!n) return;
    o.tiles.forEach((t, i) => {
      const a = (k.act + (i - pos) * 360 / n) * TAU / 360;
      const x = k.cx + k.rx * Math.cos(a), y = k.cy + k.ry * Math.sin(a), d = Math.sin(a); // d>0 = front
      const s = 1 + .16 * d;
      t.el.style.transform = `translate3d(${x.toFixed(2)}cqw,${y.toFixed(2)}cqw,0) scale(${s.toFixed(3)})`;
      t.el.style.zIndex = d > -.15 ? 4 : 1;
      t.el.style.opacity = (.55 + .45 * (d + 1) / 2).toFixed(2);
    });
  }
  function spin(o, to) {
    const n = o.tiles.length; if (!n || o.kind.layout !== 'ring') return placeTiles(o, 0);
    let from = o.ring, diff = to - from;
    if (diff > n / 2) diff -= n; if (diff < -n / 2) diff += n;
    cancelAnimationFrame(o.raf);
    const t0 = performance.now(), D = 720;
    const tick = t => {
      const p = Math.min(1, (t - t0) / D);
      o.ring = from + diff * easeOut(p);
      placeTiles(o, o.ring);
      if (p < 1) o.raf = requestAnimationFrame(tick); else o.ring = ((to % n) + n) % n;
    };
    o.raf = requestAnimationFrame(tick);
  }

  // ----- step change -----
  function setStep(o, i) {
    const prev = o.cur; if (i === prev) return; o.cur = i;
    const st = o.steps[i];
    o.steps.forEach((s, j) => { s.classList.toggle('is-on', j === i); s.classList.toggle('is-past', j < i); s.toggleAttribute('inert', j !== i); });
    o.vis.forEach((v, j) => { if (!v) return; v.classList.toggle('is-on', j === i); v.classList.toggle('is-past', j < i); });
    o.el.style.setProperty('--i', i);
    if (st.dataset.accent) o.el.style.setProperty('--accent', st.dataset.accent); else o.el.style.removeProperty('--accent');
    // hand
    const pose = st.dataset.pose || '';
    o.el.classList.toggle('no-hand', !pose);
    const m = MOVES[i % MOVES.length];
    o.poses.forEach((p, name) => {
      const on = name === pose;
      if (on) { p.style.setProperty('--hx', m[0] + '%'); p.style.setProperty('--hy', m[1] + '%'); p.style.setProperty('--hs', m[2]); p.style.setProperty('--hr', m[3] + 'deg'); }
      p.classList.toggle('gone', !on && p.classList.contains('on'));
      p.classList.toggle('on', on);
    });
    // beams
    o.el.style.setProperty('--beam', ((i % 2 ? 1 : -1) * (10 + (i * 23) % 34) + i * 9) + 'deg');
    // tiles
    o.tiles.forEach(t => t.el.classList.toggle('on', t.for.includes(i)));
    const target = o.tiles.findIndex(t => t.for.includes(i));
    if (target >= 0) spin(o, target); else if (prev < 0) placeTiles(o, 0);
    // centre press tile
    if (o.press) {
      o.pressIc.forEach((c, j) => c.classList.toggle('on', j === i));
      o.press.classList.remove('tap'); void o.press.offsetWidth; if (prev >= 0) o.press.classList.add('tap');
    }
    // scene svg (scenes.css crossfades on data-step)
    o.scenes.forEach(sc => { sc.dataset.step = i; });
    // counter, dots, numerals
    if (o.ctr) o.ctr.textContent = String(i + 1).padStart(2, '0');
    o.dots.forEach((d, j) => j === i ? d.setAttribute('aria-current', 'step') : d.removeAttribute('aria-current'));
    o.nums.forEach((n, j) => n.classList.toggle('on', j === i));
    // visuals
    const ctx = { stage: o.el, index: i, step: st, reduced: false };
    if (prev >= 0) { const pv = o.vis[prev], def = pv && reg[pv.dataset.visual]; def?.leave?.(pv, { ...ctx, index: prev, step: o.steps[prev] }); }
    const v = o.vis[i], def = v && reg[v.dataset.visual];
    if (def) { mount(o, v, def, ctx); def.enter?.(v, ctx); }
    o.el.dispatchEvent(new CustomEvent('flick:change', { bubbles: true, detail: { stage: o.el, index: i, prev, step: st, vis: v } }));
  }
  function mount(o, v, def, ctx) { if (o.mounted.has(v)) return; o.mounted.add(v); def.mount?.(v, ctx); }
  window.Flick.register = (key, def) => {
    reg[key] = def;
    S.forEach(o => o.vis.forEach((v, j) => { if (v && v.dataset.visual === key) { const ctx = { stage: o.el, index: j, step: o.steps[j], reduced: false }; mount(o, v, def, ctx); if (j === o.cur) def.enter?.(v, ctx); } }));
  };

  // ----- scroll -> step -----
  const stepH = o => o.el.offsetHeight / o.steps.length;
  const topOf = o => o.el.getBoundingClientRect().top + scrollY;
  function go(o, i, smooth) { scrollTo({ top: Math.max(0, topOf(o) + i * stepH(o)), behavior: smooth ? 'smooth' : 'instant' }); setStep(o, i); }
  let queued = false;
  function update() {
    queued = false;
    const vh = innerHeight;
    const reads = S.map(o => { const r = o.el.getBoundingClientRect(); return [o, r]; });
    for (const [o, r] of reads) {
      if (r.bottom < -vh || r.top > 2 * vh) continue;
      const h = r.height / o.steps.length;
      const i = Math.max(0, Math.min(o.steps.length - 1, Math.round(-r.top / h)));
      setStep(o, i);
    }
  }
  // ----- settle: one flick = one step -----
  // Tested in Chrome: CSS scroll-snap (proximity AND mandatory) pulls a 120 px wheel tick back to the same 100svh step,
  // so a single flick never advances. Instead, once scrolling has stopped inside a pinned stage, finish the move to the
  // next/previous step in the direction the visitor moved. Input is never blocked or cancelled (no scroll-jacking).
  let gestureY = scrollY, idleT = 0, touching = false;
  function settle() {
    if (touching) return;
    const y = scrollY, y0 = gestureY, dir = Math.sign(y - y0);
    gestureY = y;
    for (const o of S) {
      const r = o.el.getBoundingClientRect(), n = o.steps.length, h = r.height / n, p = -r.top / h;
      if (p <= 0 || p >= n - 1) continue; // stage not pinned
      const p0 = p - (y - y0) / h; // where this gesture started, in steps
      let target = dir > 0 ? Math.ceil(p - .02) : dir < 0 ? Math.floor(p + .02) : Math.round(p);
      if (dir > 0 && p0 < -.01) target = Math.floor(p);         // entering from above: land on the first step it reached
      if (dir < 0 && p0 > n - .99) target = Math.ceil(p);      // entering from below: land on the last step
      const top = Math.max(0, y + (target - p) * h);
      if (Math.abs(top - y) > 2) scrollTo({ top, behavior: 'smooth' });
      return;
    }
  }
  const idle = () => { clearTimeout(idleT); idleT = setTimeout(settle, 140); };
  addEventListener('touchstart', () => { touching = true; clearTimeout(idleT); }, { passive: true });
  addEventListener('touchend', () => { touching = false; idle(); }, { passive: true });
  addEventListener('touchcancel', () => { touching = false; idle(); }, { passive: true });

  const onScroll = () => { idle(); if (!queued) { queued = true; requestAnimationFrame(update); } };
  addEventListener('scroll', onScroll, { passive: true });
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { setHead(); lineIndex(); S.forEach(o => placeTiles(o, o.ring)); onScroll(); }, 120); });

  // ----- start -----
  for (const [k, def] of Object.entries(reg)) window.Flick.register(k, def);
  lineIndex();
  document.fonts?.ready.then(lineIndex);
  S.forEach(o => { placeTiles(o, 0); setStep(o, 0); o.el.classList.add('fs-ready'); o.el.dispatchEvent(new CustomEvent('flick:ready', { bubbles: true, detail: { stage: o.el, count: o.steps.length } })); });
  const q = new URLSearchParams(location.search);
  if (q.has('step')) {
    const o = S[Math.max(0, Math.min(S.length - 1, (+q.get('fs') || 1) - 1))];
    const n = Math.max(0, Math.min(o.steps.length - 1, (+q.get('step') || 1) - 1));
    const jump = () => { go(o, n, false); gestureY = scrollY; };
    jump(); addEventListener('load', jump, { once: true });
  } else update();
})();
