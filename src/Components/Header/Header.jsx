"use client";
// Site header (redesign): glass pill nav with a Services dropdown, gradient CTA, and a full-screen
// glass menu on phones/tablets (< 1080 px). Styles: header.css. Ported from the prototype's nav().
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import BhIcon, { SERVICE_META } from "@/Components/Icons/BhIcon";
import { SERVICES, WA } from "./nav-data";
import "./header.css";


const NAV = [
  { name: "About", href: "/about/", key: "about" },
  { name: "Services", href: "/services/", key: "services" },
  { name: "Work", href: "/portfolio/", key: "portfolio" },
  { name: "Insights", href: "/blog/", key: "blog" },
  { name: "Contact", href: "/contact/", key: "contact" },
];

// Pages whose first section is dark and runs under the header. Everywhere else (legacy white pages)
// the header is solid from the top.
const OVERLAY = ["/", "/redesign-demo/"];
const norm = (p) => (p.endsWith("/") ? p : p + "/");

export default function Header() {
  const pathname = norm(usePathname() || "/");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headRef = useRef(null);
  const burgerRef = useRef(null);
  const section = pathname.split("/")[1] || "";
  const overlay = OVERLAY.includes(pathname);

  // solid background once the page scrolls
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // real header height -> --head-h (flick stages start their pinned content below it)
  useEffect(() => {
    const el = headRef.current;
    if (!el) return;
    const set = () => document.documentElement.style.setProperty("--head-h", el.offsetHeight + "px");
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // menu: lock page scroll, Escape closes, closes when the desktop nav appears, closes on navigation
  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        burgerRef.current?.focus();
      }
    };
    const mq = window.matchMedia("(min-width:1080px)");
    const onMq = (e) => e.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
      document.body.classList.remove("menu-open");
    };
  }, [open]);
  useEffect(() => setOpen(false), [pathname]);

  const cur = (key) => (section === key ? { "aria-current": "page" } : {});
  const close = () => setOpen(false);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header
        ref={headRef}
        className={`site-head${overlay ? "" : " is-solid"}${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}
      >
        <div className="wrap head-in">
          <Link className="logo" href="/" aria-label="Branding Hours home">
            <img src="/assets/brand/logo-bh-light.png" alt="Branding Hours" width="168" height="50" />
          </Link>

          <nav className="pill-nav glass" aria-label="Main">
            <Link href={NAV[0].href} {...cur("about")}>
              {NAV[0].name}
            </Link>
            <div className="dd">
              <Link href="/services/" aria-haspopup="true" {...cur("services")}>
                Services <span className="caret" aria-hidden="true">▾</span>
              </Link>
              <div className="dd-menu glass">
                {SERVICES.map((s) => (
                  <Link key={s.slug} href={`/services/${s.slug}/`}>
                    <BhIcon name={SERVICE_META[s.slug].icon} />
                    <span>{s.name}</span>
                  </Link>
                ))}
                <Link className="dd-all" href="/services/">
                  All services →
                </Link>
              </div>
            </div>
            {NAV.slice(2).map((n) => (
              <Link key={n.key} href={n.href} {...cur(n.key)}>
                {n.name}
              </Link>
            ))}
          </nav>

          <Link className="btn btn-primary head-cta" href="/contact/">
            Book a Free Consultation <BhIcon name="arrow" />
          </Link>

          <button
            ref={burgerRef}
            className="burger"
            type="button"
            aria-expanded={open}
            aria-controls="mmenu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <div className="mmenu" id="mmenu" hidden={!open} data-lenis-prevent onClick={(e) => e.target.closest("a") && close()}>
        <nav className="wrap mm-in" aria-label="Mobile">
          <Link href="/">Home</Link>
          <Link href="/about/">About</Link>
          <details>
            <summary>Services</summary>
            <div className="mm-sub">
              <Link href="/services/">All services</Link>
              {SERVICES.map((s) => (
                <Link key={s.slug} href={`/services/${s.slug}/`}>
                  {s.name}
                </Link>
              ))}
            </div>
          </details>
          <Link href="/portfolio/">Work</Link>
          <Link href="/blog/">Insights</Link>
          <Link href="/faq/">FAQ</Link>
          <Link href="/glossary/">Glossary</Link>
          <Link href="/contact/">Contact</Link>
          <div className="mm-cta">
            <Link className="btn btn-primary" href="/contact/">
              Book a Free Consultation <BhIcon name="arrow" />
            </Link>
            <a className="btn btn-ghost" href={WA} target="_blank" rel="noopener">
              <BhIcon name="wa" /> WhatsApp Us
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
