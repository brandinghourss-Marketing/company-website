"use client";
// Loads the page skater once the browser is idle, and leans cards towards the mouse. Mounted once in layout.js.
import { useEffect, useState } from "react";
import "./play.css";

const CARDS = ".bh-page a.card,.bh-page .svr-card";

export default function Play() {
  const [Ride, setRide] = useState(null);
  useEffect(() => {
    const load = () => import("./PageRide").then((m) => setRide(() => m.default));
    const idle = window.requestIdleCallback ? requestIdleCallback(load, { timeout: 4000 }) : setTimeout(load, 1500);
    const stop = () => (window.cancelIdleCallback ? cancelIdleCallback(idle) : clearTimeout(idle));
    if (!matchMedia("(pointer:fine)").matches || matchMedia("(prefers-reduced-motion:reduce)").matches) return stop;

    let raf = 0, ev = null;
    const lean = () => {
      raf = 0;
      const c = ev.target.closest?.(CARDS);
      if (!c) return;
      const r = c.getBoundingClientRect();
      c.style.setProperty("--ry", `${(((ev.clientX - r.left) / r.width - 0.5) * 9).toFixed(1)}deg`);
      c.style.setProperty("--rx", `${((0.5 - (ev.clientY - r.top) / r.height) * 9).toFixed(1)}deg`);
    };
    const move = (e) => { ev = e; if (!raf) raf = requestAnimationFrame(lean); };
    addEventListener("pointermove", move, { passive: true });
    return () => { stop(); removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);
  return Ride ? <Ride /> : null;
}
