import Link from "next/link";
import data from "../../../public/data/caseStudies.json";
import FlickStage from "@/Components/Flick/FlickStage";
import PageShell from "@/Components/InnerPages/PageShell";
import JsonLd from "@/Components/InnerPages/JsonLd";
import BhIcon from "@/Components/Icons/BhIcon";

export const metadata = {
  title: "Case Studies | Client Results & Success Stories | Branding Hours",
  description:
    "See how Branding Hours helps brands grow — real challenges, strategies, and measurable results across SEO, paid media, branding, and web development.",
  alternates: {
    canonical: "https://brandinghours.com/case-studies",
  },
  openGraph: {
    title: "Case Studies | Branding Hours",
    description: "Real challenges, strategies, and measurable results from Branding Hours clients.",
    url: "https://brandinghours.com/case-studies",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://brandinghours.com" },
    { "@type": "ListItem", position: 2, name: "Case Studies", item: "https://brandinghours.com/case-studies" },
  ],
};

const SOON_TITLE = "Case studies coming soon";
const SOON_TEXT =
  "We're putting together detailed stories of the results we've delivered. In the meantime, explore our work or get in touch to discuss your project.";

export default function CaseStudiesPage() {
  // only published studies are listed (and only they may appear in the hero)
  const studies = data.studies.filter((s) => s.published);

  const steps = [
    { tag: "h1", kicker: data.hero.label, title: data.hero.title, aw: "Results", sub: data.hero.description, icon: "spark" },
    ...(studies.length
      ? studies.slice(0, 2).map((s) => ({ kicker: s.industry, title: s.client, sub: s.summary, icon: "book", link: { href: `/case-studies/${s.slug}/`, label: "Read case study" } }))
      : [{ kicker: data.hero.label, title: SOON_TITLE, sub: SOON_TEXT, icon: "clock", link: { href: "/portfolio/", label: "View Our Portfolio" } }]),
    { kicker: "Start Your Project", title: "Want results like these?", sub: SOON_TEXT, icon: "arrow", link: { href: "/contact/", label: "Contact Us" } },
  ];
  const tiles = steps.map((s, i) => ({ icon: s.icon, for: [i] }));

  return (
    <PageShell>
      <JsonLd data={breadcrumbSchema} />
      <FlickStage label={data.hero.title} kind="press" hero tiles={tiles} steps={steps} />

      <section className="sec">
        <div className="wrap">
          {studies.length === 0 ? (
            <div className="glass ip-band reveal">
              <p className="eyebrow">{data.hero.label}</p>
              <h2 className="h-lg">{SOON_TITLE}</h2>
              <p className="lead">{SOON_TEXT}</p>
              <div className="row-btns">
                <Link href="/portfolio/" className="btn btn-primary">
                  View Our Portfolio <BhIcon name="arrow" />
                </Link>
                <Link href="/contact/" className="btn btn-ghost">
                  Contact Us <BhIcon name="right" />
                </Link>
              </div>
            </div>
          ) : (
            <div className="ip-grid g2">
              {studies.map((s) => (
                <Link key={s.slug} href={`/case-studies/${s.slug}/`} className="glass card ip-post reveal">
                  <div className="ip-post-vis">
                    <span className="giant-num" aria-hidden="true">
                      {s.client.charAt(0)}
                    </span>
                    <span className="tile">
                      <BhIcon name="spark" />
                    </span>
                  </div>
                  <p className="mono">{s.industry}</p>
                  <h2>{s.client}</h2>
                  <p>{s.summary}</p>
                  <span className="ip-more mono">Read case study →</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </PageShell>
  );
}
