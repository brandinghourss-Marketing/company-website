// Site footer (redesign): CTA band with the reaching hand, link columns, and the giant cut-off
// "BRANDING HOURS" wordmark. Styles: footer.css. Ported from the prototype's footer().
import Link from "next/link";
import BhIcon from "@/Components/Icons/BhIcon";
import { SERVICES, WA } from "@/Components/Header/nav-data";
import "./footer.css";

const EMAIL = "contact@brandinghours.com";
const PHONE = "+91 98717 41353";
const TEL = "tel:+919871741353";
const ADDRESS = "Plot no 10, Ghyan Khand - 2, Shop - 3, Indirapuram, Ghaziabad, UP 201010, India";

const SHORT = {
  seo: "SEO, AEO & GEO",
  "social-media-marketing": "Social Media Marketing",
  "paid-media": "Paid Media Marketing",
  "web-dev": "Website Development",
  branding: "Branding, Design & Strategy",
  photography: "Photography",
  "hotstar-marketing": "Hotstar Marketing",
  "influencer-marketing": "Influencer Marketing",
};

const COMPANY = [
  ["About us", "/about/"],
  ["Services", "/services/"],
  ["Portfolio", "/portfolio/"],
  ["Blog", "/blog/"],
  ["FAQ", "/faq/"],
  ["Glossary", "/glossary/"],
  ["Contact", "/contact/"],
];

const REGIONS = [
  ["United States", "/us/"],
  ["United Kingdom", "/uk/"],
  ["Canada", "/ca/"],
  ["Australia", "/au/"],
];

const FB_PATH = '<path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V9H6.5v3.5H9V21h3.5v-8.5H15l.5-3.5h-3V6.8c0-.5.4-.8.8-.8H15z"/>';
const SOCIAL = [
  ["Instagram", "https://www.instagram.com/brandinghours_com/", "ig"],
  ["Facebook", "https://www.facebook.com/profile.php?id=61576789070336", null],
  ["YouTube", "https://www.youtube.com/@Brandinghourhours", "yt"],
  ["LinkedIn", "https://www.linkedin.com/company/107387708/", "li"],
  ["WhatsApp", WA, "wa"],
];

export default function Footer() {
  return (
    <footer className="site-foot">
      <section className="wrap fcta">
        <div className="fcta-txt">
          <p className="eyebrow">Partner with the Visionaries</p>
          <h2 className="h-xl">Ready to build something unforgettable?</h2>
          <p className="lead">
            We live for creating magical brand experiences — from the first spark to the final reveal.
          </p>
          <div className="row-btns">
            <Link className="btn btn-primary" href="/contact/">
              Contact Us <BhIcon name="arrow" />
            </Link>
            <p className="fcontact">
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a> <span aria-hidden="true">·</span> <a href={TEL}>{PHONE}</a>
            </p>
          </div>
        </div>
        <div className="hand hand-foot" aria-hidden="true">
          <img src="/assets/hands/hand-reach-cta.jpg" alt="" width="1000" height="1250" loading="lazy" decoding="async" />
        </div>
      </section>

      <div className="wrap fgrid">
        <div className="fbrand">
          <Link className="logo" href="/" aria-label="Branding Hours home">
            <img src="/assets/brand/logo-bh-light.png" alt="Branding Hours" width="168" height="50" loading="lazy" />
          </Link>
          <p>From vision to value</p>
          <div className="socials">
            {SOCIAL.map(([n, u, i]) => (
              <a key={n} href={u} target="_blank" rel="noopener noreferrer" aria-label={n}>
                {i ? (
                  <BhIcon name={i} />
                ) : (
                  <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: FB_PATH }} />
                )}
              </a>
            ))}
          </div>
        </div>
        <nav className="fcol" aria-label="Company">
          <p className="mono">Company</p>
          {COMPANY.map(([t, h]) => (
            <Link key={h} href={h}>
              {t}
            </Link>
          ))}
        </nav>
        <nav className="fcol" aria-label="Services">
          <p className="mono">Services</p>
          {SERVICES.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}/`}>
              {SHORT[s.slug]}
            </Link>
          ))}
        </nav>
        <div className="fcol fcol-find">
          <p className="mono">Find us</p>
          <address className="addr">{ADDRESS}</address>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <a href={TEL}>{PHONE}</a>
        </div>
        <nav className="fcol" aria-label="Regions we serve">
          <p className="mono">Regions we serve</p>
          {REGIONS.map(([t, h]) => (
            <Link key={h} href={h}>
              {t}
            </Link>
          ))}
        </nav>
      </div>

      <div className="wrap fbottom">
        <p>© {new Date().getFullYear()} Branding Hours. All rights reserved.</p>
        <p className="mono">Strategy · Design · Growth</p>
      </div>
      <div className="wordmark" aria-hidden="true">
        BRANDING HOURS
      </div>
    </footer>
  );
}
