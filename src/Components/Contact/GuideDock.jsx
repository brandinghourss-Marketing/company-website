"use client";
// GuideDock: after the Contact hero scrolls away, Maya (portrait) waits at the bottom-left. Tapping her opens a glass
// card with the page shortcuts: the form, contact info, call, WhatsApp, email, back to top. On phones the button
// shrinks to her round portrait so it never covers the form fields.
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import BhIcon from "@/Components/Icons/BhIcon";
import { GuideActions } from "./ContactGuide";
import "./guide.css";

export default function GuideDock() {
  const [show, setShow] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const hero = document.querySelector(".fstage.is-hero");
    const io1 = hero ? new IntersectionObserver(([e]) => setShow(!e.isIntersecting), { threshold: 0.15 }) : null;
    hero && io1.observe(hero);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => { io1?.disconnect(); removeEventListener("keydown", onKey); };
  }, []);

  const [host, setHost] = useState(null);
  useEffect(() => setHost(document.body), []);
  const visible = show;
  if (!host) return null;
  // portalled to <body> so no stacking context on the page (main, footer) can cover it
  return createPortal(
    <div className={`gd${visible ? " is-on" : ""}${open ? " is-open" : ""}`} aria-hidden={visible ? undefined : "true"}>
      {open ? (
        <div className="gd-card glass" id="gd-card">
          <b>Need a hand?</b>
          <p>Jump to any part of the page.</p>
          <GuideActions acts={["form", "info", "call", "wa", "mail"]} onDone={() => setOpen(false)} />
          <button type="button" className="gd-top" onClick={() => { scrollTo({ top: 0, behavior: "smooth" }); setOpen(false); }}>
            Back to top ↑
          </button>
        </div>
      ) : null}
      <button
        type="button"
        className="gd-btn"
        aria-expanded={open}
        aria-controls="gd-card"
        tabIndex={visible ? 0 : -1}
        onClick={() => setOpen((o) => !o)}
      >
        <img src="/assets/3d/maya-face.webp" alt="" width="96" height="96" />
        <span>{open ? "Close" : "Ask Maya"}</span>
        {open ? null : <BhIcon name="spark" />}
      </button>
    </div>,
    host
  );
}
