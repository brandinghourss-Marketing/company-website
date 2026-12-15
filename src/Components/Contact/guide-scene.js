// Three.js scene for the Contact page guide ("Maya"): a rigged 3D woman on a glossy glass pedestal, lit in the
// site's cyan / electric blue / violet. No baked animation: every gesture is posed in code by aiming the arm
// bones at world directions, then blended, so new gestures are one table entry.
//   createGuide(canvas, { onReady }) -> { setGesture(name), setLook(x, y), pause(), resume(), dispose() }
//   gestures: "wave" (hello), "present" (left arm to the page text), "point" (down-left, to the form), "idle"
// Model: public/assets/3d/guide.glb (Mixamo "Michelle" from the three.js examples, animations stripped,
// textures webp). Bones use Mixamo names.
import {
  ACESFilmicToneMapping, AmbientLight, Box3, CircleGeometry, Timer, CylinderGeometry, DirectionalLight, Group,
  MathUtils, Mesh, MeshBasicMaterial, MeshPhysicalMaterial, PerspectiveCamera, PMREMGenerator, PointLight, Quaternion,
  RingGeometry, Scene, SpotLight, SRGBColorSpace, TorusGeometry, Vector3, WebGLRenderer, AdditiveBlending, DoubleSide,
} from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { Reflector } from "three/examples/jsm/objects/Reflector.js";

const CYAN = 0x00d4ff, BLUE = 0x4f7cff, VIOLET = 0x8b5cf6;

// target directions (world space, model faces +Z = the viewer, her right hand is on screen left = -X)
// per gesture: [upperArm, foreArm, hand] for each side; null = rest
const V = (x, y, z) => new Vector3(x, y, z).normalize();
const REST_R = [V(-0.2, -1, 0.06), V(-0.1, -1, 0.28), V(-0.05, -1, 0.2)];
const REST_L = [V(0.2, -1, 0.06), V(0.1, -1, 0.28), V(0.05, -1, 0.2)];
const GESTURES = {
  idle: { R: REST_R, L: REST_L, turn: 0, head: [0, 0] },
  wave: { R: [V(-0.85, 0.3, 0.25), V(-0.15, 1, 0.2), V(-0.05, 1, 0.1)], L: [V(0.25, -1, 0.15), V(0.35, -0.2, 0.9), V(0.3, -0.1, 1)], turn: 0.12, head: [-0.08, 0.05], wave: true },
  present: { R: [V(-0.95, -0.1, 0.4), V(-0.9, 0.15, 0.5), V(-0.85, 0.2, 0.5)], L: [V(0.18, -1, 0.05), V(0.12, -0.8, 0.6), V(0.05, -0.6, 0.8)], turn: -0.32, head: [-0.3, 0.02] },
  point: { R: [V(-0.6, -0.7, 0.45), V(-0.55, -0.75, 0.6), V(-0.5, -0.75, 0.6)], L: [V(0.16, -1, 0.0), V(0.15, -0.7, 0.7), V(0.05, -0.6, 0.8)], turn: -0.22, head: [-0.25, -0.18] },
};

const _a = new Vector3(), _b = new Vector3(), _q = new Quaternion(), _pq = new Quaternion();

// rotate `bone` (in world terms) so the vector bone -> child points along `dir`; returns the new local quaternion
function aim(bone, child, dir) {
  bone.updateWorldMatrix(true, true);
  bone.getWorldPosition(_a);
  child.getWorldPosition(_b);
  const cur = _b.sub(_a).normalize();
  const delta = _q.setFromUnitVectors(cur, dir);
  const wq = bone.getWorldQuaternion(new Quaternion());
  const target = delta.multiply(wq); // new world rotation
  bone.parent.getWorldQuaternion(_pq);
  bone.quaternion.copy(_pq.invert().multiply(target));
  bone.updateWorldMatrix(false, true);
  return bone.quaternion.clone();
}

