"use client";
// Stop-gap for the services pages: adds .in to .reveal elements as they scroll into view, so they are not left
// at opacity 0 (globals.css hides html.js .reveal until .in). The site-wide RevealObserver that another
// developer is adding does the same thing; once it is in layout.js this component can be deleted. Running both
// is harmless (adding .in twice changes nothing).
import { useEffect } from "react";

export default function ServicesReveal() {
  useEffect(() => {
    const els = [...document.querySelectorAll(".sv-page .reveal:not(.in)")];
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
