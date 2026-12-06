import { notFound } from "next/navigation";
import Link from "next/link";
import data from "../../../../public/data/caseStudies.json";
import landing from "../../../../public/data/landing.json";
import FlickStage from "@/Components/Flick/FlickStage";
import PageShell from "@/Components/InnerPages/PageShell";
import JsonLd from "@/Components/InnerPages/JsonLd";
import BhIcon from "@/Components/Icons/BhIcon";

const studies = data.studies;
const serviceItems = landing.services.items;

export function generateStaticParams() {
  return studies.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = studies.find((x) => x.slug === slug);
  if (!s) return {};
  const title = `${s.client} Case Study | ${s.industry} | Branding Hours`;
  return {
    title,
    description: s.summary,
    robots: s.published ? undefined : { index: false, follow: false },
    alternates: { canonical: `https://brandinghours.com/case-studies/${slug}` },
    openGraph: {
      title,
      description: s.summary,
      url: `https://brandinghours.com/case-studies/${slug}`,
      images: [{ url: s.image, alt: s.client }],
    },
  };
}

function serviceTitle(slug) {
  return serviceItems.find((x) => x.slug === slug)?.title || slug;
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const s = studies.find((x) => x.slug === slug);
  if (!s) notFound();

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://brandinghours.com" },
      { "@type": "ListItem", position: 2, name: "Case Studies", item: "https://brandinghours.com/case-studies" },
      { "@type": "ListItem", position: 3, name: s.client, item: `https://brandinghours.com/case-studies/${slug}` },
    ],
  };

  // 3-step hero: the client (H1), the challenge, the approach; the hand holds a card with the client's initial
  const letter = { type: "card", letter: s.client.charAt(0) };
  const steps = [
    { tag: "h1", kicker: s.industry, title: s.client, sub: s.summary, info: { label: "Services", items: s.services.map(serviceTitle) }, visual: letter },
    { kicker: "01", title: "The Challenge", sub: s.challenge, link: { href: "#challenge", label: "The Challenge" }, visual: letter },
    { kicker: "02", title: "Our Approach", sub: s.approach[0], link: { href: "#approach", label: "Our Approach" }, visual: letter },
  ];

  return (
    <PageShell>
      <JsonLd data={breadcrumbSchema} />
      <FlickStage
        label={s.client}
        kind="card"
        hero
        steps={steps}
        head={
          <nav className="crumbs mono" aria-label="Breadcrumb">
            <Link href="/">Home</Link> / <Link href="/case-studies/">Case Studies</Link>
          </nav>
        }
      />

      <section className="sec ip-art">
        <div className="wrap narrow">
          <article className="ip-prose">
            {!s.published && (
              <div className="ip-draft" role="note">
                <strong>Draft / template.</strong> This case study contains placeholder metrics (XX). Replace them with verified
                numbers and set <code>published: true</code> before sharing.
              </div>
            )}

            <div className="chips" style={{ margin: "0 0 32px" }}>
              {s.services.map((sv) => (
                <Link key={sv} href={`/services/${sv}/`} className="chip">
                  {serviceTitle(sv)}
                </Link>
              ))}
            </div>

            {/* Results */}
            <section className="ip-metrics" aria-label="Results">
              {s.results.map((r, i) => (
                <div key={i} className="glass card ip-metric">
                  <b>{r.metric}</b>
                  <span>{r.label}</span>
                </div>
              ))}
            </section>

            <h2 id="challenge">The Challenge</h2>
            <p>{s.challenge}</p>

            <h2 id="approach">Our Approach</h2>
            <ul>
              {s.approach.map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>

            {s.quote?.text && (
              <blockquote className="ip-quote">
                <p>&ldquo;{s.quote.text}&rdquo;</p>
                <cite>— {s.quote.author}</cite>
              </blockquote>
            )}
          </article>

          <div className="glass ip-band reveal">
            <h2 className="h-lg">Want results like these?</h2>
            <div className="row-btns">
              <Link href="/contact/" className="btn btn-primary">
                Start Your Project <BhIcon name="arrow" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
