// Home (redesign). Copy comes from public/data/landing.json (the live site's text) and portfolio.json;
// the section order and look follow branding-hours-redesign/out/index.html.
import Link from "next/link";
import landing from "../../public/data/landing.json";
import { hreflangLanguages } from "@/lib/seo";
import { webp } from "@/lib/img";
import Hero3D from "@/Components/Hero3D/Hero3D";
import ServiceMotion from "@/Components/Motion/ServiceMotion";
import { MOTION_KIND } from "@/Components/Motion/motion-data";
import WorkRail from "@/Components/Rails/WorkRail";
import "@/Components/Rails/rails.css";
import BhIcon, { SERVICE_META } from "@/Components/Icons/BhIcon";
import Results from "@/Components/Results/Results";
import FaqList from "@/Components/Accordion/FaqList";
import JourneyTeaser from "@/Components/Journey/JourneyTeaser";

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

// 1. Hero: the 8 services orbit the hand in 3D; each takes the front in turn (owner, Dec 2026: no pinned stages)
const ORBIT_COLORS = ["#4F7CFF", "#00D4FF", "#F5A623", "#8B5CF6", "#FF6B6B", "#00D4FF", "#4F7CFF", "#F5A623"];
const ORBIT_LABELS = ["SEO", "Social", "Ads", "Web", "Brand", "Photo", "OTT", "Creators"];
const orbit = items.map((s, i) => ({ kind: MOTION_KIND[s.slug], label: ORBIT_LABELS[i] || SERVICE_META[s.slug].short, full: s.title, color: ORBIT_COLORS[i % 8] }));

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

        <Hero3D
          label="Our services"
          eyebrow={landing.hero.subtitle}
          title={
            <h1>
              {landing.hero.title.replace(/s*Success.$/, "")} <em className="aw">Success.</em>
            </h1>
          }
          items={orbit}
          cta={
            <>
              <Link className="btn btn-primary" href="/contact/">
                {landing.hero.buttonText.replace(/s*↗$/, "")} <BhIcon name="arrow" />
              </Link>
              <Link className="btn btn-ghost" href="#work">
                See our work <BhIcon name="right" />
              </Link>
            </>
          }
          jump={[
            { href: "#services", label: "Services" },
            { href: "#work", label: "Work" },
            { href: "#results", label: "Results" },
            { href: "#tools", label: "Tools" },
            { href: "#faq", label: "FAQs" },
          ]}
        />

        {/* 1b. founder journey hook: a bright road band right after the hero; the full ride is /journey/ */}
        <JourneyTeaser />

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
              <img src="/assets/hands/hand-spark-800.webp" alt="" width="1000" height="1250" loading="lazy" decoding="async" />
            </div>
          </div>
        </section>

        {/* 3. services: one sideways swipe row, each card plays its motion graphic; never holds the page scroll */}
        <section className="sec" id="services">
          <div className="wrap">
            <p className="eyebrow">{landing.services.subtitle}</p>
            <div className="svr-head">
              <h2 className="h-lg">{landing.services.title}</h2>
              <span className="svr-hint">
                Swipe for all {items.length} · <Link href="/services/">All services →</Link>
              </span>
            </div>
            <div className="svr">
              {items.map((s, i) => (
                <Link key={s.slug} className="svr-card" href={`/services/${s.slug}/`}>
                  <ServiceMotion slug={s.slug} />
                  <span className="mono">
                    <span>
                      {nn(i)} / {total}
                    </span>
                    <BhIcon name={SERVICE_META[s.slug].icon} />
                  </span>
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

        {/* 5. Work: projects in one line; a number or the arrows flick the next one to the front */}
        <WorkRail
          id="work"
          head={
            <>
              <p className="eyebrow">Our Work</p>
              <h2 className="h-lg">
                Brands We&apos;ve <em className="aw">Transformed</em>
              </h2>
            </>
          }
          cta={
            <Link className="btn btn-primary" href="/portfolio/">
              View All Projects <BhIcon name="arrow" />
            </Link>
          }
        />

        {/* 6. results */}
        <Results />

        {/* 8. tools */}
        <section className="sec" id="tools">
          <div className="wrap">
            <p className="eyebrow">{landing.tools.subtitle}</p>
            <h2 className="h-lg reveal">{landing.tools.title}</h2>
            <ul className="tools reveal">
              {landing.tools.icons.map((src) => (
                <li key={src} className="glass">
                  <img src={/\.svg$/.test(src) ? src : webp(src, 360)} alt={toolName(src)} loading="lazy" decoding="async" />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 9. FAQ */}
        <section className="sec" id="faq">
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
