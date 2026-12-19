// Makes public/assets/hero/<kind>.svg: one still frame (second 4.5) of each looping service graphic, for the hero cards.
// Run after editing motion-data.js:  node scripts/hero-stills.mjs <folder with playwright-core>
import { createRequire } from "node:module";
import { readFileSync, writeFileSync } from "node:fs";
const { chromium } = createRequire(process.argv[2] + "/package.json")("playwright-core");
const src = readFileSync("src/Components/Motion/motion-data.js", "utf8");
const { MOTION } = await import("data:text/javascript," + encodeURIComponent(src));
const b = await chromium.launch({ channel: "chrome" }), p = await b.newPage();
for (const [k, s] of Object.entries(MOTION)) {
  await p.setContent(`<body>${s.replace(/UID/g, k)}</body>`);
  const out = await p.evaluate(() => {
    const svg = document.querySelector("svg"); svg.pauseAnimations(); svg.setCurrentTime(4.5);
    const set = [];
    for (const a of svg.querySelectorAll("animate,animateTransform,animateMotion")) {
      const el = a.parentNode, n = a.getAttribute("attributeName");
      if (a.localName === "animateTransform") { const l = el.transform.animVal; let m = l.numberOfItems ? l.getItem(0).matrix : null; for (let i = 1; i < l.numberOfItems; i++) m = m.multiply(l.getItem(i).matrix); if (m) set.push([el, "transform", `matrix(${["a", "b", "c", "d", "e", "f"].map((c) => +m[c].toFixed(3)).join(" ")})`]); }
      else if (a.localName === "animate") { const v = el[n]?.animVal; set.push([el, n, v?.value !== undefined ? String(+v.value.toFixed(2)) : getComputedStyle(el).getPropertyValue(n)]); }
    }
    for (const [el, n, v] of set) if (v) el.setAttribute(n, v);
    svg.querySelectorAll("animate,animateTransform,animateMotion").forEach((a) => a.remove());
    svg.setAttribute("font-family", "ui-monospace,Consolas,monospace"); svg.setAttribute("width", 280); svg.setAttribute("height", 200);
    return new XMLSerializer().serializeToString(svg);
  });
  writeFileSync(`public/assets/hero/${k}.svg`, out); console.log(k, out.length);
}
await b.close();
