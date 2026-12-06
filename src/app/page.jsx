// Home (redesign). Copy comes from public/data/landing.json (the live site's text) and portfolio.json;
// the section order and look follow branding-hours-redesign/out/index.html.
import Link from "next/link";
import landing from "../../public/data/landing.json";
import { hreflangLanguages } from "@/lib/seo";
import FlickStage from "@/Components/Flick/FlickStage";
import { SCENES } from "@/Components/Scenes";
import BhIcon, { SERVICE_META } from "@/Components/Icons/BhIcon";
import Results from "@/Components/Results/Results";
import FaqList from "@/Components/Accordion/FaqList";
import { workSteps } from "@/Components/Work/work";

export const metadata = {
  alternates: {
    canonical: "https://brandinghours.com",
    languages: hreflangLanguages,
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: landing.faq.questions.map((q) => ({
    "@type": "Question",
    name: q.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: q.answer.replace(/<[^>]+>/g, ""),
    },
  })),
};

const plain = (s) => String(s).replace(/<[^>]+>/g, "");
const nn = (i) => String(i + 1).padStart(2, "0");
const items = landing.services.items;
const total = String(items.length).padStart(2, "0");
const NUMBER_WORDS = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];

// 1. Hero: one flick per service; the hand presses that service's tile. Step 1 carries the real H1.
const heroSteps = items.map((s, i) => {
  const m = SERVICE_META[s.slug];
  return {
    tag: i === 0 ? "h1" : "h2",
    title: i === 0 ? landing.hero.title : s.title,
    aw: i === 0 ? "Success" : m.aw,
    line2: i === 0 ? s.title : "",
    kicker: i === 0 ? landing.hero.subtitle : `Service ${nn(i)} / ${total}`,
    sub: s.description,
    icon: m.icon,
    accent: SCENES[m.scene].accent,
    info: { label: "What's included", items: s.pointers.slice(0, 3) },
    link: { href: `/services/${s.slug}/`, label: `Explore ${m.short}` },
  };
});
const heroTiles = items.map((s, i) => ({ icon: SERVICE_META[s.slug].icon, for: [i] }));

// 7. "Eight services. Count them.": one step per service with its accent (owner's decision, not a process)
const countSteps = items.map((s, i) => {
  const m = SERVICE_META[s.slug];
  return {
    kicker: `Service ${nn(i)} / ${total}`,
    title: s.title,
    aw: m.aw,
    sub: s.description,
    accent: SCENES[m.scene].accent,
    icon: m.icon,
    link: { href: `/services/${s.slug}/`, label: `Explore ${m.short}` },
  };
});
const countTiles = items.map((_, i) => ({ text: nn(i), for: [i] }));

// 4. statement: "At Branding Hours, design is … motion." + "Every solution …"
const collab = plain(landing.collaborate.text);
const cut = collab.indexOf(". ") + 1;
const [quote, quoteLead] = [collab.slice(0, cut), collab.slice(cut).trim()];

const toolName = (src) => {
  const f = src.split("/").pop().toLowerCase();
  const known = { adobe: "Adobe", semrush: "Semrush", blender: "Blender", wix: "Wix Studio", unreal: "Unreal Engine", figma: "Figma", webflow: "Webflow", shopify: "Shopify", wordpress: "WordPress" };
  const k = Object.keys(known).find((x) => f.startsWith(x));
  return k ? known[k] : "";
};

