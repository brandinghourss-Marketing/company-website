import FlickStage from "@/Components/Flick/FlickStage";
import PageShell from "@/Components/InnerPages/PageShell";
import ContactSection from "@/Components/Contact/ContactSection";
import { CONTACT, CONTACT_TEXT } from "@/Components/Contact/contact-data";

export const metadata = {
  title: "Contact Branding Hours | Get a Free Marketing Consultation",
  description:
    "Get in touch with Branding Hours for SEO, Google Ads, Meta Ads, social media, and website development. Request a free consultation — email contact@brandinghours.com or call +91 9871741353.",
  alternates: {
    canonical: "https://brandinghours.com/contact",
  },
  openGraph: {
    title: "Contact Branding Hours | Get a Free Marketing Consultation",
    description:
      "Get in touch with Branding Hours for SEO, paid media, social media, and website development. Request a free consultation.",
    url: "https://brandinghours.com/contact",
  },
};

// 3-step hero (prototype contact.html): the page H1, the ways to reach us, the form
const steps = [
  { tag: "h1", kicker: CONTACT_TEXT.label, title: CONTACT_TEXT.title, aw: "Great", sub: CONTACT_TEXT.lead, icon: "mail" },
  {
    kicker: "Phone · Email · WhatsApp",
    title: CONTACT_TEXT.infoTitle,
    sub: CONTACT_TEXT.infoText,
    icon: "phone",
    info: { label: "Reach us", items: [CONTACT.phone, CONTACT.email, "WhatsApp"] },
    link: { href: "#contact-info", label: "Contact Info" },
  },
  { kicker: "Form", title: CONTACT_TEXT.formTitle, sub: CONTACT_TEXT.formText, icon: "pen", link: { href: "#form", label: "Send Message" } },
];
const tiles = steps.map((s, i) => ({ icon: s.icon, for: [i] }));

export default function ContactPage() {
  return (
    <PageShell>
      <FlickStage label={CONTACT_TEXT.title} kind="press" hero tiles={tiles} steps={steps} />
      <ContactSection />
    </PageShell>
  );
}
