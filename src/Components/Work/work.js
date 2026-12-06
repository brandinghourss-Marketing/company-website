// Portfolio projects (public/data/portfolio.json, already in display order: live sites first with Rangrez
// leading, offline sites last) plus the flick steps for the Work stages on Home and Portfolio.
import portfolio from "../../../public/data/portfolio.json";

const nn = (i) => String(i + 1).padStart(2, "0");
export const hostOf = (u) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

// "… for modern homes.(E-Commerce) Store Made on Shopify" -> desc + note (the same words, shown on two lines)
function splitNote(d) {
  const m = d.match(/^(.*?)\s*(\(E-Commerce\)\s*Store Made on Shopify)$/);
  return m ? [m[1], m[2]] : [d, ""];
}

export const PROJECTS = portfolio.projects.map((p) => {
  const [desc, note] = splitNote(p.description);
  return { ...p, desc, note };
});

// one flick step per project: the hand holds a glass card with the screenshot (a letter card when offline)
export const workSteps = () =>
  PROJECTS.map((p, i) => ({
    kicker: `${p.category}${p.isNew ? " · New" : ""}`,
    title: p.name,
    sub: p.desc,
    info: p.offline ? null : { label: `Project ${nn(i)} / ${PROJECTS.length}`, text: p.note ? `${hostOf(p.url)} · ${p.note}` : hostOf(p.url) },
    link: p.offline ? null : { href: p.url, label: "Visit Site", ext: true },
    visual: p.image ? { type: "card", img: p.image, alt: `${p.name} website homepage` } : { type: "card", letter: p.name[0] },
  }));
