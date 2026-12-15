"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

// Lenis smooth scroll, except on pages that contain a flick stage (.fstage).
// Why: a flick stage finishes each wheel flick / swipe with its own settle() (window.scrollTo smooth after
// 140 ms of no scrolling). Lenis replaces native scrolling with an eased virtual scroll: one wheel tick becomes
// a ~1.2 s glide that keeps emitting scroll events (so the stage never sees the gesture stop when it should),
// and Lenis keeps its own target position, so the stage's scrollTo is overwritten by Lenis's next frame and
// the page drifts back. Native scrolling on those pages keeps "one flick = one step" exact.
//
// Lenis drives its own requestAnimationFrame loop (autoRaf). It used to run on GSAP's ticker, which loaded GSAP and
// ScrollTrigger on every page only for that (no page uses ScrollTrigger); dropping them made the shared JS ~45 KB
// smaller and took a forced layout (ScrollTrigger.refresh) out of page start-up (PageSpeed, Dec 2026).
const SmoothScroll = ({ children }) => {
  const pathname = usePathname();

  useEffect(() => {
    if (document.querySelector(".fstage")) return; // native scroll on stage pages

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      smoothWheel: true,
      autoRaf: true,
    });

    return () => lenis.destroy();
  }, [pathname]);

  return children;
};

export default SmoothScroll;
