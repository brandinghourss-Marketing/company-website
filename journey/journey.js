// Founder journey: scroll-driven 3D storyboard. Draft concept for Branding Hours.
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ss = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const SNAP = /snap/.test(location.search); // test mode: no easing, for screenshots
const damp = (a, b, r, dt) => SNAP ? b : lerp(a, b, 1 - Math.exp(-r * dt));
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };

/* ---------------- UI state ---------------- */
const NAMES = ["Start", "The idea", "Sweat and tears", "Opening the doors", "The silence", "First real customers", "Every channel on", "Polish and quality", "It pays back"];
const TIMES = ["Day one", "Courage more than money", "3 to 12 months", "1 to 3 months", "Often 3 to 6 months", "6 to 12 months from launch", "Ads 2 to 3 months · social and SEO 6 to 12 months", "An investment, not a liability", "2 to 5 years"];
const B = [0, 5, 15, 25, 35, 50, 70, 85, 100];
const SIDE = i => (i % 2 ? -1 : 1); // scene side of the road; card goes on the other side
let gender = store.get("fj-g") || null;
let brand = store.get("fj-b") || "";
const brandName = () => (brand.trim() || "Your Brand");

const rail = $("#rail");
const stages = $$(".stage");
stages.forEach((s, j) => { s.dataset.card = SIDE(j + 1) < 0 ? "r" : "l"; });
rail.insertAdjacentHTML("beforeend", NAMES.slice(1).map((n, j) => `<button data-j="${j + 1}" aria-label="Stage ${j + 1}: ${n}"><span>${n}</span><em>${B[j + 1]}</em></button>`).join(""));
const railBtns = $$("#rail button");

/* ---------------- 3D setup ---------------- */
const cv = $("#gl");
let R;
try { R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: "high-performance" }); }
catch (e) { document.body.classList.add("no3d"); $("#load").remove(); }

const mobile = matchMedia("(max-width: 760px), (pointer: coarse)").matches;
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x0b0a16, 0.02);
const cam = new THREE.PerspectiveCamera(45, 1, 0.1, 900);
let composer, bloom;
if (R) {
  R.setPixelRatio(Math.min(devicePixelRatio, mobile ? 2 : 2));
  R.toneMapping = THREE.NoToneMapping;
  R.toneMappingExposure = 1.1;
  R.shadowMap.enabled = !mobile;
  R.shadowMap.type = THREE.PCFSoftShadowMap;
  composer = new EffectComposer(R, new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: mobile ? 2 : 4 }));
  composer.addPass(new RenderPass(scene, cam));
  bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.4, 0.5, 0.94);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
}

/* lights */
const hemi = new THREE.HemisphereLight(0x8a90c0, 0x1a1410, 0.7);
scene.add(hemi);
const key = new THREE.DirectionalLight(0xffe2c4, 1.8);
key.castShadow = true;
key.shadow.mapSize.set(1024, 1024);
Object.assign(key.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 40 });
key.shadow.bias = -0.0008;
key.shadow.camera.updateProjectionMatrix();
scene.add(key, key.target);
const rim = new THREE.DirectionalLight(0xe8a874, 1.4);
scene.add(rim, rim.target);

/* path: the road every founder walks */
const D = 34;
const P = k => new THREE.Vector3(3.2 * Math.sin(k * 1.1), 0, -k * D);
const T = k => P(k + 0.001).sub(P(k - 0.001)).normalize();
const RIGHT = k => { const t = T(k); return new THREE.Vector3(-t.z, 0, t.x); };
const UP = new THREE.Vector3(0, 1, 0);

/* materials */
const grad = new THREE.DataTexture(new Uint8Array([125, 125, 125, 255, 200, 200, 200, 255, 255, 255, 255, 255]), 3, 1);
grad.minFilter = grad.magFilter = THREE.NearestFilter; grad.needsUpdate = true;
const mc = new Map();
const toon = c => { const k = "t" + c; if (!mc.has(k)) mc.set(k, new THREE.MeshToonMaterial({ color: c, gradientMap: grad })); return mc.get(k); };
const std = (c, r = 0.7, m = 0, e = null, ei = 1) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m, emissive: e || 0x000000, emissiveIntensity: ei });
const basic = (c, o = {}) => new THREE.MeshBasicMaterial({ color: c, ...o });
const outline = new THREE.ShaderMaterial({
  uniforms: { t: { value: 0.011 } },
  vertexShader: "uniform float t;void main(){vec3 p=position+normal*t;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",
  fragmentShader: "void main(){gl_FragColor=vec4(.02,.02,.035,1.);}",
  side: THREE.BackSide,
});

const mesh = (geo, mat, x = 0, y = 0, z = 0, parent) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; if (parent) parent.add(m); return m; };
const box = (w, h, d, mat, x, y, z, p) => mesh(new THREE.BoxGeometry(w, h, d), mat, x, y, z, p);
const cyl = (rt, rb, h, mat, x, y, z, p, s = 20) => mesh(new THREE.CylinderGeometry(rt, rb, h, s), mat, x, y, z, p);
const sph = (r, mat, x, y, z, p) => mesh(new THREE.SphereGeometry(r, 20, 14), mat, x, y, z, p);

/* canvas textures, labels */
function ctex(w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const x = c.getContext("2d");
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  t.redraw = (fn = draw) => { x.clearRect(0, 0, w, h); fn(x, w, h); t.needsUpdate = true; };
  t.redraw(draw);
  return t;
}
function rr(x, X, Y, W, H, r) { x.beginPath(); x.roundRect(X, Y, W, H, r); }
const SERIF = '"Fraunces", Georgia, serif', SANS = '"Hanken Grotesk", system-ui, sans-serif';
function label(text, { size = 0.42, font = `italic 700 72px ${SERIF}`, color = "#f2ede5", bg = null, border = null, glow = 0.86, pad = 34 } = {}) {
  const px = +font.match(/(\d+)px/)[1];
  const m = document.createElement("canvas").getContext("2d"); m.font = font;
  const w = Math.ceil(m.measureText(text).width + pad * 2), h = Math.ceil(px * 1.55);
  const t = ctex(w, h, x => {
    if (bg) { x.fillStyle = bg; rr(x, 2, 2, w - 4, h - 4, h / 2.2); x.fill(); if (border) { x.strokeStyle = border; x.lineWidth = 3; x.stroke(); } }
    x.font = font; x.fillStyle = color; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(text, w / 2, h / 2 + px * 0.04);
  });
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, fog: false, color: new THREE.Color(glow, glow, glow) }));
  s.scale.set(size * w / h, size, 1);
  return s;
}
const chip = (t, size = 0.34, bg = "#fff7e6") => label(t, { size, font: `700 54px ${SANS}`, bg, border: "#14121a", color: "#14121a", glow: 0.92 });
const SC = ["#ff4fa3", "#6b4cff", "#2340d8", "#f0412a", "#8a8c94", "#ff7a1a", "#ff4fa3", "#19b98a", "#ffc21a"];
const PAL = ["#ffc21a", "#2340d8", "#f0412a", "#ff4fa3", "#2fd4a0", "#6b4cff", "#ff7a1a", "#fff7e6", "#3fa9ff"];
const glowTex = ctex(128, 128, (x, w) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.25, "rgba(255,255,255,.45)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, 0, w, w); });
const glow = (c, s) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: c, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); sp.scale.set(s, s, 1); return sp; };
const brandDraws = [];
const onBrand = fn => { brandDraws.push(fn); return fn; };