export default function Home() {
  const t = landing.tagline;
  return (
    <div className="bh-page">
      <div className="sky" aria-hidden="true" />
      <main id="main">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

        <FlickStage
          label="Our services"
          kind="press"
          hero
          tiles={heroTiles}
          steps={heroSteps}
          cta={
            <>
              <Link className="btn btn-primary" href="/contact/">
                {landing.hero.buttonText.replace(/\s*↗$/, "")} <BhIcon name="arrow" />
              </Link>
              <Link className="btn btn-ghost" href="/services/">
                Explore services <BhIcon name="right" />
              </Link>
            </>
          }
        />

        {/* 2. vision / statement */}
        <section className="sec" id="vision">
          <div className="wrap split">
            <div className="reveal">
              <h2 className="h-lg">
                {t.prefix} {t.highlightText.replace(/Victory$/, "")}
                <em className="aw">Victory</em> {t.suffix}
              </h2>
              <p className="lead">{t.description}</p>
            </div>
            <div className="hand hand-side" aria-hidden="true">
              <img src="/assets/hands/hand-spark.jpg" alt="" width="1000" height="1250" loading="lazy" decoding="async" />
            </div>
          </div>
        </section>

        {/* 3. services grid */}
        <section className="sec">
          <div className="wrap">
            <p className="eyebrow">{landing.services.subtitle}</p>
            <div className="sec-head">
              <h2 className="h-lg">{landing.services.title}</h2>
              <Link className="link-more mono" href="/services/">
                All services →
              </Link>
            </div>
            <div className="grid g2">
              {items.map((s, i) => (
                <Link
                  key={s.slug}
                  className={`glass card svc-card reveal${s.slug === "web-dev" ? " is-active" : ""}`}
                  href={`/services/${s.slug}/`}
                >
                  <div className="card-top">
                    <span className="tile">
                      <BhIcon name={SERVICE_META[s.slug].icon} />
                    </span>
                    <span className="mono">
                      {nn(i)} / {total}
                    </span>
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                  <span className="more mono">Learn More →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 4. statement */}
        <section className="sec quote">
          <div className="wrap reveal">
            <p className="h-lg">{quote}</p>
            <p className="lead">{quoteLead}</p>
            <Link className="btn btn-ghost" href="/contact/">
              {landing.collaborate.buttonText} <BhIcon name="arrow" />
            </Link>
          </div>
        </section>

        {/* 5. Work: the hand holds each project's screenshot */}
        <FlickStage
          label="Our work"
          kind="card"
          id="work"
          head={
            <>
              <p className="eyebrow">Our Work</p>
              <h2>
                Brands We&apos;ve <em className="aw">Transformed</em>
              </h2>
            </>
          }
          steps={workSteps()}
          cta={
            <Link className="btn btn-primary" href="/portfolio/">
              View All Projects <BhIcon name="arrow" />
            </Link>
          }
        />

        {/* 6. results */}
        <Results />

        {/* 7. eight services, counted */}
        <FlickStage
          label="Our services, counted"
          kind="count"
          head={
            <>
              <p className="eyebrow">What We Do</p>
              <h2>
                {NUMBER_WORDS[items.length] || items.length} services. <em className="aw">Count</em> them.
              </h2>
            </>
          }
          tiles={countTiles}
          steps={countSteps}
        />

        {/* 8. tools */}
        <section className="sec">
          <div className="wrap">
            <p className="eyebrow">{landing.tools.subtitle}</p>
            <h2 className="h-lg reveal">{landing.tools.title}</h2>
            <ul className="tools reveal">
              {landing.tools.icons.map((src) => (
                <li key={src} className="glass">
                  <img src={src} alt={toolName(src)} loading="lazy" decoding="async" />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 9. FAQ */}
        <section className="sec">
          <div className="wrap split-faq">
            <div>
              <p className="eyebrow">{landing.faq.subtitle}</p>
              <h2 className="h-lg reveal">
                Got Questions? We&apos;ve Got <em className="aw">Answers</em>.
              </h2>
              <p className="lead">{landing.faq.description}</p>
              <Link className="link-more mono" href="/faq/">
                More answers →
              </Link>
            </div>
            <FaqList items={landing.faq.questions} />
          </div>
        </section>
        {/* 10. CTA: the house footer opens with "Ready to build something unforgettable?" */}
      </main>
    </div>
  );
}
