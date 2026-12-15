// Glass project card: website screenshot (or a letter tile when the site is offline), category, name, description.
import { workImg } from "@/lib/img";

export default function WorkCard({ p }) {
  const inner = (
    <>
      <div className={`shot${p.image ? "" : " shot-letter"}`}>
        {p.image ? (
          <img {...workImg(p.image)} sizes="(max-width: 700px) 92vw, 480px" alt={`${p.name} website homepage`} width="960" height="600" loading="lazy" decoding="async" />
        ) : (
          <span className="letter" aria-hidden="true">
            {p.name[0]}
          </span>
        )}
        {p.isNew ? <span className="badge">NEW</span> : null}
      </div>
      <div className="work-meta">
        <p className="mono">{p.category}</p>
        <h3>{p.name}</h3>
        <p>{p.desc}</p>
        {p.note ? <p className="note">{p.note}</p> : null}
        {p.offline ? null : <span className="more mono">Visit Site ↗</span>}
      </div>
    </>
  );
  return p.offline ? (
    <div className="glass card work reveal">{inner}</div>
  ) : (
    <a className="glass card work reveal" href={p.url} target="_blank" rel="noopener">
      {inner}
    </a>
  );
}