/* ---------------- characters ---------------- */
// Original streetwear "designer toy" founders: big heads, chunky sneakers, each with a skateboard.
const INK = "#14121a";
const LOOK = {
  m: { g: "m", h: 1, skin: "#8a5434", hair: "#17110e", hairStyle: "curly", beard: true, headband: "#e8322a", glasses: "round",
    jacket: "#e3262a", stripes: "#ffffff", top: "#ffffff", pants: "#f2b01e", pantStripe: "#ffffff", wide: true, shoe: "#ffffff", sole: "#e3262a",
    deck: "#2340d8", deck2: "#ffc21a" },
  f: { g: "f", h: 0.95, skin: "#e6ac86", hair: "#141016", hairStyle: "bob", cap: "#6b4cff", glasses: "shades", earrings: "#ff4fa3",
    jacket: "#ff5a1f", puffer: true, lace: "#ff5a1f", top: "#7a4dff", phones: "#6b4cff", bag: "#5b4cff", pants: "#aab3a6", wide: true, shoe: "#f4f1ff", sole: "#5b4cff",
    deck: "#ff4fa3", deck2: "#2fd4a0" },
};
const outline2 = outline.clone(); outline2.uniforms = { t: { value: 0.02 } };
function board(c1, c2) {
  const g = new THREE.Group(), wheels = [];
  const dg = new THREE.CapsuleGeometry(0.115, 0.58, 6, 14);
  const deck = mesh(dg, toon(c1), 0, 0.09, 0, g); deck.rotation.x = Math.PI / 2; deck.scale.set(1, 1, 0.14); deck.add(new THREE.Mesh(dg, outline));
  box(0.06, 0.006, 0.5, toon(c2), 0, 0.108, 0, g);
  for (const z of [-0.25, 0.25]) {
    box(0.17, 0.03, 0.045, toon("#9aa0ac"), 0, 0.058, z, g);
    for (const x of [-0.095, 0.095]) { const w = cyl(0.037, 0.037, 0.042, toon(c2), x, 0.037, z, g, 14); w.rotation.z = Math.PI / 2; w.add(new THREE.Mesh(w.geometry, outline)); wheels.push(w); }
  }
  return { g, wheels };
}
function person(o) {
  const f = o.g === "f";
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const M = (geo, mat, x, y, z, par, ol = true) => { const m = mesh(geo, mat, x, y, z, par); if (ol) m.add(new THREE.Mesh(geo, outline)); return m; };
  const sk = toon(o.skin), jk = toon(o.jacket), pt = toon(o.pants), sh = toon(o.shoe), so = toon(o.sole || INK), hr = toon(o.hair), tp = toon(o.top || "#ffffff");
  const ink = basic(0x14121a), white = basic(0xffffff), gold = std(0xd8a24a, 0.3, 0.9, 0x3a2408);
  const hipsY = 0.9, puff = o.puffer ? 1.38 : 1;
  const hips = new THREE.Group(); hips.position.y = hipsY; body.add(hips);
  M(new THREE.CapsuleGeometry(0.15, 0.06, 6, 14), pt, 0, 0, 0, hips).scale.set(f ? 1.16 : 1.12, 1, 0.8);
  const legs = [-1, 1].map(s => {
    const hip = new THREE.Group(); hip.position.set(s * (f ? 0.085 : 0.095), -0.04, 0); hips.add(hip);
    M(new THREE.CapsuleGeometry(o.wide ? 0.1 : 0.075, 0.28, 6, 12), pt, 0, -0.18, 0, hip);
    const knee = new THREE.Group(); knee.position.y = -0.37; hip.add(knee);
    if (o.wide) M(new THREE.CylinderGeometry(0.088, 0.13, 0.38, 16), pt, 0, -0.17, 0, knee);
    else M(new THREE.CapsuleGeometry(0.064, 0.3, 6, 12), pt, 0, -0.18, 0, knee);
    if (o.pantStripe) { box(0.014, 0.34, 0.04, toon(o.pantStripe), s * 0.1, -0.18, 0, hip); const st = box(0.014, 0.38, 0.04, toon(o.pantStripe), s * 0.11, -0.17, 0, knee); st.rotation.z = s * 0.11; }
    const shoe = M(new THREE.CapsuleGeometry(0.074, 0.17, 6, 12), sh, 0, -0.41, 0.05, knee); shoe.rotation.x = Math.PI / 2; shoe.scale.set(1.15, 1, 0.82);
    M(new THREE.BoxGeometry(0.17, 0.055, 0.34), so, 0, -0.465, 0.05, knee);
    box(0.1, 0.012, 0.06, toon(o.lace || o.sole || INK), 0, -0.36, 0.11, knee).rotation.x = -0.4;
    if (o.lace) for (const z of [0.07, 0.12]) box(0.08, 0.012, 0.014, toon(o.lace), 0, -0.345 - (z - 0.07) * 0.6, z, knee);
    box(0.13, 0.07, 0.07, so, 0, -0.41, -0.06, knee);
    return { hip, knee };
  });
  const spine = new THREE.Group(); spine.position.y = hipsY + 0.04; body.add(spine);
  const prof = (o.puffer ? [[0, 0], [0.17, 0], [0.19, 0.1], [0.215, 0.3], [0.235, 0.44], [0.22, 0.52], [0.12, 0.58], [0, 0.6]]
    : f ? [[0, 0], [0.13, 0], [0.13, 0.1], [0.15, 0.25], [0.18, 0.38], [0.198, 0.46], [0.17, 0.53], [0.08, 0.58], [0, 0.59]]
    : [[0, 0], [0.165, 0], [0.17, 0.08], [0.2, 0.22], [0.24, 0.4], [0.255, 0.48], [0.215, 0.545], [0.1, 0.6], [0, 0.61]]).map(([a, b]) => new THREE.Vector2(a, b));
  const zs = o.puffer ? 0.78 : 0.66;
  M(new THREE.LatheGeometry(prof, 24), jk, 0, 0, 0, spine).scale.z = zs;
  const front = (o.puffer ? 0.235 : f ? 0.198 : 0.255) * zs;
  if (o.puffer) {
    const dk = toon(new THREE.Color(o.jacket).multiplyScalar(0.82).getStyle());
    [[0.14, 0.205], [0.29, 0.222], [0.42, 0.235]].forEach(([y, r]) => { const t = mesh(new THREE.TorusGeometry(r, 0.016, 6, 28), dk, 0, y, 0, spine); t.rotation.x = Math.PI / 2; t.scale.y = zs; });
    const col = M(new THREE.TorusGeometry(0.1, 0.05, 10, 24), jk, 0, 0.55, 0, spine); col.rotation.x = Math.PI / 2;
    box(0.12, 0.42, 0.03, tp, 0, 0.3, front - 0.01, spine);
    // the oversized jacket runs down past the hips
    const hem = M(new THREE.CylinderGeometry(0.205, 0.235, 0.26, 24, 1, true), jk, 0, -0.1, 0, spine); hem.scale.z = zs; hem.material = hem.material.clone(); hem.material.side = THREE.DoubleSide;
    const hr2 = mesh(new THREE.TorusGeometry(0.235, 0.02, 6, 28), dk, 0, -0.225, 0, spine); hr2.rotation.x = Math.PI / 2; hr2.scale.y = zs;
    // a cream patch on the sleeve-side of the jacket, like a sticker
    sph(0.06, toon("#efe6d2"), 0.17, 0.34, 0.12, spine).scale.set(1, 1.3, 0.5);
  } else {
    box(0.016, 0.5, 0.012, toon(o.stripes || "#ffffff"), 0, 0.29, front * 0.98, spine);
    const col = M(new THREE.TorusGeometry(0.08, 0.026, 8, 22), jk, 0, 0.575, 0, spine); col.rotation.x = Math.PI / 2;
    box(0.08, 0.05, 0.012, tp, 0, 0.53, front * 0.82, spine);
  }
  if (o.phones) {
    const ph = mesh(new THREE.TorusGeometry(0.105, 0.02, 8, 24, Math.PI * 1.2), toon(o.phones), 0, 0.6, 0.02, spine); ph.rotation.x = Math.PI / 2 - 0.3; ph.rotation.z = -0.95;
    for (const s of [-1, 1]) { const c = M(new THREE.CylinderGeometry(0.045, 0.045, 0.035, 18), toon(o.phones), s * 0.09, 0.6, 0.075, spine); c.rotation.x = Math.PI / 2 - 0.5; }
  }
  if (o.bag) {
    const st = mesh(new THREE.TorusGeometry(0.29, 0.012, 6, 30), toon(o.bag), 0, 0.28, 0.0, spine); st.rotation.set(0, 0, 0.75); st.scale.z = 0.95;
    const b = M(new THREE.BoxGeometry(0.21, 0.16, 0.09), toon(o.bag), 0.2, 0.02, 0.13, spine); b.rotation.z = -0.15;
    for (const y of [0.025, -0.01]) box(0.12, 0.014, 0.005, white, 0, y, 0.047, b);
  }
  M(new THREE.CylinderGeometry(0.045, 0.05, 0.13, 12), sk, 0, 0.62, 0, spine);
  // head: big, toy proportions
  const head = new THREE.Group(); head.position.y = 0.655; head.scale.setScalar(1.42); spine.add(head);
  M(new THREE.SphereGeometry(0.11, 26, 20), sk, 0, 0.1, 0, head).scale.set(0.92, 1.05, 0.98);
  for (const s of [-1, 1]) {
    mesh(new THREE.SphereGeometry(0.022, 10, 8), sk, s * 0.1, 0.09, -0.005, head);
    mesh(new THREE.SphereGeometry(0.017, 12, 10), white, s * 0.038, 0.105, 0.093, head).scale.z = 0.45;
    mesh(new THREE.SphereGeometry(0.011, 10, 8), ink, s * 0.038, 0.104, 0.1, head).scale.z = 0.45;
    const br = box(0.04, f ? 0.007 : 0.011, 0.01, toon(o.hair), s * 0.04, 0.138, 0.098, head); br.rotation.z = s * (f ? 0.15 : 0.05);
  }
  const nose = mesh(new THREE.SphereGeometry(0.016, 10, 8), toon(new THREE.Color(o.skin).multiplyScalar(0.9).getStyle()), 0, 0.078, 0.108, head); nose.scale.set(1, 0.8, 0.8);
  if (f) { const lip = mesh(new THREE.CapsuleGeometry(0.009, 0.028, 4, 8), toon("#d6365a"), 0, 0.045, 0.1, head); lip.rotation.z = Math.PI / 2; }
  else mesh(new THREE.CapsuleGeometry(0.006, 0.03, 4, 8), toon("#7a4232"), 0, 0.043, 0.112, head).rotation.z = Math.PI / 2;
  if (o.beard) {
    const beard = M(new THREE.SphereGeometry(0.114, 22, 12, -0.3, 3.74, Math.PI * 0.56, Math.PI * 0.4), hr, 0, 0.1, 0.004, head); beard.scale.set(0.95, 1.1, 1.02);
    box(0.06, 0.014, 0.014, hr, 0, 0.06, 0.11, head);
  }
  if (o.hairStyle === "curly") {
    for (let i = 0; i < 26; i++) { const a = i * 2.39996, yy = 1 - (i / 25) * 0.95, r = Math.sqrt(1 - yy * yy); const x = Math.cos(a) * r * 0.11, z = Math.sin(a) * r * 0.11 - 0.012, y = 0.12 + yy * 0.105; if (z > 0.06 && y < 0.19) continue; M(new THREE.SphereGeometry(0.036, 10, 8), hr, x, y, z, head); }
  } else if (o.hairStyle === "bob") {
    M(new THREE.SphereGeometry(0.128, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.7), hr, 0, 0.095, -0.03, head).scale.set(1.08, 1.04, 1.0);
    const fr = M(new THREE.CapsuleGeometry(0.03, 0.13, 6, 10), hr, 0, 0.16, 0.088, head); fr.rotation.z = Math.PI / 2; fr.scale.z = 0.7;
  } else if (o.hairStyle === "long") {
    M(new THREE.SphereGeometry(0.124, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), hr, 0, 0.11, -0.012, head).rotation.x = -0.4;
  } else {
    M(new THREE.SphereGeometry(0.118, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.42), hr, 0, 0.112, -0.012, head).rotation.x = -0.32;
  }
  if (o.headband) { const hb = M(new THREE.TorusGeometry(0.112, 0.017, 8, 30), toon(o.headband), 0, 0.165, -0.01, head); hb.rotation.x = Math.PI / 2 + 0.25; }
  if (o.cap) {
    { const c = M(new THREE.SphereGeometry(0.126, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.4), toon(o.cap), 0, 0.15, -0.012, head); c.rotation.x = -0.28; c.scale.set(1.02, 1.0, 1.05); }
    const brim = M(new THREE.CylinderGeometry(0.1, 0.1, 0.012, 24, 1, false, -Math.PI / 2, Math.PI), toon(o.cap), 0, 0.2, 0.085, head); brim.scale.set(0.95, 1, 0.85); brim.rotation.x = 0.28; brim.rotation.y = Math.PI;
    sph(0.014, toon(o.cap), 0, 0.272, -0.04, head);
  }
  if (o.glasses === "round") {
    for (const s of [-1, 1]) mesh(new THREE.TorusGeometry(0.027, 0.0045, 6, 20), toon("#c8902a"), s * 0.04, 0.105, 0.104, head);
    box(0.025, 0.004, 0.004, toon("#c8902a"), 0, 0.11, 0.106, head);
  } else if (o.glasses === "shades") {
    for (const s of [-1, 1]) { const l = M(new THREE.CapsuleGeometry(0.02, 0.03, 4, 10), toon("#ff3b2f"), s * 0.04, 0.106, 0.105, head); l.rotation.z = Math.PI / 2 + s * 0.12; l.scale.z = 0.4; }
    box(0.03, 0.008, 0.008, toon("#ff3b2f"), 0, 0.114, 0.11, head);
  }
  if (o.earrings) for (const s of [-1, 1]) { const e = mesh(new THREE.TorusGeometry(0.022, 0.006, 6, 16), toon(o.earrings), s * 0.106, 0.03, 0.0, head); e.rotation.y = Math.PI / 2; }
  let hairBack = null;
  if (o.hairStyle === "long") { hairBack = new THREE.Group(); hairBack.position.set(0, 0.16, -0.04); head.add(hairBack); M(new THREE.SphereGeometry(0.13, 20, 14), hr, 0, -0.18, -0.03, hairBack).scale.set(1.04, 1.8, 0.6); }
  // arms
  const arms = [-1, 1].map(s => {
    const shd = new THREE.Group(); shd.position.set(s * (o.puffer ? 0.215 : f ? 0.185 : 0.235), 0.49, 0); spine.add(shd);
    M(new THREE.SphereGeometry(0.06 * puff, 14, 10), jk, 0, -0.01, 0, shd);
    M(new THREE.CapsuleGeometry(0.058 * puff, 0.22, 6, 12), jk, 0, -0.15, 0, shd);
    const el = new THREE.Group(); el.position.y = -0.29; shd.add(el);
    M(new THREE.CapsuleGeometry(0.052 * puff, 0.18, 6, 12), jk, 0, -0.11, 0, el);
    if (o.stripes) { box(0.012, 0.3, 0.035, toon(o.stripes), s * 0.06, -0.15, 0, shd); box(0.012, 0.22, 0.035, toon(o.stripes), s * 0.053, -0.11, 0, el); }
    if (o.puffer) cyl(0.07, 0.07, 0.04, toon(new THREE.Color(o.jacket).multiplyScalar(0.82).getStyle()), 0, -0.21, 0, el, 14);
    M(new THREE.SphereGeometry(0.046, 14, 10), sk, 0, -0.27, 0.005, el).scale.set(0.85, 1.1, 0.7);
    return { sh: shd, el };
  });
  const carry = box(0.42, 0.3, 0.32, toon("#c08a55"), 0, 1.13, 0.36, body);
  carry.add(new THREE.Mesh(carry.geometry, outline2));
  box(0.43, 0.04, 0.33, toon("#efe0b8"), 0, 0.14, 0, carry);
  carry.visible = false;
  let brd = null;
  if (o.deck) { brd = board(o.deck, o.deck2); root.add(brd.g); }
  root.scale.setScalar(o.h);
  root.traverse(m => { m.userData.p = 1; if (m.isMesh && m.material !== outline && m.material !== outline2) m.castShadow = true; });
  return { root, body, hips, spine, head, arms, legs, hairBack, carry, board: brd, ph: 0, w: 0, f };
}
const REST = { shLx: 0, shLz: 0.12, elL: -0.18, shRx: 0, shRz: 0.12, elR: -0.18, spX: 0, hdX: 0, hdY: 0, lift: 0 };
const PARK = new THREE.Vector3(0.6, 0, 0.3), RIDE = new THREE.Vector3(0, 0, 0);
function applyRig(r, pose, t) {
  const w = r.w, q = 1 - w, s = Math.sin(r.ph), br = Math.sin(t * 1.7) * 0.014;
  const p = { ...REST, ...pose };
  const [L, Rr] = r.arms;
  if (!r.board) {
    r.legs[0].hip.rotation.x = -s * 0.55 * w; r.legs[1].hip.rotation.x = s * 0.55 * w;
    r.legs[0].knee.rotation.x = Math.max(0, Math.sin(r.ph + 1.7)) * 0.95 * w;
    r.legs[1].knee.rotation.x = Math.max(0, Math.sin(r.ph + 1.7 + Math.PI)) * 0.95 * w;
    L.sh.rotation.x = s * 0.5 * w + p.shLx * q; L.sh.rotation.z = -(0.08 * w + p.shLz * q);
    Rr.sh.rotation.x = -s * 0.5 * w + p.shRx * q; Rr.sh.rotation.z = 0.08 * w + p.shRz * q;
    L.el.rotation.x = -0.35 * w + p.elL * q; Rr.el.rotation.x = -0.35 * w + p.elR * q;
    r.body.position.y = Math.abs(Math.cos(r.ph)) * 0.045 * w + p.lift * q;
    r.spine.rotation.x = 0.06 * w + (p.spX + br) * q; r.spine.rotation.y = s * 0.12 * w;
    r.hips.rotation.y = -s * 0.1 * w;
    r.head.rotation.x = p.hdX * q - 0.03 * w + br * 0.5; r.head.rotation.y = p.hdY * q;
  } else {
    // skating: side-on stance on the board, knees soft, arms out, carving gently
    const carve = Math.sin(r.ph * 0.33 + t * 0.4), bob = Math.sin(t * 5) * 0.008;
    r.legs[0].hip.rotation.set(-0.3 * w, 0, -0.24 * w); r.legs[1].hip.rotation.set(-0.3 * w, 0, 0.24 * w);
    r.legs[0].knee.rotation.x = 0.58 * w; r.legs[1].knee.rotation.x = 0.58 * w;
    L.sh.rotation.x = p.shLx * q + 0.15 * w; L.sh.rotation.z = -(p.shLz * q + (0.85 + carve * 0.2) * w);
    Rr.sh.rotation.x = p.shRx * q - 0.1 * w; Rr.sh.rotation.z = p.shRz * q + (0.6 - carve * 0.2) * w;
    L.el.rotation.x = p.elL * q - 0.45 * w; Rr.el.rotation.x = p.elR * q - 0.5 * w;
    r.body.position.y = p.lift * q + (0.055 + bob) * w;
    r.body.rotation.y = -1.35 * w; r.body.rotation.z = carve * 0.08 * w;
    r.spine.rotation.x = (p.spX + br) * q + 0.14 * w; r.spine.rotation.y = 0; r.hips.rotation.y = 0;
    r.head.rotation.x = p.hdX * q - 0.08 * w + br * 0.5; r.head.rotation.y = p.hdY * q + 1.25 * w;
    r.board.g.position.lerpVectors(PARK, RIDE, ss(0, 0.6, w));
    r.board.g.rotation.set(0, lerp(0.6, carve * 0.12, ss(0, 0.6, w)), carve * 0.08 * w);
    r.board.wheels.forEach(x => x.rotation.x = r.ph * 4);
  }
  if (r.hairBack) r.hairBack.rotation.x = Math.sin(r.ph * 2) * 0.07 * w + Math.sin(t * 1.3) * 0.025 + 0.05;
}
const POSES = [
  t => ({ shLz: 0.1, shRz: 0.1 }),
  t => ({ shRx: -1.15, shRz: 0.3, elR: -2.15, shLx: -0.45, shLz: 0.1, elL: -1.3, hdX: -0.3 + Math.sin(t) * 0.03, hdY: 0.12 }),
  t => ({ shLx: -0.85, shRx: -0.85, shLz: 0.05, shRz: 0.05, elL: -0.95, elR: -0.95, spX: 0.12 + Math.sin(t * 2.6) * 0.03, hdX: 0.06 }),
  t => ({ shLx: -0.35, shRx: -0.35, shLz: 1.15, shRz: 1.15, elL: -0.3, elR: -0.3, hdX: -0.14, lift: Math.max(0, Math.sin(t * 3)) * 0.035 }),
  t => ({ spX: 0.3, hdX: 0.5, shLz: 0.02, shRz: 0.02, shLx: 0.14, shRx: 0.14, elL: -0.05, elR: -0.05 }),
  t => ({ shRx: -2.75, shRz: 0.22, elR: -0.45, shLz: 0.14, elL: -0.3, hdX: -0.2, lift: Math.max(0, Math.sin(t * 4.2)) * 0.06 }),
  t => ({ shRx: -1.45, shRz: 0.45 + Math.sin(t * 0.7) * 0.28, elR: -0.12, hdY: 0.35 + Math.sin(t * 0.7) * 0.28, shLz: 0.12 }),
  t => ({ shLx: -0.65, shRx: -0.65, shLz: -0.2, shRz: -0.2, elL: -1.85, elR: -1.95, hdY: Math.sin(t * 0.8) * 0.18, hdX: 0.04 }),
  t => ({ shLz: 2.45 + Math.sin(t * 2) * 0.05, shRz: 2.45 + Math.sin(t * 2 + 1) * 0.05, elL: -0.25, elR: -0.25, hdX: -0.32, spX: -0.08 }),
];
const WAVE = t => ({ shRz: 2.5 + Math.sin(t * 9) * 0.28, elR: -0.5, shLz: 0.1, hdX: -0.05, hdY: 0.1 });
const FACE_CAM = [1, 0.35, 0.55, 0.6, 0.4, 0.6, 0.15, 0.45, 0];

