// Small server components shared by the services hub and the service pages.
import BhIcon from "@/Components/Icons/BhIcon";
import { WA } from "@/Components/Header/nav-data";
import { SERVICE_OPTIONS } from "./services-data";

const bare = (w) => w.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");

// Text with the first whole-word match of `word` wrapped in the accent style (exactly one per big headline).
export function Accent({ text, word }) {
  let done = false;
  const words = String(text).split(" ");
  return words.map((w, i) => {
    const on = !done && word && bare(w) === word;
    if (on) done = true;
    const sep = i < words.length - 1 ? " " : "";
    return on ? (
      <span key={i}>
        <em className="aw">{w}</em>
        {sep}
      </span>
    ) : (
      <span key={i}>{w + sep}</span>
    );
  });
}

export function Eyebrow({ children }) {
  return <p className="eyebrow">{children}</p>;
}

export function WaButton({ label = "WhatsApp Us" }) {
  return (
    <a className="btn btn-ghost" href={`${WA}?text=Hi%2C%20I'm%20interested%20in%20your%20services`} target="_blank" rel="noopener noreferrer">
      <BhIcon name="wa" /> {label}
    </a>
  );
}

// Posts to /mail_handler.php with the fields it reads: name, email, company, service, message.
// The service select is preselected through defaultValue, so it is already selected in the static HTML.
export function ServiceForm({ slug = "", heading, submit = "Send Message" }) {
  const uid = slug || "hub";
  return (
    <form className="glass card sv-form" method="POST" action="/mail_handler.php">
      {heading ? <h3>{heading}</h3> : null}
      <div className="sv-frow">
        <label htmlFor={`f-name-${uid}`}>
          Name *
          <input id={`f-name-${uid}`} name="name" required autoComplete="name" placeholder="Your full name" />
        </label>
        <label htmlFor={`f-email-${uid}`}>
          Email *
          <input id={`f-email-${uid}`} name="email" type="email" required autoComplete="email" placeholder="your@email.com" />
        </label>
      </div>
      <label htmlFor={`f-company-${uid}`}>
        Company
        <input id={`f-company-${uid}`} name="company" autoComplete="organization" placeholder="Your company name" />
      </label>
      <label htmlFor={`f-service-${uid}`}>
        Service Interested In
        <select id={`f-service-${uid}`} name="service" defaultValue={slug}>
          <option value="">Select a service</option>
          {SERVICE_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </label>
      <label htmlFor={`f-message-${uid}`}>
        Project Details *
        <textarea id={`f-message-${uid}`} name="message" rows={4} required placeholder="Tell us about your project, goals, timeline, and budget..." />
      </label>
      <button className="btn btn-primary" type="submit">
        {submit} <BhIcon name="arrow" />
      </button>
      <p className="fineprint">We respect your privacy. Your information will never be shared.</p>
    </form>
  );
}
