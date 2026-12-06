"use client";
// Sticky "On this page" list for articles. Marks the section being read (a.on). Without JS it is a plain
// list of anchor links (open <details> on phones, always open on desktop).
import { useEffect, useState } from "react";
import "@/Components/InnerPages/inner.css";

export default function ArticleToc({ items }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const els = items.map((t) => document.getElementById(t.id)).filter(Boolean);
    if (!els.length) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.3;
      let cur = els[0].id;
      for (const el of els) if (el.getBoundingClientRect().top <= line) cur = el.id;
      setActive(cur);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    return () => { removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, [items]);

  return (
    <nav className="ip-toc" aria-label="On this page">
      <details open>
        <summary className="mono">On this page</summary>
        <ol>
          {items.map((t) => (
            <li key={t.id}>
              <a href={`#${t.id}`} className={t.id === active ? "on" : undefined} aria-current={t.id === active ? "location" : undefined}>
                {t.text}
              </a>
            </li>
          ))}
        </ol>
      </details>
    </nav>
  );
}
