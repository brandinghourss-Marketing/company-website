// TEMPORARY review page for the redesign foundation (phase 1). Delete before launch.
// Not in sitemap.js, and marked noindex/nofollow below.
import Link from "next/link";
import landing from "../../../public/data/landing.json";
import FlickStage from "@/Components/Flick/FlickStage";
import { ServiceScene, SCENES } from "@/Components/Scenes";
import BhIcon, { SERVICE_META } from "@/Components/Icons/BhIcon";
import { WA } from "@/Components/Header/nav-data";

export const metadata = {
  title: "Redesign demo (internal) | Branding Hours",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

const nn = (i) => String(i + 1).padStart(2, "0");
const items = landing.services.items;
const bySlug = Object.fromEntries(items.map((s) => [s.slug, s]));

// Home hero: one flick per service, the hand presses the service's tile (prototype: home heroStage)
const heroSteps = items.map((s, i) => {
  const m = SERVICE_META[s.slug];
  return {
    tag: i === 0 ? "h1" : "h2",
    title: i === 0 ? landing.hero.title : s.title,
    aw: i === 0 ? "Success" : m.aw,
    line2: i === 0 ? s.title : "",
    kicker: i === 0 ? landing.hero.subtitle : `Service ${nn(i)} / ${String(items.length).padStart(2, "0")}`,
    sub: s.description,
    icon: m.icon,
    accent: SCENES[m.scene].accent,
    info: { label: "What's included", items: s.pointers.slice(0, 3) },
    link: { href: `/services/${s.slug}/`, label: `Explore ${m.short}` },
  };
});
const heroTiles = items.map((s, i) => ({ icon: SERVICE_META[s.slug].icon, for: [i] }));

// SEO service hero: the SVG scene instead of the hand (prototype: SVC_FLICK.seo)
const seo = bySlug.seo;
const sentences = seo.directAnswer.split(/(?<=\.)\s+(?=[A-Z])/);
const SEO_FLICK = [
  ["SEO", [0, 3, 4, 5, 6], 0],
  ["AEO", [1, 7], 1],
  ["GEO", [2, 8], 2],
];
const seoSteps = SEO_FLICK.map(([title, inc, si], gi) => ({
  kicker: `${SCENES.seo.steps[gi]} · ${nn(gi)}`,
  title,
  pose: null,
  sub: sentences[si],
  info: { label: "What's included", items: inc.map((j) => seo.pointers[j]) },
}));

export default function RedesignDemo() {
  return (
    <div className="bh-page">
      <div className="sky" aria-hidden="true" />
      <main id="main">
        <FlickStage
          label="Our services"
          kind="press"
          hero
          tiles={heroTiles}
          steps={heroSteps}
          cta={
            <>
              <Link className="btn btn-primary" href="/contact/">
                Let&apos;s Collaborate <BhIcon name="arrow" />
              </Link>
              <Link className="btn btn-ghost" href="/services/">
                Explore services <BhIcon name="right" />
              </Link>
            </>
          }
        />

        <section className="sec">
          <div className="wrap narrow">
            <p className="eyebrow">Phase 1 review</p>
            <h2 className="h-lg">
              Foundation <em className="aw">demo</em>
            </h2>
            <p className="lead">
              Above: the home hero stage (eight services, the pressing hand). Below: a service hero stage with the
              animated SEO scene. Each flick of the wheel or swipe moves one step. This page is temporary and is not
              indexed.
            </p>
          </div>
        </section>

        <FlickStage
          label={seo.title}
          kind="press"
          className="svc-seo"
          scene={<ServiceScene name="seo" />}
          head={
            <>
              <p className="crumbs mono">
                <Link href="/services/">Our Services</Link> / 01
              </p>
              <h2>
                SEO, AEO &amp; <em className="aw">GEO</em>
              </h2>
            </>
          }
          steps={seoSteps}
          cta={
            <>
              <Link className="btn btn-primary" href="/contact/">
                Book a Free Consultation <BhIcon name="arrow" />
              </Link>
              <a className="btn btn-ghost" href={WA} target="_blank" rel="noopener">
                <BhIcon name="wa" /> WhatsApp Us
              </a>
            </>
          }
        />

        <section className="sec">
          <div className="wrap narrow">
            <p className="eyebrow">End of demo</p>
            <p className="lead">The footer below is the new house footer.</p>
          </div>
        </section>
      </main>
    </div>
  );
}
