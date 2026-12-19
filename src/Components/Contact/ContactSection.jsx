"use client";
// Contact info + the enquiry form (redesign look: glass cards, dark inputs).
// The form POSTs to /mail_handler.php, which reads exactly: name, email, company, service, message
// (name, email and message are required there) and redirects to /thank-you/. Keep those names.
// ?service=<slug> preselects the service (links from the service pages use it).
import { useEffect, useRef } from "react";
import BhIcon from "@/Components/Icons/BhIcon";
import { WA } from "@/Components/Header/nav-data";
import { CONTACT, CONTACT_TEXT, SOCIAL_LINKS, SERVICE_OPTIONS } from "./contact-data";
import "@/Components/InnerPages/inner.css";
import "./guide.css";

const contactInfo = [
  { label: "Phone", value: CONTACT.phone, href: CONTACT.tel, icon: "phone" },
  { label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}`, icon: "mail" },
  { label: "Address", value: CONTACT.address, href: null, icon: "pin" },
  { label: "WhatsApp", value: "Chat on WhatsApp", href: WA, icon: "wa", ext: true },
];

export default function ContactSection() {
  const serviceSelectRef = useRef(null);

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    // ?mix=seo,branding comes from the service mixer: first one goes in the list, all of them in the message
    const mix = (query.get("mix") || "").split(",").map((v) => SERVICE_OPTIONS.find((o) => o.value === v)).filter(Boolean);
    const msg = document.getElementById("message");
    if (mix.length && msg && !msg.value) msg.value = `I'm interested in: ${mix.map((o) => o.label).join("; ")}.\n\n`;
    const serviceParam = query.get("service") || mix[0]?.value;
    const sel = serviceSelectRef.current;
    if (serviceParam && sel && SERVICE_OPTIONS.some((o) => o.value === serviceParam)) sel.value = serviceParam;
  }, []);

  return (
    <section className="sec ip-gloss" aria-labelledby="contact-info">
      <div className="wrap ip-split">
        {/* Left: contact info */}
        <div>
          <p className="eyebrow">{CONTACT_TEXT.label}</p>
          <h2 id="contact-info" className="h-lg reveal">
            {CONTACT_TEXT.infoTitle}
          </h2>
          <p className="lead">{CONTACT_TEXT.infoText}</p>

          <div className="ip-cinfo">
            {contactInfo.map((item) => {
              const inner = (
                <>
                  <span className="tile">
                    <BhIcon name={item.icon} />
                  </span>
                  <span>
                    <span className="mono">{item.label}</span>
                    {item.value}
                  </span>
                </>
              );
              return item.href ? (
                <a
                  key={item.label}
                  className="glass card ip-ci reveal"
                  href={item.href}
                  {...(item.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {inner}
                </a>
              ) : (
                <div key={item.label} className="glass card ip-ci reveal">
                  {inner}
                </div>
              );
            })}
          </div>

          <p className="mono ip-follow">Follow Us</p>
          <div className="ip-socials">
            {SOCIAL_LINKS.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer">
                {s.icon ? <BhIcon name={s.icon} /> : null}
                <span>{s.name}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Right: form */}
        <div id="form" className="ip-form-wrap">
          <form className="glass card ip-form" method="POST" action="/mail_handler.php">
            <h2>{CONTACT_TEXT.formTitle}</h2>
            <p>{CONTACT_TEXT.formText}</p>
            <div className="ip-frow">
              <label htmlFor="name">
                Name *
                <input type="text" id="name" name="name" required autoComplete="name" placeholder="Your full name" />
              </label>
              <label htmlFor="email">
                Email *
                <input type="email" id="email" name="email" required autoComplete="email" placeholder="your@email.com" />
              </label>
            </div>
            <label htmlFor="company">
              Company
              <input type="text" id="company" name="company" autoComplete="organization" placeholder="Your company name" />
            </label>
            <label htmlFor="service">
              Service Interested In
              <select ref={serviceSelectRef} id="service" name="service" defaultValue="">
                <option value="">Select a service</option>
                {SERVICE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>
            <label htmlFor="message">
              Project Details *
              <textarea
                id="message"
                name="message"
                rows="5"
                required
                placeholder="Tell us about your project, goals, timeline, and budget..."
              />
            </label>
            <button type="submit" className="btn btn-primary">
              Send Message <BhIcon name="arrow" />
            </button>
            <p className="fineprint">{CONTACT_TEXT.privacy}</p>
          </form>
        </div>
      </div>
    </section>
  );
}
