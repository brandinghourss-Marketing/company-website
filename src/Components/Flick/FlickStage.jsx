"use client";
/* FlickStage: the reel-style "flick stage" (port of branding-hours-redesign/src/flick.js + fstage()).
 *
 * Free-scroll version (owner, Dec 2026): the stage is ONE screen and never pins or holds the page scroll.
 * Visitors move between steps with the ← → arrows, the dots, a sideways swipe, or the arrow keys on the dots;
 * scrolling down always just carries on to the next section.
 * On every step change: hand pose crossfade + drift, orbit tiles rotate (active one glows), conic beams rotate,
 * headline words slide up through a mask, sub/info swap, giant numerals slide, counter + dots update, accent changes.
 *
 * Live mode needs html.flick (layout.js adds it unless prefers-reduced-motion). Without it (no JS, reduced motion)
 * the same markup renders as stacked sections: every step visible, visuals inline.
 * Lenis is switched off on pages with a stage (see SmoothScroll.jsx): its eased virtual scroll fights the settle.
 * URL: ?step=N (1-based) jumps the first stage on the page to step N on load; &fs=K targets the K-th stage.
 *
 * Props
 *   steps   [{ title, aw (accent word in title), tag ('h2'|'h1'), kicker, line2, sub,
 *              info: { label, items: [] | text }, link: { href, label, ext },
 *              visual (ReactNode | ({ on, past, index }) => ReactNode | { type: 'card', img, alt } | { type: 'card', letter }),
 *              pose ('hero-press'|'count-four'|'hold-card'|'open-palm-three'|'reach-cta'|'spark'; null hides the hand),
 *              accent (css colour for this step), icon (BhIcon name for the centre press tile) }]
 *   tiles   [{ icon | text, for: [step indexes that light it] }]   orbit tiles (none for kind 'card')
 *   kind    'press' | 'card' | 'count' | 'palm' | 'spark'           geometry + default hand pose
 *   hero    first thing on the page (eager hand image)
 *   scene   element or (step) => ReactNode: one stage-wide visual instead of per-step visuals. An element such as
 *           <ServiceScene name="seo" /> gets step={current step} injected (function props only work from client parents)
 *   autoplay  ms between automatic step changes (0 = off). Loops; any manual change (arrow, dot, swipe, key)
 *             restarts the countdown. Pauses while the stage is off screen, the tab is hidden, the pointer is on
 *             the scene, or the pointer / keyboard focus is on the controls. Live mode only (so never with prefers-reduced-motion).
 *   label, head (node above the steps), cta (node below), id, className, onStepChange(index, prev)
 * Events (bubble from the section, as in the prototype): 'flick:ready' { count }, 'flick:change' { index, prev }.
 */
