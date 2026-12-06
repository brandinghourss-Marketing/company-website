// FAQ accordion on native <details> (works without JS). items: [{ question, answer }]; answers may hold
// the live site's inline HTML (<strong>), which is stripped to plain text here.
import BhIcon from "@/Components/Icons/BhIcon";

const plain = (s) => String(s).replace(/<[^>]+>/g, "");

export default function FaqList({ items }) {
  return (
    <div className="faq">
      {items.map((q, i) => (
        <details key={i} className="glass acc reveal" open={i === 0}>
          <summary>
            <span>{plain(q.question)}</span>
            <BhIcon name="plus" className="ic acc-ic" />
          </summary>
          <div className="acc-body">
            <p>{plain(q.answer)}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
