// /services/ body (server component): a 3-step hero flick, the 8 service cards, then the CTA.
// Layout follows the approved prototype (branding-hours-redesign/out/services.html).
import Link from "next/link";
import FlickStage from "@/Components/Flick/FlickStage";
import BhIcon, { SERVICE_META } from "@/Components/Icons/BhIcon";
import ServiceMixer from "@/Components/Play/ServiceMixer";
import { Eyebrow, ServiceForm, WaButton } from "./parts";
import { SERVICES, TOTAL, nn } from "./services-data";
import landing from "../../../public/data/landing.json";
import "./services.css";

const REGIONS = [
  ["/us/", "United States"],
  ["/uk/", "United Kingdom"],
  ["/ca/", "Canada"],
  ["/au/", "Australia"],
];

const steps = [
  {
    tag: "h1",
    kicker: "Our Services",
    title: "What We Do Best",
    aw: "Best",
    sub: "From strategy to execution — we deliver end-to-end digital solutions that drive growth.",
    icon: "spark",
    info: { label: `${TOTAL} services`, items: SERVICES.map((s) => SERVICE_META[s.slug].short) },
  },
  {
    kicker: "Regions",
    title: "Regions we serve",
    icon: "globe",
    info: { label: "Dedicated pages", items: REGIONS.map((r) => r[1]) },
    link: { href: REGIONS[0][0], label: REGIONS[0][1] },
  },
  {
    kicker: "Get In Touch",
    title: "Book a Free Consultation",
    icon: "phone",
    sub: "Tell us about your project and we'll get back to you within 24 hours.",
    link: { href: "/contact/", label: "Contact" },
  },
];

export default function ServicesHub() {
  return (
    <div className="bh-page sv-page">
      <div className="sky" aria-hidden="true" />
      <main id="main">
        <FlickStage
          label="What We Do Best"
          kind="press"
          hero
          tiles={steps.map((s, i) => ({ icon: s.icon, for: [i] }))}
          steps={steps}
          cta={
            <>
              <a className="btn btn-primary" href="#consult">
                Book a Free Consultation <BhIcon name="arrow" />
              </a>
              <WaButton />
            </>
          }
        />

        <section className="sec" aria-label="All services">
          <div className="wrap">
            <Eyebrow>{landing.services.subtitle}</Eyebrow>
            <h2 className="h-lg reveal">{landing.services.title}</h2>
            <div className="sv-grid g2">
              {SERVICES.map((s, i) => {
                const m = SERVICE_META[s.slug];
                return (
                  <Link key={s.slug} href={`/services/${s.slug}/`} className={`glass card sv-card svc-${m.scene} reveal`}>
                    <div className="sv-card-top">
                      <span className="tile">
                        <BhIcon name={m.icon} />
                      </span>
                      <span className="mono">
                        {nn(i)} / {TOTAL}
                      </span>
                    </div>
                    <h3>{s.title}</h3>
                    <p>{s.description}</p>
                    <span className="sv-more mono">Explore {m.short} →</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <section className="sec" aria-label="Build your mix">
          <div className="wrap">
            <ServiceMixer />
          </div>
        </section>

        <section className="sec sv-cta" id="consult">
          <div className="wrap sv-split">
            <div className="reveal">
              <Eyebrow>Ready to get started?</Eyebrow>
              <h2 className="h-xl">
                Let&apos;s Build Something <em className="aw">Great</em>
              </h2>
              <p className="lead">Tell us about your project and we&apos;ll get back to you within 24 hours.</p>
              <div className="row-btns">
                <Link className="btn btn-primary" href="/contact/">
                  Let&apos;s Collaborate! <BhIcon name="arrow" />
                </Link>
                <WaButton label="Chat on WhatsApp" />
              </div>
              <p className="mono sv-regions-label">Regions we serve</p>
              <div className="chips">
                {REGIONS.map(([href, name]) => (
                  <Link key={href} className="chip" href={href}>
                    {name} →
                  </Link>
                ))}
              </div>
            </div>
            <ServiceForm heading="Tell us about your project" />
          </div>
        </section>
      </main>
    </div>
  );
}
