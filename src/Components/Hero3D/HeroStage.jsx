"use client";
// The hero's touch: drag to spin the circle (it keeps rolling when let go), tap for a whirl, lean towards the mouse,
// pause off screen, and play the moving picture on the front card only. It steers the CSS animations through their
// own clocks, so script runs only while somebody is dragging or the spin is slowing down.
import { useEffect, useRef } from "react";

export default function HeroStage({ className, children, n, hold }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const stage = el.querySelector(".h3d-stage"), slots = [...el.querySelectorAll(".h3d-slot")];
    const fine = matchMedia("(pointer:fine)").matches, cycle = n * hold * 1000;
    const all = el.getAnimations({ subtree: true }).filter((a) => /^h3d-(orbit|cap|cube)/.test(a.animationName));
    const orbit = all.filter((a) => a.animationName.startsWith("h3d-orbit"));
    if (!orbit.length) return;
    all.forEach((a) => { a.currentTime += a.animationName === "h3d-cube" ? 1e6 : cycle * 40; }); // room to spin backwards
    const speed = (r) => all.forEach((a) => a.updatePlaybackRate(r));
    const shift = (ms) => all.forEach((a) => { a.currentTime += ms; });

    // spin: 1 = normal speed; a throw adds speed that fades away
    let raf = 0, extra = 0, last = 0;
    const roll = (t) => {
      const dt = Math.min(50, t - last); last = t;
      extra *= Math.exp(-dt / 520);
      if (Math.abs(extra) < 0.15) { extra = 0; raf = 0; return speed(1); }
      shift(extra * dt); raf = requestAnimationFrame(roll);
    };
    const toss = (v) => { extra = Math.max(-22, Math.min(22, v)); last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(roll); };

    let d = null;
    const down = (e) => {
      if (e.button) return;
      d = { x: e.clientX, x0: e.clientX, t: performance.now(), v: 0, k: cycle / (Math.PI * 2 * stage.offsetWidth * 0.42) };
      cancelAnimationFrame(raf); raf = 0; speed(0); el.classList.add("is-drag"); el.setPointerCapture(e.pointerId);
    };
    const move = (e) => {
      if (!d) return;
      const dx = e.clientX - d.x, t = performance.now(), ms = -dx * d.k;
      if (!dx) return;
      shift(ms); d.v = d.v * 0.6 + (ms / Math.max(8, t - d.t)) * 0.4; d.x = e.clientX; d.t = t;
    };
    const up = () => {
      if (!d) return;
      const tap = Math.abs(d.x - d.x0) < 5, still = performance.now() - d.t > 90, v = d.v;
      d = null; el.classList.remove("is-drag"); el.classList.add("was-used"); speed(1);
      if (tap) toss(16); else if (!still) toss(v);
    };
    stage.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);

    // lean towards the mouse
    let tr = 0, mx = 0, my = 0;
    const lean = () => { tr = 0; stage.style.transform = `rotateX(${(-my * 10).toFixed(1)}deg) rotateY(${(mx * 14).toFixed(1)}deg)`; };
    const hover = (e) => { mx = e.clientX / innerWidth - 0.6; my = e.clientY / innerHeight - 0.5; if (!tr && on) tr = requestAnimationFrame(lean); };
    if (fine) addEventListener("pointermove", hover, { passive: true });

    // the front card borrows its moving picture from the services row further down, so nothing is downloaded twice
    // and it is stepped 12 times a second by hand: at full speed this one picture costs more than everything else here
    let live = null, film = null, sec = 0, beat = 0;
    const showLive = () => {
      const s = slots[Math.round(orbit[0].currentTime / 1000 / hold) % n], box = s?.querySelector(".h3d-live");
      if (extra || d) return;
      if (box === live) { film?.setCurrentTime((sec += 1 / 12)); return; }
      if (!box || ++beat % 3) return;
      const src = document.querySelector(`#services .svm[data-kind="${s.dataset.kind}"] svg`);
      if (!src) return;
      if (live) live.replaceChildren();
      live = box; box.innerHTML = src.outerHTML.replace(/ data-pv(="")?/, " data-pv").replace(/(id="|#)([\w-]+)/g, (m, a, id) => (src.querySelector(`[id="${id}"]`) ? `${a}h-${id}` : m));
      film = box.firstElementChild; film.pauseAnimations(); film.setCurrentTime((sec = 0));
    };

    let on = true, timer = 0;
    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting; el.classList.toggle("is-off", !on); clearInterval(timer);
      if (on) { if (fine) timer = setInterval(showLive, 1000 / 12); } else if (live) { live.replaceChildren(); live = film = null; }
    });
    io.observe(el);
    return () => { io.disconnect(); clearInterval(timer); cancelAnimationFrame(raf); cancelAnimationFrame(tr); removeEventListener("pointermove", hover);
      stage.removeEventListener("pointerdown", down); el.removeEventListener("pointermove", move); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up); };
  }, [n, hold]);
  return (
    <div ref={ref} className={className} aria-hidden="true">
      {children}
    </div>
  );
}
