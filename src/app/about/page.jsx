// About (redesign). Copy: public/data/about.json; layout: branding-hours-redesign/out/about.html.
import Link from "next/link";
import about from "../../../public/data/about.json";
import FlickStage from "@/Components/Flick/FlickStage";
import VisionGlobe from "@/Components/Vision/VisionGlobe";
import BhIcon from "@/Components/Icons/BhIcon";
import { WA } from "@/Components/Header/nav-data";

export const metadata = {
  title: "About Branding Hours | Digital Marketing & Branding Agency",
  description:
    "Meet Branding Hours — a full-service digital growth agency in India. Learn about our vision, our process, and how we help brands grow with SEO, paid media, web development, and branding.",
  alternates: {
    canonical: "https://brandinghours.com/about",
  },
  openGraph: {
    title: "About Branding Hours | Digital Marketing & Branding Agency",
    description:
      "Meet Branding Hours — a full-service digital growth agency in India. Our vision, our process, and how we help brands grow.",
    url: "https://brandinghours.com/about",
  },
};

const nn = (i) => String(i + 1).padStart(2, "0");
const { landing, process, vision } = about;

// "01. You Discovered Us ✨" -> "You Discovered Us" (the number moves to the kicker, the emoji is dropped)
const stepTitle = (q) => q.replace(/^\d+\.\s*/, "").replace(/[^\p{L}\p{N}\s'’&-]+$/u, "").trim();
const PROCESS_AW = ["Discovered", "Feed", "Buzz"];
const PROCESS_ICON = ["search", "insta", "mega"];

const processSteps = process.steps.map((s, i) => ({
  kicker: `Step ${nn(i)}`,
  title: stepTitle(s.question),
  aw: PROCESS_AW[i],
  sub: s.answer,
}));
const processTiles = process.steps.map((_, i) => ({ icon: PROCESS_ICON[i] || "spark", for: [i] }));

// Vision: one line per step; the globe (VisionGlobe) lights one more market per step instead of a hand
const visionSteps = vision.content.map((v, i) => ({ kicker: `Vision · ${nn(i)}`, title: v, pose: null }));

// the H1 with its one accent word
function Title({ text, aw }) {
  const i = text.indexOf(aw);
  if (i < 0) return text;
  return (
    <>
      {text.slice(0, i)}
      <em className="aw">{aw}</em>
      {text.slice(i + aw.length)}
    </>
  );
}

export default function AboutPage() {
  return (
    <div className="bh-page">
      <div className="sky" aria-hidden="true" />
      <main id="main">
        <section className="phero">
          <div className="wrap phero-in">
            <div className="phero-txt">
              <p className="eyebrow">{landing.subtitle}</p>
              <h1 className="h-xl">
                <Title text={landing.title} aw="Strategy" />
              </h1>
              <p className="lead">{landing.description}</p>
              <div className="row-btns">
                <Link className="btn btn-primary" href="/contact/">
                  Book a Free Consultation <BhIcon name="arrow" />
                </Link>
              </div>
            </div>
            <div className="hand hand-hero" aria-hidden="true">
              <img src="/assets/hands/hand-spark-800.webp" alt="" width="1000" height="1250" fetchPriority="high" decoding="async" />
            </div>
          </div>
        </section>

        <FlickStage
          label={process.subtitle}
          kind="palm"
          head={
            <>
              <p className="eyebrow">{process.title}</p>
              <h2>{process.subtitle}</h2>
            </>
          }
          tiles={processTiles}
          steps={processSteps}
          autoplay={4000}
        />

        <FlickStage
          label={vision.title}
          kind="card"
          className="fs-vision"
          head={<p className="eyebrow">{vision.title}</p>}
          scene={<VisionGlobe />}
          steps={visionSteps}
          autoplay={4000}
        />

        <section className="sec">
          <div className="wrap">
            <div className="glass band-in reveal">
              <h2 className="h-lg">{vision.callToAction.subtitle}</h2>
              <div className="row-btns">
                <Link className="btn btn-primary" href="/contact/">
                  {vision.callToAction.buttonText} <BhIcon name="arrow" />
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
