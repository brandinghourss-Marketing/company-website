// /services/[slug]/ body (server component). Layout follows the approved prototype
// (branding-hours-redesign/out/services/*.html); copy comes from public/data/landing.json.
import Link from "next/link";
import Hero3D from "@/Components/Hero3D/Hero3D";
import ServiceMotion from "@/Components/Motion/ServiceMotion";
import { SCENES } from "@/Components/Scenes";
import BhIcon, { SERVICE_META } from "@/Components/Icons/BhIcon";
import { Accent, Eyebrow, ServiceForm, WaButton } from "./parts";
import { SERVICES, bySlug, nn } from "./services-data";
import "./services.css";

export default function ServiceDetail({ service }) {
  const slug = service.slug;
  const m = SERVICE_META[slug];
  const key = m.scene;
  const index = SERVICES.findIndex((s) => s.slug === slug);
  const staff = service.staffAugmentation;

  // hero orbit: this service's own parts (SEO / AEO / GEO …) swing to the front one by one
  const sc = SCENES[key];
  const parts = (sc?.steps || []).map((label) => ({ label, color: sc.accent }));

  const howSteps = service.process || [];
  const related = (service.relatedServices || []).map((s) => bySlug[s]).filter(Boolean);

  const faqSchema = service.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: service.faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
      }
    : null;

  return (
    <div className={`bh-page sv-page svc-${key}`}>
      <div className="sky" aria-hidden="true" />
      <main id="main">
        <Hero3D
          label={service.title}
          eyebrow={
            <span className="crumbs">
              <Link href="/services/">Our Services</Link> / {nn(index)}
            </span>
          }
          title={
            <h1>
              <Accent text={service.title} word={m.aw} />
            </h1>
          }
          sub={service.description}
          items={parts}
          cube={Array(6).fill(m.icon)}
          cta={
            <>
              <a className="btn btn-primary" href="#consult">
                Book a Free Consultation <BhIcon name="arrow" />
              </a>
              <WaButton />
            </>
          }
          jump={[
            { href: "#included", label: "What's included" },
            ...(howSteps.length ? [{ href: "#how", label: "How we work" }] : []),
            ...(service.faqs?.length ? [{ href: "#faqs", label: "FAQs" }] : []),
            { href: "#consult", label: "Contact" },
          ]}
        />

        {service.directAnswer ? (
          <section className="sec">
            <div className="wrap sv-split sv-what">
              <div className="reveal">
                <Eyebrow>Overview</Eyebrow>
                <h2 className="h-lg">What is {service.title}?</h2>
                <p className="lead">{service.directAnswer}</p>
              </div>
              <figure className="glass sv-img sv-motion reveal">
                <ServiceMotion slug={slug} label={`${service.title}: animated illustration`} />
              </figure>
            </div>
          </section>
        ) : null}

        <section className="sec" id="included">
          <div className="wrap">
            <Eyebrow>Scope</Eyebrow>
            <h2 className="h-lg reveal">What&apos;s Included</h2>
            <ol className="sv-inc">
              {service.pointers.map((t, j) => (
                <li key={j} className="glass reveal">
                  <span className="mono">{nn(j)}</span>
                  {t}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {staff ? (
          <section className="sec">
            <div className="wrap">
              <div className="glass card is-active sv-staff reveal">
                <div>
                  <Eyebrow>Staff Augmentation</Eyebrow>
                  <h2 className="h-lg">{staff.headline}</h2>
                  <p className="lead">{staff.description}</p>
                  <p className="chips">
                    <span className="chip">{staff.experience}</span>
                    <span className="chip">{staff.model}</span>
                  </p>
                </div>
                <div>
                  <p className="mono">Tech Stack</p>
                  <ul className="sv-stack">
                    {staff.skills.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <a className="btn btn-primary" href="#consult">
                    Hire a Developer <BhIcon name="arrow" />
                  </a>
                </div>
              </div>
            </div>
          </section>
        ) : null}

        {howSteps.length ? (
          <section className="sec" id="how">
            <div className="wrap">
              <Eyebrow>How We Work</Eyebrow>
              <div className="sv-how-head">
                <h2 className="h-lg reveal">
                  {["", "One", "Two", "Three", "Four", "Five", "Six"][howSteps.length] || howSteps.length} steps. Count them.
                </h2>
                <img className="sv-how-hand" src="/assets/hands/fhand-count-four.webp" alt="" width="1000" height="1250" loading="lazy" decoding="async" aria-hidden="true" />
              </div>
              <ol className="sv-how">
                {howSteps.map((p, j) => (
                  <li key={j} className="glass reveal" style={{ "--d": `${j * 0.12}s` }}>
                    <span className="sv-how-n">{nn(j)}</span>
                    <h3>{p.title}</h3>
                    <p>{p.description}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        ) : null}

        {service.industries?.length ? (
          <section className="sec">
            <div className="wrap">
              <Eyebrow>Industries We Serve</Eyebrow>
              <h2 className="h-lg reveal">Who Is This For?</h2>
              <div className="sv-grid g4">
                {service.industries.map((ind) => (
                  <article key={ind.name} className="glass card sv-ind reveal">
                    <h3>{ind.name}</h3>
                    <p>{ind.useCase}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {faqSchema ? (
          <section className="sec" id="faqs">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <div className="wrap sv-split-faq">
              <div>
                <Eyebrow>FAQ</Eyebrow>
                <h2 className="h-lg reveal">Frequently Asked Questions</h2>
              </div>
              <div className="sv-faq">
                {service.faqs.map((f, i) => (
                  <details key={i} className="glass sv-acc reveal" open={i === 0}>
                    <summary>
                      <span>{f.question}</span>
                      <BhIcon name="plus" className="ic sv-acc-ic" />
                    </summary>
                    <div className="sv-acc-body">
                      <p>{f.answer}</p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {related.length ? (
          <section className="sec">
            <div className="wrap">
              <Eyebrow>Keep Exploring</Eyebrow>
              <h2 className="h-lg reveal">Related Services</h2>
              <div className="sv-grid g3">
                {related.map((r) => (
                  <Link key={r.slug} href={`/services/${r.slug}/`} className={`glass card sv-rel svc-${SERVICE_META[r.slug].scene} reveal`}>
                    <span className="tile">
                      <BhIcon name={SERVICE_META[r.slug].icon} />
                    </span>
                    <h3>{r.title}</h3>
                    <p>{r.description}</p>
                    <span className="sv-more mono">Learn more →</span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <section className="sec sv-cta" id="consult">
          <div className="wrap sv-split">
            <div className="reveal">
              <Eyebrow>Ready to get started?</Eyebrow>
              <h2 className="h-xl">Let&apos;s build something great together.</h2>
              <p className="lead">
                Reach out and let&apos;s discuss how we can help your brand grow with <strong>{service.title}</strong>.
              </p>
              <div className="row-btns">
                <Link className="btn btn-primary" href={`/contact/?service=${slug}`}>
                  Book a Free Consultation <BhIcon name="arrow" />
                </Link>
                <WaButton label="Chat on WhatsApp" />
              </div>
            </div>
            <ServiceForm slug={slug} heading={`Interested in ${service.title}?`} submit="Book Free Consultation" />
          </div>
        </section>
      </main>
    </div>
  );
}