export function createGuide(canvas, { src = "/assets/3d/guide.glb", onReady } = {}) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;

  const camera = new PerspectiveCamera(26, 1, 0.1, 50);
  camera.position.set(0.1, 1.05, 5.2);
  camera.lookAt(0.1, 0.84, 0);

  // lights: soft key, cyan rim from back-left, violet rim from back-right, blue fill from below
  scene.add(new AmbientLight(0x6f86c8, 0.55));
  const key = new DirectionalLight(0xffffff, 1.7);
  key.position.set(1.6, 2.6, 3.2);
  scene.add(key);
  const rimC = new DirectionalLight(CYAN, 5);
  rimC.position.set(-2.4, 2.2, -2.2);
  scene.add(rimC);
  const rimV = new DirectionalLight(VIOLET, 3.5);
  rimV.position.set(2.6, 1.6, -2);
  scene.add(rimV);
  const under = new PointLight(BLUE, 6, 4, 1.6);
  under.position.set(0.42, 0.15, 0.9);
  scene.add(under);
  const spot = new SpotLight(CYAN, 18, 7, 0.42, 0.8, 1.2);
  spot.position.set(0.42, 4.2, 0.6);
  spot.target.position.set(0.42, 0, 0);
  scene.add(spot, spot.target);

  // glossy glass pedestal + light rings
  const stage = new Group();
  const glass = new Mesh(
    new CylinderGeometry(0.78, 0.86, 0.1, 96, 1),
    new MeshPhysicalMaterial({ color: 0x0b2a66, metalness: 0.2, roughness: 0.06, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 1.4 })
  );
  glass.position.y = -0.05;
  stage.add(glass);
  // mirror-gloss top: a real reflection of her, tinted navy by a thin glossy glass layer over it
  const mirror = new Reflector(new CircleGeometry(0.77, 96), { color: 0x4a6fb8, textureWidth: 512, textureHeight: 512, clipBias: 0.003 });
  mirror.rotation.x = -Math.PI / 2;
  mirror.position.y = 0.001;
  stage.add(mirror);
  const top = new Mesh(
    new CircleGeometry(0.77, 96),
    new MeshPhysicalMaterial({ color: 0x07183f, metalness: 0.1, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.02, transparent: true, opacity: 0.5, envMapIntensity: 0.35, depthWrite: false })
  );
  top.rotation.x = -Math.PI / 2;
  top.position.y = 0.004;
  stage.add(top);
  const edge = new Mesh(new TorusGeometry(0.8, 0.008, 12, 160), new MeshBasicMaterial({ color: CYAN, toneMapped: false }));
  edge.rotation.x = Math.PI / 2;
  edge.position.y = 0.003;
  stage.add(edge);
  const halo = new Mesh(
    new RingGeometry(0.82, 1.02, 96),
    new MeshBasicMaterial({ color: CYAN, transparent: true, opacity: 0.16, blending: AdditiveBlending, depthWrite: false, side: DoubleSide })
  );
  halo.rotation.x = -Math.PI / 2;
  halo.position.y = -0.09;
  stage.add(halo);
  // scan rings that rise around her on every gesture change
  const scans = [0, 1].map(() => {
    const m = new Mesh(new TorusGeometry(0.55, 0.004, 8, 120), new MeshBasicMaterial({ color: CYAN, transparent: true, opacity: 0, blending: AdditiveBlending, depthWrite: false, toneMapped: false }));
    m.rotation.x = Math.PI / 2;
    stage.add(m);
    return m;
  });
  // she stands right of centre so the speech bubble (top-left) never covers her
  const SHIFT = 0.42;
  stage.position.x = SHIFT;
  scene.add(stage);

  // ---- character ----
  let model = null, bones = {}, rest = {}, from = {}, to = {}, blendT = 1, gesture = "idle", lookX = 0, lookY = 0, scanT = 9;
  const look = new Vector3();
  const POSE_CACHE = {};

  const B = (n) => bones["mixamorig" + n] || bones["mixamorig:" + n];
  const ARM_CHAIN = (side) => [B(side + "Arm"), B(side + "ForeArm"), B(side + "Hand"), B(side + "HandMiddle1")];

  // compute (once) the local quaternions of every posed bone for a gesture, starting from the rest pose
  function poseFor(name) {
    if (POSE_CACHE[name]) return POSE_CACHE[name];
    const g = GESTURES[name];
    for (const k in rest) bones[k].quaternion.copy(rest[k]);
    model.updateMatrixWorld(true);
    const out = {};
    for (const side of ["Right", "Left"]) {
      const dirs = side === "Right" ? g.R : g.L;
      const ch = ARM_CHAIN(side);
      for (let i = 0; i < 3; i++) if (ch[i] && ch[i + 1]) out[ch[i].name] = aim(ch[i], ch[i + 1], dirs[i]);
    }
    for (const k in rest) bones[k].quaternion.copy(rest[k]);
    POSE_CACHE[name] = out;
    return out;
  }

  function setGesture(name) {
    if (!GESTURES[name] || !model) { gesture = name; return; }
    gesture = name;
    from = {};
    for (const k in to) from[k] = bones[k].quaternion.clone();
    to = poseFor(name);
    for (const k in to) if (!from[k]) from[k] = bones[k].quaternion.clone();
    blendT = 0;
    scanT = 0;
  }

  new GLTFLoader().load(src, (gltf) => {
    model = gltf.scene;
    model.traverse((o) => {
      if (o.isBone) bones[o.name] = o;
      if (o.isMesh) {
        o.frustumCulled = false;
        if (o.material) { o.material.envMapIntensity = 0.9; }
      }
    });
    // normalise: 1.7 units tall, feet on the pedestal
    const box = new Box3().setFromObject(model);
    const h = box.max.y - box.min.y;
    model.scale.setScalar(1.7 / h);
    const box2 = new Box3().setFromObject(model);
    model.position.y -= box2.min.y;
    model.position.x -= (box2.min.x + box2.max.x) / 2 - SHIFT;
    scene.add(model);
    for (const k in bones) rest[k] = bones[k].quaternion.clone();
    // the rest pose for blending is the relaxed idle, not the T-pose
    to = poseFor("idle");
    for (const k in to) bones[k].quaternion.copy(to[k]);
    const g = gesture;
    gesture = "idle";
    setGesture(g);
    onReady?.();
  });

  // ---- loop ----
  const clock = new Timer();
  let raf = 0, running = true, w = 0, h = 0;
  const resize = () => {
    const r = canvas.getBoundingClientRect();
    if (r.width === w && r.height === h) return;
    w = r.width; h = r.height;
    renderer.setSize(w, h, false);
    camera.aspect = w / Math.max(1, h);
    camera.updateProjectionMatrix();
  };
  const ease = (t) => 1 - Math.pow(1 - t, 3);

  function frame() {
    raf = 0;
    if (!running) return;
    resize();
    clock.update();
    const dt = Math.min(0.05, clock.getDelta());
    const t = clock.getElapsed();
    if (model) {
      // blend arms to the current gesture
      blendT = Math.min(1, blendT + dt / 0.7);
      const e = ease(blendT);
      for (const k in to) bones[k].quaternion.slerpQuaternions(from[k] || to[k], to[k], e);
      const g = GESTURES[gesture] || GESTURES.idle;
      // waving: swing the right forearm and hand
      if (g.wave) {
        const fa = B("RightForeArm"), hd = B("RightHand");
        const s = Math.sin(t * 7) * 0.35 * e;
        fa?.rotateZ(s * 0.6);
        hd?.rotateZ(s * 0.5);
      }
      // breathing + weight shift
      const spine = B("Spine1"), spine2 = B("Spine2"), hips = B("Hips"), neck = B("Neck"), head = B("Head");
      if (spine && rest[spine.name]) spine.quaternion.copy(rest[spine.name]).multiply(_q.setFromAxisAngle(_a.set(1, 0, 0), Math.sin(t * 1.6) * 0.025));
      if (spine2 && rest[spine2.name]) spine2.quaternion.copy(rest[spine2.name]).multiply(_q.setFromAxisAngle(_a.set(0, 0, 1), Math.sin(t * 0.8) * 0.02));
      if (hips && rest[hips.name]) hips.quaternion.copy(rest[hips.name]).multiply(_q.setFromAxisAngle(_a.set(0, 0, 1), Math.sin(t * 0.8) * 0.018));
      // turn towards what she shows, head follows the pointer
      model.rotation.y = MathUtils.lerp(model.rotation.y, g.turn + lookX * 0.12, 0.06);
      look.x = MathUtils.lerp(look.x, g.head[0] + lookX * 0.35, 0.08);
      look.y = MathUtils.lerp(look.y, g.head[1] + lookY * 0.18, 0.08);
      if (head && rest[head.name]) head.quaternion.copy(rest[head.name]).multiply(_q.setFromAxisAngle(_a.set(0, 1, 0), look.x)).multiply(_pq.setFromAxisAngle(_b.set(1, 0, 0), -look.y));
      if (neck && rest[neck.name]) neck.quaternion.copy(rest[neck.name]).multiply(_q.setFromAxisAngle(_a.set(0, 1, 0), look.x * 0.4));
    }
    // pedestal light play
    halo.material.opacity = 0.13 + Math.sin(t * 2) * 0.04;
    
    scanT += dt;
    scans.forEach((m, i) => {
      const p = scanT - i * 0.25;
      const on = p > 0 && p < 1.6;
      m.material.opacity = on ? 0.85 * (1 - p / 1.6) : 0;
      m.position.y = on ? p * 1.15 : 0;
      m.scale.setScalar(on ? 1 - p * 0.15 : 1);
    });
    renderer.render(scene, camera);
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);

  return {
    setGesture,
    setLook(x, y) { lookX = MathUtils.clamp(x, -1, 1); lookY = MathUtils.clamp(y, -1, 1); },
    pause() { running = false; cancelAnimationFrame(raf); raf = 0; },
    resume() { if (running) return; running = true; clock.reset?.(); raf = requestAnimationFrame(frame); },
    renderOnce() { const r = running; running = true; frame(); cancelAnimationFrame(raf); raf = 0; running = r; },
    dispose() {
      running = false;
      cancelAnimationFrame(raf);
      pmrem.dispose();
      renderer.dispose();
      scene.traverse((o) => { o.geometry?.dispose?.(); if (o.material) [].concat(o.material).forEach((m) => { m.map?.dispose(); m.dispose(); }); });
    },
  };
}
