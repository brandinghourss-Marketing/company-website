// FAQ page body (redesign): 3-step palm hero (H1 + the first two questions), then every question as a
// native <details> accordion and the "still have a question" band. Server component, works without JS.
import Link from "next/link";
import FlickStage from "@/Components/Flick/FlickStage";
import PageShell from "@/Components/InnerPages/PageShell";
import FaqList from "@/Components/InnerPages/FaqList";
import FaqSearch from "@/Components/Play/FaqSearch";
import BhIcon from "@/Components/Icons/BhIcon";
import { WA } from "@/Components/Header/nav-data";
import { nn } from "@/Components/InnerPages/helpers";

export default function FaqAccordion({ data }) {
  const icons = ["book", "spark", "coin"];
  const steps = [
    { tag: "h1", kicker: data.subtitle, title: data.title, aw: "Questions", sub: data.description, icon: icons[0] },
    ...data.questions.slice(0, 2).map((q, i) => ({ kicker: `Question ${nn(i)}`, title: q.question, sub: q.answer, icon: icons[i + 1] })),
  ];
  const tiles = steps.map((s, i) => ({ icon: s.icon, for: [i] }));

  return (
    <PageShell>
      <FlickStage
        label={data.title}
        kind="palm"
        hero
        tiles={tiles}
        steps={steps}
        cta={
          <a className="btn btn-ghost" href="#all-questions">
            All questions <BhIcon name="right" />
          </a>
        }
      />
      <section className="sec" id="all-questions" aria-label={data.title}>
        <div className="wrap narrow">
          <p className="eyebrow">{data.questions.length} questions</p>
          <FaqSearch>
            <FaqList items={data.questions} />
          </FaqSearch>
          <div className="glass ip-band reveal">
            <h2 className="h-lg">Still have a question? We&apos;re happy to help.</h2>
            <div className="row-btns">
              <Link className="btn btn-primary" href="/contact/">
                Get in Touch <BhIcon name="arrow" />
              </Link>
              <a className="btn btn-ghost" href={WA} target="_blank" rel="noopener noreferrer">
                <BhIcon name="wa" /> WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
