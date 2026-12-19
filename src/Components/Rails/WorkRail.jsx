"use client";
// WorkRail: the projects in one line (01 02 03 …). A number or the ← → arrows bring that project to the front:
// the hand flicks and the cards swing round in 3D. A sideways swipe does the same on phones. Never pins the page.
import { useEffect, useRef, useState } from "react";
import { PROJECTS } from "@/Components/Work/work";
import { workImg } from "@/lib/img";
import "./rails.css";

const nn = (i) => String(i + 1).padStart(2, "0");

export default function WorkRail({ head, cta, id }) {
  const list = PROJECTS.filter((p) => p.image && !p.offline);
  const n = list.length;
  const [cur, setCur] = useState(0);
  const [flick, setFlick] = useState(0);
  const [dir, setDir] = useState(1);
  const touch = useRef(null);
  const stage = useRef(null);

  // play the first blueprint-to-live build when the rail scrolls into view
  useEffect(() => {
    const el = stage.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setFlick((f) => f || 1); io.disconnect(); }
    }, { threshold: 0.45 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const go = (i) => {
    const t = ((i % n) + n) % n;
    if (t === cur) return;
    let d = t - cur;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    setDir(d > 0 ? 1 : -1);
    setCur(t);
    setFlick((f) => f + 1);
  };
  const onKey = (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(cur + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(cur - 1); }
  };
  // "Surprise me": the wall whips past a few projects, then stops on one
  const spin = useRef(0);
  useEffect(() => () => clearTimeout(spin.current), []);
  const surprise = () => {
    clearTimeout(spin.current);
    let left = 4 + Math.floor(Math.random() * Math.max(1, n - 4)), at = cur;
    const step = () => { at = (at + 1) % n; setDir(1); setCur(at); if (--left) spin.current = setTimeout(step, 130 + 260 / left); else setFlick((f) => f + 1); };
    step();
  };
  const drag = useRef(null), dragged = useRef(false);
  const p = list[cur];

  return (
    <section className="sec wrl" id={id} aria-label="Our work">
      <div className="wrap">
        {head}

        <div
          className="wrl-stage"
          ref={stage}
          tabIndex={-1}
          onKeyDown={onKey}
          onPointerDown={(e) => { if (e.pointerType === "mouse" && !e.button) { drag.current = e.clientX; dragged.current = false; } }}
          onPointerMove={(e) => {
            if (drag.current === null) return;
            const dx = e.clientX - drag.current;
            if (Math.abs(dx) > 110) { dragged.current = true; drag.current = e.clientX; go(cur + (dx < 0 ? 1 : -1)); }
          }}
          onPointerUp={() => { drag.current = null; }}
          onPointerLeave={() => { drag.current = null; }}
          onClickCapture={(e) => { if (dragged.current) { e.preventDefault(); e.stopPropagation(); dragged.current = false; } }}
          onDragStart={(e) => e.preventDefault()}
          onTouchStart={(e) => { const t = e.touches[0]; touch.current = [t.clientX, t.clientY]; }}
          onTouchEnd={(e) => {
            const s = touch.current; touch.current = null;
            if (!s) return;
            const t = e.changedTouches[0], dx = t.clientX - s[0], dy = t.clientY - s[1];
            if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) go(cur + (dx < 0 ? 1 : -1));
          }}
        >
          {list.map((q, i) => {
            let o = i - cur;
            if (o > n / 2) o -= n;
            if (o < -n / 2) o += n;
            const a = Math.abs(o);
            return (
              <a
                key={q.name}
                className={`wrl-card${o === 0 ? " is-on" : ""}`}
                href={q.url}
                target="_blank"
                rel="noopener"
                tabIndex={o === 0 ? 0 : -1}
                aria-hidden={o === 0 ? undefined : "true"}
                style={{ "--o": o, "--a": a, zIndex: 20 - a, opacity: a > 2 ? 0 : a === 2 ? 0.25 : a === 1 ? 0.55 : 1 }}
              >
                <img {...workImg(q.image)} sizes="(max-width: 568px) 250px, (max-width: 1318px) 44vw, 580px" alt={`Project ${nn(i)} website homepage`} width="960" height="600" loading="lazy" decoding="async" />
                {o === 0 && flick ? (
                  <span key={flick} className={`wrl-build${dir < 0 ? " back" : ""}`} aria-hidden="true">
                    <span className="wrl-bp">
                      <i className="bp-nav" /><i className="bp-hero" /><i className="bp-line l1" /><i className="bp-line l2" /><i className="bp-btn" />
                      <i className="bp-card c1" /><i className="bp-card c2" /><i className="bp-card c3" />
                    </span>
                    <span className="wrl-scan" />
                    <span className="wrl-tag mono"><b className="t-bp">Blueprint</b><b className="t-live">● Live</b></span>
                  </span>
                ) : null}
              </a>
            );
          })}
          <button type="button" className="wrl-arr wrl-prev" aria-label="Previous project" onClick={() => go(cur - 1)}>←</button>
          <button type="button" className="wrl-arr wrl-next" aria-label="Next project" onClick={() => go(cur + 1)}>→</button>
          <span className="wrl-floor" aria-hidden="true" />
        </div>

        <button type="button" className="btn btn-ghost wrl-shuffle" onClick={surprise}>Surprise me</button>

        <div className="wrl-info" aria-live="polite">
          <p className="mono wrl-cat">
            {p.category}
            {p.isNew ? " · New" : ""}
          </p>
          <p className="wrl-desc">{p.desc}</p>
          <a className="link-more mono" href={p.url} target="_blank" rel="noopener">
            Visit the live site{p.note ? ` · ${p.note}` : ""} ↗
          </a>
        </div>
        {cta ? <div className="row-btns wrl-cta">{cta}</div> : null}
      </div>
    </section>
  );
}
