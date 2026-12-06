// Portfolio (redesign). Copy: public/data/portfolio.json; layout: branding-hours-redesign/out/portfolio.html.
import Link from "next/link";
import portfolio from "../../../public/data/portfolio.json";
import landing from "../../../public/data/landing.json";
import FlickStage from "@/Components/Flick/FlickStage";
import BhIcon from "@/Components/Icons/BhIcon";
import { WA } from "@/Components/Header/nav-data";
import Results from "@/Components/Results/Results";
import WorkCard from "@/Components/Work/WorkCard";
import { PROJECTS, workSteps } from "@/Components/Work/work";

export const metadata = {
  title: "Portfolio | Branding Hours — Our Work & Client Results",
  description:
    "Explore the Branding Hours portfolio — branding, website development, paid media, and social media campaigns we've delivered for brands across India and beyond.",
  alternates: {
    canonical: "https://brandinghours.com/portfolio",
  },
  openGraph: {
    title: "Portfolio | Branding Hours — Our Work & Client Results",
    description:
      "Explore the Branding Hours portfolio — branding, web development, paid media, and social media campaigns we've delivered.",
    url: "https://brandinghours.com/portfolio",
  },
};

const plain = (s) => String(s).replace(/<[^>]+>/g, "");
const collab = plain(landing.collaborate.text);
const cut = collab.indexOf(". ") + 1;

// the H1 with its one accent word
function Title({ text, aw }) {
  const i = text.lastIndexOf(aw);
  if (i < 0) return text;
  return (
    <>
      {text.slice(0, i)}
      <em className="aw">{aw}</em>
      {text.slice(i + aw.length)}
    </>
  );
}

export default function PortfolioPage() {
  const { hero } = portfolio;
  return (
    <div className="bh-page">
      <div className="sky" aria-hidden="true" />
      <main id="main">
        <section className="phero">
          <div className="wrap phero-in">
            <div className="phero-txt">
              <p className="eyebrow">{hero.label}</p>
              <h1 className="h-xl">
                <Title text={hero.title} aw="Themselves" />
              </h1>
              <p className="lead">{hero.description}</p>
              <div className="row-btns">
                <Link className="btn btn-primary" href="/contact/">
                  Book a Free Consultation <BhIcon name="arrow" />
                </Link>
              </div>
            </div>
            <div className="hand hand-hero" aria-hidden="true">
              <img src="/assets/hands/hand-hold-card.jpg" alt="" width="1000" height="1250" fetchPriority="high" decoding="async" />
            </div>
          </div>
        </section>

        <FlickStage label="Projects" kind="card" head={<p className="eyebrow">{hero.label}</p>} steps={workSteps()} />

        <section className="sec">
          <div className="wrap">
            <div className="sec-head">
              <p className="giant-count reveal">
                <span className="num" data-count={PROJECTS.length} data-dec="0" data-pre="" data-suf="">
                  {PROJECTS.length}
                </span>
                <span className="mono">projects</span>
              </p>
            </div>
            <div className="grid g3 work-grid">
              {PROJECTS.map((p) => (
                <WorkCard key={p.name} p={p} />
              ))}
            </div>
          </div>
        </section>

        <Results />

        <section className="sec">
          <div className="wrap">
            <div className="glass band-in reveal">
              <h2 className="h-lg">{collab.slice(0, cut)}</h2>
              <p className="lead">{collab.slice(cut).trim()}</p>
              <div className="row-btns">
                <Link className="btn btn-primary" href="/contact/">
                  {landing.collaborate.buttonText} <BhIcon name="arrow" />
                </Link>
                <a className="btn btn-ghost" href={WA} target="_blank" rel="noopener">
                  <BhIcon name="wa" /> WhatsApp Us
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
