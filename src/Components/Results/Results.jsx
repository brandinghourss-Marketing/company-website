// Results: real dashboard figures from one client campaign (public/data/results.json). The client is never named.
// Numbers render at their final value (that is what shows without JS); RevealObserver counts them up.
import results from "../../../public/data/results.json";

const fmt = (v, dec) => v.toLocaleString("en-IN", { minimumFractionDigits: dec, maximumFractionDigits: dec });

function Num({ s }) {
  return (
    <span className="num" data-count={s.value} data-dec={s.dec} data-pre={s.pre} data-suf={s.suf}>
      {s.pre + fmt(s.value, s.dec) + s.suf}
    </span>
  );
}

export default function Results({ id = "results" }) {
  return (
    <section className="sec results" id={id}>
      <div className="wrap">
        <p className="eyebrow">{results.eyebrow}</p>
        <h2 className="h-lg reveal">{results.title}</h2>
        <div className="rhead reveal">
          {results.headline.map((s) => (
            <div key={s.label} className={s.glow ? "glow" : undefined}>
              <span className="giant">
                <Num s={s} />
              </span>
              <p className="mono">{s.label}</p>
            </div>
          ))}
        </div>
        <div className="rgrid">
          {results.groups.map((g) => (
            <div key={g.title} className="glass card rgroup reveal">
              <p className="mono">
                {g.title}
                <span>{g.source}</span>
              </p>
              <dl>
                {g.stats.map((s) => (
                  <div key={s.label} className="stat">
                    <dt>{s.label}</dt>
                    <dd>
                      <Num s={s} />
                      {s.note ? <small>{s.note}</small> : null}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
        <p className="fineprint">{results.note}</p>
      </div>
    </section>
  );
}
