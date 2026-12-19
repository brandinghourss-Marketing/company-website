"use client";
// Pick the services you need; they swing onto a ring round the cube, and the list goes along to the contact form.
import { useState } from "react";
import Link from "next/link";
import BhIcon, { SERVICE_META } from "@/Components/Icons/BhIcon";
const SERVICES = Object.keys(SERVICE_META).map((slug) => ({ slug }));

export default function ServiceMixer() {
  const [on, setOn] = useState(["branding", "web-dev", "seo"]);
  const flip = (s) => setOn((v) => (v.includes(s) ? v.filter((x) => x !== s) : [...v, s]));
  return (
    <div className="mix">
      <div>
        <h2 className="h-lg">Build your <em className="aw">mix</em></h2>
        <p className="lead">Tap what your brand needs. Your list goes straight into the contact form.</p>
        <div className="mix-opts" role="group" aria-label="Services to include">
          {SERVICES.map((s) => (
            <button key={s.slug} type="button" className={`svc-${SERVICE_META[s.slug].scene}`} aria-pressed={on.includes(s.slug)} onClick={() => flip(s.slug)}>
              <BhIcon name={SERVICE_META[s.slug].icon} /> {SERVICE_META[s.slug].short}
            </button>
          ))}
        </div>
        <Link className="btn btn-primary" href={on.length ? `/contact/?mix=${on.join(",")}#form` : "/contact/#form"}>
          {on.length ? "Send my mix" : "Talk to us"} <BhIcon name="arrow" />
        </Link>
      </div>
      <div className="mix-stage" aria-hidden="true">
        <i className="mix-ring" />
        {SERVICES.map((s) => {
          const i = on.indexOf(s.slug);
          return (
            <div key={s.slug} className={`mix-arm svc-${SERVICE_META[s.slug].scene}${i < 0 ? " out" : ""}`} style={{ "--deg": `${i < 0 ? 0 : (i * 360) / on.length}deg` }}>
              <i><BhIcon name={SERVICE_META[s.slug].icon} /></i>
            </div>
          );
        })}
        <div className="mix-core"><b>{on.length}</b><span>{on.length === 1 ? "service" : "services"}</span></div>
      </div>
    </div>
  );
}
