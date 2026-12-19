// 404 page (exported as /404.html): the way back first, then a small skating game.
import Link from "next/link";
import PageShell from "@/Components/InnerPages/PageShell";
import SkateGame from "@/Components/Play/SkateGame";
import BhIcon from "@/Components/Icons/BhIcon";

export const metadata = { title: "Page not found | Branding Hours", robots: { index: false } };

export default function NotFound() {
  return (
    <PageShell>
      <section className="lost">
        <div className="wrap narrow">
          <h1 className="h-xl">This road goes <em className="aw">nowhere</em></h1>
          <p className="lead">The page you wanted has moved or never existed. Head home, or skate a little first.</p>
          <SkateGame />
          <div className="row-btns">
            <Link className="btn btn-primary" href="/">Take me home <BhIcon name="arrow" /></Link>
            <Link className="btn btn-ghost" href="/portfolio/">See our work</Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
