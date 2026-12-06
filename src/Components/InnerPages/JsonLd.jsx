// <script type="application/ld+json"> for one schema object or a list of them.
export default function JsonLd({ data }) {
  return []
    .concat(data)
    .filter(Boolean)
    .map((d, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />);
}
