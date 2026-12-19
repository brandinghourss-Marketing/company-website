"use client";
// PageRide: the founder's skater rides a thin road along the bottom of every page as it scrolls, picking up sparks.
// The sparks add up across pages, from 0 to 100, through the same stages as the homepage road. Tap the skater to jump.
// Kept on this device only (localStorage); nothing is sent anywhere. Off for reduced motion and on form pages.
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { STOPS } from "@/Components/Journey/stages";
import "./page-ride.css";

const SPOTS = [0.14, 0.34, 0.54, 0.74, 0.94]; // where the sparks wait, as a share of the page
const EACH = 4; // five pages fill the road to 100
const QUIET = ["/contact/", "/thank-you/"];
const NEXT = [["/services/", "Services"], ["/portfolio/", "Our work"], ["/glossary/", "Glossary game"], ["/about/", "About us"], ["/blog/", "Insights"], ["/faq/", "FAQ"]];
const norm = (p) => (p.endsWith("/") ? p : p + "/");
const read = () => { try { return JSON.parse(localStorage.getItem("bh-ride")) || {}; } catch { return {}; } };
const write = (v) => { try { localStorage.setItem("bh-ride", JSON.stringify(v)); } catch {} };
const total = (m) => Math.min(100, Object.values(m.got || {}).reduce((a, b) => a + b.length, 0) * EACH);
const stageOf = (n) => STOPS.filter((s) => s.n <= n).pop();

export default function PageRide() {
  const path = norm(usePathname() || "/");
  const [mem, setMem] = useState(null);
  const [g, setG] = useState("f");
  const [open, setOpen] = useState(false);
  const [news, setNews] = useState("");
  const run = useRef(null), body = useRef(null), fill = useRef(null);
  const quiet = QUIET.includes(path);
  const got = mem?.got?.[path] || [];
  const off = !mem || mem.off || quiet;

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    setMem(read());
    const who = () => { try { setG(localStorage.getItem("fj-g") === "m" ? "m" : "f"); } catch {} };
    who(); addEventListener("fj-g", who);
    return () => removeEventListener("fj-g", who);
  }, []);
  useEffect(() => setOpen(false), [path]);

  const hop = (big) => body.current?.animate([{ transform: "none" }, { transform: `translateY(${big ? -64 : -26}px) rotate(${big ? -360 : -12}deg)`, easing: "ease-in" }, { transform: big ? "rotate(-360deg)" : "none" }], { duration: big ? 720 : 420, easing: "ease-out" });

  useEffect(() => {
    if (off) return;
    let max = 1, raf = 0, lastY = scrollY, done = false, t = 0;
    const draw = () => {
      raf = 0;
      if (!run.current) return;
      const y = scrollY, p = Math.max(0, Math.min(1, y / max));
      run.current.style.transform = `translate3d(${p * 100}%,0,0)`;
      fill.current.style.transform = `scaleX(${p})`;
      if (Math.abs(y - lastY) > 2) body.current.style.setProperty("--dir", y < lastY ? -1 : 1);
      lastY = y;
      const all = read(), have = all.got?.[path] || [], fresh = SPOTS.map((s, i) => (p >= s && !have.includes(i) ? i : -1)).filter((i) => i >= 0);
      if (fresh.length) {
        const before = total(all), nextMem = { ...all, got: { ...all.got, [path]: [...have, ...fresh] } }, after = total(nextMem);
        write(nextMem); setMem(nextMem); hop(false);
        if (stageOf(after).n !== stageOf(before).n) { setNews(stageOf(after).name); clearTimeout(t); t = setTimeout(() => setNews(""), 3200); }
      }
      if (p > 0.985 && !done) { done = true; hop(true); }
      if (p < 0.8) done = false;
    };
    const tick = () => { if (!raf) raf = requestAnimationFrame(draw); };
    const size = () => { max = Math.max(1, document.documentElement.scrollHeight - innerHeight); lastY = scrollY; tick(); };
    const ro = new ResizeObserver(size);
    ro.observe(document.body); addEventListener("scroll", tick, { passive: true });
    return () => { ro.disconnect(); removeEventListener("scroll", tick); cancelAnimationFrame(raf); clearTimeout(t); };
  }, [off, path]);

  useEffect(() => {
    if (!open) return;
    const esc = (e) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [open]);

  if (off) return null;
  const n = total(mem), s = stageOf(n), todo = NEXT.filter(([h]) => !(mem.got?.[h]?.length >= SPOTS.length) && h !== path).slice(0, 3);
  const save = (v) => { write(v); setMem(v); };

  return (
    <aside className="pr" aria-label="Your brand ride">
      <div className="pr-road" aria-hidden="true">
        <i className="pr-fill" ref={fill} />
        {SPOTS.map((x, i) => <i key={i} className={`pr-spark${got.includes(i) ? " got" : ""}`} style={{ left: `${x * 100}%` }} />)}
        <div className="pr-run" ref={run}>
          <div className="pr-body" ref={body} onClick={() => hop(true)}>
            <img src={`/journey/art/${g}-skate-s.webp`} alt="" width="150" height="240" decoding="async" />
          </div>
        </div>
      </div>
      {open ? (
        <div className="pr-card" id="pr-card">
          <p className="pr-big">{n}<small> / 100</small></p>
          <p className="pr-name">{s.name}</p>
          <p>{n >= 100 ? "You built a whole brand by scrolling. The real one takes a team." : s.feel}</p>
          {n >= 100 ? (
            <Link className="btn btn-primary" href="/contact/">Build mine for real</Link>
          ) : (
            <>
              <p className="pr-more">Pick up more sparks on</p>
              <div className="pr-links">{todo.map(([h, t]) => <Link key={h} href={h}>{t}</Link>)}</div>
            </>
          )}
          <div className="pr-foot">
            <a href="/journey/">See the full road</a>
            <button type="button" onClick={() => save({ off: false, got: {} })}>Start again</button>
            <button type="button" onClick={() => save({ ...mem, off: true })}>Hide this</button>
          </div>
        </div>
      ) : null}
      <button type="button" className={`pr-pill${n ? " show" : ""}${news ? " news" : ""}${n >= 100 ? " full" : ""}`} aria-expanded={open} aria-controls="pr-card" onClick={() => setOpen((o) => !o)}>
        <span className="pr-t">{news || "Your brand"}</span> <b>{n}</b>
      </button>
    </aside>
  );
}
