// /services/[slug]/ body (server component). Layout follows the approved prototype
// (branding-hours-redesign/out/services/*.html); copy comes from public/data/landing.json.
import Link from "next/link";
import FlickStage from "@/Components/Flick/FlickStage";
import { ServiceScene, SCENES } from "@/Components/Scenes";
import BhIcon, { SERVICE_META } from "@/Components/Icons/BhIcon";
import { Accent, Eyebrow, ServiceForm, WaButton } from "./parts";
import ServicesReveal from "./ServicesReveal";
import { SERVICES, SVC_FLICK, SVC_IMG, bySlug, nn, sentences } from "./services-data";
import "./services.css";

export default function ServiceDetail({ service }) {
  const slug = service.slug;
  const m = SERVICE_META[slug];
  const key = m.scene;
  const index = SERVICES.findIndex((s) => s.slug === slug);
  const sent = sentences(service.directAnswer);
  const staff = service.staffAugmentation;

  const heroSteps = (SVC_FLICK[slug] || []).map(([title, inc, si], gi) => ({
    kicker: `${SCENES[key].steps[gi] ?? title} · ${nn(gi)}`,
    title,
    pose: null,
    sub: si >= 0 ? sent[si] : staff?.description,
    info: { label: "What's included", items: inc.map((j) => service.pointers[j]).filter(Boolean) },
  }));

  const howSteps = (service.process || []).map((p, j) => ({ kicker: `Step ${nn(j)}`, title: p.title, sub: p.description }));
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
        <FlickStage
          label={service.title}
          kind="press"
          hero
          scene={<ServiceScene name={key} />}
          head={
            <>
              <p className="crumbs mono">
                <Link href="/services/">Our Services</Link> / {nn(index)}
              </p>
              <h1>
                <Accent text={service.title} word={m.aw} />
              </h1>
            </>
          }
          steps={heroSteps}
          cta={
            <>
              <a className="btn btn-primary" href="#consult">
                Book a Free Consultation <BhIcon name="arrow" />
              </a>
              <WaButton />
            </>
          }
        />

        {service.directAnswer ? (
          <section className="sec">
            <div className="wrap sv-split sv-what">
              <div className="reveal">
                <Eyebrow>Overview</Eyebrow>
                <h2 className="h-lg">What is {service.title}?</h2>
                <p className="lead">{service.directAnswer}</p>
              </div>
              <figure className="glass sv-img reveal">
                <img src={SVC_IMG[slug]} alt={`${service.title} illustration`} width="800" height="800" loading="lazy" decoding="async" />
              </figure>
            </div>
          </section>
        ) : null}

        <section className="sec">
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
          <FlickStage
            label={`How we work: ${service.title}`}
            kind="count"
            head={
              <>
                <Eyebrow>How We Work</Eyebrow>
                <h2>
                  {["", "One", "Two", "Three", "Four", "Five", "Six"][howSteps.length] || howSteps.length} steps. Count them.
                </h2>
              </>
            }
            tiles={howSteps.map((_, j) => ({ text: nn(j), for: [j] }))}
            steps={howSteps}
          />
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
          <section className="sec">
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
      <ServicesReveal />
    </div>
  );
}