const heroes = { m: person(LOOK.m), f: person(LOOK.f) };
for (const g in heroes) scene.add(heroes[g].root);
heroes.m.lat = -0.8; heroes.f.lat = 0.8; heroes.m.sc = heroes.f.sc = 1;
// concept-art founders (Figma AI images, cut out) shown as camera-facing cards; the code rig above still drives position and timing
const ART = { f: { stand: 256, think: 250, tired: 247, win: 370, skate: 450 }, m: { stand: 241, think: 296, tired: 251, win: 340, skate: 499 } };
const ART_H = { stand: 1.85, think: 1.85, tired: 1.8, win: 2.15, skate: 1.95 };
const STAGE_ART = ["stand", "think", "stand", "stand", "tired", "win", "stand", "think", "win"];
const ART_DIM = [0.95, 0.8, 0.93, 0.95, 0.8, 0.95, 0.9, 0.95, 0.95];
const blobTex = (() => { const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d"); const gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, "rgba(20,10,40,0.5)"); gr.addColorStop(1, "rgba(20,10,40,0)"); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
// supporting cast as concept-art cards too
const wpTmp = new THREE.Vector3();
function figArt(widths) {
  const tex = {}, texL = new THREE.TextureLoader();
  for (const k in widths) { const tx = texL.load(`art/${k}.webp`); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4; tex[k] = tx; }
  const first = Object.keys(widths)[0];
  const mat = new THREE.MeshBasicMaterial({ map: tex[first], transparent: true, alphaTest: 0.1 });
  const card = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0), mat);
  const blob = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.55), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false }));
  blob.rotation.x = -Math.PI / 2; blob.position.y = 0.02;
  const grp = new THREE.Group(); grp.add(blob, card); scene.add(grp);
  return { grp, show(obj, key, ht, scale = 1, dim = 0.95) {
    mat.map = tex[key]; obj.getWorldPosition(wpTmp); grp.position.copy(wpTmp); grp.scale.setScalar(scale);
    card.scale.set(ht * widths[key] / 720, ht, 1);
    card.rotation.y = Math.atan2(camPos.x - wpTmp.x, camPos.z - wpTmp.z); mat.color.setScalar(dim);
    grp.visible = scale > 0.01; obj.visible = false; } };
}
{ const texL = new THREE.TextureLoader();
  for (const g of ["m", "f"]) {
    const tex = {};
    for (const k in ART[g]) { const tx = texL.load(`art/${g}-${k}.webp`); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4; tex[k] = tx; }
    const mat = new THREE.MeshBasicMaterial({ map: tex.stand, transparent: true, alphaTest: 0.1 });
    const card = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0), mat);
    const blob = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.6), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false }));
    blob.rotation.x = -Math.PI / 2; blob.position.y = 0.02;
    const grp = new THREE.Group(); grp.add(blob, card); scene.add(grp);
    heroes[g].art = { grp, card, mat, tex, key: "", pop: 0 };
  } }

/* ---------------- world ---------------- */
// sky
const skyU = { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, bot: { value: new THREE.Color() }, sunC: { value: new THREE.Color(0xffc58a) }, sunD: { value: new THREE.Vector3(0, 0.1, -1) }, sunI: { value: 0 } };
const sky = new THREE.Mesh(new THREE.SphereGeometry(700, 32, 20), new THREE.ShaderMaterial({
  uniforms: skyU, side: THREE.BackSide, depthWrite: false, fog: false,
  vertexShader: "varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
  fragmentShader: "uniform vec3 top,hor,bot,sunC,sunD;uniform float sunI;varying vec3 v;void main(){float h=v.y;vec3 c=h>0.?mix(hor,top,pow(clamp(h,0.,1.),.5)):mix(hor,bot,clamp(-h*4.,0.,1.));float s=max(dot(v,normalize(sunD)),0.);c+=sunC*(pow(s,900.)*4.+pow(s,10.)*.45+pow(s,2.)*.12)*sunI;gl_FragColor=vec4(c,1.);}",
}));
sky.renderOrder = -1;
scene.add(sky);
const starG = new THREE.BufferGeometry(), sp = [];
for (let i = 0; i < 1400; i++) { const a = Math.random() * Math.PI * 2, y = Math.random() ** 0.7; const r = Math.sqrt(1 - y * y); sp.push(Math.cos(a) * r * 650, y * 650 + 10, Math.sin(a) * r * 650); }
starG.setAttribute("position", new THREE.Float32BufferAttribute(sp, 3));
const stars = new THREE.Points(starG, new THREE.PointsMaterial({ color: 0xffffff, size: 1.6, sizeAttenuation: false, transparent: true, fog: false, depthWrite: false }));
sky.add(stars);

// ground and road: a bright comic-book street
const groundMat = new THREE.MeshToonMaterial({ color: 0x2a2070, gradientMap: grad });
const ground = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), groundMat);
ground.rotation.x = -Math.PI / 2; ground.position.set(0, -0.02, -150); ground.receiveShadow = true; scene.add(ground);
function ribbon(off, w, mat, y = 0) {
  const pos = [], idx = [], N = 420;
  for (let i = 0; i <= N; i++) {
    const k = -0.8 + (9.2 * i) / N, p = P(k), r = RIGHT(k);
    const a = p.clone().addScaledVector(r, off - w / 2), b = p.clone().addScaledVector(r, off + w / 2);
    pos.push(a.x, y, a.z, b.x, y, b.z);
    if (i < N) { const j = i * 2; idx.push(j, j + 1, j + 2, j + 1, j + 3, j + 2); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const m = new THREE.Mesh(g, mat); m.receiveShadow = true; scene.add(m); return m;
}
ribbon(0, 3.6, new THREE.MeshToonMaterial({ color: 0xffd23f, gradientMap: grad }));
for (const s of [-1, 1]) { ribbon(s * 1.86, 0.16, basic(0x14121a), 0.008); ribbon(s * 2.1, 0.32, new THREE.MeshToonMaterial({ color: 0xff4fa3, gradientMap: grad }), 0.004); ribbon(s * 2.32, 0.12, basic(0x14121a), 0.008); }
// centre dashes: they turn pink behind you as you ride
const STEPS = 300;
const stepMesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.13, 0.55), basic(0xffffff), STEPS);
const stepK = [];
{ const o = new THREE.Object3D(); for (let i = 0; i < STEPS; i++) { const k = (i / STEPS) * 8.6 - 0.1; stepK.push(k); const p = P(k), t = T(k); o.position.set(p.x, 0.012, p.z); o.rotation.set(-Math.PI / 2, 0, Math.atan2(-t.x, -t.z)); o.updateMatrix(); stepMesh.setMatrixAt(i, o.matrix); stepMesh.setColorAt(i, new THREE.Color(0xfff7e6)); } }
scene.add(stepMesh);
let stepLit = -1;
const stepOn = new THREE.Color(0xff2f8f), stepOff = new THREE.Color(0xfff7e6);

// the skyline grows as the road goes on: flat colour blocks with ink outlines
const winTex = ctex(256, 512, (x, w, h) => { x.fillStyle = "#ffffff"; x.fillRect(0, 0, w, h); for (let r = 0; r < 10; r++) for (let c = 0; c < 4; c++) { x.fillStyle = Math.random() < 0.3 ? "rgba(255,240,170,.95)" : "rgba(255,255,255,.55)"; rr(x, 22 + c * 58, 26 + r * 49, 38, 26, 9); x.fill(); } });
winTex.anisotropy = 8;
const cityMat = new THREE.MeshToonMaterial({ color: 0xffffff, map: winTex, gradientMap: grad });
const outlineInst = new THREE.ShaderMaterial({
  uniforms: { t: { value: 0.018 } }, side: THREE.BackSide,
  vertexShader: "uniform float t;\nvoid main(){vec4 p=vec4(position+normal*t,1.);\n#ifdef USE_INSTANCING\np=instanceMatrix*p;\n#endif\ngl_Position=projectionMatrix*modelViewMatrix*p;}",
  fragmentShader: "void main(){gl_FragColor=vec4(.08,.07,.1,1.);}",
});
const CITY = mobile ? 150 : 260;
const cityGeo = new THREE.BoxGeometry(1, 1, 1);
const city = new THREE.InstancedMesh(cityGeo, cityMat, CITY), cityOl = new THREE.InstancedMesh(cityGeo, outlineInst, CITY);
{ const o = new THREE.Object3D(); for (let i = 0; i < CITY; i++) { const k = Math.random() * 9.5 - 0.5, s = Math.random() < 0.5 ? -1 : 1, d = 30 + Math.random() * 70; const grow = 2.5 + (k / 8) ** 2 * 42 * (0.4 + Math.random() * 0.8); const p = P(k).addScaledVector(RIGHT(k), s * d); const wd = 3 + Math.random() * 6; o.position.set(p.x, grow / 2, p.z); o.scale.set(wd, grow, wd); o.rotation.y = Math.random(); o.updateMatrix(); city.setMatrixAt(i, o.matrix); cityOl.setMatrixAt(i, o.matrix); city.setColorAt(i, new THREE.Color(PAL[i % PAL.length])); } }
scene.add(city, cityOl);
cityOl.frustumCulled = city.frustumCulled = false;

// comic clouds
const cloudTex = ctex(256, 140, (x, w, h) => { x.lineWidth = 7; x.strokeStyle = "#14121a"; x.fillStyle = "#fff7e6"; const c = [[70, 90, 44], [120, 62, 52], [178, 82, 44], [210, 100, 30], [40, 104, 26]]; for (const [a, b, r] of c) { x.beginPath(); x.arc(a, b, r, 0, 7); x.stroke(); } for (const [a, b, r] of c) { x.beginPath(); x.arc(a, b, r - 3, 0, 7); x.fill(); } x.fillRect(30, 104, 200, 26); x.beginPath(); x.moveTo(26, 130); x.lineTo(232, 130); x.stroke(); });
const clouds = [];
for (let i = 0; i < 16; i++) { const k = i * 0.62 - 0.6, s = i % 2 ? 1 : -1; const c = new THREE.Sprite(new THREE.SpriteMaterial({ map: cloudTex, transparent: true, fog: false, depthWrite: false })); const sz = 14 + (i % 3) * 6; c.scale.set(sz, sz * 0.55, 1); c.position.copy(P(k).addScaledVector(RIGHT(k), s * (60 + (i % 4) * 25))).setY(28 + (i % 5) * 9); c.userData.x = c.position.x; scene.add(c); clouds.push(c); }

// milestone gates, each in its stage colour
const gateG = [];
for (let i = 1; i <= 8; i++) {
  const k = i - 0.42, p = P(k), g = new THREE.Group(); g.position.copy(p); g.lookAt(P(k + 0.1)); scene.add(g); gateG[i] = g;
  const m = new THREE.MeshToonMaterial({ color: SC[i], gradientMap: grad });
  const add = (w, h, d, x, y) => { const b = box(w, h, d, m, x, y, 0, g); b.add(new THREE.Mesh(b.geometry, outline2)); };
  for (const s of [-1, 1]) add(0.28, 3.8, 0.28, s * 2.5, 1.9);
  add(5.3, 0.36, 0.36, 0, 3.8);
  const n = chip(`${B[i - 1]} → ${B[i]}`, 0.62, "#ffc21a"); n.position.set(0, 4.45, 0); g.add(n);
}
// start line: a checkerboard strip
{ const g = new THREE.Group(); g.position.copy(P(0.22)); g.lookAt(P(0.5)); scene.add(g);
  const ct = ctex(256, 32, (x, w, h) => { for (let i = 0; i < 16; i++) for (let j = 0; j < 2; j++) { x.fillStyle = (i + j) % 2 ? "#14121a" : "#fff7e6"; x.fillRect(i * 16, j * 16, 16, 16); } });
  const st = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 0.45), basic(0xffffff, { map: ct })); st.rotation.x = -Math.PI / 2; st.position.y = 0.014; g.add(st);
  const t = chip("Day one · 0", 0.55, "#ffc21a"); t.position.set(0, 3.2, -0.4); g.add(t); }
// speed lines while riding
const speed = [];
const speedMat = basic(0xfff7e6, { transparent: true, opacity: 0, depthWrite: false, fog: false });
for (let i = 0; i < 26; i++) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.025, 1.6 + Math.random() * 1.6), speedMat); l.userData = { lat: (Math.random() < 0.5 ? -1 : 1) * (0.9 + Math.random() * 2.4), h: 0.2 + Math.random() * 2.6, z: Math.random() * 14 - 7 }; scene.add(l); speed.push(l); }

/* ---------------- stage scenes ---------------- */
const FR = { // camera framing per stage: back, side, up, fov, look height
  default: { back: 6.2, side: 2.6, up: 2.3, fov: 46, ly: 1.4 },
  6: { back: 8.6, side: 2.2, up: 2.6, fov: 50, ly: 2 },
  8: { back: 6.4, side: 1.4, up: 1.0, fov: 62, ly: 1.0 },
};
const fr = i => ({ ...FR.default, ...(FR[i] || {}) });
const S = [], camF = [], lookF = [], fovF = [];
for (let i = 0; i <= 8; i++) {
  const p = P(i), t = T(i), r = RIGHT(i), side = SIDE(i), f = fr(i);
  S[i] = p.clone().addScaledVector(r, side * 4.6).addScaledVector(t, 2.2);
  camF[i] = p.clone().addScaledVector(t, -f.back).addScaledVector(r, -side * f.side).addScaledVector(UP, f.up);
  lookF[i] = p.clone().lerp(S[i], 0.4).addScaledVector(UP, f.ly);
  fovF[i] = f.fov;
}
// station 0: face the two founders
camF[0] = P(0).addScaledVector(T(0), 7.2).addScaledVector(UP, 1.6).addScaledVector(RIGHT(0), 0.5);
lookF[0] = P(0).addScaledVector(UP, 1.05);
fovF[0] = 42;
// station 8: low hero shot, looking up at the tower at the end of the road
const towerPos = P(8).addScaledVector(T(8), 42);
camF[8] = P(8).addScaledVector(T(8), -7.2).addScaledVector(UP, 1.3).addScaledVector(RIGHT(8), 1.2);
lookF[8] = P(8).addScaledVector(T(8), 10).addScaledVector(UP, 6.2);

const dotTex = (() => { const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d"); const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, "#fff"); g.addColorStop(0.55, "rgba(255,255,255,.9)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const scenes = [];
function stageGroup(i) { const g = new THREE.Group(); g.position.copy(S[i]); g.lookAt(camF[i].x, 0, camF[i].z); scene.add(g); return g; }
function points(n, color, size, opts = {}) {
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array(n * 3), 3));
  if (opts.colors) g.setAttribute("color", new THREE.Float32BufferAttribute(new Float32Array(n * 3), 3));
  const m = new THREE.PointsMaterial({ color, size, map: dotTex, alphaTest: 0.02, transparent: true, depthWrite: false, blending: opts.normal ? THREE.NormalBlending : THREE.AdditiveBlending, vertexColors: !!opts.colors, fog: false });
  const p = new THREE.Points(g, m); p.frustumCulled = false; return p;
}
const heroPos = new THREE.Vector3();

