"use client";
/* <ServiceScene name="seo|social|paid|web|branding|photo|ott|influencer" step={n} uid? className? />
 * One of the 8 animated SVG service scenes (port of branding-hours-redesign/src/scenes.mjs + scenes.css).
 * Pure inline SVG (600 x 600 viewBox). The artwork for every step is rendered once; `step` only sets
 * data-step on the <svg>, and scenes.css crossfades/slides the groups (data-s) of that step in. Steps wrap,
 * so any integer is safe. Pass `uid` if the same scene appears twice on one page (unique gradient ids).
 * Idle loops and transitions only run under prefers-reduced-motion: no-preference.
 *
 * As a FlickStage visual:
 *   <FlickStage scene={<ServiceScene name="seo" />} steps={...} />   FlickStage injects step={current step}
 *   or per step: steps[i].visual = <ServiceScene name="seo" step={i} uid={`s${i}`} />
 * Every number or label inside a scene is decorative mock UI, never a Branding Hours result.
 */
import { useMemo } from "react";
import { sceneParts, SCENES, SCENE_KEYS } from "./scenes-data";
import "./scenes.css";

export { SCENES, SCENE_KEYS };

export default function ServiceScene({ name, step = 0, uid = "", className = "" }) {
  const parts = useMemo(() => sceneParts(name, uid), [name, uid]);
  const n = ((Math.trunc(+step) || 0) % parts.count + parts.count) % parts.count;
  return (
    <svg
      className={`sc sc-${name}${className ? " " + className : ""}`}
      data-step={n}
      data-steps={parts.count}
      viewBox="0 0 600 600"
      role="img"
      aria-label={parts.label}
      style={{ "--sc-a": parts.accent, "--sc-a2": parts.accent2 }}
      dangerouslySetInnerHTML={{ __html: parts.inner }}
    />
  );
}
