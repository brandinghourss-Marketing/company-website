// Service page data shared by the /services/ hub and /services/[slug]/ (server-safe, no "use client").
// All copy comes from public/data/landing.json (the live site text); this file only groups it.
import landing from "../../../public/data/landing.json";
import { SERVICE_META } from "@/Components/Icons/BhIcon";

export const SERVICES = landing.services.items;
export const bySlug = Object.fromEntries(SERVICES.map((s) => [s.slug, s]));
export const nn = (i) => String(i + 1).padStart(2, "0");
export const TOTAL = String(SERVICES.length).padStart(2, "0");

// Hero flick groups, same as the prototype's SVC_FLICK (branding-hours-redesign/build.mjs):
// [step title, indexes into service.pointers, sentence index of service.directAnswer (-1 = staff augmentation text)].
// The order follows the scene steps (SCENES[key].steps).
export const SVC_FLICK = {
  seo: [["SEO", [0, 3, 4, 5, 6], 0], ["AEO", [1, 7], 1], ["GEO", [2, 8], 2]],
  "social-media-marketing": [["Reels & Short Form Video Content", [3, 4], 1], ["Community Management", [0, 1, 5], 0], ["Social Media Advertising", [2, 6], 2]],
  "paid-media": [["Google Ads", [0, 2, 3], 0], ["Meta Ads", [1, 5, 6], 1], ["YouTube Advertising", [4, 7, 8], 2]],
  "web-dev": [["Custom Websites", [0, 6, 5], 0], ["Shopify Development", [1, 3], 1], ["Landing Pages", [2, 4], 2], ["Dedicated Developers", [7], -1]],
  branding: [["Brand Strategy", [0, 3, 6], 0], ["Visual Identity Design", [1, 2], 1], ["Brand Guidelines", [4, 5, 7], 2]],
  photography: [["Product Photography", [0, 2], 0], ["Lifestyle / Context Shots", [3, 5], 1], ["Brand Photography", [1, 4], 2]],
  "hotstar-marketing": [["Audience Targeting", [1, 2, 4], 1], ["Video Ad Campaigns", [0, 3], 0], ["Performance Reporting", [6, 5], 2]],
  "influencer-marketing": [["Micro Influencer Marketing", [7, 0, 1], 0], ["Macro Influencer Marketing", [8, 5, 6], 1], ["Campaign Strategy", [2, 3, 4, 9], 2]],
};

export const sentences = (t = "") => t.split(/(?<=\.)\s+(?=[A-Z])/);

// The service images in public/assets/services are lower-case (an older landing.json said "Seo.png", which breaks on a
// case-sensitive host), so the pages use this map.
export const SVC_IMG = {
  seo: "/assets/services/seo.png",
  "social-media-marketing": "/assets/services/smo.png",
  "paid-media": "/assets/services/paid-media.png",
  "web-dev": "/assets/services/web-dev.png",
  branding: "/assets/services/branding.png",
  photography: "/assets/services/photography.png",
  "hotstar-marketing": "/assets/services/hotstar-marketing.png",
  "influencer-marketing": "/assets/services/influencer-marketing.png",
};

// Contact form service options: same values and labels as src/Components/Contact/Form.jsx (mail_handler.php
// turns the value into the subject line).
export const SERVICE_OPTIONS = [
  { value: "seo", label: "SEO, AEO & GEO" },
  { value: "social-media-marketing", label: "Social Media Marketing" },
  { value: "paid-media", label: "Paid Media Marketing" },
  { value: "web-dev", label: "Website Development" },
  { value: "branding", label: "Branding, Design & Brand Strategy" },
  { value: "photography", label: "Photography & Product Shoot" },
  { value: "hotstar-marketing", label: "Hotstar Marketing & OTT Advertising" },
  { value: "influencer-marketing", label: "Influencer Marketing" },
  { value: "other", label: "Other / Not Sure Yet" },
];

export const meta = (slug) => SERVICE_META[slug];
export const sceneKey = (slug) => SERVICE_META[slug]?.scene;