// 1. The idea
scenes[1] = (() => {
  const g = stageGroup(1), wood = std(0x2340d8, 0.6), metal = std(0x9aa0ac, 0.35, 0.7);
  box(2.4, 0.08, 1.1, wood, 0, 0.78, 0, g);
  for (const x of [-1.1, 1.1]) for (const z of [-0.45, 0.45]) box(0.06, 0.78, 0.06, wood, x, 0.39, z, g);
  box(0.72, 0.03, 0.48, metal, -0.1, 0.835, 0.08, g);
  const lid = new THREE.Group(); lid.position.set(-0.1, 0.85, -0.16); lid.rotation.x = -0.28; g.add(lid);
  box(0.72, 0.46, 0.02, metal, 0, 0.23, 0, lid);
  const scr = ctex(512, 320, (x, w, h) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#1e2a5a"); gr.addColorStop(1, "#0c1030"); x.fillStyle = gr; x.fillRect(0, 0, w, h); x.fillStyle = "#f2ede5"; x.font = `italic 700 54px ${SERIF}`; x.fillText("the idea.", 36, 110); x.font = `500 26px ${SANS}`; x.fillStyle = "#e8a874"; ["who is it for?", "why would they care?", "what do I call it?"].forEach((t, i) => x.fillText("— " + t, 40, 170 + i * 40)); });
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.41), basic(0xffffff, { map: scr })); screen.position.set(0, 0.23, 0.012); lid.add(screen);
  // notebook, mug, lamp, chair
  box(0.36, 0.02, 0.26, std(0xefe6d6, 0.9), 0.62, 0.83, 0.12, g).rotation.y = 0.3;
  cyl(0.06, 0.05, 0.12, std(0xe8a874, 0.4), 0.95, 0.88, -0.2, g);
  cyl(0.12, 0.14, 0.03, metal, -0.9, 0.835, -0.25, g);
  const arm = cyl(0.015, 0.015, 0.7, metal, -0.9, 1.15, -0.25, g); arm.rotation.z = 0.25;
  const shade = mesh(new THREE.ConeGeometry(0.16, 0.2, 20, 1, true), std(0xff4fa3, 0.5, 0, null, 1), -0.75, 1.45, -0.2, g); shade.material.side = THREE.DoubleSide; shade.rotation.z = -0.5;
  const lampL = new THREE.PointLight(0xffb36b, 6, 6, 1.6); lampL.position.set(-0.7, 1.35, -0.1); g.add(lampL);
  const lg = glow(0xffb36b, 0.6); lg.position.copy(lampL.position); g.add(lg);
  { const ch = std(0xffc21a, 0.6); box(0.5, 0.06, 0.5, ch, 0.2, 0.48, 0.9, g); box(0.5, 0.6, 0.06, ch, 0.2, 0.8, 1.15, g); }
  // the bulb
  const bulb = new THREE.Group(); bulb.position.set(0, 3.0, 0); g.add(bulb);
  const glass = new THREE.Mesh(new THREE.SphereGeometry(0.42, 32, 24), new THREE.MeshStandardMaterial({ color: 0xfff3d8, emissive: 0xffc36b, emissiveIntensity: 0.2, transparent: true, opacity: 0.55, roughness: 0.1 }));
  bulb.add(glass); glass.scale.y = 1.12;
  const neck = cyl(0.17, 0.2, 0.3, std(0xb8bcc8, 0.3, 0.9), 0, -0.58, 0, bulb); neck.castShadow = false;
  const fil = new THREE.Mesh(new THREE.TorusKnotGeometry(0.12, 0.012, 80, 6, 2, 5), basic(0xffd28a)); bulb.add(fil);
  const bg = glow(0xffb45a, 3.2); bulb.add(bg);
  const bl = new THREE.PointLight(0xffc06b, 0, 12, 1.4); bulb.add(bl);
  const spark = points(180, 0xffc782, 0.05); g.add(spark);
  const notes = ["Who is it for?", "Why would they care?", "A name for ten years"].map(t => { const s = chip(t, 0.28); g.add(s); return s; });
  return { g, update(t, a, sp) {
    const on = ss(0.15, 0.6, a) * (0.85 + Math.sin(t * 13) * 0.05 + Math.sin(t * 3.1) * 0.05);
    glass.material.emissiveIntensity = 0.15 + on * 2.2; fil.material.color.setRGB(1 + on * 3, 0.8 + on * 2, 0.5 + on); bg.material.opacity = on; bl.intensity = on * 10;
    bulb.position.y = 3.0 + Math.sin(t * 1.3) * 0.08; bulb.rotation.y = t * 0.3;
    const pa = spark.geometry.attributes.position;
    for (let i = 0; i < 180; i++) { const r = 0.7 + (i % 7) * 0.12, an = t * (0.6 + (i % 5) * 0.15) + i * 2.4; pa.setXYZ(i, Math.cos(an) * r, bulb.position.y + Math.sin(an * 1.7 + i) * 0.5, Math.sin(an) * r); }
    pa.needsUpdate = true; spark.material.opacity = on;
    notes.forEach((n, i) => { const an = t * 0.35 + i * 2.09; n.position.set(Math.cos(an) * 1.7, 3.0 + Math.sin(an * 2) * 0.25, Math.sin(an) * 1.2); n.material.opacity = ss(0.4, 0.9, a); });
  } };
})();

// 2. Sweat and tears
scenes[2] = (() => {
  const g = stageGroup(2), card = std(0xa77c52, 0.9), tape = std(0xd9c8a6, 0.6);
  [[-1.4, 0, 0, 0.8], [-0.6, 0, 0.1, 0.7], [-1.0, 0.8, 0, 0.65], [-1.5, 0.8, 0.05, 0.6], [-1.2, 1.45, 0, 0.55], [0.3, 0, -0.4, 0.75], [0.25, 0.75, -0.4, 0.6]].forEach(([x, y, z, s], i) => { const b = box(s, s * 0.8, s * 0.8, card, x, y + s * 0.4, z, g); b.rotation.y = (i % 3) * 0.12; box(s * 1.01, 0.03, s * 0.2, tape, 0, s * 0.4, 0, b); });
  // wall calendar
  const board = new THREE.Group(); board.position.set(1.8, 2.0, -0.6); g.add(board);
  box(1.3, 1.6, 0.05, std(0xefe6d6, 0.8), 0, 0, 0, board);
  let month = -1;
  const calT = ctex(256, 300, () => {});
  const cal = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.4), basic(0xdddddd, { map: calT })); cal.position.z = 0.03; board.add(cal);
  const drawCal = m => calT.redraw((x, w, h) => { x.fillStyle = "#f4efe6"; x.fillRect(0, 0, w, h); x.fillStyle = "#a63f26"; x.fillRect(0, 0, w, 70); x.fillStyle = "#fff"; x.font = `700 34px ${SANS}`; x.textAlign = "center"; x.fillText("MONTH", w / 2, 48); x.fillStyle = "#15131a"; x.font = `italic 800 150px ${SERIF}`; x.fillText(String(m), w / 2, 220); x.font = `500 22px ${SANS}`; x.fillStyle = "#6b625a"; x.fillText("of 3 to 12", w / 2, 270); });
  const fly = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.4), basic(0xffffff, { map: calT, transparent: true, side: THREE.DoubleSide })); g.add(fly); fly.visible = false;
  let flyT = 9;
  // clock spinning too fast
  const clk = new THREE.Group(); clk.position.set(0.6, 2.9, -0.7); g.add(clk);
  mesh(new THREE.CircleGeometry(0.35, 32), std(0xf2ede5, 0.5), 0, 0, 0, clk); mesh(new THREE.TorusGeometry(0.35, 0.03, 8, 32), std(0xc97c48, 0.3, 0.8), 0, 0, 0, clk);
  const hh = box(0.03, 0.2, 0.01, basic(0x15131a), 0, 0.08, 0.02, new THREE.Group()); const hp = hh.parent; clk.add(hp);
  const mh = box(0.02, 0.3, 0.01, basic(0xa63f26), 0, 0.13, 0.025, new THREE.Group()); const mp = mh.parent; clk.add(mp);
  // savings jar
  const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.6, 24, 1, true), new THREE.MeshStandardMaterial({ color: 0xbfd8ff, transparent: true, opacity: 0.28, roughness: 0.05, side: THREE.DoubleSide })); jar.position.set(1.0, 0.3, 0.6); g.add(jar);
  const coins = []; const cm = std(0xd8a24a, 0.3, 1, 0x3a2408, 0.5);
  for (let i = 0; i < 14; i++) { const c = cyl(0.16, 0.16, 0.035, cm, 1.0 + Math.sin(i) * 0.03, 0.03 + i * 0.038, 0.6, g, 18); coins.push(c); }
  const jl = chip("Savings", 0.24); jl.position.set(1.0, 0.9, 0.6); g.add(jl);
  const bulbL = new THREE.PointLight(0xffe0b0, 3, 7, 1.5); bulbL.position.set(-0.4, 3.4, 0); g.add(bulbL);
  sph(0.07, basic(0xfff1d0), -0.4, 3.35, 0, g); const bgl = glow(0xffd9a0, 1.2); bgl.position.set(-0.4, 3.35, 0); g.add(bgl);
  // the hats you wear, orbiting you
  const roles = ["Founder", "Salesperson", "Delivery", "Accountant"].map(t => { const s = chip(t, 0.27); scene.add(s); return s; });
  // rain at night
  const RN = mobile ? 160 : 320, rg = new THREE.BufferGeometry(), rp = new Float32Array(RN * 6);
  for (let i = 0; i < RN; i++) { const x = (Math.random() - 0.5) * 16, y = Math.random() * 9, z = (Math.random() - 0.5) * 12; rp.set([x, y, z, x + 0.02, y - 0.35, z], i * 6); }
  rg.setAttribute("position", new THREE.BufferAttribute(rp, 3));
  const rain = new THREE.LineSegments(rg, new THREE.LineBasicMaterial({ color: 0x9fb4ff, transparent: true, opacity: 0, fog: false })); rain.frustumCulled = false; g.add(rain);
  return { g, extra: roles, update(t, a, sp, dt) {
    const m = 1 + Math.floor(clamp(sp * 1.15 - 0.05) * 11);
    if (m !== month) { if (month > 0) { fly.visible = true; flyT = 0; fly.position.copy(board.position); fly.quaternion.copy(board.quaternion); fly.position.z += 0.05; } month = m; drawCal(m); }
    if (fly.visible) { flyT += dt; fly.position.y -= dt * 1.6; fly.position.z += dt * 0.8; fly.rotation.x += dt * 2; fly.rotation.z += dt; if (flyT > 1.4) fly.visible = false; }
    hp.rotation.z = -t * 0.9; mp.rotation.z = -t * 9;
    const left = Math.round(14 * (1 - clamp(sp * 0.9)));
    coins.forEach((c, i) => c.visible = i < Math.max(2, left));
    roles.forEach((r, i) => { const an = t * 0.8 + i * Math.PI / 2; r.position.set(heroPos.x + Math.cos(an) * 1.15, heroPos.y + 2.15 + Math.sin(an * 2) * 0.08, heroPos.z + Math.sin(an) * 1.15); r.material.opacity = ss(0.4, 0.85, a); r.visible = a > 0.05; });
    if (!RM) { for (let i = 0; i < RN; i++) { let y = rp[i * 6 + 1] - dt * 9; if (y < 0) y += 9; rp[i * 6 + 1] = y; rp[i * 6 + 4] = y - 0.35; } rg.attributes.position.needsUpdate = true; }
    rain.material.opacity = ss(0.3, 0.9, a) * 0.35;
  } };
})();

// 3. Opening the doors
scenes[3] = (() => {
  const g = stageGroup(3);
  box(5, 3.4, 2, std(0xffc21a, 0.85), 0, 1.7, -1.05, g);
  box(5.2, 0.25, 2.2, std(0x2340d8, 0.6), 0, 3.5, -1.0, g);
  const warm = basic(new THREE.Color(0xffc37a).multiplyScalar(1.15));
  box(1.9, 1.6, 0.04, warm, -1.3, 1.45, 0.0, g);
  box(2.0, 0.08, 0.1, std(0x2b1d16, 0.6), -1.3, 0.62, 0.05, g);
  // interior glow behind the doors
  const inside = box(1.24, 2.15, 0.02, basic(new THREE.Color(0xffd29a)), 1.15, 1.08, -0.04, g);
  const doors = [-1, 1].map(s => { const piv = new THREE.Group(); piv.position.set(1.15 + s * 0.62, 0, 0.02); g.add(piv); const d = box(0.6, 2.15, 0.06, std(0x2b1d16, 0.55), -s * 0.3, 1.08, 0, piv); box(0.4, 1.2, 0.02, std(0x8fb2c8, 0.1, 0.4), 0, 0.25, 0.035, d); return { piv, s }; });
  const stripe = ctex(256, 64, (x, w, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? "#fff7e6" : "#f0412a"; x.fillRect(i * 32, 0, 32, h); } });
  stripe.wrapS = THREE.RepeatWrapping; stripe.repeat.set(3, 1);
  const awn = mesh(new THREE.PlaneGeometry(5.2, 1.1), std(0xffffff, 0.8, 0, null), 0, 2.85, 0.45, g); awn.material.map = stripe; awn.material.side = THREE.DoubleSide; awn.rotation.x = -1.0;
  const signT = onBrand(ctex(1024, 180, (x, w, h) => { x.fillStyle = "#0e0f18"; x.fillRect(0, 0, w, h); x.strokeStyle = "#e8a874"; x.lineWidth = 6; x.strokeRect(8, 8, w - 16, h - 16); x.fillStyle = "#f2ede5"; x.font = `italic 800 110px ${SERIF}`; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(brandName(), w / 2, h / 2 + 6, w - 60); }));
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 0.63), basic(0xffffff, { map: signT })); sign.position.set(0, 3.2, 0.02); g.add(sign);
  const bulbs = []; for (let i = 0; i < 9; i++) { const b = glow(0xffc37a, 0.35); b.position.set(-1.9 + i * 0.475, 3.62, 0.1); g.add(b); bulbs.push(b); }
  for (const x of [-2.25, 2.25]) { cyl(0.22, 0.17, 0.4, std(0xff4fa3, 0.6), x, 0.2, 0.4, g); sph(0.32, std(0x22b57f, 0.8), x, 0.65, 0.4, g); }
  const ot = ctex(256, 96, (x, w, h) => { x.fillStyle = "#a63f26"; rr(x, 0, 0, w, h, 16); x.fill(); x.fillStyle = "#fff"; x.font = `italic 800 58px ${SERIF}`; x.textAlign = "center"; x.fillText("Open", w / 2, 66); });
  const openS = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.22), basic(0xffffff, { map: ot, side: THREE.DoubleSide })); openS.position.set(-1.3, 1.9, 0.05); g.add(openS);
  // phone: the first link
  const phone = new THREE.Group(); phone.position.set(-2.9, 2.4, 0.8); phone.rotation.y = 0.35; g.add(phone);
  box(0.95, 1.85, 0.07, std(0x0c0c12, 0.3, 0.6), 0, 0, 0, phone);
  const phT = onBrand(ctex(300, 580, (x, w, h) => { x.fillStyle = "#f4efe6"; x.fillRect(0, 0, w, h); x.fillStyle = "#15131a"; x.fillRect(0, 0, w, 60); x.fillStyle = "#e8a874"; x.font = `600 20px ${SANS}`; x.fillText("Link shared", 18, 38); const msg = (y, t, me) => { x.font = `500 21px ${SANS}`; const tw = Math.min(x.measureText(t).width + 30, w - 40); x.fillStyle = me ? "#c97c48" : "#fff"; rr(x, me ? w - tw - 14 : 14, y, tw, 46, 14); x.fill(); x.fillStyle = me ? "#fff" : "#15131a"; x.fillText(t, (me ? w - tw - 14 : 14) + 15, y + 30, tw - 26); }; msg(84, `${brandName()} is live!`, true); msg(146, "Mum: ordered the first one", false); msg(208, "So proud of you beta", false); msg(270, "College gang posted a story", false); msg(332, "Who else will come?", true); }));
  const phs = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 1.68), basic(0xffffff, { map: phT })); phs.position.z = 0.04; phone.add(phs);
  // confetti
  const CN = mobile ? 160 : 300, conf = points(CN, 0xffffff, 0.09, { colors: true, normal: true }), cv = new Float32Array(CN * 3);
  const pal = [new THREE.Color(0xe8a874), new THREE.Color(0xf2ede5), new THREE.Color(0x229bff), new THREE.Color(0xa63f26)];
  for (let i = 0; i < CN; i++) { const c = pal[i % 4]; conf.geometry.attributes.color.setXYZ(i, c.r, c.g, c.b); }
  g.add(conf); conf.visible = false;
  let fired = false, ct = 0;
  const fire = () => { if (RM) return; const pa = conf.geometry.attributes.position; for (let i = 0; i < CN; i++) { pa.setXYZ(i, 1.15, 2.4, 0.3); cv.set([(Math.random() - 0.5) * 6, 3 + Math.random() * 5, Math.random() * 4], i * 3); } conf.visible = true; ct = 0; };
  return { g, update(t, a, sp, dt) {
    const o = ss(0.35, 0.8, a);
    doors.forEach(d => d.piv.rotation.y = d.s * -o * 1.5);
    inside.material.color.setScalar(0.35 + o * 0.5);
    bulbs.forEach((b, i) => b.material.opacity = 0.4 + 0.6 * Math.max(0, Math.sin(t * 4 - i * 0.6)) * o);
    openS.rotation.y = Math.PI * (1 - o);
    phone.position.y = 2.4 + Math.sin(t * 1.2) * 0.1;
    if (a > 0.82 && !fired) { fired = true; fire(); } if (a < 0.3) fired = false;
    if (conf.visible) { ct += dt; const pa = conf.geometry.attributes.position; for (let i = 0; i < CN; i++) { cv[i * 3 + 1] -= 9 * dt; cv[i * 3] *= 0.99; pa.setXYZ(i, pa.getX(i) + cv[i * 3] * dt, Math.max(0.02, pa.getY(i) + cv[i * 3 + 1] * dt), pa.getZ(i) + cv[i * 3 + 2] * dt); } pa.needsUpdate = true; conf.material.opacity = 1 - ss(2.2, 3.5, ct); if (ct > 3.5) conf.visible = false; }
  } };
})();

