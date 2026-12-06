// Region landing (/us/, /uk/, /ca/, /au/). Redesign: the hero is a palm flick stage whose 3 steps are the
// region's 3 local reasons (the open hand holds three glass tiles); the page H1 sits above the steps.
// Metadata, canonical, hreflang and JSON-LD come from src/lib/seo.js via the page files.
import Link from "next/link";
import landing from "../../../public/data/landing.json";
import countries from "../../../public/data/countries.json";
import FlickStage from "@/Components/Flick/FlickStage";
import PageShell from "@/Components/InnerPages/PageShell";
import FaqList from "@/Components/InnerPages/FaqList";
import BhIcon, { SERVICE_META } from "@/Components/Icons/BhIcon";
import { nn } from "@/Components/InnerPages/helpers";

const services = landing.services.items;
const WA_REGION = "https://wa.me/919871741353?text=Hi%2C%20I'm%20interested%20in%20your%20services";
// the one accent word of each region's H1
const AW = { us: "Partner", uk: "Online", ca: "Results", au: "Profitably" };
const REASON_ICON = ["clock", "globe", "coin"];

function Accent({ text, word }) {
  const bare = (w) => w.replace(/[^\p{L}\p{N}]+$/u, "");
  let done = false;
  const words = text.split(" ");
  return words.map((w, i) => {
    const on = !done && word && bare(w) === word;
    if (on) done = true;
    return (
      <span key={i}>
        {on ? <em className="aw">{w}</em> : w}
        {i < words.length - 1 ? " " : null}
      </span>
    );
  });
}

export default function CountryLanding({ data }) {
  const steps = data.localPoints.map((pt, i) => ({ kicker: `${data.name} · ${nn(i)}`, title: pt.title, sub: pt.text, icon: REASON_ICON[i] || "spark" }));
  const tiles = steps.map((s, i) => ({ icon: s.icon, for: [i] }));
  const otherRegions = Object.values(countries).filter((c) => c.code !== data.code);

  return (
    <PageShell>
      <FlickStage
        label={data.hero.label}
        kind="palm"
        hero
        tiles={tiles}
        steps={steps}
        head={
          <>
            <p className="eyebrow">{data.hero.label}</p>
            <h1 className="ip-hero-h1">
              <Accent text={data.hero.title} word={AW[data.code]} />
            </h1>
          </>
        }
        cta={
          <>
            <Link className="btn btn-primary" href="/contact/">
              Book a Free Consultation <BhIcon name="arrow" />
            </Link>
            <a className="btn btn-ghost" href={WA_REGION} target="_blank" rel="noopener noreferrer">
              <BhIcon name="wa" /> WhatsApp Us
            </a>
          </>
        }
      />

      {/* Intro */}
      <section className="sec">
        <div className="wrap">
          <p className="lead reveal">{data.hero.description}</p>
          <p className="ip-lead-wide reveal">{data.intro}</p>
        </div>
      </section>

      {/* Services */}
      <section className="sec">
        <div className="wrap">
          <p className="eyebrow">What We Do</p>
          <h2 className="h-lg reveal">Services for {data.name} Brands</h2>
          <div className="ip-grid g4">
            {services.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}/`} className="glass card ip-svc reveal">
                <span className="tile">
                  <BhIcon name={SERVICE_META[s.slug]?.icon || "spark"} />
                </span>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
                <span className="ip-more mono">Learn more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="sec">
        <div className="wrap ip-split-faq">
          <div>
            <p className="eyebrow">{data.name}</p>
            <h2 className="h-lg reveal">Frequently Asked Questions</h2>
          </div>
          <FaqList items={data.faqs} />
        </div>
      </section>

      {/* CTA */}
      <section className="sec">
        <div className="wrap">
          <div className="glass ip-band reveal">
            <p className="eyebrow">Ready to grow in {data.name}?</p>
            <h2 className="h-xl">
              Let&apos;s build something <em className="aw">great</em> together.
            </h2>
            <div className="row-btns">
              <Link className="btn btn-primary" href="/contact/">
                Book a Free Consultation <BhIcon name="arrow" />
              </Link>
              <a className="btn btn-ghost" href={WA_REGION} target="_blank" rel="noopener noreferrer">
                <BhIcon name="wa" /> WhatsApp Us
              </a>
            </div>
            <p className="chips">
              {otherRegions.map((c) => (
                <Link key={c.code} className="chip" href={`/${c.code}/`}>
                  {c.name} →
                </Link>
              ))}
            </p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