import { cloneElement, isValidElement, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import BhIcon from "@/Components/Icons/BhIcon";
import "./flick.css";

const TAU = Math.PI * 2;
// per-kind geometry, in % of the 4:5 visual box width (cqw). ax/ay = beam + glow centre.
const KIND = {
  press: { ax: 50, ay: 38, layout: "ring", cx: 50, cy: 40, rx: 40, ry: 17, ts: 11, act: 155 },
  card: { ax: 46, ay: 30, layout: "none" },
  count: { ax: 50, ay: 34, layout: "ring", cx: 50, cy: 92, rx: 27, ry: 6, ts: 9, act: 120 },
  palm: { ax: 50, ay: 34, layout: "row", pts: [[29, 33], [50, 31], [71, 33]], ts: 13 },
  spark: { ax: 50, ay: 56, layout: "ring", cx: 50, cy: 58, rx: 38, ry: 12, ts: 9, act: 140 },
};
const KIND_POSE = { press: "hero-press", card: "hold-card", count: "count-four", palm: "open-palm-three", spark: "spark" };
// small hand drift per step so the same pose still moves between steps: x%, y%, scale, deg
const MOVES = [[0, 0, 1, 0], [-2.5, 1.2, 1.02, -2.5], [2.2, -1, 0.985, 2], [-1.5, -1.8, 1.03, 1.2], [2.6, 1.6, 1, -1.8], [-2.8, -0.6, 0.99, 2.6]];
const easeOut = (t) => 1 - Math.pow(1 - t, 4);
const nn = (i) => String(i + 1).padStart(2, "0");
const bare = (w) => w.replace(/[.,!?:;"'’()]/g, "");
const lenClass = (t = "") => (t.length > 58 ? " is-xlong" : t.length > 30 ? " is-long" : "");

function Title({ step }) {
  const Tag = step.tag || "h2";
  let done = false;
  const words = String(step.title).split(/\s+/);
  return (
    <Tag className={`fs-title${lenClass(step.title)}`}>
      {words.map((w, i) => {
        const on = !done && step.aw && bare(w) === step.aw;
        if (on) done = true;
        return (
          <span key={i}>
            <span className="w">
              <span className={on ? "aw" : undefined}>{w}</span>
            </span>
            {i < words.length - 1 ? " " : null}
          </span>
        );
      })}
    </Tag>
  );
}

function Visual({ v, state }) {
  if (!v) return null;
  if (typeof v === "function") return v(state);
  if (v.type === "card")
    return (
      <div className="fs-card">
        {v.img ? (
          <img src={v.img} alt={v.alt || ""} width="960" height="600" loading="lazy" decoding="async" />
        ) : (
          <span className="letter" aria-hidden="true">
            {v.letter}
          </span>
        )}
      </div>
    );
  return <div className="fs-html">{v}</div>;
}

export default function FlickStage({
  steps,
  tiles = [],
  kind = "press",
  hero = false,
  scene = null,
  label = "",
  head = null,
  cta = null,
  id,
  className = "",
  onStepChange,
  autoplay = 0,
}) {
  const n = steps.length;
  const K = KIND[kind] || KIND.press;
  const poseOf = (s) => (s.pose === undefined ? KIND_POSE[kind] : s.pose);
  const poses = [...new Set(steps.map(poseOf).filter(Boolean))];

  const [cur, setCur] = useState(0);
  const [prev, setPrev] = useState(-1);
  const [live, setLive] = useState(false);
  const [tap, setTap] = useState(0);
  const [inView, setInView] = useState(true);
  const [hold, setHold] = useState(false);

  const secRef = useRef(null);
  const tileRefs = useRef([]);
  const curRef = useRef(0);
  const ring = useRef({ pos: 0, raf: 0 });

  // ----- step change -----
  const setStep = useCallback(
    (i) => {
      const p = curRef.current;
      if (i === p) return;
      curRef.current = i;
      setPrev(p);
      setCur(i);
      setTap((t) => t + 1);
    },
    []
  );

  // ----- orbit -----
  const placeTiles = useCallback(
    (pos) => {
      const els = tileRefs.current.filter(Boolean);
      if (K.layout === "row") {
        els.forEach((el, i) => {
          const p = K.pts[i % K.pts.length];
          el.style.transform = `translate3d(${p[0]}cqw,${p[1]}cqw,0)`;
          el.style.zIndex = 3;
        });
        return;
      }
      if (K.layout !== "ring" || !els.length) return;
      const m = els.length;
      els.forEach((el, i) => {
        const a = ((K.act + ((i - pos) * 360) / m) * TAU) / 360;
        const x = K.cx + K.rx * Math.cos(a), y = K.cy + K.ry * Math.sin(a), d = Math.sin(a); // d>0 = front
        el.style.transform = `translate3d(${x.toFixed(2)}cqw,${y.toFixed(2)}cqw,0) scale(${(1 + 0.16 * d).toFixed(3)})`;
        el.style.zIndex = d > -0.15 ? 4 : 1;
        el.style.opacity = (0.55 + (0.45 * (d + 1)) / 2).toFixed(2);
      });
    },
    [K]
  );
  const spin = useCallback(
    (to) => {
      const m = tiles.length;
      const r = ring.current;
      if (!m || K.layout !== "ring") return placeTiles(0);
      const from = r.pos;
      let diff = to - from;
      if (diff > m / 2) diff -= m;
      if (diff < -m / 2) diff += m;
      cancelAnimationFrame(r.raf);
      const t0 = performance.now(), D = 720;
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / D);
        r.pos = from + diff * easeOut(p);
        placeTiles(r.pos);
        if (p < 1) r.raf = requestAnimationFrame(tick);
        else r.pos = ((to % m) + m) % m;
      };
      r.raf = requestAnimationFrame(tick);
    },
    [tiles.length, K, placeTiles]
  );

  // ----- headline: number the visual lines of each title (--l staggers the mask reveal) -----
  const lineIndex = useCallback(() => {
    secRef.current?.querySelectorAll(".fs-title").forEach((h) => {
      let top = null, l = -1;
      h.querySelectorAll(".w").forEach((w) => {
        const t = w.offsetTop;
        if (t !== top) { top = t; l++; }
        w.style.setProperty("--l", l);
      });
    });
  }, []);

  // ----- live mode: one screen, never pinned. Steps change by arrows, dots, a sideways swipe or ?step=N -----
  useEffect(() => {
    const el = secRef.current;
    if (!el || !document.documentElement.classList.contains("flick")) return; // fallback: stacked sections
    setLive(true);

    // sideways swipe on the stage = next / previous step; vertical swipes stay page scrolling
    let x0 = 0, y0 = 0, tracking = false;
    const onTouchStart = (e) => { const t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; tracking = true; };
    const onTouchEnd = (e) => {
      if (!tracking) return;
      tracking = false;
      const t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) setStep(Math.max(0, Math.min(n - 1, curRef.current + (dx < 0 ? 1 : -1))));
    };
    let rt = 0;
    const onResize = () => { clearTimeout(rt); rt = setTimeout(() => { lineIndex(); placeTiles(ring.current.pos); }, 120); };
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    addEventListener("resize", onResize);

    lineIndex();
    document.fonts?.ready.then(lineIndex);
    placeTiles(0);
    el.dispatchEvent(new CustomEvent("flick:ready", { bubbles: true, detail: { stage: el, count: n } }));

    // ?step=N&fs=K: open the K-th stage on step N and bring it into view
    const q = new URLSearchParams(location.search);
    if (q.has("step")) {
      const all = [...document.querySelectorAll(".fstage")];
      const k = Math.max(0, Math.min(all.length - 1, (+q.get("fs") || 1) - 1));
      if (all[k] === el) {
        setStep(Math.max(0, Math.min(n - 1, (+q.get("step") || 1) - 1)));
        if (k > 0) el.scrollIntoView({ behavior: "instant", block: "start" });
      }
    }

    return () => {
      clearTimeout(rt);
      cancelAnimationFrame(ring.current.raf);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchend", onTouchEnd);
      removeEventListener("resize", onResize);
    };
  }, [n, setStep, lineIndex, placeTiles]);

  // ----- autoplay: next step every `autoplay` ms, looping; restarts after every step change -----
  useEffect(() => {
    const el = secRef.current;
    if (!live || !autoplay || !el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting && !document.hidden), { threshold: 0.35 });
    const onVis = () => setInView(!document.hidden && el.getBoundingClientRect().bottom > 0 && el.getBoundingClientRect().top < innerHeight);
    io.observe(el);
    document.addEventListener("visibilitychange", onVis);
    return () => { io.disconnect(); document.removeEventListener("visibilitychange", onVis); };
  }, [live, autoplay]);
  const playing = live && autoplay > 0 && n > 1 && inView && !hold;
  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setStep((curRef.current + 1) % n), autoplay);
    return () => clearTimeout(t);
  }, [playing, cur, tap, autoplay, n, setStep]);

  // effects of a step change that live outside React's markup: tile spin, events
  useLayoutEffect(() => {
    if (!live) return;
    const target = tiles.findIndex((t) => t.for.includes(cur));
    if (target >= 0) spin(target);
    if (prev < 0) return;
    onStepChange?.(cur, prev);
    secRef.current?.dispatchEvent(new CustomEvent("flick:change", { bubbles: true, detail: { stage: secRef.current, index: cur, prev } }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cur, live]);

  const loop = autoplay > 0;
  const go = (i) => setStep(loop ? ((i % n) + n) % n : Math.max(0, Math.min(n - 1, i)));
  const dotsKey = (e) => {
    const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!d) return;
    e.preventDefault();
    const t = Math.max(0, Math.min(n - 1, curRef.current + d));
    go(t);
    e.currentTarget.children[t]?.focus();
  };

  const st = steps[cur];
  const pose = poseOf(st) || "";
  const prevPose = prev >= 0 ? poseOf(steps[prev]) || "" : "";
  const mv = MOVES[cur % MOVES.length];
  const beam = (cur % 2 ? 1 : -1) * (10 + ((cur * 23) % 34)) + cur * 9;
  // scene: an element (e.g. <ServiceScene name="seo" />, works from server pages) gets step={cur} injected;
  // a function (client parents only) is called with the step
  const sceneNode = typeof scene === "function" ? scene(cur) : isValidElement(scene) ? cloneElement(scene, { step: cur }) : scene;
  const layout = { press: "ring", count: "ring", spark: "ring", palm: "row" }[kind] || "none";

  return (
    <section
      ref={secRef}
      id={id}
      className={`fstage${hero ? " is-hero" : ""}${scene ? " has-scene" : ""}${live ? " fs-ready" : ""}${live && !pose ? " no-hand" : ""}${className ? " " + className : ""}`}
      data-kind={kind}
      data-auto={autoplay > 0 ? (playing ? "play" : "hold") : undefined}
      aria-label={label || undefined}
      style={{ "--n": n, "--i": cur, "--beam": `${beam}deg`, ...(st.accent ? { "--accent": st.accent } : {}) }}
    >
      <div className="fs-pin">
        <div className="fs-nums" aria-hidden="true">
          {steps.map((_, i) => (
            <span key={i} className={i === cur ? "on" : undefined}>
              {nn(i)}
            </span>
          ))}
        </div>
        <div className="fs-in">
          <div className="fs-text">
            {head ? <div className="fs-head">{head}</div> : null}
            <div className="fs-steps">
              {steps.map((s, i) => (
                <article
                  key={i}
                  className={`fs-step${i === cur ? " is-on" : ""}${live && i < cur ? " is-past" : ""}`}
                  data-pose={poseOf(s) || ""}
                  inert={live && i !== cur ? true : undefined}
                >
                  {s.kicker ? <p className="fs-kick fs-fade">{s.kicker}</p> : null}
                  <Title step={s} />
                  {s.line2 ? <p className="fs-line2 fs-fade">{s.line2}</p> : null}
                  {s.sub ? <p className="fs-sub fs-fade">{s.sub}</p> : null}
                  {s.info ? (
                    <div className="glass fs-info fs-fade">
                      {s.info.label ? <span className="mono">{s.info.label}</span> : null}
                      {s.info.items ? (
                        <ul>
                          {s.info.items.map((t, j) => (
                            <li key={j}>{t}</li>
                          ))}
                        </ul>
                      ) : (
                        <p>{s.info.text}</p>
                      )}
                    </div>
                  ) : null}
                  {s.link ? (
                    <a className="fs-link fs-fade" href={s.link.href} {...(s.link.ext ? { target: "_blank", rel: "noopener" } : {})}>
                      {s.link.label} {s.link.ext ? "↗" : "→"}
                    </a>
                  ) : null}
                  {/* without live mode the visual stays inline in its step (stacked fallback) */}
                  {!live && s.visual ? (
                    <div className="fs-vis">
                      <Visual v={s.visual} state={{ on: true, past: false, index: i }} />
                    </div>
                  ) : null}
                </article>
              ))}
            </div>
            {cta ? <div className="row-btns fs-cta">{cta}</div> : null}
          </div>

          <div
            className="fs-vis-box"
            aria-hidden={scene ? undefined : "true"}
            style={{ "--ax": `${K.ax}cqw`, "--ay": `${K.ay}cqw` }}
          >
            <div className="fs-glow" />
            {kind === "card" ? (
              <div className="fs-bokeh">
                <i /><i /><i /><i /><i /><i /><i />
              </div>
            ) : (
              <div className="fs-beams" />
            )}
            {scene ? (
              <div className="fs-scene" onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}>
                {sceneNode}
              </div>
            ) : null}
            <div className="fs-slots">
              {live
                ? steps.map((s, i) =>
                    s.visual ? (
                      <div key={i} className={`fs-vis${i === cur ? " is-on" : ""}${i < cur ? " is-past" : ""}`} data-step={i}>
                        <Visual v={s.visual} state={{ on: i === cur, past: i < cur, index: i }} />
                      </div>
                    ) : null
                  )
                : null}
            </div>
            <div className="fs-hands">
              {poses.map((p, i) => {
                const on = live ? p === pose : i === 0;
                const gone = live && !on && p === prevPose;
                return (
                  <div
                    key={p}
                    className={`fs-pose${on ? " on" : ""}${gone ? " gone" : ""}`}
                    data-pose={p}
                    style={on && live ? { "--hx": `${mv[0]}%`, "--hy": `${mv[1]}%`, "--hs": mv[2], "--hr": `${mv[3]}deg` } : undefined}
                  >
                    <img
                      src={`/assets/hands/fhand-${p}.webp`}
                      alt=""
                      width="1000"
                      height="1250"
                      decoding="async"
                      {...(hero && i === 0 ? { fetchPriority: "high" } : { loading: "lazy" })}
                    />
                    {p === "hero-press" && kind === "press" ? (
                      <div key={tap} className={`fs-press${live && prev >= 0 ? " tap" : ""}`} aria-hidden="true">
                        {steps.map((s, j) => (
                          <BhIcon key={j} name={s.icon || "spark"} className={`ic${j === cur ? " on" : ""}`} />
                        ))}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
            <div className="fs-orbit" data-layout={layout}>
              {kind === "count" ? <i className="fs-ring" style={{ left: "23cqw", top: "86cqw", width: "54cqw", height: "12cqw" }} /> : null}
              {kind === "spark" ? <i className="fs-ring" style={{ left: "12cqw", top: "46cqw", width: "76cqw", height: "24cqw" }} /> : null}
              {tiles.map((t, i) => (
                <span
                  key={i}
                  ref={(el) => (tileRefs.current[i] = el)}
                  className={`fs-tile${t.for.includes(cur) ? " on" : ""}`}
                >
                  <span className="fs-tile-i">{t.icon ? <BhIcon name={t.icon} /> : <b>{t.text}</b>}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
        {n > 1 ? (
          <div
            className="fs-count"
            onPointerEnter={() => setHold(true)}
            onPointerLeave={() => setHold(false)}
            onFocus={() => setHold(true)}
            onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setHold(false); }}
          >
            <p className="fs-ctr" aria-hidden="true">
              <b>{nn(cur)}</b> / {String(n).padStart(2, "0")}
            </p>
            <button className="fs-arr" type="button" aria-label="Previous" disabled={!loop && cur === 0} onClick={() => go(cur - 1)}>
              ←
            </button>
            <div className="fs-dots" role="group" aria-label={`${label}: steps`} onKeyDown={dotsKey}>
              {steps.map((s, i) => (
                <button
                  key={i}
                  className="fs-dot"
                  type="button"
                  aria-label={`Step ${i + 1}: ${s.title}`}
                  aria-current={i === cur ? "step" : undefined}
                  onClick={() => go(i)}
                >
                  {loop && i === cur ? <i key={`${tap}-${playing}`} className="fs-ap" style={{ animationDuration: `${autoplay}ms` }} /> : null}
                </button>
              ))}
            </div>
            <button className="fs-arr" type="button" aria-label="Next" disabled={!loop && cur === n - 1} onClick={() => go(cur + 1)}>
              →
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