// 4. The silence
scenes[4] = (() => {
  const g = stageGroup(4), dim = std(0x3a3c44, 0.9);
  box(4.2, 3, 1.8, std(0x5b5a5c, 0.9), 0.4, 1.5, -1.3, g);
  box(1.6, 1.3, 0.04, std(0x2a2b30, 0.3, 0, 0x6a5a40, 0.25), -0.6, 1.4, -0.38, g);
  box(1.1, 2.0, 0.04, std(0x2b2422, 0.7), 1.3, 1.0, -0.38, g);
  // bench
  for (const y of [0.45, 0.52]) box(1.6, 0.04, 0.16, std(0x4a3a30, 0.8), -1.6, y, 0.9 + (y - 0.45) * 2, g);
  box(1.6, 0.3, 0.04, std(0x4a3a30, 0.8), -1.6, 0.75, 1.05, g);
  for (const x of [-2.3, -0.9]) box(0.06, 0.45, 0.3, dim, x, 0.22, 0.95, g);
  // streetlight that flickers
  cyl(0.06, 0.08, 4.2, std(0x22242c, 0.5, 0.6), 2.6, 2.1, 0.9, g);
  box(0.7, 0.08, 0.08, std(0x22242c, 0.5, 0.6), 2.3, 4.2, 0.9, g);
  const lamp = new THREE.SpotLight(0xcfd8ff, 0, 10, 0.6, 0.6, 1.2); lamp.position.set(2.0, 4.1, 0.9); lamp.target.position.set(1.4, 0, 1.4); g.add(lamp, lamp.target);
  const lg = glow(0xcfd8ff, 1.2); lg.position.set(2.0, 4.08, 0.9); g.add(lg);
  // the phone with nothing on it
  const ph = new THREE.Group(); ph.position.set(-0.3, 2.6, 0.9); ph.rotation.y = -0.15; g.add(ph);
  box(1.0, 1.95, 0.07, std(0x0c0c12, 0.3, 0.6), 0, 0, 0, ph);
  const pt = ctex(300, 580, (x, w, h) => { x.fillStyle = "#121318"; x.fillRect(0, 0, w, h); x.textAlign = "center"; x.fillStyle = "#8b8d96"; x.font = `500 22px ${SANS}`; x.fillText("Notifications", w / 2, 70); x.fillStyle = "#e6e2dc"; x.font = `italic 800 120px ${SERIF}`; x.fillText("0", w / 2, 210); x.font = `500 22px ${SANS}`; x.fillStyle = "#8b8d96"; x.fillText("no new notifications", w / 2, 250); x.fillStyle = "#1d1f27"; rr(x, 24, 300, w - 48, 200, 18); x.fill(); x.fillStyle = "#3a3c48"; x.fillRect(44, 320, w - 88, 100); x.textAlign = "left"; x.fillStyle = "#e6e2dc"; x.font = `600 24px ${SANS}`; x.fillText("♥ 14 likes", 44, 458); x.fillStyle = "#8b8d96"; x.font = `500 18px ${SANS}`; x.fillText("you know 9 of them", 44, 484); });
  const pscr = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.76), basic(0xbbbbbb, { map: pt })); pscr.position.z = 0.04; ph.add(pscr);
  const doubts = ["Was the idea wrong?", "Was I wrong?", "Everyone else made it overnight", "Doing the maths again at 2 am"].map(t => { const s = label(t, { size: 0.3, font: `italic 500 60px ${SERIF}`, color: "#c9c6c0", glow: 0.7 }); g.add(s); return s; });
  const dq = label("Don't quit here.", { size: 0.9, font: `italic 800 90px ${SERIF}`, color: "#e8a874", glow: 1.0 });
  dq.position.set(-1.2, 3.5, 0.9); g.add(dq);
  return { g, update(t, a, sp) {
    const fl = Math.sin(t * 23) > 0.6 || Math.sin(t * 3.3) > 0.85 ? 0.25 : 1;
    lamp.intensity = a * 30 * fl; lg.material.opacity = a * fl;
    ph.position.y = 2.6 + Math.sin(t) * 0.06;
    doubts.forEach((d, i) => { const c = ((t * 0.12 + i / 4) % 1); d.position.set(-1.8 + i * 1.1, 1.8 + c * 3.2, 0.8 - i * 0.2); d.material.opacity = Math.sin(c * Math.PI) * ss(0.3, 0.9, a) * 0.85; });
    dq.material.opacity = ss(0.35, 0.75, sp) * a; dq.scale.setScalar(1); dq.scale.set(dq.material.map.image.width / dq.material.map.image.height * 0.9, 0.9, 1);
  } };
})();

// 5. First real customers
scenes[5] = (() => {
  const g = stageGroup(5);
  box(2.6, 1.05, 0.9, std(0xff4fa3, 0.7), 0, 0.52, -0.3, g);
  box(2.8, 0.08, 1.1, std(0x3b2a20, 0.5), 0, 1.08, -0.3, g);
  for (const x of [-1.3, 1.3]) box(0.08, 2.4, 0.08, std(0x3b2a20, 0.5), x, 1.2, -0.75, g);
  const stripe = ctex(256, 64, (x, w, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? "#f2ede5" : "#229bff"; x.fillRect(i * 32, 0, 32, h); } });
  const aw = mesh(new THREE.PlaneGeometry(3, 0.9), std(0xffffff, 0.8), 0, 2.5, -0.4, g); aw.material.map = stripe; aw.material.side = THREE.DoubleSide; aw.rotation.x = -0.9;
  const bag = new THREE.Group(); bag.position.set(0.4, 1.25, -0.2); g.add(bag);
  box(0.36, 0.42, 0.16, std(0xc97c48, 0.7), 0, 0, 0, bag); mesh(new THREE.TorusGeometry(0.09, 0.012, 6, 16, Math.PI), std(0x15131a, 0.5), 0, 0.21, 0, bag);
  const stranger = person({ g: "f", skin: "#8d5a3b", hair: "#2a1a12", hairStyle: "long", jacket: "#2fd4a0", top: "#fff7e6", pants: "#2340d8", shoe: "#ffffff", sole: "#ff4fa3", earrings: "#ffc21a", h: 0.93 });
  g.add(stranger.root);
  const notif = new THREE.Group(); notif.position.set(-0.6, 3.1, 0.3); g.add(notif);
  const nt = onBrand(ctex(720, 200, (x, w, h) => { x.fillStyle = "#f4efe6"; rr(x, 0, 0, w, h, 34); x.fill(); x.fillStyle = "#c97c48"; rr(x, 28, 34, 132, 132, 30); x.fill(); x.fillStyle = "#fff"; x.font = `italic 800 84px ${SERIF}`; x.textAlign = "center"; x.fillText("₹", 94, 130); x.textAlign = "left"; x.fillStyle = "#15131a"; x.font = `700 40px ${SANS}`; x.fillText("New order", 190, 86); x.font = `500 30px ${SANS}`; x.fillStyle = "#4b4540"; x.fillText("from someone you've never met", 190, 136); x.font = `500 22px ${SANS}`; x.fillStyle = "#9a8f85"; x.fillText(brandName() + " · just now", 190, 174); }));
  const nm = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 0.75), basic(0xffffff, { map: nt, transparent: true })); notif.add(nm);
  const starShape = new THREE.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.09 : 0.2, an = (i / 10) * Math.PI * 2 + Math.PI / 2; i ? starShape.lineTo(Math.cos(an) * r, Math.sin(an) * r) : starShape.moveTo(Math.cos(an) * r, Math.sin(an) * r); }
  const sg = new THREE.ExtrudeGeometry(starShape, { depth: 0.06, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 2 });
  const starsM = [0, 1, 2, 3, 4].map(i => { const s = mesh(sg, std(0xffc24a, 0.3, 0.6, 0xff9a1a, 0.9), -1.5 + i * 0.6, 2.2, 0.5, g); s.scale.setScalar(0); return s; });
  const gold = points(140, 0xffd27a, 0.07); g.add(gold);
  const warm = new THREE.PointLight(0xffb36b, 0, 9, 1.4); warm.position.set(0, 2.5, 1); g.add(warm);
  const xArt = figArt({ "x-walk": 255, "x-show": 246 });
  return { g, extra: [xArt.grp], update(t, a, sp, dt) {
    const wk = ss(0.08, 0.42, sp);
    stranger.root.position.set(lerp(4.5, 0.3, wk), 0, lerp(1.6, 0.6, wk));
    stranger.root.rotation.y = wk < 1 ? -Math.PI / 2 - 0.3 : Math.PI;
    stranger.w = wk > 0 && wk < 1 ? 1 : damp(stranger.w, 0, 6, dt); stranger.ph += dt * 7 * (wk > 0 && wk < 1 ? 1 : 0);
    applyRig(stranger, wk >= 1 ? { shRx: -0.8, elR: -0.6, shLz: 0.1 } : {}, t);
    xArt.show(stranger.root, wk >= 1 ? "x-show" : "x-walk", 1.78); xArt.grp.children[1].position.y = wk > 0 && wk < 1 ? Math.abs(Math.sin(stranger.ph)) * 0.03 : 0;
    bag.visible = sp < 0.45 || sp > 0.95;
    const n = ss(0.42, 0.55, sp); notif.scale.setScalar(n < 1 ? n * (1 + Math.sin(n * Math.PI) * 0.25) : 1); notif.position.y = 3.1 + Math.sin(t * 1.4) * 0.06; notif.visible = n > 0.01;
    starsM.forEach((s, i) => { const v = ss(0.5 + i * 0.05, 0.56 + i * 0.05, sp); s.scale.setScalar(v * (1 + Math.sin(v * Math.PI) * 0.4)); s.rotation.y = Math.sin(t * 2 + i) * 0.3; s.position.y = 2.15 + Math.sin(t * 2 + i) * 0.05; });
    warm.intensity = ss(0.4, 0.7, sp) * a * 14;
    const pa = gold.geometry.attributes.position, on = ss(0.45, 0.6, sp);
    for (let i = 0; i < 140; i++) { const c = ((t * 0.25 + i / 140) % 1), an = i * 2.4; pa.setXYZ(i, Math.cos(an) * (0.4 + c * 2.2), 0.4 + c * 3.5, Math.sin(an) * (0.4 + c * 2.2) * 0.6 + 0.4); }
    pa.needsUpdate = true; gold.material.opacity = on * a;
  } };
})();

