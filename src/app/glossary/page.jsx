import Link from "next/link";
import glossary from "../../../public/data/glossary.json";
import FlickStage from "@/Components/Flick/FlickStage";
import PageShell from "@/Components/InnerPages/PageShell";
import TermGame from "@/Components/Play/TermGame";
import JsonLd from "@/Components/InnerPages/JsonLd";
import BhIcon from "@/Components/Icons/BhIcon";
import { slugify } from "@/Components/InnerPages/helpers";

export const metadata = {
  title: "Digital Marketing Glossary | SEO, Paid Media & Analytics Terms | Branding Hours",
  description:
    "A plain-English glossary of digital marketing terms — SEO, AEO, GEO, PPC, ROAS, Core Web Vitals, and more. Clear definitions to help you understand modern marketing.",
  alternates: {
    canonical: "https://brandinghours.com/glossary",
  },
  openGraph: {
    title: "Digital Marketing Glossary | Branding Hours",
    description:
      "Clear, plain-English definitions of digital marketing, SEO, paid media, and analytics terms.",
    url: "https://brandinghours.com/glossary",
  },
};

const CATEGORY_ORDER = ["Search & AI", "Paid Media", "Social & Content", "Web & Analytics"];

const definedTermSetSchema = {
  "@context": "https://schema.org",
  "@type": "DefinedTermSet",
  name: "Digital Marketing Glossary",
  description: glossary.description,
  url: "https://brandinghours.com/glossary",
  hasDefinedTerm: glossary.terms.map((t) => ({
    "@type": "DefinedTerm",
    name: t.term,
    description: t.definition,
    url: `https://brandinghours.com/glossary#${t.slug}`,
    inDefinedTermSet: "https://brandinghours.com/glossary",
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://brandinghours.com" },
    { "@type": "ListItem", position: 2, name: "Glossary", item: "https://brandinghours.com/glossary" },
  ],
};

const CAT_ICON = { "Search & AI": "search", "Paid Media": "mega", "Social & Content": "insta", "Web & Analytics": "code" };

export default function GlossaryPage() {
  const byCategory = CATEGORY_ORDER.map((cat) => ({
    category: cat,
    terms: glossary.terms.filter((t) => t.category === cat),
  })).filter((g) => g.terms.length > 0);

  // hero: the H1, then one step per category (prototype glossary.html)
  const steps = [
    { tag: "h1", kicker: "Resources", title: glossary.title, aw: "Glossary", sub: glossary.description, icon: "book" },
    ...byCategory.map((g) => ({
      kicker: `${g.terms.length} terms`,
      title: g.category,
      sub: `${g.terms[0].term}: ${g.terms[0].definition}`,
      icon: CAT_ICON[g.category] || "spark",
      info: { label: "Terms", items: g.terms.slice(0, 4).map((t) => t.term) },
      link: { href: `#${slugify(g.category)}`, label: `All ${g.category} terms` },
    })),
  ];
  const tiles = steps.map((s, i) => ({ icon: s.icon, for: [i] }));

  return (
    <PageShell>
      <JsonLd data={[definedTermSetSchema, breadcrumbSchema]} />
      <FlickStage label={glossary.title} kind="press" hero tiles={tiles} steps={steps} />

      <section className="sec ip-sec-tight">
        <div className="wrap">
          <TermGame terms={glossary.terms.map(({ term, slug, category, definition }) => ({ term, slug, category, definition }))} />
          {/* Category jump nav */}
          <nav className="chips ip-gnav" aria-label="Glossary categories">
            {byCategory.map((g) => (
              <a key={g.category} className="chip" href={`#${slugify(g.category)}`}>
                {g.category} <span className="mono">{g.terms.length}</span>
              </a>
            ))}
          </nav>

          {/* Term groups */}
          {byCategory.map((g) => (
            <section key={g.category} id={slugify(g.category)} className="ip-gcat" aria-labelledby={`${slugify(g.category)}-h`}>
              <p className="eyebrow">{g.terms.length} terms</p>
              <h2 id={`${slugify(g.category)}-h`} className="h-lg reveal">
                {g.category}
              </h2>
              <dl className="ip-grid g2">
                {g.terms.map((t) => (
                  <div key={t.slug} id={t.slug} className="glass card ip-term reveal">
                    <dt>{t.term}</dt>
                    <dd>
                      <p>{t.definition}</p>
                      {t.service && (
                        <Link className="ip-more mono" href={`/services/${t.service}/`}>
                          Learn more →
                        </Link>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}

          {/* CTA */}
          <div className="glass ip-band reveal">
            <p className="eyebrow">Put these into practice</p>
            <h2 className="h-lg">Need help turning these concepts into real growth?</h2>
            <div className="row-btns">
              <Link className="btn btn-primary" href="/contact/">
                Book a Free Consultation <BhIcon name="arrow" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

