import Link from "next/link";
import FlickStage from "@/Components/Flick/FlickStage";
import PageShell from "@/Components/InnerPages/PageShell";
import BhIcon from "@/Components/Icons/BhIcon";

export const metadata = {
  title: "Thank You | Branding Hours",
  robots: { index: false, follow: true },
};

// mail_handler.php redirects here after a successful form POST.
const THANKS = "Your message has been sent successfully. We'll get back to you within 24 hours.";
const MEANWHILE = "In the meantime, feel free to explore our services or check out our latest work.";

const steps = [
  { tag: "h1", kicker: "Message sent", title: "Thank You!", aw: "You", sub: THANKS, icon: "mail" },
  { kicker: "Our services", title: "View Services", aw: "Services", sub: MEANWHILE, icon: "spark", link: { href: "/services/", label: "View Services" } },
  { kicker: "Home", title: "Back to Home", aw: "Home", icon: "arrow", link: { href: "/", label: "Back to Home" } },
];
const tiles = steps.map((s, i) => ({ icon: s.icon, for: [i] }));

const page = () => {
  return (
    <PageShell>
      <FlickStage
        label="Thank You"
        kind="press"
        hero
        tiles={tiles}
        steps={steps}
        cta={
          <>
            <Link className="btn btn-primary" href="/">
              Back to Home <BhIcon name="arrow" />
            </Link>
            <Link className="btn btn-ghost" href="/services/">
              View Services <BhIcon name="right" />
            </Link>
          </>
        }
      />
    </PageShell>
  );
};

export default page;
