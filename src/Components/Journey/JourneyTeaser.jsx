"use client";
// Homepage hook for the founder journey (/journey/). The skater visits the stages by himself and the line under the
// road says how each one feels. Point at or tap a number and he rides there and jumps.
// Light by design (Dec 2026): he moves with one transform animation the graphics chip runs, only while on screen.
import { useEffect, useRef, useState } from "react";
import { Lilita_One } from "next/font/google";
import { STOPS } from "./stages";
import "./journey-teaser.css";

const lilita = Lilita_One({ weight: "400", subsets: ["latin"], display: "swap" });
const LAST = STOPS.length - 1;

export default function JourneyTeaser() {
  const [g, setG] = useState("f");
  const [at, setAt] = useState(0);
  const band = useRef(null), run = useRef(null), body = useRef(null), ride = useRef(() => {});

  useEffect(() => {
    try { const s = localStorage.getItem("fj-g"); if (s === "m" || s === "f") setG(s); } catch {}
    const el = band.current, r = run.current, b = body.current;
    const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
    let p = 0, idx = 0, way = 1, timer = 0, seen = false, anim = null;

    const go = (i, byHand) => {
      const to = i / LAST, w = r.offsetWidth;
      if (anim) p = new DOMMatrix(getComputedStyle(r).transform).m41 / w; // where he is right now
      const dist = Math.abs(to - p), ms = still ? 0 : Math.min(1500, 420 + dist * 1500), from = p;
      if (dist > 0.005) b.style.setProperty("--dir", to < p ? -1 : 1);
      anim?.cancel(); p = to; idx = i; r.style.transform = `translate3d(${to * 100}%,0,0)`;
      if (ms && dist > 0.005) {
        const a = (anim = r.animate([{ transform: `translate3d(${from * 100}%,0,0)` }, { transform: `translate3d(${to * 100}%,0,0)` }], { duration: ms, easing: "cubic-bezier(.45,.05,.35,1)" }));
        a.onfinish = () => { if (anim === a) anim = null; };
        if (byHand || i === LAST) b.animate([{ transform: "none" }, { transform: "translateY(-58px) rotate(-14deg)", easing: "ease-in" }, { transform: "none" }], { duration: 520, delay: Math.max(0, ms - 430), easing: "ease-out" });
      }
      setAt(i); clearTimeout(timer);
      if (!still && seen) timer = setTimeout(next, byHand ? 6000 : ms + 2100);
    };
    const next = () => { if (idx === LAST) way = -1; if (idx === 0) way = 1; go(way > 0 ? idx + 1 : 0, false); };
    ride.current = (i) => go(i, true);

    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting; el.classList.toggle("is-off", !seen); clearTimeout(timer);
      if (seen && !still) timer = setTimeout(next, 1200);
    }, { threshold: 0.1 });
    io.observe(el);
    return () => { io.disconnect(); clearTimeout(timer); anim?.cancel(); };
  }, []);

  const pick = (v) => { setG(v); try { localStorage.setItem("fj-g", v); dispatchEvent(new Event("fj-g")); } catch {} };
  const s = STOPS[at];

  return (
    <section className="jt is-off" id="journey" ref={band} aria-labelledby="jt-h" style={{ "--jtf": lilita.style.fontFamily }}>
      <i className="jt-orb" aria-hidden="true" />
      <div className="jt-wrap">
        <p className="jt-eye">For founders · a 3 minute ride</p>
        <h2 id="jt-h" className="jt-h">
          <span>Every brand you love <br className="jt-brk" />started at</span> <span className="jt-zero">zero.</span>
        </h2>
        <p className="jt-q">Where are you on the road?</p>
        <p className="jt-sub">Nothing happens like magic. Ride the real 0 to 100 journey of building a brand, and see how far you&apos;ve already come.</p>

        <div className="jt-road">
          <div className="jt-track">
            <div className="jt-lane" aria-hidden="true" />
            <ol className="jt-stops">
              {STOPS.map((q, i) => (
                <li key={q.n} style={{ left: `${(i / LAST) * 100}%` }}>
                  <button type="button" className={i === at ? "on" : ""} aria-pressed={i === at} aria-label={`${q.n}: ${q.name}`} onPointerEnter={(e) => e.pointerType === "mouse" && ride.current(i)} onClick={() => i !== at && ride.current(i)}>
                    {q.n}
                  </button>
                </li>
              ))}
            </ol>
            <div className="jt-run" ref={run} aria-hidden="true">
              <div className="jt-body" ref={body}>
                <img src={`/journey/art/${g}-skate.webp`} alt="" width="120" height="192" loading="lazy" decoding="async" />
              </div>
            </div>
          </div>
          <p className="jt-tip"><b>{s.n} · {s.name}</b> {s.feel}</p>
        </div>

        <div className="jt-act">
          <div className="jt-who" role="group" aria-label="Choose your founder">
            <button type="button" aria-pressed={g === "m"} onClick={() => pick("m")}>Him</button>
            <button type="button" aria-pressed={g === "f"} onClick={() => pick("f")}>Her</button>
          </div>
          <a className="jt-go" href={`/journey/${at ? `#s${at}` : ""}`}>Start the ride <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>
  );
}