// 6. Every channel
scenes[6] = (() => {
  const g = stageGroup(6);
  const draws = [
    (x, w, h) => { x.fillStyle = "#f4efe6"; x.fillRect(0, 0, w, h); x.fillStyle = "#e2dbd0"; x.fillRect(0, 0, w, 44); ["#e5695a", "#e8b04a", "#5ab56b"].forEach((c, i) => { x.fillStyle = c; x.beginPath(); x.arc(24 + i * 24, 22, 7, 0, 7); x.fill(); }); x.fillStyle = "#fff"; rr(x, 110, 10, 300, 24, 12); x.fill(); x.fillStyle = "#15131a"; x.font = `italic 800 70px ${SERIF}`; x.fillText(brandName(), 40, 150, w - 80); x.font = `500 24px ${SANS}`; x.fillStyle = "#6b625a"; x.fillText("A home people land on, and trust.", 42, 196); x.fillStyle = "#c97c48"; rr(x, 42, 230, 190, 52, 26); x.fill(); x.fillStyle = "#fff"; x.font = `700 22px ${SANS}`; x.fillText("Shop now", 82, 264); x.fillStyle = "#d9cfc2"; x.fillRect(300, 220, 170, 90); x.fillRect(480, 220, 120, 90); },
    (x, w, h) => { x.fillStyle = "#fff"; x.fillRect(0, 0, w, h); x.strokeStyle = "#d6d0c8"; x.lineWidth = 3; rr(x, 40, 30, w - 80, 54, 27); x.stroke(); x.fillStyle = "#6b625a"; x.font = `500 24px ${SANS}`; x.fillText("best one near me", 74, 66); [0, 1, 2].forEach(i => { const y = 120 + i * 78; if (!i) { x.fillStyle = "rgba(201,124,72,.13)"; x.fillRect(30, y - 10, w - 60, 72); } x.fillStyle = i ? "#3c56a8" : "#a63f26"; x.font = `700 26px ${SANS}`; x.fillText(i ? ["Someone else", "Another shop"][i - 1] : brandName() + "  ·  #1", 44, y + 22); x.fillStyle = "#8a827a"; x.font = `400 19px ${SANS}`; x.fillText("Lorem reviews · open now · 4.8 ★", 44, y + 50); }); },
    (x, w, h) => { x.fillStyle = "#14141c"; x.fillRect(0, 0, w, h); x.fillStyle = "#f2ede5"; x.font = `700 24px ${SANS}`; x.fillText("@" + brandName().toLowerCase().replace(/\s+/g, ""), 30, 40); const c = ["#c97c48", "#2f7f86", "#a63f26", "#e8a874", "#3a4a8a", "#d9cfc2", "#6b4226", "#229bff", "#f2ede5"]; for (let i = 0; i < 9; i++) { x.fillStyle = c[i]; x.fillRect(30 + (i % 3) * 196, 60 + Math.floor(i / 3) * 84, 186, 76); } },
    (x, w, h) => { x.fillStyle = "#0d1228"; x.fillRect(0, 0, w, h); x.fillStyle = "#8ea2d9"; x.font = `600 22px ${SANS}`; x.fillText("Ads · test, learn, improve", 30, 42); const v = [0.2, 0.28, 0.25, 0.4, 0.46, 0.58, 0.72, 0.86]; v.forEach((b, i) => { x.fillStyle = i > 4 ? "#229bff" : "#3a4a8a"; x.fillRect(40 + i * 70, 320 - b * 240, 46, b * 240); }); x.strokeStyle = "#e8a874"; x.lineWidth = 6; x.beginPath(); x.arc(w - 90, 110, 50, 0, 7); x.stroke(); x.beginPath(); x.arc(w - 90, 110, 26, 0, 7); x.stroke(); x.fillStyle = "#e8a874"; x.beginPath(); x.arc(w - 90, 110, 8, 0, 7); x.fill(); },
  ];
  const names = ["Website", "SEO · 6 to 12 months", "Social · 6 to 12 months", "Paid ads · 2 to 3 months testing"];
  const hub = new THREE.Vector3(0, 0.02, 2.2);
  const scr = draws.map((d, i) => {
    const an = (i - 1.5) * 0.36, grp = new THREE.Group(); grp.position.set(Math.sin(an) * 7.5, 0, -Math.cos(an) * 7.5 + 6.5); grp.rotation.y = -an; g.add(grp);
    cyl(0.06, 0.08, 1.4, std(0x22242c, 0.4, 0.7), 0, 0.7, -0.05, grp);
    box(2.7, 1.62, 0.1, std(0x15161f, 0.35, 0.7), 0, 2.2, -0.1, grp);
    const tx = onBrand(ctex(640, 360, d));
    const m = new THREE.Mesh(new THREE.PlaneGeometry(2.56, 1.44), basic(0x000000, { map: tx })); m.position.set(0, 2.2, -0.04); grp.add(m);
    const gl = glow(0x9fc3ff, 4.5); gl.position.set(0, 2.2, -0.4); grp.add(gl);
    const l = chip(names[i], 0.24); l.position.set(0, 0.95, 0.3); grp.add(l);
    // cable with a pulse running to you
    const from = new THREE.Vector3(0, 0.03, 0).applyMatrix4(new THREE.Matrix4().compose(grp.position, grp.quaternion, new THREE.Vector3(1, 1, 1)));
    const curve = new THREE.QuadraticBezierCurve3(from, from.clone().lerp(hub, 0.5).setY(0.03), hub);
    const cab = new THREE.Mesh(new THREE.TubeGeometry(curve, 30, 0.025, 6), basic(0x3a4a8a)); g.add(cab);
    const pulse = glow(0x8fd0ff, 0.5); g.add(pulse);
    return { m, gl, l, cab, pulse, curve };
  });
  const hubM = mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.04, 32), basic(0x1a2450), hub.x, hub.y, hub.z, g);
  const hearts = []; for (let i = 0; i < 10; i++) { const h = label("♥", { size: 0.3, font: `700 80px ${SANS}`, color: "#ff5a7a", pad: 10, glow: 1.2 }); g.add(h); hearts.push(h); }
  return { g, update(t, a, sp) {
    scr.forEach((s, i) => {
      const on = ss(0.1 + i * 0.13, 0.2 + i * 0.13, sp) * ss(0.2, 0.6, a);
      s.m.material.color.setScalar(on * (i === 1 ? 0.72 : 0.85)); s.m.scale.y = 0.03 + 0.97 * ss(0, 0.5, on); s.m.scale.x = ss(0, 0.25, on);
      s.gl.material.opacity = on * 0.14; s.l.material.opacity = on;
      s.cab.material.color.setRGB(0.15 + on * 0.6, 0.2 + on * 0.9, 0.4 + on * 1.4);
      s.pulse.visible = on > 0.5; s.pulse.position.copy(s.curve.getPoint(1 - ((t * 0.6 + i * 0.25) % 1)));
    });
    hubM.material.color.setRGB(0.1 + sp * 0.4, 0.15 + sp * 0.6, 0.35 + sp * 1.1);
    const so = scr[2], show = ss(0.45, 0.55, sp) * a, base = so.m.parent.position;
    hearts.forEach((h, i) => { const c = (t * 0.4 + i / 10) % 1; h.position.set(base.x + Math.sin(i * 7) * 1.1, 2.8 + c * 2.2, base.z + 0.3); h.material.opacity = Math.sin(c * Math.PI) * show; });
  } };
})();

// 7. Polishing
scenes[7] = (() => {
  const g = stageGroup(7);
  const cyc = new THREE.Mesh(new THREE.CylinderGeometry(3, 3, 6, 32, 1, true, Math.PI * 0.5, Math.PI), std(0xc9b8ff, 0.95));
  cyc.material.side = THREE.DoubleSide; cyc.rotation.z = Math.PI / 2; cyc.position.set(0, 3, -0.2); cyc.scale.set(1, 1, 0.75); cyc.receiveShadow = true; g.add(cyc);
  const floor = mesh(new THREE.PlaneGeometry(6, 3.2), std(0xc9b8ff, 0.95), 0, 0.01, 0.2, g); floor.rotation.x = -Math.PI / 2;
  const ped = cyl(0.5, 0.55, 0.9, std(0x6b4cff, 0.25, 0.4), 0, 0.45, 0, g, 32);
  const prod = new THREE.Group(); prod.position.set(0, 1.25, 0); g.add(prod);
  const pm = std(0xa77c52, 0.9, 0); pm.userData.keep = true;
  box(0.6, 0.7, 0.4, pm, 0, 0, 0, prod);
  const band = box(0.62, 0.12, 0.42, std(0xc97c48, 0.25, 1, 0x3a1a08, 0.4), 0, 0.12, 0, prod);
  const lt = onBrand(ctex(256, 80, (x, w, h) => { x.fillStyle = "#f2ede5"; x.font = `italic 800 44px ${SERIF}`; x.textAlign = "center"; x.fillText(brandName(), w / 2, 54, w - 20); }));
  const lab = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.16), basic(0xffffff, { map: lt, transparent: true })); lab.position.set(0, -0.12, 0.205); prod.add(lab);
  const soft = [-1, 1].map(s => { const grp = new THREE.Group(); grp.position.set(s * 2.0, 0, 0.9); grp.lookAt(0, 0, 0); g.add(grp); cyl(0.03, 0.04, 2.2, std(0x22242c, 0.4, 0.7), 0, 1.1, 0, grp); box(1.0, 1.3, 0.3, std(0x15161f, 0.5), 0, 2.4, 0, grp); const f = box(0.9, 1.2, 0.02, basic(0xffffff), 0, 2.4, 0.16, grp); const L = new THREE.PointLight(0xffffff, 0, 7, 1.5); L.position.set(0, 2.4, 0.5); grp.add(L); return { f, L }; });
  const cam3 = new THREE.Group(); cam3.position.set(0.3, 0, 2.6); cam3.lookAt(0, 1.2, 0); g.add(cam3);
  for (let i = 0; i < 3; i++) { const l = cyl(0.015, 0.02, 1.4, std(0x22242c, 0.4, 0.7), Math.cos(i * 2.1) * 0.25, 0.65, Math.sin(i * 2.1) * 0.25, cam3); l.rotation.set(Math.sin(i * 2.1) * 0.35, 0, -Math.cos(i * 2.1) * 0.35); }
  box(0.32, 0.22, 0.18, std(0x15161f, 0.4, 0.4), 0, 1.45, 0, cam3);
  const lens = cyl(0.07, 0.08, 0.2, std(0x0c0c12, 0.2, 0.8), 0, 1.45, 0.17, cam3); lens.rotation.x = Math.PI / 2;
  const glint = glow(0xffffff, 0.9); g.add(glint);
  const tag = chip("An investment, not a liability", 0.28); tag.position.set(0, 3.2, 0.5); g.add(tag);
  const raw = new THREE.Color(0xa77c52), fine = new THREE.Color(0x131624);
  return { g, update(t, a, sp) {
    const p = ss(0.2, 0.7, sp);
    pm.color.copy(raw).lerp(fine, p); pm.roughness = lerp(0.9, 0.22, p); pm.metalness = lerp(0, 0.55, p);
    band.scale.set(1, p, 1); band.visible = p > 0.02; lab.material.opacity = p;
    prod.rotation.y = t * 0.6; prod.position.y = 1.25 + Math.sin(t * 1.5) * 0.04;
    const fl = (t % 2.4) < 0.09 && a > 0.4 ? 1 : 0;
    soft.forEach(s => { s.f.material.color.setScalar(0.72 + fl * 1.6); s.L.intensity = a * (3 + fl * 30); });
    const gc = (t * 0.5) % 1; glint.position.set(Math.sin(t * 3) * 0.3, 1.25 + 0.36, 0.25); glint.material.opacity = p * Math.max(0, Math.sin(gc * Math.PI * 2)) * a;
    tag.material.opacity = ss(0.4, 0.8, sp) * a;
  } };
})();

// 8. The tower
scenes[8] = (() => {
  const g = new THREE.Group(); g.position.copy(towerPos); g.lookAt(P(8).x, 0, P(8).z); scene.add(g);
  let lit = -1;
  const twin = ctex(256, 1024, () => {});
  const drawWin = f => twin.redraw((x, w, h) => { x.fillStyle = "#06070c"; x.fillRect(0, 0, w, h); for (let r = 0; r < 64; r++) for (let c = 0; c < 10; c++) { const v = Math.sin(r * 12.9898 + c * 78.233) * 43758.5453 % 1; if (Math.abs(v) < f) { x.fillStyle = `rgba(255,${200 + (Math.abs(v) * 50 | 0)},150,1)`; x.fillRect(6 + c * 25, 6 + r * 16, 18, 10); } } });
  const glass = new THREE.MeshStandardMaterial({ color: 0x2340d8, roughness: 0.18, metalness: 0.75, emissive: 0xffffff, emissiveMap: twin, emissiveIntensity: 1.1 });
  box(18, 4, 16, std(0x1d1f2b, 0.5, 0.4), 0, 2, 0, g);
  const shaft = box(11, 56, 11, glass, 0, 32, 0, g);
  const top = box(8, 10, 8, glass, 0, 65, 0, g);
  cyl(0.25, 0.4, 9, std(0x9aa0ac, 0.3, 0.9), 0, 74.5, 0, g);
  const beacon = glow(0xff5a4a, 3); beacon.position.set(0, 79.2, 0); g.add(beacon);
  for (const s of [-1, 1]) box(0.25, 56, 0.25, basic(new THREE.Color(0xe8a874).multiplyScalar(1.5)), s * 5.52, 32, 5.52, g);
  const crownT = onBrand(ctex(1024, 200, (x, w, h) => { x.fillStyle = "rgba(8,10,20,.88)"; rr(x, 0, 0, w, h, 30); x.fill(); x.strokeStyle = "#e8a874"; x.lineWidth = 6; x.stroke(); x.fillStyle = "#ffe9cf"; x.font = `italic 800 130px ${SERIF}`; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(brandName(), w / 2, h / 2 + 8, w - 40); }));
  const crown = new THREE.Mesh(new THREE.PlaneGeometry(10.5, 2.05), basic(new THREE.Color(1.25, 1.25, 1.25), { map: crownT, transparent: true })); crown.position.set(0, 62.6, 5.56); g.add(crown);
  const hq = chip("Head office", 0.9); hq.position.set(0, 5.2, 8.3); g.add(hq);
  const doorG = box(4, 2.8, 0.1, basic(new THREE.Color(0xffd29a).multiplyScalar(0.75)), 0, 1.4, 8.02, g);
  const others = [[-20, 34, -6, 7], [18, 42, -10, 8], [-30, 24, 6, 9], [30, 28, 4, 8], [-14, 46, -26, 8], [12, 38, -30, 9]];
  others.forEach(([x, h, z, w], i) => { const m = glass.clone(); m.color.set(PAL[(i + 2) % PAL.length]); box(w, h, w, m, x, h / 2, z, g); });
  // team members appear beside you
  const team = [person({ g: "m", skin: "#c68a62", hair: "#1c1410", hairStyle: "short", jacket: "#6b4cff", top: "#ffffff", pants: "#14121a", shoe: "#ffffff", sole: "#ffc21a", glasses: "round", h: 0.98 }), person({ g: "f", skin: "#f0c29e", hair: "#7a3a1c", hairStyle: "long", jacket: "#ffc21a", top: "#ffffff", pants: "#2340d8", shoe: "#ffffff", sole: "#f0412a", h: 0.93 })];
  team.forEach(m => scene.add(m.root));
  const msgs = ["New enquiry", "Repeat customer, third time", "\"I keep seeing you everywhere\"", "Referral from a customer", "Your first hire says yes", "Your second hire starts Monday"].map(t => { const s = chip(t, 0.32); scene.add(s); return s; });
  const tArt = [figArt({ "t-m": 272 }), figArt({ "t-f": 278 })];
  return { g, extra: [...msgs, ...team.map(m => m.root), ...tArt.map(x => x.grp)], update(t, a, sp, dt) {
    const f = Math.round(lerp(0.12, 0.62, ss(0.1, 0.8, sp)) * 10) / 10; if (f !== lit) { lit = f; drawWin(f); }
    beacon.material.opacity = 0.5 + 0.5 * Math.sin(t * 3);
    const tp = ss(0.3, 0.55, sp);
    const p8 = P(8), r = RIGHT(8), tt = T(8);
    team.forEach((m, i) => { const s = i ? 1 : -1; m.root.position.copy(p8).addScaledVector(r, s * (1.1 + i * 0.1)).addScaledVector(tt, -0.4 - i * 0.3); m.root.rotation.y = Math.atan2(tt.x, tt.z); m.root.scale.setScalar(tp * (i ? 0.93 : 0.98)); m.root.visible = tp > 0.01; m.w = 0; applyRig(m, i ? { shLz: 2.3 + Math.sin(t * 2) * 0.1, shRz: 0.12, elL: -0.3 } : { shRz: 2.3 + Math.sin(t * 2 + 1) * 0.1, elR: -0.3 }, t + i);
      tArt[i].show(m.root, i ? "t-f" : "t-m", 2.0, tp * (i ? 0.93 : 0.98)); tArt[i].grp.children[1].position.y = Math.max(0, Math.sin(t * 3 + i * 1.7)) * 0.06; });
    msgs.forEach((m, i) => { const c = (t * 0.11 + i / msgs.length) % 1; const base = p8.clone().addScaledVector(tt, 7 + (i % 3) * 3).addScaledVector(r, (i % 2 ? 1 : -1) * (2.5 + (i % 3))); m.position.copy(base).setY(1.5 + c * 7); m.material.opacity = Math.sin(c * Math.PI) * ss(0.25, 0.5, sp) * a; m.visible = a > 0.05; });
  } };
})();

