"use client";
/* ContactGuide: the Contact hero scene. "Maya", a 3D guide on a glossy glass pedestal (guide-scene.js, three.js,
 * loaded on demand), gestures with every hero step: waves hello (step 1), presents the ways to reach us (step 2),
 * points down to the form (step 3). A glass speech bubble says what to do next, with buttons that scroll to the
 * form / contact info or open phone, email and WhatsApp. Her head follows the pointer.
 * Once the hero has scrolled away, GuideDock (below) keeps a small "Maya" button at the bottom-left that opens the
 * same shortcuts, so she keeps guiding through the rest of the page.
 * FlickStage injects `step`. Without WebGL the bubble still shows; with prefers-reduced-motion she renders still.
 */
import { useEffect, useRef, useState } from "react";
import BhIcon from "@/Components/Icons/BhIcon";
import { WA } from "@/Components/Header/nav-data";
import { CONTACT } from "./contact-data";
import "./guide.css";

const GESTURE = ["wave", "present", "point"];
const LINES = [
  { hi: "Hi, I'm Maya 👋", text: "I'll show you around. Tell us about your project and the team replies within 24 hours.", acts: ["form", "info"] },
  { hi: "Prefer to talk?", text: "Call, email or WhatsApp us. Every way to reach the team is right here.", acts: ["call", "wa", "mail"] },
  { hi: "Ready when you are", text: "The form is just below. It takes about a minute.", acts: ["form"] },
];

// scroll to a section and make it glow for a moment
export function guideTo(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const target = id === "contact-info" ? el.closest(".ip-split > div") || el : el;
  target.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  target.classList.remove("ip-spot");
  void target.offsetWidth;
  target.classList.add("ip-spot");
  setTimeout(() => target.classList.remove("ip-spot"), 2600);
}

export function GuideActions({ acts, onDone }) {
  const A = {
    form: (
      <button key="form" type="button" className="cg-act cg-main" onClick={() => { guideTo("form"); onDone?.(); }}>
        <BhIcon name="pen" /> Fill the form
      </button>
    ),
    info: (
      <button key="info" type="button" className="cg-act" onClick={() => { guideTo("contact-info"); onDone?.(); }}>
        <BhIcon name="pin" /> Contact info
      </button>
    ),
    call: (
      <a key="call" className="cg-act" href={CONTACT.tel}>
        <BhIcon name="phone" /> Call
      </a>
    ),
    wa: (
      <a key="wa" className="cg-act" href={WA} target="_blank" rel="noopener noreferrer">
        <BhIcon name="wa" /> WhatsApp
      </a>
    ),
    mail: (
      <a key="mail" className="cg-act" href={`mailto:${CONTACT.email}`}>
        <BhIcon name="mail" /> Email
      </a>
    ),
  };
  return <div className="cg-acts">{acts.map((a) => A[a])}</div>;
}

export default function ContactGuide({ step = 0 }) {
  const cvs = useRef(null);
  const api = useRef(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const s = step % LINES.length;

  useEffect(() => {
    const c = cvs.current;
    if (!c) return;
    let dead = false, io, onMove;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    import("./guide-scene")
      .then(({ createGuide }) => {
        if (dead) return;
        const g = createGuide(c, {
          onReady: () => {
            if (dead) return;
            setReady(true);
            if (still) setTimeout(() => g.pause(), 900);
          },
        });
        api.current = g;
        g.setGesture(GESTURE[s]);
        // only animate while visible
        io = new IntersectionObserver(([e]) => (e.isIntersecting && !still ? g.resume() : g.pause()));
        io.observe(c);
        if (matchMedia("(pointer:fine)").matches) {
          onMove = (e) => g.setLook((e.clientX / innerWidth) * 2 - 1, -((e.clientY / innerHeight) * 2 - 1));
          addEventListener("pointermove", onMove, { passive: true });
        }
      })
      .catch(() => setFailed(true));
    return () => {
      dead = true;
      io?.disconnect();
      if (onMove) removeEventListener("pointermove", onMove);
      api.current?.dispose();
      api.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    api.current?.setGesture(GESTURE[s]);
  }, [s]);

  const line = LINES[s];
  return (
    <div className={`cg${ready ? " is-ready" : ""}${failed ? " is-failed" : ""}`}>
      <div className="cg-gloss" aria-hidden="true" />
      <canvas ref={cvs} className="cg-c" aria-hidden="true" />
      {!ready && !failed ? <div className="cg-load" aria-hidden="true"><i /></div> : null}
      <div key={s} className="cg-bubble glass" role="status" aria-live="polite">
        <b>{line.hi}</b>
        <p>{line.text}</p>
        <GuideActions acts={line.acts} />
      </div>
    </div>
  );
}
