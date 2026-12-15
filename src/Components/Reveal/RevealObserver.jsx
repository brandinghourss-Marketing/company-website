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
    // Pause each one while it is off screen and play it again as it comes near: on screen nothing changes, but a
    // phone no longer animates a dozen hidden graphics while the page loads and scrolls (PageSpeed, Dec 2026).
    const svgIo = "IntersectionObserver" in window
      ? new IntersectionObserver(
          (entries) =>
            entries.forEach((e) => {
              const svg = e.target;
              if (typeof svg.pauseAnimations !== "function") return;
              if (e.isIntersecting) svg.unpauseAnimations();
              else svg.pauseAnimations();
            }),
          { rootMargin: "200px 0px" }
        )
      : null;

    const scan = () => {
      if (svgIo) {
        document.querySelectorAll(".svm svg:not([data-pv])").forEach((svg) => {
          svg.dataset.pv = "";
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

    return () => { mo.disconnect(); io?.disconnect(); svgIo?.disconnect(); };
  }, []);

  return null;
}
