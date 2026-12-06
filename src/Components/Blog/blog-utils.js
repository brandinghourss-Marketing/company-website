import { slugify } from "@/Components/InnerPages/helpers";

export function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

// icon per post category (BhIcon names)
export const CAT_ICON = { SEO: "search", "Paid Media": "mega", "Performance Marketing": "coin" };

// ids for the article's h2 headings (table of contents anchors), unique within the article
export function headingIds(blocks) {
  const seen = {};
  return blocks.map((b) => {
    if (b.type !== "h2") return null;
    let id = slugify(b.text);
    if (seen[id]) id += `-${++seen[id]}`;
    else seen[id] = 1;
    return id;
  });
}
