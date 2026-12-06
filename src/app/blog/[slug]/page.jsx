import { notFound } from "next/navigation";
import Link from "next/link";
import blog from "../../../../public/data/blog.json";
import FlickStage from "@/Components/Flick/FlickStage";
import PageShell from "@/Components/InnerPages/PageShell";
import JsonLd from "@/Components/InnerPages/JsonLd";
import FaqList from "@/Components/InnerPages/FaqList";
import BhIcon from "@/Components/Icons/BhIcon";
import ArticleToc from "@/Components/Blog/ArticleToc";
import { WA } from "@/Components/Header/nav-data";
import { nn } from "@/Components/InnerPages/helpers";
import { formatDate, headingIds, CAT_ICON } from "@/Components/Blog/blog-utils";

const posts = blog.posts;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: `${post.title} | Branding Hours`,
    description: post.excerpt,
    alternates: { canonical: `https://brandinghours.com/blog/${slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `https://brandinghours.com/blog/${slug}`,
      type: "article",
      images: [{ url: post.image, alt: post.title }],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.excerpt },
  };
}

// The article body stays plain and readable: headings get ids for the table of contents.
function PostBody({ blocks, ids }) {
  return (
    <>
      {blocks.map((block, i) => {
        if (block.type === "h2") {
          return (
            <h2 key={i} id={ids[i]}>
              {block.text}
            </h2>
          );
        }
        if (block.type === "p") return <p key={i}>{block.text}</p>;
        if (block.type === "ul") {
          return (
            <ul key={i}>
              {block.items.map((item, j) => (
                <li key={j}>{item}</li>
              ))}
            </ul>
          );
        }
        if (block.type === "ol") {
          return (
            <ol key={i}>
              {block.items.map((item, j) => (
                <li key={j}>{item}</li>
              ))}
            </ol>
          );
        }
        return null;
      })}
    </>
  );
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: `https://brandinghours.com${post.image}`,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Organization", name: "Branding Hours", url: "https://brandinghours.com" },
    publisher: {
      "@type": "Organization",
      name: "Branding Hours",
      logo: { "@type": "ImageObject", url: "https://brandinghours.com/assets/brand/logo-on-white.jpeg" },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": `https://brandinghours.com/blog/${slug}` },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://brandinghours.com" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://brandinghours.com/blog" },
      { "@type": "ListItem", position: 3, name: post.title, item: `https://brandinghours.com/blog/${slug}` },
    ],
  };

  const faqSchema = post.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: post.faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      }
    : null;

  const ids = headingIds(post.body);
  const toc = post.body.map((b, i) => (b.type === "h2" ? { id: ids[i], text: b.text } : null)).filter(Boolean);
  if (post.faqs?.length) toc.push({ id: "faq", text: "Frequently Asked Questions" });
  const byline = `By ${post.author} · ${formatDate(post.date)} · ${post.readTime}`;

  // 3-step hero (prototype article pages): the H1, then the article's first two sections
  const firstText = (i) => {
    const next = post.body.slice(i + 1).find((b) => b.type === "p" || b.type === "ul" || b.type === "ol");
    return next ? next.text || next.items[0] : "";
  };
  const sections = post.body.map((b, i) => [b, i]).filter(([b]) => b.type === "h2").slice(0, 2);
  const steps = [
    { tag: "h1", kicker: post.category, title: post.title, aw: "Guide", sub: post.excerpt, info: { text: byline }, icon: CAT_ICON[post.category] || "book" },
    ...sections.map(([b, i], j) => ({
      kicker: `Section ${nn(j)}`,
      title: b.text,
      sub: firstText(i),
      icon: ["book", "spark"][j],
      link: { href: `#${ids[i]}`, label: "Read section" },
    })),
  ];
  const tiles = steps.map((s, i) => ({ icon: s.icon, for: [i] }));
  const others = posts.filter((p) => p.slug !== slug);

  return (
    <PageShell>
      <JsonLd data={[articleSchema, breadcrumbSchema, faqSchema]} />
      <FlickStage
        label={post.title}
        kind="count"
        hero
        tiles={tiles}
        steps={steps}
        head={
          <nav className="crumbs mono" aria-label="Breadcrumb">
            <Link href="/">Home</Link> / <Link href="/blog/">Blog</Link> / {post.category} · {post.readTime}
          </nav>
        }
      />

      <section className="sec ip-art">
        <div className="wrap ip-art-grid">
          <ArticleToc items={toc} />
          <article className="ip-prose">
            <p className="mono ip-byline">{byline}</p>
            <p className="ip-intro">{post.intro}</p>
            <PostBody blocks={post.body} ids={ids} />
            {post.faqs?.length > 0 && (
              <>
                <h2 id="faq">Frequently Asked Questions</h2>
                <FaqList items={post.faqs} />
              </>
            )}
          </article>
          <aside className="ip-side" aria-label="Free consultation">
            <div className="glass card is-active">
              <p className="eyebrow">Free consultation</p>
              <h3>Ready to grow your brand?</h3>
              <p>Let&apos;s turn these strategies into real results for your business.</p>
              <Link className="btn btn-primary" href="/contact/">
                Book a Free Consultation <BhIcon name="arrow" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="glass ip-band reveal">
            <p className="eyebrow">Ready to grow your brand?</p>
            <h2 className="h-lg">Let&apos;s turn these strategies into real results for your business.</h2>
            <div className="row-btns">
              <Link className="btn btn-primary" href="/contact/">
                Book a Free Consultation <BhIcon name="arrow" />
              </Link>
              <a className="btn btn-ghost" href={WA} target="_blank" rel="noopener noreferrer">
                <BhIcon name="wa" /> WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <p className="eyebrow">Keep reading</p>
          <div className="ip-grid g2">
            {others.map((o) => (
              <Link key={o.slug} className="glass card ip-post reveal" href={`/blog/${o.slug}/`}>
                <p className="mono">{o.category}</p>
                <h3>{o.title}</h3>
                <p className="mono ip-meta">
                  {formatDate(o.date)} · {o.readTime}
                </p>
                <span className="ip-more mono">Read article →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
