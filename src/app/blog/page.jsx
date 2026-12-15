import Link from "next/link";
import blog from "../../../public/data/blog.json";
import FlickStage from "@/Components/Flick/FlickStage";
import PageShell from "@/Components/InnerPages/PageShell";
import JsonLd from "@/Components/InnerPages/JsonLd";
import BhIcon from "@/Components/Icons/BhIcon";
import { nn } from "@/Components/InnerPages/helpers";
import { formatDate, CAT_ICON } from "@/Components/Blog/blog-utils";

export const metadata = {
  title: "Blog | SEO, Paid Media & Digital Marketing Insights | Branding Hours",
  description:
    "Practical guides on SEO, Google Ads, paid media, and digital growth from the Branding Hours team. No fluff — just actionable advice to help your brand grow.",
  alternates: {
    canonical: "https://brandinghours.com/blog",
  },
  openGraph: {
    title: "Blog | Digital Marketing Insights | Branding Hours",
    description:
      "Practical guides on SEO, paid media, and digital growth from the Branding Hours team.",
    url: "https://brandinghours.com/blog",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://brandinghours.com" },
    { "@type": "ListItem", position: 2, name: "Blog", item: "https://brandinghours.com/blog" },
  ],
};

export default function BlogIndexPage() {
  const posts = [...blog.posts].sort((a, b) => new Date(b.date) - new Date(a.date));

  // hero (prototype blog.html): the H1, then one step per post; the hand holds a glass card per step
  const steps = [
    { tag: "h1", kicker: blog.hero.label, title: blog.hero.title, aw: "Growth", sub: blog.hero.description, visual: { type: "card", letter: "BH" } },
    ...posts.map((p, i) => ({
      kicker: p.category,
      title: p.title,
      sub: p.excerpt,
      info: { text: `${formatDate(p.date)} · ${p.readTime}` },
      link: { href: `/blog/${p.slug}/`, label: "Read article" },
      visual: { type: "card", letter: nn(i) },
    })),
  ];

  return (
    <PageShell>
      <JsonLd data={breadcrumbSchema} />
      <FlickStage label={blog.hero.title} kind="card" hero steps={steps} autoplay={4000} />

      <section className="sec">
        <div className="wrap">
          <p className="eyebrow">{blog.hero.label}</p>
          <div className="ip-grid g3">
            {posts.map((post, i) => (
              <Link key={post.slug} href={`/blog/${post.slug}/`} className={`glass card ip-post reveal${i === 0 ? " is-active" : ""}`}>
                <div className="ip-post-vis">
                  <span className="giant-num" aria-hidden="true">
                    {nn(i)}
                  </span>
                  <span className="tile">
                    <BhIcon name={CAT_ICON[post.category] || "spark"} />
                  </span>
                </div>
                <p className="mono">{post.category}</p>
                <h2>{post.title}</h2>
                <p>{post.excerpt}</p>
                <p className="mono ip-meta">
                  {formatDate(post.date)} · {post.readTime}
                </p>
                <span className="ip-more mono">Read article →</span>
              </Link>
            ))}
          </div>
          <div className="chips ip-center">
            <Link className="chip" href="/faq/">
              FAQ →
            </Link>
            <Link className="chip" href="/glossary/">
              Digital Marketing Glossary →
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