/* comic pass: every prop gets flat toon shading and an ink outline */
{
  const swap = new Map();
  const conv = m => {
    if (!swap.has(m)) swap.set(m, new THREE.MeshToonMaterial({ color: m.color, map: m.map, emissive: m.emissive, emissiveMap: m.emissiveMap, emissiveIntensity: m.emissiveIntensity, gradientMap: grad, side: m.side }));
    return swap.get(m);
  };
  const groups = scenes.filter(Boolean).map(s => s.g);
  for (const g of groups) g.traverse(o => {
    if (!o.isMesh || o.userData.p || o.material === outline || o.material === outline2) return;
    const m = o.material;
    if (m.isMeshStandardMaterial && !m.transparent && !m.userData.keep) o.material = conv(m);
    if ((o.material.isMeshToonMaterial || o.material.isMeshStandardMaterial) && !o.children.some(c => c.material === outline || c.material === outline2) && o.geometry.type !== "PlaneGeometry" && o.geometry.type !== "CircleGeometry")
      o.add(new THREE.Mesh(o.geometry, outline2));
  });
}
// a checkerboard stage platform under each scene
for (let i = 1; i <= 7; i++) {
  const r = i === 6 ? 7.2 : 4.4, c = SC[i];
  const tx = ctex(256, 256, (x, w) => { const n = 8; for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) { x.fillStyle = (a + b) % 2 ? c : "#fff7e6"; x.fillRect(a * w / n, b * w / n, w / n, w / n); } });
  tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(r / 1.4, r / 1.4);
  const d = new THREE.Mesh(new THREE.CircleGeometry(r, 48), new THREE.MeshToonMaterial({ map: tx, gradientMap: grad }));
  d.rotation.x = -Math.PI / 2; d.position.copy(S[i]).setY(0.006); if (i === 6) d.position.addScaledVector(T(6), 3); d.receiveShadow = true; scene.add(d);
  const ring = new THREE.Mesh(new THREE.RingGeometry(r, r + 0.22, 48), basic(0x14121a)); ring.rotation.x = -Math.PI / 2; ring.position.copy(d.position).setY(0.01); scene.add(ring);
}

/* moods: the colour of each stage. Vivid, except the silence */
const MOOD = [
  { top: 0x2340d8, hor: 0xff7ab8, bot: 0x1a1060, fog: 0x7a58c8, d: 0.006, hemi: 1.15, key: 1.7, kc: 0xfff0e0, stars: 0.3, sun: 0, gnd: 0x3a2a9a, cl: 0.8 },
  { top: 0x151057, hor: 0x6b4cff, bot: 0x100b38, fog: 0x3a2a8a, d: 0.01, hemi: 0.95, key: 1.3, kc: 0xffd9b0, stars: 1, sun: 0, gnd: 0x2a2078, cl: 0.25 },
  { top: 0x0d1c66, hor: 0x2fb3c9, bot: 0x0a1440, fog: 0x1f4a8a, d: 0.012, hemi: 0.95, key: 1.2, kc: 0xc8e4ff, stars: 0.5, sun: 0, gnd: 0x173a80, cl: 0.25 },
  { top: 0x3fa9ff, hor: 0xffe07a, bot: 0x2a4a9a, fog: 0xb8d8ff, d: 0.006, hemi: 1.35, key: 2.1, kc: 0xfff2d8, stars: 0, sun: 0.5, gnd: 0x22b57f, cl: 1 },
  { top: 0x4c4e56, hor: 0x9a9ca3, bot: 0x333338, fog: 0x76787e, d: 0.035, hemi: 0.75, key: 0.6, kc: 0xd0d4dc, stars: 0, sun: 0, gnd: 0x45464c, cl: 0.35 },
  { top: 0xff8a3a, hor: 0xffe6a0, bot: 0x7a3a20, fog: 0xffc890, d: 0.007, hemi: 1.35, key: 2.2, kc: 0xffe2b0, stars: 0, sun: 0.9, gnd: 0xe8553a, cl: 0.9 },
  { top: 0x1a0f6e, hor: 0xff3fb0, bot: 0x10083a, fog: 0x5a1f8a, d: 0.009, hemi: 1.05, key: 1.4, kc: 0xd8c8ff, stars: 0.6, sun: 0, gnd: 0x2c1888, cl: 0.3 },
  { top: 0x19b98a, hor: 0xfff4c8, bot: 0x0e6a50, fog: 0xbfeedd, d: 0.006, hemi: 1.3, key: 2.0, kc: 0xfff8ec, stars: 0, sun: 0.2, gnd: 0x109a74, cl: 0.85 },
  { top: 0x2b5cff, hor: 0xffc21a, bot: 0x1a2a7a, fog: 0xffd890, d: 0.004, hemi: 1.35, key: 2.6, kc: 0xffe2b0, stars: 0, sun: 1.2, gnd: 0x2340d8, cl: 1 },
].map(m => ({ ...m, top: new THREE.Color(m.top), hor: new THREE.Color(m.hor), bot: new THREE.Color(m.bot), fog: new THREE.Color(m.fog), kc: new THREE.Color(m.kc), gnd: new THREE.Color(m.gnd) }));
const mix = { top: new THREE.Color(), hor: new THREE.Color(), bot: new THREE.Color(), fog: new THREE.Color(), kc: new THREE.Color(), gnd: new THREE.Color() };
function applyMood(k, asc) {
  const i = Math.floor(clamp(k, 0, 8)), j = Math.min(8, i + 1), f = ss(0.15, 0.85, k - i), a = MOOD[i], b = MOOD[j];
  for (const c in mix) mix[c].copy(a[c]).lerp(b[c], f);
  const n = x => lerp(a[x], b[x], f);
  if (asc > 0) { mix.top.lerp(new THREE.Color(0x3a6cff), asc * 0.6); mix.hor.lerp(new THREE.Color(0xffd06a), asc * 0.5); }
  skyU.top.value.copy(mix.top); skyU.hor.value.copy(mix.hor); skyU.bot.value.copy(mix.bot);
  scene.fog.color.copy(mix.fog); scene.fog.density = n("d") * (1 - asc * 0.6);
  hemi.intensity = n("hemi"); hemi.color.copy(mix.hor).lerp(new THREE.Color(0xffffff), 0.6); hemi.groundColor.copy(mix.gnd);
  key.intensity = n("key"); key.color.copy(mix.kc);
  stars.material.opacity = n("stars");
  skyU.sunI.value = n("sun") + asc * 0.6;
  groundMat.color.copy(mix.gnd);
  const co = n("cl"); clouds.forEach(c => c.material.opacity = co);
}
skyU.sunD.value.copy(towerPos.clone().sub(P(8)).setY(0).normalize().setY(0.12));

/* ---------------- scroll mapping ---------------- */
const intro = $("#intro"), closeEl = $("#close");
let vh = innerHeight, anchors = [], secs = [], ascA = 0, ascB = 1;
function measure() {
  vh = innerHeight;
  secs = stages.map(s => ({ top: s.offsetTop, h: s.offsetHeight }));
  anchors = [0, ...secs.map(s => s.top + s.h / 2 - vh / 2)];
  ascA = anchors[8] + vh * 0.45; ascB = closeEl.offsetTop - vh * 0.2;
}
function readScroll(y) {
  let k = 8;
  if (y <= 0) k = 0;
  else for (let j = 0; j < 8; j++) if (y < anchors[j + 1]) { const t = (y - anchors[j]) / (anchors[j + 1] - anchors[j]); k = j + ss(0.28, 0.78, t); break; }
  const c = y + vh / 2;
  let score = 0, cur = 0, sp = new Array(9).fill(0);
  secs.forEach((s, j) => { const f = (c - s.top) / s.h; sp[j + 1] = clamp(f); if (f >= 0 && f < 1) cur = j + 1; });
  if (cur) score = B[cur - 1] + sp[cur] * (B[cur] - B[cur - 1]); else if (c >= secs[7].top + secs[7].h) { score = 100; cur = 9; }
  const asc = ss(0, 1, (y - ascA) / (ascB - ascA));
  return { k, score, cur, sp, asc };
}

/* ---------------- choosing the founder ---------------- */
function setGender(g, user = true) {
  gender = g; if (user) store.set("fj-g", g);
  $$("[data-g]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.g === g)));
}
$$("[data-g]").forEach(b => b.addEventListener("click", () => setGender(b.dataset.g)));
let hover = null;
$$(".who button").forEach(b => { b.addEventListener("pointerenter", () => hover = b.dataset.g); b.addEventListener("pointerleave", () => hover = null); b.addEventListener("focus", () => hover = b.dataset.g); b.addEventListener("blur", () => hover = null); });
if (gender) setGender(gender, false);
const bn = $("#bn");
bn.value = brand;
let bt;
bn.addEventListener("input", () => { brand = bn.value; store.set("fj-b", brand); clearTimeout(bt); bt = setTimeout(() => brandDraws.forEach(t => t.redraw()), 120); });
$("#start").addEventListener("click", () => { if (!gender) setGender("f"); scrollTo({ top: anchors[1], behavior: RM ? "auto" : "smooth" }); });
railBtns.forEach(b => b.addEventListener("click", () => scrollTo({ top: anchors[+b.dataset.j], behavior: RM ? "auto" : "smooth" })));

/* ---------------- loop ---------------- */
let kS = 0, ascS = 0, lastT = performance.now(), offX = 0, offY = 0, ready = false;
const camPos = new THREE.Vector3(), camLook = new THREE.Vector3(), tmpP = new THREE.Vector3(), tmpL = new THREE.Vector3();
let started = false;
function resize() {
  const w = innerWidth, h = innerHeight;
  if (R) { R.setSize(w, h, false); composer.setSize(w, h); bloom.resolution.set(w / 2, h / 2); }
  cam.aspect = w / h; cam.updateProjectionMatrix(); measure();
}
addEventListener("resize", resize);
const sn = $("#sn"), stEl = $("#st"), scoreEl = $("#score");
let lastCur = -1, lastScore = -1;

/* ---------------- living world: floating shapes, birds, confetti, taps ---------------- */
const FX = (() => {
  const rnd = (a, b) => a + Math.random() * (b - a);
  const o3 = new THREE.Object3D(), col = new THREE.Color();
  // floating toys along the road: balloons, rings, stars, cubes
  const starS = new THREE.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.2 : 0.5, an = (i / 10) * Math.PI * 2 + Math.PI / 2; i ? starS.lineTo(Math.cos(an) * r, Math.sin(an) * r) : starS.moveTo(Math.cos(an) * r, Math.sin(an) * r); }
  const geos = [new THREE.SphereGeometry(0.5, 20, 14), new THREE.TorusGeometry(0.42, 0.16, 12, 28), new THREE.ExtrudeGeometry(starS, { depth: 0.18, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 2 }).center(), new THREE.BoxGeometry(0.7, 0.7, 0.7), new THREE.ConeGeometry(0.45, 0.8, 20)];
  const PER = mobile ? 12 : 22, toys = [];
  geos.forEach((geo, gi) => {
    const m = new THREE.InstancedMesh(geo, new THREE.MeshToonMaterial({ gradientMap: grad }), PER);
    const ol = new THREE.InstancedMesh(geo, outlineInst, PER);
    const d = [];
    for (let i = 0; i < PER; i++) {
      const k = rnd(-0.3, 8.6), s = Math.random() < 0.5 ? -1 : 1;
      d.push({ k, s, side: rnd(6, 22), y: rnd(2.5, 11), sc: rnd(0.6, 1.5), sp: rnd(0.4, 1.1), ph: rnd(0, 7), ax: rnd(-1, 1), ay: rnd(-1, 1) });
      m.setColorAt(i, col.set(PAL[(i + gi * 3) % PAL.length]));
    }
    m.frustumCulled = ol.frustumCulled = false; scene.add(m, ol); toys.push({ m, ol, d });
  });
  // birds: little ink chevrons flapping across the sky
  const birds = [];
  const wingG = new THREE.PlaneGeometry(0.55, 0.14).translate(0.27, 0, 0), birdM = new THREE.MeshBasicMaterial({ color: 0x14121a, side: THREE.DoubleSide });
  for (let i = 0; i < (mobile ? 8 : 14); i++) {
    const b = new THREE.Group(), l = new THREE.Mesh(wingG, birdM), r = new THREE.Mesh(wingG, birdM); r.rotation.y = Math.PI; b.add(l, r); scene.add(b);
    birds.push({ b, l, r, off: new THREE.Vector3(rnd(-6, 6), rnd(0, 3), rnd(-3, 3)), ph: rnd(0, 7), flock: i % 2 });
  }
  // confetti bursts
  const CN = mobile ? 220 : 420, cg = new THREE.PlaneGeometry(0.16, 0.24);
  const conf = new THREE.InstancedMesh(cg, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), CN); conf.frustumCulled = false; scene.add(conf);
  const cp = []; for (let i = 0; i < CN; i++) { cp.push({ life: 0, p: new THREE.Vector3(), v: new THREE.Vector3(), r: new THREE.Vector3(), w: new THREE.Vector3() }); conf.setColorAt(i, col.set(PAL[i % PAL.length])); o3.scale.setScalar(0); o3.updateMatrix(); conf.setMatrixAt(i, o3.matrix); }
  let ci = 0;
  function burst(at, n = 60, power = 1) {
    if (RM) return;
    for (let j = 0; j < n; j++) { const c = cp[ci]; ci = (ci + 1) % CN; c.life = rnd(1.6, 2.6); c.p.copy(at); const a = rnd(0, Math.PI * 2), up = rnd(4, 8) * power; c.v.set(Math.cos(a) * rnd(1, 4) * power, up, Math.sin(a) * rnd(1, 4) * power); c.r.set(rnd(0, 6), rnd(0, 6), rnd(0, 6)); c.w.set(rnd(-9, 9), rnd(-9, 9), rnd(-9, 9)); }
  }
  // tap ripples on the ground
  const ripples = []; for (let i = 0; i < 6; i++) { const r = new THREE.Mesh(new THREE.RingGeometry(0.7, 0.9, 40), new THREE.MeshBasicMaterial({ color: 0xff4fa3, transparent: true, depthWrite: false })); r.rotation.x = -Math.PI / 2; r.visible = false; r.userData.t = 0; scene.add(r); ripples.push(r); }
  let ri = 0;
  // pointer: parallax, hover on the founder, taps
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit = new THREE.Vector3();
  const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
  const uiHit = el => el.closest && el.closest(".card,.panelish,button,a,input,label,header,nav,.rail,.score,#time,#help,#close");
  const founderCard = () => { const h = heroes[gender || "f"]; return h.art && h.art.grp.visible ? h : null; };
  function pick(e) {
    ndc.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray.setFromCamera(ndc, cam);
    const list = gender ? [heroes[gender]] : [heroes.m, heroes.f];
    for (const h of list) if (h.art && h.art.grp.visible && ray.intersectObject(h.art.card, false).length) return { h };
    return ray.ray.intersectPlane(ground, hit) ? { ground: hit.clone() } : null;
  }
  addEventListener("pointermove", e => {
    mouse.x = e.clientX / innerWidth * 2 - 1; mouse.y = e.clientY / innerHeight * 2 - 1;
    if (e.pointerType !== "mouse") return;
    const over = !uiHit(e.target) && pick(e); document.body.style.cursor = over && over.h ? "pointer" : "";
  }, { passive: true });
  addEventListener("pointerdown", e => {
    if (uiHit(e.target)) return;
    const p = pick(e); if (!p) return;
    if (p.h) { p.h.jv = 5.2; p.h.cheer = 1.6; burst(p.h.art.grp.position.clone().setY(2.4), 70, 1); }
    else if (p.ground.distanceTo(cam.position) < 60) {
      burst(p.ground.clone().setY(0.2), 34, 0.7);
      const r = ripples[ri]; ri = (ri + 1) % ripples.length; r.position.copy(p.ground).setY(0.03); r.userData.t = 1; r.visible = true; r.material.color.set(PAL[Math.floor(Math.random() * PAL.length)]);
    }
  });
  let lastN = 0;
  return {
    burst,
    update(t, dt, kS) {
      // toys bob and spin; only the ones near the camera are drawn
      for (const T0 of toys) {
        T0.d.forEach((d, i) => {
          const near = Math.abs(d.k - kS) < 2.2, p = P(d.k).addScaledVector(RIGHT(d.k), d.s * d.side);
          o3.position.set(p.x, d.y + Math.sin(t * d.sp + d.ph) * 0.6, p.z);
          o3.rotation.set(t * d.sp * 0.6 * d.ax + d.ph, t * d.sp * 0.8 * d.ay, Math.sin(t * d.sp + d.ph) * 0.3);
          o3.scale.setScalar(near ? d.sc * (1 + Math.sin(t * 2.2 + d.ph) * 0.06) : 0); o3.updateMatrix();
          T0.m.setMatrixAt(i, o3.matrix); o3.scale.multiplyScalar(1.07); o3.updateMatrix(); T0.ol.setMatrixAt(i, o3.matrix);
        });
        T0.m.instanceMatrix.needsUpdate = T0.ol.instanceMatrix.needsUpdate = true;
      }
      // birds glide over the road ahead
      const base = P(kS + 0.6), rr = RIGHT(kS), tt = T(kS);
      birds.forEach((b, i) => {
        const cyc = ((t * 0.05 + b.flock * 0.5) % 1), x = lerp(-40, 40, cyc) * (b.flock ? 1 : -1);
        b.b.position.copy(base).addScaledVector(rr, x + b.off.x).addScaledVector(tt, 6 + b.off.z + b.flock * 8).setY(13 + b.off.y + Math.sin(t + i) * 0.4 + (gender ? 0 : 0));
        b.b.lookAt(b.b.position.clone().addScaledVector(rr, b.flock ? 1 : -1));
        const f = Math.sin(t * 9 + b.ph) * 0.7; b.l.rotation.x = f; b.r.rotation.x = -f;
      });
      // confetti physics
      for (let i = 0; i < CN; i++) {
        const c = cp[i];
        if (c.life <= 0) continue;
        c.life -= dt; c.v.y -= 9 * dt; c.v.multiplyScalar(1 - 1.2 * dt); c.p.addScaledVector(c.v, dt); if (c.p.y < 0.05) { c.p.y = 0.05; c.v.set(0, 0, 0); }
        c.r.addScaledVector(c.w, dt); o3.position.copy(c.p); o3.rotation.set(c.r.x, c.r.y, c.r.z); o3.scale.setScalar(c.life > 0 ? Math.min(1, c.life * 2) : 0); o3.updateMatrix(); conf.setMatrixAt(i, o3.matrix);
      }
      conf.instanceMatrix.needsUpdate = true;
      ripples.forEach(r => { if (!r.visible) return; r.userData.t -= dt * 1.4; const e = 1 - r.userData.t; r.scale.setScalar(0.4 + e * 2.6); r.material.opacity = Math.max(0, r.userData.t); if (r.userData.t <= 0) r.visible = false; });
      // reaching a stage: confetti from the gate and a little pop
      const n = Math.round(kS);
      if (n !== lastN && Math.abs(kS - n) < 0.12) { if (n > lastN && n >= 1) { burst(P(n - 0.42).setY(3.9), 90, 1.1); gateG[n] && (gateG[n].userData.pop = 1); } lastN = n; }
      gateG.forEach(g => { if (!g) return; const u = g.userData; u.pop = Math.max(0, (u.pop || 0) - dt * 1.8); const s = 1 + Math.sin(u.pop * Math.PI * 2) * 0.12 * u.pop; g.scale.set(s, 1 + (s - 1) * 1.5, s); });
      // smoothed pointer for parallax
      mouse.sx = damp(mouse.sx, RM ? 0 : mouse.x, 3, dt); mouse.sy = damp(mouse.sy, RM ? 0 : mouse.y, 3, dt);
    },
    mouse,
  };
})();

