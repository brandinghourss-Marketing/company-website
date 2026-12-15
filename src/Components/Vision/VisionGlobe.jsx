"use client";
/* VisionGlobe: the About page "Our Vision" scene ("every local brand has the power to go global").
 * A dotted 3D globe turns in space. A beacon marks home (Delhi NCR); on every vision step a glowing arc launches
 * from home to one more market, a comet runs along it, the landing point pulses and the globe swings so the new
 * market faces the viewer. Arcs from earlier steps stay lit, so the network grows step by step. Around it: an
 * atmosphere glow, two tilted orbit rings with satellites passing in front of and behind the globe, and drifting
 * stars. Canvas 2D, no libraries. FlickStage injects `step`. Stops drawing while off screen; with
 * prefers-reduced-motion it draws one still frame with every arc lit.
 */
import { useEffect, useRef } from "react";
import { LAND } from "./land-data";
import "./vision.css";

const HOME = { name: "Delhi NCR", lat: 28.6, lon: 77.3 };
const MARKETS = [
  { name: "Dubai", lat: 25.2, lon: 55.3 },
  { name: "London", lat: 51.5, lon: -0.1 },
  { name: "Singapore", lat: 1.35, lon: 103.8 },
  { name: "New York", lat: 40.7, lon: -74 },
  { name: "Sydney", lat: -33.9, lon: 151.2 },
  { name: "Toronto", lat: 43.7, lon: -79.4 },
  { name: "Tokyo", lat: 35.7, lon: 139.7 },
  { name: "Berlin", lat: 52.5, lon: 13.4 },
  { name: "São Paulo", lat: -23.5, lon: -46.6 },
];
const D2R = Math.PI / 180;
const TILT = -18 * D2R; // globe axis tilt towards the viewer
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// land cells -> unit vectors (computed once)
function landPoints() {
  const pts = [];
  const { w, h, step, hex } = LAND;
  for (let j = 0; j < h; j++)
    for (let i = 0; i < w; i++) {
      const k = j * w + i;
      if ((parseInt(hex[k >> 2], 16) >> (3 - (k & 3))) & 1) {
        if (80 - (j + 0.5) * step < -56) continue; // leave Antarctica out: it reads as rings at the south pole
        const lat = (80 - (j + 0.5) * step) * D2R, lon = (-180 + (i + 0.5) * step) * D2R;
        pts.push([Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)]);
      }
    }
  return pts;
}
const vec = (lat, lon) => [Math.cos(lat * D2R) * Math.sin(lon * D2R), Math.sin(lat * D2R), Math.cos(lat * D2R) * Math.cos(lon * D2R)];
// spin the globe by `rot` around Y, then tilt around X. z > 0 = facing the viewer
function xf(p, rot) {
  const c = Math.cos(rot), s = Math.sin(rot);
  const x = p[0] * c + p[2] * s, z0 = -p[0] * s + p[2] * c;
  const ct = Math.cos(TILT), st = Math.sin(TILT);
  return [x, p[1] * ct - z0 * st, p[1] * st + z0 * ct];
}
// great-circle point between unit vectors a and b at t, lifted by h
function slerp(a, b, t, lift) {
  const d = Math.acos(Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const s = Math.sin(d) || 1;
  const wa = Math.sin((1 - t) * d) / s, wb = Math.sin(t * d) / s;
  const r = 1 + lift * Math.sin(Math.PI * t);
  return [(a[0] * wa + b[0] * wb) * r, (a[1] * wa + b[1] * wb) * r, (a[2] * wa + b[2] * wb) * r];
}
// rotation that brings longitude `lon` to face the viewer, nudged so home stays in view
const faceRot = (lon) => -lon * D2R;

export default function VisionGlobe({ step = 0 }) {
  const cvs = useRef(null);
  const label = useRef(null);
  const st = useRef({ step: 0, t0: 0, rot: faceRot(HOME.lon), rotFrom: 0, rotTo: 0 });

  // step change: launch the next arc and swing the globe
  useEffect(() => {
    const s = st.current;
    s.step = step;
    s.t0 = performance.now();
    s.rotFrom = s.rot;
    const m = MARKETS[step % MARKETS.length];
    // aim between home and the new market so both are visible
    let mid = (HOME.lon + m.lon) / 2;
    if (Math.abs(HOME.lon - m.lon) > 180) mid += 180;
    let to = faceRot(mid);
    while (to - s.rotFrom > Math.PI) to -= 2 * Math.PI;
    while (to - s.rotFrom < -Math.PI) to += 2 * Math.PI;
    s.rotTo = to;
    if (label.current) {
      label.current.classList.remove("on");
      void label.current.offsetWidth;
      label.current.querySelector("b").textContent = m.name;
      label.current.querySelector("small").textContent = `${String(step + 1).padStart(2, "0")} · new market`;
      label.current.classList.add("on");
    }
  }, [step]);

  useEffect(() => {
    const c = cvs.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    const land = landPoints();
    const home = vec(HOME.lat, HOME.lon);
    const mk = MARKETS.map((m) => vec(m.lat, m.lon));
    const stars = Array.from({ length: 70 }, (_, i) => ({ x: (i * 0.6180339) % 1, y: (i * 0.4142135 + 0.13) % 1, r: 0.4 + ((i * 7) % 5) * 0.25, p: i }));
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, raf = 0, visible = true, last = performance.now();
    const s = st.current;

    const resize = () => {
      const r = c.getBoundingClientRect();
      const dpr = Math.min(2, devicePixelRatio || 1);
      W = Math.max(1, Math.round(Math.min(r.width, r.height)));
      c.width = c.height = Math.round(W * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now) => {
      const dt = Math.min(64, now - last);
      last = now;
      const age = (now - s.t0) / 1000;
      // swing towards the new market for 1.4s, then keep a slow drift
      if (age < 1.4) s.rot = s.rotFrom + (s.rotTo - s.rotFrom) * ease(age / 1.4);
      else s.rot += dt * 0.00005;
      const cx = W / 2, cy = W / 2, R = W * 0.3;
      const P = (p) => [cx + p[0] * R, cy - p[1] * R, p[2]];
      ctx.clearRect(0, 0, W, W);

      // stars
      for (const t of stars) {
        const tw = 0.35 + 0.35 * Math.sin(now / 900 + t.p);
        ctx.fillStyle = `rgba(190,215,255,${tw * 0.6})`;
        ctx.beginPath();
        ctx.arc(t.x * W, ((t.y + now / 90000) % 1) * W, t.r, 0, 7);
        ctx.fill();
      }
      // atmosphere
      let g = ctx.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 1.55);
      g.addColorStop(0, "rgba(0,212,255,.38)");
      g.addColorStop(0.35, "rgba(79,124,255,.16)");
      g.addColorStop(1, "rgba(79,124,255,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.55, 0, 7);
      ctx.fill();

      // orbit rings: draw the back half first, the front half after the globe
      const rings = [
        { rx: 1.42, ry: 0.36, rot: -0.32, sp: 0.00022, sat: 3, col: "0,212,255" },
        { rx: 1.25, ry: 0.5, rot: 0.55, sp: -0.00016, sat: 2, col: "139,92,246" },
      ];
      const ringPass = (front) => {
        for (const o of rings) {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(o.rot);
          ctx.strokeStyle = `rgba(${o.col},${front ? 0.55 : 0.18})`;
          ctx.lineWidth = front ? 1.2 : 1;
          ctx.beginPath();
          ctx.ellipse(0, 0, R * o.rx, R * o.ry, 0, front ? 0 : Math.PI, front ? Math.PI : 2 * Math.PI);
          ctx.stroke();
          for (let k = 0; k < o.sat; k++) {
            const a = now * o.sp + (k * 2 * Math.PI) / o.sat;
            const isFront = Math.sin(a) > 0;
            if (isFront !== front) continue;
            const x = Math.cos(a) * R * o.rx, y = Math.sin(a) * R * o.ry;
            const gg = ctx.createRadialGradient(x, y, 0, x, y, 9);
            gg.addColorStop(0, `rgba(${o.col},.95)`);
            gg.addColorStop(1, `rgba(${o.col},0)`);
            ctx.fillStyle = gg;
            ctx.beginPath();
            ctx.arc(x, y, 9, 0, 7);
            ctx.fill();
            ctx.fillStyle = "#fff";
            ctx.beginPath();
            ctx.arc(x, y, 1.8, 0, 7);
            ctx.fill();
          }
          ctx.restore();
        }
      };
      ringPass(false);

      // globe body
      g = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R);
      g.addColorStop(0, "rgba(40,80,170,.55)");
      g.addColorStop(0.7, "rgba(6,22,60,.85)");
      g.addColorStop(1, "rgba(2,10,32,.95)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, 7);
      ctx.fill();
      // graticule
      ctx.lineWidth = 0.6;
      for (let lat = -30; lat <= 60; lat += 30) {
        ctx.strokeStyle = "rgba(120,170,255,.12)";
        ctx.beginPath();
        let first = true;
        for (let lon = -180; lon <= 180; lon += 6) {
          const q = xf(vec(lat, lon), s.rot);
          if (q[2] < 0) { first = true; continue; }
          const [x, y] = P(q);
          first ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
          first = false;
        }
        ctx.stroke();
      }
      for (let lon = -180; lon < 180; lon += 30) {
        ctx.strokeStyle = "rgba(120,170,255,.1)";
        ctx.beginPath();
        let first = true;
        for (let lat = -84; lat <= 84; lat += 6) {
          const q = xf(vec(lat, lon), s.rot);
          if (q[2] < 0) { first = true; continue; }
          const [x, y] = P(q);
          first ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
          first = false;
        }
        ctx.stroke();
      }
      // land dots, brighter towards the viewer; a light sweep runs across them
      const sweep = Math.sin(now / 1600);
      for (const p of land) {
        const q = xf(p, s.rot);
        if (q[2] <= 0.02) continue;
        const [x, y] = P(q);
        const glint = Math.max(0, 1 - Math.abs(q[0] - sweep) * 3) * 0.5;
        const a = 0.25 + q[2] * 0.6 + glint;
        ctx.fillStyle = glint > 0.15 ? `rgba(160,240,255,${Math.min(1, a)})` : `rgba(110,170,255,${a})`;
        const r = 0.7 + q[2] * 0.9;
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
      }
      // rim light
      g = ctx.createRadialGradient(cx, cy, R * 0.82, cx, cy, R * 1.02);
      g.addColorStop(0, "rgba(0,212,255,0)");
      g.addColorStop(1, "rgba(0,212,255,.55)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.02, 0, 7);
      ctx.fill();

      // arcs: every market up to the current step; the newest one draws in with a comet
      const n = still ? MARKETS.length : Math.min(MARKETS.length, s.step + 1);
      const hq = xf(home, s.rot);
      for (let k = 0; k < n; k++) {
        const newest = !still && k === s.step % MARKETS.length;
        const prog = newest ? Math.min(1, Math.max(0, (age - 0.35) / 1.1)) : 1;
        if (prog <= 0) continue;
        const b = mk[k];
        const d = Math.acos(Math.min(1, home[0] * b[0] + home[1] * b[1] + home[2] * b[2]));
        const lift = 0.12 + d * 0.16;
        const N = 48, end = Math.max(1, Math.round(N * prog));
        let prevPt = null;
        for (let i = 0; i <= end; i++) {
          const q = xf(slerp(home, b, i / N, lift), s.rot);
          const pt = P(q);
          // hidden when behind the globe disc
          const hidden = q[2] < 0 && Math.hypot(q[0], q[1]) < 1;
          if (prevPt && !hidden && !prevPt.hidden) {
            const a = newest ? 0.95 : 0.5;
            ctx.strokeStyle = newest ? `rgba(0,212,255,${a})` : `rgba(120,160,255,${a})`;
            ctx.lineWidth = newest ? 2 : 1.2;
            ctx.beginPath();
            ctx.moveTo(prevPt[0], prevPt[1]);
            ctx.lineTo(pt[0], pt[1]);
            ctx.stroke();
          }
          prevPt = Object.assign(pt, { hidden });
        }
        // comet head
        if (newest && prog < 1 && prevPt && !prevPt.hidden) {
          const gg = ctx.createRadialGradient(prevPt[0], prevPt[1], 0, prevPt[0], prevPt[1], 14);
          gg.addColorStop(0, "rgba(255,255,255,1)");
          gg.addColorStop(0.3, "rgba(0,212,255,.8)");
          gg.addColorStop(1, "rgba(0,212,255,0)");
          ctx.fillStyle = gg;
          ctx.beginPath();
          ctx.arc(prevPt[0], prevPt[1], 14, 0, 7);
          ctx.fill();
        }
        // market point (+ landing shockwave for the newest)
        const mq = xf(b, s.rot);
        if (mq[2] > 0 && prog >= 1) {
          const [x, y] = P(mq);
          ctx.fillStyle = newest ? "#fff" : "rgba(170,200,255,.9)";
          ctx.beginPath();
          ctx.arc(x, y, newest ? 3 : 2.2, 0, 7);
          ctx.fill();
          if (newest) {
            const la = age - 1.45;
            for (let w = 0; w < 2; w++) {
              const t = (la - w * 0.35) % 1.6;
              if (t < 0) continue;
              ctx.strokeStyle = `rgba(0,212,255,${Math.max(0, 0.9 - t * 0.7)})`;
              ctx.lineWidth = 1.5;
              ctx.beginPath();
              ctx.ellipse(x, y, 4 + t * 26, (4 + t * 26) * Math.max(0.35, mq[2]), 0, 0, 7);
              ctx.stroke();
            }
          }
        }
      }
      // home beacon: a light pillar + pulse
      if (hq[2] > 0) {
        const [x, y] = P(hq);
        const pulse = (now / 1400) % 1;
        const beam = ctx.createLinearGradient(x, y, x, y - R * 0.55);
        beam.addColorStop(0, "rgba(0,212,255,.75)");
        beam.addColorStop(1, "rgba(0,212,255,0)");
        ctx.fillStyle = beam;
        ctx.fillRect(x - 1.5, y - R * 0.55, 3, R * 0.55);
        ctx.strokeStyle = `rgba(0,212,255,${1 - pulse})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(x, y, 3 + pulse * 16, (3 + pulse * 16) * Math.max(0.35, hq[2]), 0, 0, 7);
        ctx.stroke();
        ctx.fillStyle = "#fff";
        ctx.shadowColor = "#00D4FF";
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.arc(x, y, 3.6, 0, 7);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      ringPass(true);
    };

    const loop = (now) => {
      raf = 0;
      if (!visible) return;
      draw(now);
      raf = requestAnimationFrame(loop);
    };
    resize();
    const ro = new ResizeObserver(() => { resize(); if (still) draw(performance.now()); });
    ro.observe(c);
    if (still) {
      draw(performance.now());
      return () => ro.disconnect();
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
    });
    io.observe(c);
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, []);

  return (
    <div className="vg">
      <canvas ref={cvs} className="vg-c" aria-hidden="true" />
      <div className="vg-home" aria-hidden="true">
        <i />
        <span>
          <small>Home base</small>
          <b>{HOME.name}</b>
        </span>
      </div>
      <div ref={label} className="vg-label" aria-hidden="true">
        <small />
        <b />
      </div>
    </div>
  );
}
