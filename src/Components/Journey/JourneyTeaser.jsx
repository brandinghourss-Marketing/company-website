"use client";
// Homepage hook for the founder journey (/journey/): a bright road band right after the dark hero,
// plus a small floating pill that invites people back to it once they scroll past.
import { useEffect, useRef, useState } from "react";
import { Lilita_One } from "next/font/google";
import "./journey-teaser.css";

const lilita = Lilita_One({ weight: "400", subsets: ["latin"], display: "swap" });

const STOPS = [
  { n: 0, name: "Start", feel: "Day one. Just you and a thought." },
  { n: 5, name: "The idea", feel: "Excited, and a little scared to say it out loud." },
  { n: 15, name: "Sweat and tears", feel: "Boxes to the ceiling. Savings getting lighter." },
  { n: 25, name: "Opening the doors", feel: "Pride, nerves, and \"what if nobody comes?\"" },
  { n: 35, name: "The silence", feel: "14 likes, and you know 9 of them." },
  { n: 50, name: "First real customers", feel: "A stranger paid you. Relief." },
  { n: 70, name: "Every channel on", feel: "Ads, social, SEO, all working together." },
  { n: 85, name: "Polish and quality", feel: "Marketing as an investment, not a cost." },
  { n: 100, name: "It pays back", feel: "People say your name before you do." },
];

export default function JourneyTeaser() {
  const [g, setG] = useState("f");
  const [on, setOn] = useState(null);
  const [pill, setPill] = useState(false);
  const band = useRef(null);

  useEffect(() => {
    try { const s = localStorage.getItem("fj-g"); if (s === "m" || s === "f") setG(s); } catch {}
    const el = band.current; if (!el) return;
    let seen = false, inView = false;
    const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting; if (inView) seen = true; upd(); }, { threshold: 0.15 });
    const upd = () => setPill(seen && !inView && scrollY > el.offsetTop);
    io.observe(el); addEventListener("scroll", upd, { passive: true });
    return () => { io.disconnect(); removeEventListener("scroll", upd); };
  }, []);
  const pick = (v) => { setG(v); try { localStorage.setItem("fj-g", v); } catch {} };
  const stop = on === null ? null : STOPS[on];

  return (
    <>
      <section className="jt" id="journey" ref={band} aria-labelledby="jt-h" style={{ "--jtf": lilita.style.fontFamily }}>
        <div className="jt-shapes" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
        <div className="jt-wrap">
          <p className="jt-eye">For founders · a 3 minute ride</p>
          <h2 id="jt-h" className="jt-h">
            Every brand you love <br className="jt-brk" />started at <span className="jt-zero">zero.</span>
          </h2>
          <p className="jt-q">Where are you on the road?</p>
          <p className="jt-sub">Nothing happens like magic. Ride the real 0 to 100 journey of building a brand, and see how far you&apos;ve already come.</p>

          <div className="jt-road" style={{ "--g": g === "m" ? 1 : 0 }}>
            <div className="jt-track">
            <div className="jt-lane" aria-hidden="true" />
            <img className="jt-rider" src={`/journey/art/${g}-skate.webp`} alt="" width="120" height="180" loading="lazy" decoding="async" />
            <ol className="jt-stops">
              {STOPS.map((s, i) => (
                <li key={s.n} style={{ "--x": `${(i / (STOPS.length - 1)) * 100}%` }}>
                  <a href={`/journey/${i ? `#s${i}` : ""}`} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} onMouseLeave={() => setOn(null)} onBlur={() => setOn(null)} aria-label={`${s.n}: ${s.name}`} className={on === i ? "on" : ""}>
                    {s.n}
                  </a>
                </li>
              ))}
            </ol>
            </div>
            <p className="jt-tip" aria-live="polite">{stop ? <><b>{stop.n} · {stop.name}</b> {stop.feel}</> : <>Hover or tap a number to peek at that stage</>}</p>
          </div>

          <div className="jt-act">
            <div className="jt-who" role="group" aria-label="Choose your founder">
              <button type="button" aria-pressed={g === "m"} onClick={() => pick("m")}>Him</button>
              <button type="button" aria-pressed={g === "f"} onClick={() => pick("f")}>Her</button>
            </div>
            <a className="jt-go" href="/journey/">Start the ride <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>
      <a className={`jt-pill ${pill ? "show" : ""}`} style={{ "--jtf": lilita.style.fontFamily }} href="/journey/" aria-hidden={!pill} tabIndex={pill ? 0 : -1}>
        <img src={`/journey/art/${g}-skate.webp`} alt="" width="34" height="50" loading="lazy" />
        <span>Where are you on the road? <b>0 → 100</b></span>
      </a>
    </>
  );
}