function frame(now) { try { frame2(now); } catch (e) { window.__err = String(e.stack || e); } }
function frame2(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, (now - lastT) / 1000); lastT = now;
  const t = now / 1000;
  const st = readScroll(scrollY);
  // HUD
  const sc = Math.round(st.score);
  if (sc !== lastScore) { sn.textContent = sc; lastScore = sc; }
  if (st.cur !== lastCur) {
    lastCur = st.cur;
    scoreEl.classList.toggle("hide", st.cur === 0 || st.cur === 9);
    if (st.cur >= 1 && st.cur <= 8) stEl.innerHTML = `Stage ${st.cur} · ${NAMES[st.cur]}<br><span>Typical: ${TIMES[st.cur]}</span>`;
    else if (st.cur === 9) stEl.innerHTML = `The road, all of it<br><span>2 to 5 years</span>`;
    railBtns.forEach(b => { const j = +b.dataset.j; b.classList.toggle("on", j === st.cur); b.classList.toggle("done", j < st.cur); });
  }
  rail.style.setProperty("--p", (st.score / 100).toFixed(3));
  rail.classList.toggle("hide", st.cur === 0);
  if (!R || !ready) return;
  if (!gender && scrollY > vh * 0.3) setGender("f", false);

  // where are we on the road
  const prevK = kS;
  kS = RM ? st.k : damp(kS, st.k, 3.2, dt);
  ascS = RM ? st.asc : damp(ascS, st.asc, 3, dt);
  const moved = Math.abs(kS - prevK) * D;

  // heroes
  const n = Math.round(kS), dist = Math.abs(kS - n), dwell = 1 - ss(0.04, 0.3, dist);
  const pk = P(kS), tk = T(kS), rk = RIGHT(kS);
  for (const g of ["m", "f"]) {
    const h = heroes[g], chosen = gender === g, alone = !!gender;
    h.sc = damp(h.sc, !alone || chosen ? 1 : 0, 6, dt);
    h.lat = damp(h.lat, !alone ? (g === "m" ? -0.8 : 0.8) : 0, 4, dt);
    h.root.visible = h.sc > 0.02;
    h.root.scale.setScalar(h.sc * LOOK[g].h);
    h.root.position.copy(pk).addScaledVector(rk, h.lat);
    const speed = moved / Math.max(dt, 1e-3);
    h.w = damp(h.w, clamp(speed / 0.9), 4, dt);
    h.ph += moved * 3.6;
    let face;
    if (h.w > 0.35) face = Math.atan2(tk.x, tk.z);
    else {
      const tgt = n === 0 ? camPos : S[n], toS = Math.atan2(tgt.x - h.root.position.x, tgt.z - h.root.position.z), toC = Math.atan2(camPos.x - h.root.position.x, camPos.z - h.root.position.z);
      face = toS + angDiff(toS, toC) * (n === 0 ? 1 : FACE_CAM[n]);
      if (n === 8) face = Math.atan2(tk.x, tk.z);
    }
    h.root.rotation.y += angDiff(h.root.rotation.y, face) * (1 - Math.exp(-6 * dt));
    let pose = POSES[n](t);
    if (n === 0 && hover === g) pose = WAVE(t);
    if (n === 0 && !hover && g === "f") pose = { shLz: 0.55, elL: -1.4, shLx: 0.3 };
    if (n === 0 && !hover && g === "m") pose = { shRx: -0.4, shRz: -0.12, elR: -1.6, shLz: 0.08 };
    applyRig(h, pose, t + (g === "m" ? 0 : 1.3));
    h.carry.visible = n === 2 && dwell > 0.5;
    { const a = h.art, riding = h.w > 0.3 || dist > 0.2;
      let key = riding ? "skate" : STAGE_ART[n];
      if (n === 0 && hover === g) key = "win";
      h.cheer = Math.max(0, (h.cheer || 0) - dt); h.jy = h.jy || 0; h.jv = h.jv || 0;
      if (h.jy > 0 || h.jv > 0) { h.jv -= 14 * dt; h.jy = Math.max(0, h.jy + h.jv * dt); if (h.jy === 0) h.jv = 0; }
      if (h.cheer > 0 && !riding) key = "win";
      if (a.key !== key) { a.key = key; a.mat.map = a.tex[key]; a.pop = 1; }
      a.pop = Math.max(0, a.pop - dt * 5);
      const bounce = Math.sin(a.pop * Math.PI) * 0.07, ht = ART_H[key];
      a.card.scale.set(ht * ART[g][key] / 720 * (1 + bounce), ht * (1 - bounce * 0.6), 1);
      h.root.visible = false;
      a.grp.visible = h.sc > 0.02;
      a.grp.position.copy(h.root.position);
      a.grp.scale.setScalar(h.sc * LOOK[g].h);
      a.card.position.y = (riding ? 0.03 + Math.abs(Math.sin(h.ph * 1.2)) * 0.025 * h.w : 0) + h.jy;
      a.card.rotation.y = Math.atan2(camPos.x - a.grp.position.x, camPos.z - a.grp.position.z);
      a.card.rotation.z = riding ? Math.sin(h.ph * 0.45) * 0.07 * h.w : 0;
      a.mat.color.setScalar(ART_DIM[n]); }
    if (chosen || (!alone && g === "f")) heroPos.copy(h.root.position);
  }

  // scenes: only the nearby ones are drawn
  for (let i = 1; i <= 8; i++) {
    const sc8 = scenes[i], act = clamp(1 - Math.abs(kS - i) * 1.4), vis = i === 8 ? kS > 5.2 : Math.abs(kS - i) < 1.7;
    sc8.g.visible = vis; (sc8.extra || []).forEach(o => { if (!vis) o.visible = false; });
    if (vis) sc8.update(t, act, st.sp[i], dt);
  }
  // speed lines while riding, and drifting clouds
  { const hr = heroes[gender || "f"], v = hr.w * clamp(moved / Math.max(dt, 1e-3) / 6);
    speedMat.opacity = RM ? 0 : v * 0.75;
    for (const l of speed) { const u = l.userData; u.z -= (moved * 2.2); if (u.z < -7) u.z += 14; l.visible = v > 0.02; if (!l.visible) continue; l.position.copy(heroPos).addScaledVector(rk, u.lat).addScaledVector(tk, u.z).setY(u.h); l.lookAt(l.position.clone().add(tk)); } }
  clouds.forEach((c, i) => c.position.x = c.userData.x + Math.sin(t * 0.05 + i) * 6);
  // footsteps behind you
  const lit = stepK.findIndex(k => k > kS);
  const li = lit < 0 ? STEPS : lit;
  if (li !== stepLit) { for (let i = 0; i < STEPS; i++) stepMesh.setColorAt(i, i < li ? stepOn : stepOff); stepMesh.instanceColor.needsUpdate = true; stepLit = li; }

  // camera
  const fi = Math.floor(clamp(kS, 0, 8)), fj = Math.min(8, fi + 1), ff = kS - fi;
  const near = ff < 0.5 ? fi : fj;
  const follow = pk.clone().addScaledVector(tk, -7.4).addScaledVector(UP, 2.9).addScaledVector(rk, SIDE(fj) * -1.2);
  const followL = pk.clone().addScaledVector(tk, 6).addScaledVector(UP, 0.7);
  tmpP.copy(follow).lerp(camF[near], dwell); tmpL.copy(followL).lerp(lookF[near], dwell);
  let fov = lerp(48, fovF[near], dwell);
  if (ascS > 0.001) {
    const e = ss(0, 1, ascS), tt = T(8);
    const ap = towerPos.clone().addScaledVector(tt, -46 + e * 14).addScaledVector(RIGHT(8), 8 - e * 4).setY(2 + e * 66);
    const al = towerPos.clone().setY(8 + e * 56);
    tmpP.lerp(ap, e); tmpL.lerp(al, e); fov = lerp(fov, 55, e);
  }
  const portrait = innerWidth < innerHeight;
  if (portrait) fov *= 1.32;
  camPos.copy(started ? camPos.lerp(tmpP, SNAP ? 1 : 1 - Math.exp(-4 * dt)) : tmpP); camLook.copy(started ? camLook.lerp(tmpL, SNAP ? 1 : 1 - Math.exp(-4 * dt)) : tmpL); started = true;
  FX.update(t, dt, kS);
  cam.position.copy(camPos).addScaledVector(rk, FX.mouse.sx * 0.7 * (1 - ascS)).addScaledVector(UP, -FX.mouse.sy * 0.35 * (1 - ascS)); cam.lookAt(camLook);
  if (!RM) cam.position.y += Math.sin(t * 0.7) * 0.03;
  cam.fov = damp(cam.fov, fov, 4, dt);
  // keep the action clear of the text card
  const card = st.cur >= 1 && st.cur <= 8 ? (SIDE(st.cur) < 0 ? 1 : -1) : st.cur === 0 ? -1 : 0;
  const w = innerWidth, h = innerHeight;
  offX = damp(offX, w > 900 ? card * w * (st.cur === 0 ? 0.3 : 0.2) * (1 - ascS) : 0, 3, dt);
  offY = damp(offY, w <= 900 && st.cur <= 8 ? h * 0.16 * (1 - ascS) : 0, 3, dt);
  cam.setViewOffset(w, h, offX, offY, w, h);
  cam.updateProjectionMatrix();
  sky.position.copy(cam.position);
  // light follows the hero
  key.position.copy(heroPos).add(new THREE.Vector3(6, 11, 5)); key.target.position.copy(heroPos);
  rim.position.copy(heroPos).addScaledVector(tk, 8).add(new THREE.Vector3(-3, 4, 0)); rim.target.position.copy(heroPos);
  applyMood(kS, ascS);
  composer.render();
}
function angDiff(a, b) { let d = (b - a) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; }

window.__fj = { get k() { return kS; }, anchors: () => anchors };
/* ---------------- start ---------------- */
async function boot() {
  try { await Promise.race([Promise.all([document.fonts.load(`italic 700 60px "Fraunces"`), document.fonts.load(`800 60px "Bricolage Grotesque"`), document.fonts.load(`600 40px "Hanken Grotesk"`)]), new Promise(r => setTimeout(r, 2500))]); } catch {}
  brandDraws.forEach(t => t.redraw());
  resize();
  ready = true;
  if (R) { cv.classList.add("on"); }
  const l = $("#load"); if (l) { l.style.opacity = 0; setTimeout(() => l.remove(), 700); }
}
measure();
requestAnimationFrame(frame);
boot();
