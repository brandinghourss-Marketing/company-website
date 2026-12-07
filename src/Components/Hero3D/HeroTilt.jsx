"use client";
// Tilts the hero stage towards the mouse (fine pointers only, not with reduced motion). Sets --tx / --ty.
import { useEffect, useRef } from "react";

export default function HeroTilt({ className, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !matchMedia("(pointer:fine)").matches || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    let raf = 0, x = 0, y = 0;
    const apply = () => {
      raf = 0;
      el.style.setProperty("--tx", `${(-y * 10).toFixed(2)}deg`);
      el.style.setProperty("--ty", `${(x * 14).toFixed(2)}deg`);
    };
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      x = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width / 2 + 200)));
      y = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (r.height / 2 + 200)));
      if (!raf) raf = requestAnimationFrame(apply);
    };
    addEventListener("pointermove", onMove, { passive: true });
    return () => { removeEventListener("pointermove", onMove); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
