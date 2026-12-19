"use client";
/* RevealObserver: mounted once in layout.js. Port of the reveal + counter part of branding-hours-redesign/src/site.js.
 *
 *   <div className="reveal">…</div>          fades/slides in (.in is added) when it enters the viewport
 *   <span data-count="93.7" data-dec="1" data-pre="₹" data-suf="L">₹93.7L</span>
 *                                            counts up from 0 to data-count when it enters the viewport.
 *                                            Render the final figure as the text: that is what shows without JS.
 *
 * Elements added later (client navigation, lazy sections) are picked up by a MutationObserver.
 * prefers-reduced-motion (or no IntersectionObserver): everything is shown at once with the final figures.
 * The hidden start state lives in globals.css (html.js .reveal), so without JS nothing is hidden.
 */
import { useEffect } from "react";

const fmt = (n, dec) => n.toLocaleString("en-IN", { minimumFractionDigits: dec, maximumFractionDigits: dec });

function countUp(el, reduce) {
  const end = parseFloat(el.dataset.count);
  if (!Number.isFinite(end)) return;
  const dec = +el.dataset.dec || 0, pre = el.dataset.pre || "", suf = el.dataset.suf || "";
  const show = (x) => { el.textContent = pre + fmt(x, dec) + suf; };
  if (reduce) return show(end);
  const t0 = performance.now(), D = 1400;
  const tick = (t) => {
    const p = Math.min(1, (t - t0) / D);
    show(end * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  setTimeout(() => show(end), D + 150); // guarantee the exact final figure (rAF pauses in background tabs)
}

export default function RevealObserver() {
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const supported = "IntersectionObserver" in window;
    let n = 0;

    const io = supported && !reduce
      ? new IntersectionObserver(
          (entries) =>
            entries.forEach((e) => {
              if (!e.isIntersecting) return;
              io.unobserve(e.target);
              if (e.target.matches("[data-count]")) countUp(e.target, false);
              else e.target.classList.add("in");
            }),
          { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
        )
      : null;

    // The looping service motion graphics (.svm, SVG + SMIL) run on the main thread even when nobody can see them.
    // They all rest on a finished frame and take turns: one plays for 6 seconds, then the next one on screen. The one
    // under the mouse always plays. So the browser redraws one or two graphics, never a whole row (Dec 2026).
    const REST = 4.5, TURN = 6000, shown = new Set();
    let turn = null, hover = null, nextTurn = 0;
    const play = (svg) => svg?.unpauseAnimations?.();
    const rest = (svg) => { if (svg && svg !== turn && svg !== hover) svg.pauseAnimations?.(); };
    const takeTurn = () => {
      clearTimeout(nextTurn);
      const row = [...shown], was = turn;
      turn = reduce || !row.length ? null : row[(row.indexOf(was) + 1) % row.length];
      if (was !== turn) rest(was);
      play(turn);
      if (turn) nextTurn = setTimeout(takeTurn, TURN);
    };
    const onOver = (e) => {
      const svg = e.target.closest?.("a,figure,.card")?.querySelector(".svm svg") || null;
      if (svg === hover) return;
      const was = hover; hover = svg; rest(was); if (!reduce) play(svg);
    };
    document.addEventListener("pointerover", onOver, { passive: true });
    const svgIo = "IntersectionObserver" in window
      ? new IntersectionObserver(
          (entries) =>
            entries.forEach((e) => {
              if (e.isIntersecting) { shown.add(e.target); if (!turn) takeTurn(); }
              else { shown.delete(e.target); if (turn === e.target) takeTurn(); }
            }),
          { threshold: 0.5 }
        )
      : null;

    const scan = () => {
      if (svgIo) {
        document.querySelectorAll(".svm svg:not([data-pv])").forEach((svg) => {
          svg.dataset.pv = "";
          svg.pauseAnimations?.();
          svg.setCurrentTime?.(REST);
          svgIo.observe(svg);
        });
      }
      document.querySelectorAll(".reveal:not([data-rv])").forEach((el) => {
        el.dataset.rv = "";
        if (!io) return el.classList.add("in");
        el.style.transitionDelay = `${(n++ % 4) * 70}ms`;
        io.observe(el);
      });
      document.querySelectorAll("[data-count]:not([data-rv])").forEach((el) => {
        el.dataset.rv = "";
        if (!io) return countUp(el, true);
        io.observe(el);
      });
    };
    scan();

    let queued = false;
    const mo = new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; scan(); });
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => { clearTimeout(nextTurn); document.removeEventListener("pointerover", onOver); mo.disconnect(); io?.disconnect(); svgIo?.disconnect(); };
  }, []);

  return null;
}
