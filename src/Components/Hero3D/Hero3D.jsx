// Hero3D: one-screen hero (never pinned). Left: copy. Right: a glass cube with the items circling it.
// Every `hold` seconds the next item reaches the front, grows and is named below. Drag to spin it (HeroStage).
//
// Light by design (Dec 2026): each card is ONE element with ONE transform animation, which the graphics chip runs by
// itself, so the page does no work per frame. Cards show still drawings (public/assets/hero/*.svg, made by
// scripts/hero-stills.mjs); only the card at the front gets its moving version. Everything pauses off screen.
//
// items: [{ kind?, label, full?, color? }]   kind -> a picture card; without kind -> a text pill
import BhIcon from "@/Components/Icons/BhIcon";
import HeroStage from "./HeroStage";
import "./hero3d.css";

const nn = (i) => String(i + 1).padStart(2, "0");
const CUBE = ["search", "insta", "mega", "code", "pen", "camera"];
const f3 = (x) => +x.toFixed(3);

// place on the circle at turn p (0 = front), `seg` = one item's share of the turn
function place(p, seg) {
  const d = Math.min(p, 1 - p), a = p * 2 * Math.PI;
  const k = d <= seg * 0.2 ? 1 : d >= seg * 0.45 ? 0 : 1 - (d - seg * 0.2) / (seg * 0.25);
  const z = k ? `calc(var(--R)*${f3(Math.cos(a))} + var(--P)*${f3(k)})` : `calc(var(--R)*${f3(Math.cos(a))})`;
  return `translate3d(calc(var(--R)*${f3(-Math.sin(a))}),0,${z}) scale(${k ? `calc(1 + var(--B)*${f3(k)})` : 1})`;
}

function orbitCss(n) {
  const seg = 1 / n;
  const stops = [...Array(25)].map((_, i) => i / 24).concat([0.2, 0.45].flatMap((x) => [x * seg, 1 - x * seg])).sort((a, b) => a - b);
  const pc = (x) => `${f3(x * 100)}%`;
  return (
    `@keyframes h3d-orbit-${n}{${stops.map((p) => `${pc(p)}{transform:${place(p, seg)}}`).join("")}}` +
    `@keyframes h3d-cap-${n}{0%,${pc(seg * 0.2)}{opacity:1}${pc(seg * 0.45)},${pc(1 - seg * 0.45)}{opacity:0}${pc(1 - seg * 0.2)},100%{opacity:1}}`
  );
}

export default function Hero3D({ eyebrow, title, sub, cta, jump, items, hold = 3, label, cube = CUBE }) {
  const n = items.length;
  const cycle = n * hold;
  const cards = items.some((it) => it.kind);

  return (
    <section className={`h3d ${cards ? "h3d-cards" : "h3d-pills"}`} aria-label={label} style={{ "--h3d-cycle": `${cycle}s` }}>
      <style>{orbitCss(n)}</style>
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

        <HeroStage className="h3d-vis" n={n} hold={hold}>
          <div className="h3d-stage">
            <i className="h3d-floor" />
            <i className="h3d-glow" />
            <i className="h3d-gyro g1" />
            <i className="h3d-gyro g2" />
            <i className="h3d-gyro g3" />
            <i className="h3d-beam" style={{ animationDuration: `${hold}s` }} />
            <div className="h3d-wobble">
              <div className="h3d-cube">
                {cube.slice(0, 6).map((ic, i) => (
                  <span key={i} className={`h3d-face f${i + 1}`}>
                    <BhIcon name={ic} />
                  </span>
                ))}
              </div>
              {items.map((it, i) => (
                <div
                  key={i}
                  className={`h3d-slot ${it.kind ? "h3d-card" : "h3d-pill"}`}
                  data-kind={it.kind}
                  style={{ "--c": it.color || "#4F7CFF", transform: place((n - i) % n / n, 1 / n), animationName: `h3d-orbit-${n}`, animationDelay: `${i * hold - cycle}s` }}
                >
                  {it.kind ? (
                    <>
                      <div className="h3d-pic">
                        <img src={`/assets/hero/${it.kind}.svg`} alt="" width="280" height="200" decoding="async" draggable="false" />
                        <div className="h3d-live" />
                      </div>
                      <div className="h3d-card-l">
                        <span>{nn(i)}</span>
                        <span className="c">{it.label}</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <span>{nn(i)}</span>
                      {it.label}
                    </>
                  )}
                </div>
              ))}
            </div>
            <span className="h3d-sparks">
              <i /><i /><i /><i /><i /><i />
            </span>
          </div>
          <div className="h3d-caps">
            {items.map((it, i) => (
              <div key={i} className="h3d-cap" style={{ animationName: `h3d-cap-${n}`, animationDelay: `${i * hold - cycle}s`, "--c": it.color || "#4F7CFF" }}>
                <small>
                  {nn(i)} / {String(n).padStart(2, "0")}
                </small>
                <b>{it.full || it.label}</b>
              </div>
            ))}
          </div>
          <span className="h3d-hint">Drag to spin · tap for a whirl</span>
        </HeroStage>
      </div>
    </section>
  );
}
