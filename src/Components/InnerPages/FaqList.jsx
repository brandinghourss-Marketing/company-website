// FAQ accordion on native <details>: no JS needed, keyboard accessible, first item open.
// items: [{ question, answer }]
import BhIcon from "@/Components/Icons/BhIcon";
import "./inner.css";

export default function FaqList({ items, firstOpen = true }) {
  return (
    <div className="ip-faq">
      {items.map((f, i) => (
        <details key={i} className="glass ip-acc reveal" open={firstOpen && i === 0 ? true : undefined}>
          <summary>
            <span>{f.question}</span>
            <BhIcon name="plus" className="ic ip-acc-ic" />
          </summary>
          <div className="ip-acc-body">
            <p>{f.answer}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
