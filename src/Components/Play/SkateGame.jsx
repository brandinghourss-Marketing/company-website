"use client";
// The 404 game: the founder skates, jump over the things that slow a brand down. Space, arrow up, click or tap.
import { useEffect, useRef, useState } from "react";

const BLOCKS = ["Slow site", "Bad logo", "No plan", "Dead link", "Boring ad", "No reviews"];

export default function SkateGame() {
  const ref = useRef(null);
  const [say, setSay] = useState("Press space or tap to start");
  useEffect(() => {
    const c = ref.current, x = c.getContext("2d"), img = new Image();
    let W, H, k, ground, raf = 0, last = 0, on = false, y = 0, vy = 0, dist = 0, best = 0, gap = 0, obs = [], spin = 0;
    const fit = () => { const r = c.getBoundingClientRect(); k = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height; c.width = W * k; c.height = H * k; ground = H - 46; draw(); };
    const draw = () => {
      if (!W) return;
      x.setTransform(k, 0, 0, k, 0, 0); x.clearRect(0, 0, W, H);
      const gr = x.createLinearGradient(0, 0, W, 0); gr.addColorStop(0, "#8B5CF6"); gr.addColorStop(0.5, "#ff4fa3"); gr.addColorStop(1, "#ffc21a");
      x.fillStyle = gr; x.fillRect(0, ground, W, 14);
      x.fillStyle = "rgba(255,255,255,.85)"; for (let i = -((dist * 1.0) % 46); i < W; i += 46) x.fillRect(i, ground + 5, 24, 3);
      x.font = "600 14px system-ui,sans-serif"; x.textAlign = "center"; x.textBaseline = "middle";
      for (const o of obs) { x.fillStyle = "#12336e"; x.strokeStyle = "#00D4FF"; x.lineWidth = 1.5; x.beginPath(); x.roundRect(o.x, ground - 36, o.w, 36, 9); x.fill(); x.stroke(); x.fillStyle = "#fff"; x.fillText(o.t, o.x + o.w / 2, ground - 17); }
      if (img.complete && img.width) { const h = Math.min(112, H * 0.4), w = (h * img.width) / img.height; x.save(); x.translate(W * 0.12 + w / 2, ground + 2 - y - h / 2); x.rotate(spin); x.drawImage(img, -w / 2, -h / 2, w, h); x.restore(); }
      x.fillStyle = "#EEF3FF"; x.textAlign = "right"; x.font = "600 18px system-ui,sans-serif"; x.fillText(`${Math.floor(dist / 60)} m`, W - 18, 26);
      if (best) { x.fillStyle = "#A9B6D6"; x.font = "400 14px system-ui,sans-serif"; x.fillText(`Best ${best} m`, W - 18, 48); }
    };
    const loop = (t) => {
      const dt = Math.min(0.034, (t - last) / 1000); last = t;
      const v = Math.min(560, 270 + dist / 40);
      dist += v * dt; vy -= 1750 * dt; y = Math.max(0, y + vy * dt); if (!y) { vy = 0; spin = 0; } else spin = -0.22 * Math.sin(Math.min(Math.PI, (1 - vy / 700) * 1.57));
      gap -= v * dt;
      if (gap <= 0) { const s = BLOCKS[(Math.random() * BLOCKS.length) | 0]; obs.push({ x: W + 10, w: s.length * 8 + 24, t: s }); gap = v * (1.05 + Math.random() * 0.8); }
      obs.forEach((o) => { o.x -= v * dt; }); obs = obs.filter((o) => o.x > -140);
      const px = W * 0.12 + 18, hit = obs.find((o) => o.x < px + 30 && o.x + o.w > px && y < 30);
      draw();
      if (hit) { on = false; best = Math.max(best, Math.floor(dist / 60)); setSay(`"${hit.t}" stopped you at ${Math.floor(dist / 60)} m. Tap to go again`); return draw(); }
      raf = requestAnimationFrame(loop);
    };
    const jump = () => {
      if (!on) { on = true; dist = 0; y = vy = 0; obs = []; gap = 420; last = performance.now(); setSay("Space, arrow up or tap to jump"); raf = requestAnimationFrame(loop); return; }
      if (y < 4) vy = 700;
    };
    const key = (e) => { if ((e.code === "Space" || e.code === "ArrowUp") && !/^(A|BUTTON|INPUT)$/.test(e.target.tagName)) { e.preventDefault(); if (!e.repeat) jump(); } };
    let who = "f"; try { if (localStorage.getItem("fj-g") === "m") who = "m"; } catch {}
    img.onload = draw; img.src = `/journey/art/${who}-skate-s.webp`;
    const ro = new ResizeObserver(fit); ro.observe(c);
    c.addEventListener("pointerdown", jump); addEventListener("keydown", key);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); c.removeEventListener("pointerdown", jump); removeEventListener("keydown", key); };
  }, []);
  return (<><canvas ref={ref} role="img" aria-label="Skating game: jump over the obstacles" /><p className="lead" role="status" style={{ margin: "14px auto 0" }}>{say}</p></>);
}
