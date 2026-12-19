"use client";
// Glossary game: read a meaning with its term blanked out, pick the right term of three. Ten rounds.
import { useState } from "react";

const ROUNDS = 10;
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function blank({ term, definition }) {
  const names = term.split(/[()/]/).map((s) => s.trim()).filter((s) => s.length > 1).sort((a, b) => b.length - a.length);
  return names.reduce((t, n) => t.replace(new RegExp(`(^|[^\\w])${esc(n)}(?:e?s)?(?![\\w])`, "gi"), "$1_____"), definition);
}
const shuffle = (a) => a.map((v) => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);

export default function TermGame({ terms }) {
  const deal = () => shuffle(terms).slice(0, ROUNDS).map((t) => ({ t, opts: shuffle([t, ...shuffle(terms.filter((x) => x !== t && x.category === t.category)).slice(0, 2)]) }));
  const [set, setSet] = useState(null);
  const [i, setI] = useState(0);
  const [pick, setPick] = useState(null);
  const [ok, setOk] = useState(0);
  const start = () => { setSet(deal()); setI(0); setPick(null); setOk(0); };

  if (!set || i >= ROUNDS) {
    return (
      <div className="glass tg">
        <h2 className="h-lg">{set ? `${ok} out of ${ROUNDS}` : "Think you speak marketing?"}</h2>
        <p className="lead">{!set ? "Ten meanings, three choices each. Guess the term." : ok >= 8 ? "You could sit in on our Monday meeting." : ok >= 5 ? "Solid. A few of these will stick next time." : "That's what the list below is for."}</p>
        <button type="button" className="btn btn-primary" onClick={start}>{set ? "Play again" : "Start the game"}</button>
      </div>
    );
  }
  const { t, opts } = set[i];
  const choose = (o) => { if (pick) return; setPick(o); if (o === t) setOk(ok + 1); };
  return (
    <div className="glass tg">
      <div className="tg-top"><p>Question {i + 1} of {ROUNDS}</p><p>{ok} right</p></div>
      <p className="tg-q">{blank(t)}</p>
      <div className="tg-a">
        {opts.map((o) => (
          <button key={o.slug} type="button" aria-disabled={!!pick} className={pick ? (o === t ? "yes" : o === pick ? "no" : "") : ""} onClick={() => choose(o)}>{o.term}</button>
        ))}
      </div>
      <div className="tg-end" aria-live="polite">
        {pick ? (
          <>
            <p>{pick === t ? "Right." : `It's ${t.term}.`}</p>
            <button type="button" className="btn btn-primary" onClick={() => { setPick(null); setI(i + 1); }}>{i + 1 === ROUNDS ? "See my score" : "Next one"}</button>
          </>
        ) : null}
      </div>
    </div>
  );
}
