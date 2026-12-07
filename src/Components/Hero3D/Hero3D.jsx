// Hero3D: one-screen hero (never pinned). Left: copy (h1, sub, buttons, jump links). Right: the hand turns in 3D
// inside three gyro rings while the items orbit it on a tilting ring. Every `hold` seconds the ring swings the next
// item to the front, enlarges it and names it under the hand. Around it: a moving perspective floor grid, a glass
// cube spinning on every axis at the fingertip, a light beam that pulses with each spotlight, and the whole stage
// tilts towards the mouse (HeroTilt). The headline flips up in 3D on load. CSS only apart from the tilt; with
// prefers-reduced-motion everything stands still.
//
// items: [{ kind?, label, full?, color?, href? }]
//   kind  -> a ServiceMotion card (looping motion graphic); without kind -> a text pill
import ServiceMotion from "@/Components/Motion/ServiceMotion";
import BhIcon from "@/Components/Icons/BhIcon";
import HeroTilt from "./HeroTilt";
import "./hero3d.css";

const nn = (i) => String(i + 1).padStart(2, "0");

function stepKeyframes(name, n, holdPct) {
  const seg = 100 / n;
  let s = "";
  for (let i = 0; i < n; i++) {
    const a = +(i * seg).toFixed(3), b = +(i * seg + seg * holdPct).toFixed(3);
    s += `${a}%,${b}%{transform:rotateY(${(-i * 360) / n}deg)}`;
  }
  return `@keyframes ${name}{${s}100%{transform:rotateY(-360deg)}}`;
}

const CUBE = ["search", "insta", "mega", "code", "pen", "camera"];

export default function Hero3D({ eyebrow, title, sub, cta, jump, items, hold = 3, label, hand = "hero-press", cube = CUBE, className = "" }) {
  const n = items.length;
  const cycle = n * hold;
  const cards = items.some((it) => it.kind);
  const name = `h3d-step-${n}`;
  const spot = `h3d-spot-${n}`;
  const seg = 100 / n;
  const css =
    stepKeyframes(name, n, 0.72) +
    `@keyframes ${spot}{0%{transform:scale(1)}${(seg * 0.12).toFixed(2)}%,${(seg * 0.72).toFixed(2)}%{transform:scale(var(--h3d-big)) translateZ(var(--h3d-pop))}${seg.toFixed(2)}%,100%{transform:scale(1)}}` +
    `@keyframes h3d-cap-${n}{0%{opacity:0;transform:translateY(10px)}${(seg * 0.12).toFixed(2)}%,${(seg * 0.75).toFixed(2)}%{opacity:1;transform:none}${(seg * 0.95).toFixed(2)}%,100%{opacity:0;transform:translateY(-10px)}}`;

  return (
    <section className={`h3d${cards ? " h3d-cards" : " h3d-pills"}${className ? " " + className : ""}`} aria-label={label} style={{ "--h3d-n": n, "--h3d-cycle": `${cycle}s` }}>
      <style>{css}</style>
      <div className="wrap h3d-in">
        <div className="h3d-copy">
          {eyebrow ? <div className="h3d-eyebrow">{eyebrow}</div> : null}
          {title}
          {sub ? <p className="h3d-sub">{sub}</p> : null}
          {cta ? <div className="row-btns h3d-cta">{cta}</div> : null}
          {jump?.length ? (
            <nav className="h3d-jump" aria-label="Jump to a section">
              <span>Jump to:</span>
              {jump.map((j) => (
                <a key={j.href} href={j.href}>
                  {j.label}
                </a>
              ))}
            </nav>
          ) : null}
        </div>

        <div className="h3d-vis" aria-hidden="true">
          <HeroTilt className="h3d-stage">
            <i className="h3d-floor" />
            <i className="h3d-glow" />
            <i className="h3d-gyro g1" />
            <i className="h3d-gyro g2" />
            <i className="h3d-gyro g3" />
            <div className="h3d-wobble">
              <div className="h3d-ring" style={{ animationName: name }}>
                {items.map((it, i) => (
                  <div key={i} className="h3d-slot" style={{ transform: `rotateY(${(i * 360) / n}deg) translateZ(var(--h3d-r))` }}>
                    <div className="h3d-spot" style={{ animationName: spot, animationDelay: `${i * hold}s` }}>
                      {it.kind ? (
                        <div className="h3d-card" style={{ "--c": it.color || "#4F7CFF", animationDelay: `${i * 0.35}s` }}>
                          <ServiceMotion kind={it.kind} />
                          <div className="h3d-card-l">
                            <span>{nn(i)}</span>
                            <span className="c">{it.label}</span>
                          </div>
                        </div>
                      ) : (
                        <div className="h3d-pill" style={{ "--c": it.color || "#4F7CFF" }}>
                          <span>{nn(i)}</span>
                          {it.label}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <i className="h3d-beam" style={{ animationDuration: `${hold}s` }} />
            <div className="h3d-cube">
              {cube.slice(0, 6).map((ic, i) => (
                <span key={i} className={`h3d-face f${i + 1}`}>
                  <BhIcon name={ic} />
                </span>
              ))}
            </div>
            <span className="h3d-sparks">
              <i /><i /><i /><i /><i /><i /><i /><i /><i /><i />
            </span>
            <img className="h3d-hand" src={`/assets/hands/fhand-${hand}.webp`} alt="" width="1000" height="1250" fetchPriority="high" decoding="async" />
          </HeroTilt>
          <div className="h3d-caps">
            {items.map((it, i) => (
              <div key={i} className="h3d-cap" style={{ animationName: `h3d-cap-${n}`, animationDelay: `${i * hold}s`, "--c": it.color || "#4F7CFF" }}>
                <small>
                  {nn(i)} / {String(n).padStart(2, "0")}
                </small>
                <b>{it.full || it.label}</b>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
