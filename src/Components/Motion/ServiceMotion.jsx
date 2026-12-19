// <ServiceMotion slug="seo" /> or kind="ads": a looping motion graphic for one service (pure SVG, server-safe).
import { MOTION, MOTION_KIND } from "./motion-data";
import "./motion.css";

export default function ServiceMotion({ slug, kind, className = "", label }) {
  const k = kind || MOTION_KIND[slug] || "seo";
  const uid = k; // same-kind copies share the clip id; its geometry is identical, so that is harmless
  const svg = MOTION[k].replace(/UID/g, uid);
  return <div className={`svm${className ? " " + className : ""}`} data-kind={k} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : "true"} dangerouslySetInnerHTML={{ __html: svg }} />;
}
