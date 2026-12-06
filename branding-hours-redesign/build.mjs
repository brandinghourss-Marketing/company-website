// Branding Hours static site generator.
// Run: node build.mjs   (from this folder or anywhere). Writes ./out (HTML + assets).
// Reads ../site-text/*.md, ../svc.json, ../glossary.json. No npm installs.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { SCENES, renderScene } from './src/scenes.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const WR = path.join(HERE, 'source');                // content, data and source assets
const BRAND = path.join(WR, 'brand');                 // brand assets (logo)
const TXT = path.join(WR, 'site-text');
const OUT = path.join(HERE, 'out');

const read = f => fs.readFileSync(path.join(TXT, f), 'utf8').replace(/\r/g, '');
const lines = f => read(f).split('\n').map(s => s.trim()).filter(Boolean);
const svc = JSON.parse(fs.readFileSync(path.join(WR, 'svc.json'), 'utf8'));
const glossary = JSON.parse(fs.readFileSync(path.join(WR, 'glossary.json'), 'utf8'));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = s => s.replace(/^#+\s*/, '');
const tidy = s => s.replace(/\s+([?.!,])/g, '$1');   // "Website Development ?" -> "Website Development?"
const slugify = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// ---------- facts ----------
const EMAIL = 'contact@brandinghours.com';
const PHONE_DISPLAY = '+91 98717 41353';
const TEL = 'tel:+919871741353';
const WA = 'https://wa.me/919871741353';
const SOCIAL = [
  ['Instagram', 'https://www.instagram.com/brandinghours_com/', 'ig'],
  ['YouTube', 'https://www.youtube.com/@Brandinghourhours', 'yt'],
  ['LinkedIn', 'https://www.linkedin.com/company/107387708/', 'li'],
];
const contactL = lines('contact.md');
const ADDRESS = contactL[contactL.indexOf('Address') + 1];

const SVC_ORDER = Object.keys(svc);
const SVC_IMG = { seo: 'Seo.jpg', 'social-media-marketing': 'smo.jpg', 'paid-media': 'paid-media.jpg', 'web-dev': 'web-dev.jpg', branding: 'branding.jpg', photography: 'photography.jpg', 'hotstar-marketing': 'hotstar-marketing.jpg', 'influencer-marketing': 'influencer-marketing.jpg' };
const SVC_ICON = { seo: 'search', 'social-media-marketing': 'insta', 'paid-media': 'mega', 'web-dev': 'code', branding: 'pen', photography: 'camera', 'hotstar-marketing': 'tv', 'influencer-marketing': 'userplus' };
const SVC_SHORT = { seo: 'SEO, AEO & GEO', 'social-media-marketing': 'Social Media Marketing', 'paid-media': 'Paid Media Marketing', 'web-dev': 'Website Development', branding: 'Branding, Design & Strategy', photography: 'Photography', 'hotstar-marketing': 'Hotstar Marketing', 'influencer-marketing': 'Influencer Marketing' };
const svcByTitle = Object.fromEntries(SVC_ORDER.map(k => [svc[k].title, k]));
const SELECT_OPTS = ['SEO, AEO & GEO', 'Social Media Marketing', 'Paid Media Marketing', 'Website Development', 'Branding, Design & Brand Strategy', 'Photography & Product Shoot', 'Hotstar Marketing & OTT Advertising', 'Influencer Marketing', 'Other / Not Sure Yet'];
const SELECT_FOR = { seo: 0, 'social-media-marketing': 1, 'paid-media': 2, 'web-dev': 3, branding: 4, photography: 5, 'hotstar-marketing': 6, 'influencer-marketing': 7 };

const REGIONS = [['us', 'us.md', 'United States'], ['uk', 'uk.md', 'United Kingdom'], ['ca', 'ca.md', 'Canada'], ['au', 'au.md', 'Australia']];

// ---------- icons ----------
const ICON = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  insta: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/>',
  mega: '<path d="M3 10.5v3a1 1 0 0 0 1 1h2.5L12 19V5L6.5 9.5H4a1 1 0 0 0-1 1z"/><path d="M15.5 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
  code: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4M10 8l-2 2 2 2M14 8l2 2-2 2"/>',
  pen: '<path d="M12 3 6.5 9 8 18h8l1.5-9z"/><circle cx="12" cy="11.5" r="1.6"/><path d="M12 3v6.9M8 21h8"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  tv: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="m8 2 4 4 4-4M10.5 10v5.5l4.5-2.75z"/>',
  userplus: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M19 8v6M16 11h6"/>',
  arrow: '<path d="M7 17 17 7M8 7h9v9"/>',
  right: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  wa: '<path d="M20.5 3.5A11.8 11.8 0 0 0 1.9 17.7L.5 23.5l6-1.6A11.8 11.8 0 0 0 20.5 3.5zM12 21.6a9.7 9.7 0 0 1-5-1.4l-.4-.2-3.6.9.9-3.5-.2-.4A9.7 9.7 0 1 1 12 21.6zm5.3-7.3c-.3-.1-1.7-.9-2-1s-.5-.1-.7.1-.8 1-.9 1.2-.3.2-.6.1a8 8 0 0 1-4-3.5c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.1 1.1 0 0 0-.8.4 3.4 3.4 0 0 0-1 2.5 5.9 5.9 0 0 0 1.2 3.1 13.5 13.5 0 0 0 5.2 4.6c1.9.8 2.7.9 3.6.7a3.1 3.1 0 0 0 2-1.4 2.5 2.5 0 0 0 .2-1.4c-.1-.2-.3-.3-.6-.4z" fill="currentColor" stroke="none"/>',
  ig: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/>',
  yt: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3z" fill="currentColor"/>',
  li: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
  phone: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  pin: '<path d="M12 21s7-6.1 7-12a7 7 0 0 0-14 0c0 5.9 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  coin: '<circle cx="12" cy="12" r="9"/><path d="M9 9.5h4.5a2 2 0 0 1 0 4H9V8M9 13.5l5 3"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
  book: '<path d="M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zM20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z"/>',
};
const ic = (n, cls = 'ic') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[n]}</svg>`;

// ---------- shared parts ----------
const btn = (href, label, kind = 'primary', extra = '') => `<a class="btn btn-${kind}" href="${href}"${extra}>${esc(label)} ${ic(kind === 'wa' ? 'wa' : 'arrow')}</a>`;
const waBtn = (label = 'WhatsApp Us') => `<a class="btn btn-ghost" href="${WA}" target="_blank" rel="noopener">${ic('wa')} ${esc(label)}</a>`;
const eyebrow = t => `<p class="eyebrow">${esc(t)}</p>`;
const hand = (name, cls = '') => `<div class="hand ${cls}" aria-hidden="true"><img src="{R}assets/img/${name}.jpg" alt="" width="1000" height="1250" loading="lazy" decoding="async"></div>`;

function faqList(items) {
  return `<div class="faq">${items.map(([q, a], i) => `<details class="glass acc reveal"${i === 0 ? ' open' : ''}><summary><span>${esc(q)}</span>${ic('plus', 'ic acc-ic')}</summary><div class="acc-body"><p>${esc(a)}</p></div></details>`).join('')}</div>`;
}
function faqLd(items) {
  return { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
}
function structuredFaq(md) {
  const t = read(md); const part = t.split('## FAQ (from structured data)')[1] || '';
  const out = []; let q = null;
  for (const l of part.split('\n')) { if (l.startsWith('Q: ')) q = l.slice(3).trim(); else if (l.startsWith('A: ') && q) { out.push([q, l.slice(3).trim()]); q = null; } }
  return out;
}

function nav(R, active) {
  const items = [['About', 'about.html', 'about'], ['Work', 'portfolio.html', 'work'], ['Insights', 'blog.html', 'insights'], ['Contact', 'contact.html', 'contact']];
  const svcLinks = SVC_ORDER.map(k => `<a href="${R}services/${k}.html">${ic(SVC_ICON[k])}<span>${esc(svc[k].title)}</span></a>`).join('');
  const a = (it) => `<a href="${R}${it[1]}"${active === it[2] ? ' aria-current="page"' : ''}>${it[0]}</a>`;
  return `<a class="skip" href="#main">Skip to content</a>
<header class="site-head"><div class="wrap head-in">
  <a class="logo" href="${R}index.html" aria-label="Branding Hours home"><img src="${R}assets/img/logo.png" alt="Branding Hours" width="168" height="50"></a>
  <nav class="pill-nav glass" aria-label="Main">
    ${a(items[0])}
    <div class="dd"><a href="${R}services.html"${active === 'services' ? ' aria-current="page"' : ''} aria-haspopup="true">Services <span class="caret" aria-hidden="true">▾</span></a>
      <div class="dd-menu glass">${svcLinks}<a class="dd-all" href="${R}services.html">All services →</a></div></div>
    ${items.slice(1).map(a).join('')}
  </nav>
  <a class="btn btn-primary head-cta" href="${R}contact.html">Book a Free Consultation ${ic('arrow')}</a>
  <button class="burger" type="button" aria-expanded="false" aria-controls="mmenu" aria-label="Open menu"><span></span><span></span></button>
</div></header>
<div class="mmenu" id="mmenu" hidden>
  <nav class="wrap mm-in" aria-label="Mobile">
    <a href="${R}index.html">Home</a><a href="${R}about.html">About</a>
    <details><summary>Services</summary><div class="mm-sub"><a href="${R}services.html">All services</a>${SVC_ORDER.map(k => `<a href="${R}services/${k}.html">${esc(svc[k].title)}</a>`).join('')}</div></details>
    <a href="${R}portfolio.html">Work</a><a href="${R}blog.html">Insights</a><a href="${R}faq.html">FAQ</a><a href="${R}glossary.html">Glossary</a><a href="${R}contact.html">Contact</a>
    <div class="mm-cta"><a class="btn btn-primary" href="${R}contact.html">Book a Free Consultation ${ic('arrow')}</a>${waBtn()}</div>
  </nav>
</div>`;
}

function footer(R) {
  const col = (h, links, cls = "") => `<div class="fcol ${cls}"><p class="mono">${h}</p>${links.join('')}</div>`;
  return `<footer class="site-foot">
  <section class="wrap fcta">
    <div class="fcta-txt reveal">
      ${eyebrow('Partner with the Visionaries')}
      <h2 class="h-xl">Ready to build something unforgettable?</h2>
      <p class="lead">We live for creating magical brand experiences — from the first spark to the final reveal.</p>
      <div class="row-btns"><a class="btn btn-primary" href="${R}contact.html">Contact Us ${ic('arrow')}</a>
      <p class="fcontact"><a href="mailto:${EMAIL}">${EMAIL}</a> <span aria-hidden="true">·</span> <a href="${TEL}">${PHONE_DISPLAY}</a></p></div>
    </div>
    ${hand('hand-reach-cta', 'hand-foot')}
  </section>
  <div class="wrap fgrid">
    <div class="fbrand">
      <a class="logo" href="${R}index.html"><img src="${R}assets/img/logo.png" alt="Branding Hours" width="168" height="50" loading="lazy"></a>
      <p>From vision to value</p>
      <div class="socials">${SOCIAL.map(([n, u, i]) => `<a href="${u}" target="_blank" rel="noopener" aria-label="${n}">${ic(i)}</a>`).join('')}<a href="${WA}" target="_blank" rel="noopener" aria-label="WhatsApp">${ic('wa')}</a></div>
    </div>
    ${col('Company', [['About us', 'about.html'], ['Services', 'services.html'], ['Portfolio', 'portfolio.html'], ['Blog', 'blog.html'], ['FAQ', 'faq.html'], ['Glossary', 'glossary.html'], ['Contact', 'contact.html']].map(([t, h]) => `<a href="${R}${h}">${t}</a>`))}
    ${col('Services', SVC_ORDER.map(k => `<a href="${R}services/${k}.html">${esc(SVC_SHORT[k])}</a>`))}
    ${col('Find us', [`<p class="addr">${esc(ADDRESS)}</p>`, `<a href="mailto:${EMAIL}">${EMAIL}</a>`, `<a href="${TEL}">${PHONE_DISPLAY}</a>`], "fcol-find")}
    ${col('Regions we serve', REGIONS.map(([k, , n]) => `<a href="${R}regions/${k}.html">${n}</a>`))}
  </div>
  <div class="wrap fbottom"><p>© 2026 Branding Hours. All rights reserved.</p><p class="mono">Strategy · Design · Growth</p></div>
  <div class="wordmark" aria-hidden="true">BRANDING HOURS</div>
</footer>`;
}

const FONTS = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Unbounded:wght@300;400;500&family=Instrument+Serif:ital@1&family=Geist:wght@300;400;500;600&family=Geist+Mono:wght@400;500&family=Space+Grotesk:wght@300;400;500&display=swap">';

const pages = [];
function page(file, { title, desc, active, body, ld, bodyClass = '', css = [] }) {
  const depth = file.split('/').length - 1;
  const R = '../'.repeat(depth);
  const html = `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:type" content="website"><meta property="og:site_name" content="Branding Hours">
<meta name="theme-color" content="#010A1C">
<link rel="icon" type="image/png" href="${R}assets/img/mark.png">
${FONTS}
<link rel="stylesheet" href="${R}assets/site.css">
<link rel="stylesheet" href="${R}assets/flick.css">${css.map(c => `<link rel="stylesheet" href="${R}assets/${c}">`).join('')}
<script>document.documentElement.classList.add('js');if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('flick')</script>
${(ld ? [].concat(ld) : []).map(o => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n')}
</head>
<body${bodyClass ? ` class="${bodyClass}"` : ''}>
<div class="sky" aria-hidden="true"></div>
${nav(R, active)}
<main id="main">
${body}
</main>
${footer(R)}
<script src="${R}assets/site.js" defer></script>
<script src="${R}assets/flick.js" defer></script>
</body>
</html>`.replaceAll('{R}', R);
  fs.mkdirSync(path.dirname(path.join(OUT, file)), { recursive: true });
  fs.writeFileSync(path.join(OUT, file), html);
  pages.push(file);
}

// ---------- reusable sections ----------
function svcCard(k, i, R, { cta = 'Explore Service', active = false } = {}) {
  return `<a class="glass card svc-card reveal${active ? ' is-active' : ''}" href="${R}services/${k}.html">
    <div class="card-top"><span class="tile">${ic(SVC_ICON[k])}</span><span class="mono">${String(i + 1).padStart(2, '0')} / 08</span></div>
    <h3>${esc(svc[k].title)}</h3><p>${esc(svc[k].intro)}</p><span class="more mono">${cta} →</span></a>`;
}

function results(R) {
  const n = (v, dec, pre, suf, shown) => `<span class="num" data-count="${v}" data-dec="${dec}" data-pre="${pre}" data-suf="${suf}">${shown}</span>`;
  const stat = (label, numHtml, note = '') => `<div class="stat"><dt>${label}</dt><dd>${numHtml}${note ? `<small>${note}</small>` : ''}</dd></div>`;
  const group = (h, src, stats) => `<div class="glass card rgroup reveal"><p class="mono">${h}<span>${src}</span></p><dl>${stats.join('')}</dl></div>`;
  return `<section class="sec results" id="results"><div class="wrap">
  ${eyebrow('Results · real numbers')}
  <h2 class="h-lg reveal">₹93.7L revenue from ₹11.7L ad spend.</h2>
  <div class="rhead reveal">
    <div><span class="giant">${n(93.7, 1, '₹', 'L', '₹93.7L')}</span><p class="mono">Revenue</p></div>
    <div><span class="giant">${n(11.7, 1, '₹', 'L', '₹11.7L')}</span><p class="mono">Ad spend</p></div>
    <div class="glow"><span class="giant">${n(7.99, 2, '', '×', '7.99×')}</span><p class="mono">ROAS</p></div>
  </div>
  <div class="rgrid">
    ${group('Reach', 'Meta Ads', [stat('Impressions', n(2.8, 1, '', ' Cr', '2.8 Cr')), stat('Reach', n(56.6, 1, '', 'L', '56.6L')), stat('Link clicks', n(1.5, 1, '', 'L', '1.5L')), stat('Frequency', n(4.89, 2, '', '', '4.89')), stat('CTR', n(0.53, 2, '', '%', '0.53%')), stat('CPC', n(7.95, 2, '₹', '', '₹7.95')), stat('CPM', n(42.36, 2, '₹', '', '₹42.36')), stat('Ad spend', n(11.7, 1, '₹', 'L', '₹11.7L'))])}
    ${group('Leads', 'CRM', [stat('Total leads', n(25.4, 1, '', 'K', '25.4K')), stat('Unique numbers', n(21.8, 1, '', 'K', '21.8K')), stat('Prospects', n(7071, 0, '', '', '7,071')), stat('Leads called', n(23, 0, '', 'K', '23K')), stat('Lead → purchase', n(18.3, 1, '', ' days', '18.3 days'), 'average, paid leads only')])}
    ${group('Sales', 'Payments', [stat('Revenue', n(93.7, 1, '₹', 'L', '₹93.7L')), stat('Paid customers', n(541, 0, '', '', '541')), stat('Average order value', n(17316, 0, '₹', '', '₹17,316'))])}
    ${group('Efficiency', 'Blended', [stat('Cost per lead', n(46, 0, '₹', '', '₹46')), stat('CAC', n(2167, 0, '₹', '', '₹2,167')), stat('ROAS', n(7.99, 2, '', '×', '7.99×')), stat('Conversion rate', n(2.13, 2, '', '%', '2.13%'))])}
  </div>
  <p class="fineprint">Live figures from a client's Meta Ads, CRM and payments dashboards. Client name kept private.</p>
</div></section>`;
}

function leadForm(R, k, heading) {
  const sel = k ? SELECT_FOR[k] : -1;
  return `<form class="glass card form" action="mailto:${EMAIL}" method="post" enctype="text/plain">
    ${heading}
    <div class="frow"><label>Name *<input name="name" required autocomplete="name"></label><label>Email *<input name="email" type="email" required autocomplete="email"></label></div>
    <label>Company<input name="company" autocomplete="organization"></label>
    <label>Service Interested In<select name="service"><option value="">Select a service</option>${SELECT_OPTS.map((o, i) => `<option${i === sel ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select></label>
    <label>Project Details *<textarea name="details" rows="4" required></textarea></label>
    <button class="btn btn-primary" type="submit">{SUBMIT} ${ic('arrow')}</button>
    <p class="fineprint">We respect your privacy. Your information will never be shared.</p>
  </form>`;
}

function phero({ eyebrowT, h1, lead, btns = '', handName, crumbs = '' }) {
  return `<section class="phero"><div class="wrap phero-in">
    <div class="phero-txt">${crumbs}${eyebrowT ? eyebrow(eyebrowT) : ''}<h1 class="h-xl">${h1}</h1>${lead ? `<p class="lead">${lead}</p>` : ''}${btns ? `<div class="row-btns">${btns}</div>` : ''}</div>
    ${handName ? hand(handName, 'hand-hero') : ''}
  </div></section>`;
}

// ---------- accent word: exactly one per big headline (Instrument Serif italic + gradient, CSS .aw) ----------
const bare = w => w.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '');
function accent(text, word) { // escaped HTML with the first whole-word match wrapped
  if (!word) return esc(text);
  let done = false;
  return text.split(' ').map(w => { if (!done && bare(w) === word) { done = true; return `<em class="aw">${esc(w)}</em>`; } return esc(w); }).join(' ');
}
function titleWords(text, word) { // pre-split for the flick headline mask (one .w per word)
  let done = false;
  return text.split(/\s+/).map(w => { const on = !done && word && bare(w) === word; if (on) done = true; return `<span class="w"><span${on ? ' class="aw"' : ''}>${esc(w)}</span></span>`; }).join(' ');
}
// service key -> scene key (scenes.mjs) and the accent word of each service H1
const SKEY = { seo: 'seo', 'social-media-marketing': 'social', 'paid-media': 'paid', 'web-dev': 'web', branding: 'branding', photography: 'photo', 'hotstar-marketing': 'ott', 'influencer-marketing': 'influencer' };
const SVC_AW = { seo: 'GEO', 'social-media-marketing': 'Marketing', 'paid-media': 'Paid', 'web-dev': 'Website', branding: 'Branding', photography: 'Photography', 'hotstar-marketing': 'OTT', 'influencer-marketing': 'Influencer' };

// ---------- flick stage (pinned step scenes; behaviour in src/flick.js, styles in src/flick.css) ----------
// fstage({ label, kind, hero, head, cta, tiles, steps })
//   kind  : 'press' (hand presses a tile, orbit ring) | 'card' (hand holds a glass card) | 'count' (counting hand, wrist ring)
//           | 'palm' (open palm under three tiles) | 'spark' (open hand with orb, ring)
//   hero  : true when the stage is the first thing on the page (slides up under the sticky header)
//   head  : persistent HTML above the steps (crumbs, page H1); cta: persistent HTML below them (buttons)
//   tiles : [{ icon | text, for: [step indexes that light it] }]   orbit tiles (none for 'card')
//   steps : [{ title, tag ('h2' | 'h1'), kicker, line2, sub, info: { label, items[] | text }, link: { href, label, ext },
//              icon (centre press tile), pose (override; null hides the hand), accent (css colour), visual (see flick.js) }]
const FPOSES = ['hero-press', 'count-four', 'hold-card', 'open-palm-three', 'reach-cta', 'spark'];
const KIND_POSE = { press: 'hero-press', card: 'hold-card', count: 'count-four', palm: 'open-palm-three', spark: 'spark' };
const nn = i => String(i + 1).padStart(2, '0');
function fvisual(v) {
  if (!v) return '';
  if (v.type === 'card') return `<div class="fs-vis" data-visual="card"><div class="fs-card">${v.img ? `<img src="${v.img}" alt="${esc(v.alt || '')}" width="960" height="600" loading="lazy" decoding="async">` : `<span class="letter" aria-hidden="true">${esc(v.letter)}</span>`}</div></div>`;
  if (v.type === 'html') return `<div class="fs-vis" data-visual="${esc(v.key || 'html')}"><div class="fs-html">${v.html}</div></div>`;
  return `<div class="fs-vis" data-visual="${esc(v.key)}"></div>`;
}
function fstage({ label, kind = 'press', hero = false, head = '', cta = '', tiles = [], steps, id = '', scene = '' }) {
  const n = steps.length;
  const poseOf = s => (s.pose === undefined ? KIND_POSE[kind] : s.pose);
  const poses = [...new Set(steps.map(poseOf).filter(Boolean))];
  const press = kind === 'press' ? `<div class="fs-press" aria-hidden="true">${steps.map(s => ic(s.icon || 'spark')).join('')}</div>` : '';
  const ring = kind === 'count' ? '<i class="fs-ring" style="left:23cqw;top:86cqw;width:54cqw;height:12cqw"></i>' : kind === 'spark' ? '<i class="fs-ring" style="left:12cqw;top:46cqw;width:76cqw;height:24cqw"></i>' : '';
  const len = t => t.length > 58 ? ' is-xlong' : t.length > 30 ? ' is-long' : '';
  const step = (s, i) => {
    const tag = s.tag || 'h2';
    const info = s.info ? `<div class="glass fs-info fs-fade">${s.info.label ? `<span class="mono">${esc(s.info.label)}</span>` : ''}${s.info.items ? `<ul>${s.info.items.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : `<p>${esc(s.info.text)}</p>`}</div>` : '';
    const link = s.link ? `<a class="fs-link fs-fade" href="${s.link.href}"${s.link.ext ? ' target="_blank" rel="noopener"' : ''}>${esc(s.link.label)} ${s.link.ext ? '↗' : '→'}</a>` : '';
    return `<article class="fs-step${i === 0 ? ' is-on' : ''}" data-pose="${poseOf(s) || ''}"${s.accent ? ` data-accent="${s.accent}"` : ''}>
      ${s.kicker ? `<p class="fs-kick fs-fade">${esc(s.kicker)}</p>` : ''}<${tag} class="fs-title${len(s.title)}" data-split="1">${titleWords(s.title, s.aw)}</${tag}>
      ${s.line2 ? `<p class="fs-line2 fs-fade">${esc(s.line2)}</p>` : ''}${s.sub ? `<p class="fs-sub fs-fade">${esc(s.sub)}</p>` : ''}${info}${link}${fvisual(s.visual)}
    </article>`;
  };
  return `<section class="fstage${hero ? ' is-hero' : ''}${scene ? ' has-scene' : ''}" data-kind="${kind}" style="--n:${n}" aria-label="${esc(label)}"${id ? ` id="${id}"` : ''}>
  <div class="fs-pin">
    <div class="fs-nums" aria-hidden="true">${steps.map((_, i) => `<span${i === 0 ? ' class="on"' : ''}>${nn(i)}</span>`).join('')}</div>
    <div class="fs-in">
      <div class="fs-text">${head ? `<div class="fs-head">${head}</div>` : ''}<div class="fs-steps">${steps.map(step).join('')}</div>${cta ? `<div class="row-btns fs-cta">${cta}</div>` : ''}</div>
      <div class="fs-vis-box"${scene ? '' : ' aria-hidden="true"'}>
        <div class="fs-glow"></div>${kind === 'card' ? '<div class="fs-bokeh"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>' : '<div class="fs-beams"></div>'}
        ${scene ? `<div class="fs-scene">${scene}</div>` : ''}<div class="fs-slots"></div>
        <div class="fs-hands">${poses.map((p, i) => `<div class="fs-pose${i === 0 ? ' on' : ''}" data-pose="${p}"><img src="{R}assets/img/fhand-${p}.webp" alt="" width="1000" height="1250" decoding="async"${hero && i === 0 ? ' fetchpriority="high"' : ' loading="lazy"'}>${p === 'hero-press' ? press : ''}</div>`).join('')}</div>
        <div class="fs-orbit" data-layout="${{ press: 'ring', count: 'ring', spark: 'ring', palm: 'row' }[kind] || 'none'}">${ring}${tiles.map(t => `<span class="fs-tile${t.for.includes(0) ? ' on' : ''}" data-for="${t.for.join(' ')}"><span class="fs-tile-i">${t.icon ? ic(t.icon) : `<b>${esc(t.text)}</b>`}</span></span>`).join('')}</div>
      </div>
    </div>
    ${n > 1 ? `<div class="fs-count"><p class="fs-ctr" aria-hidden="true"><b>01</b> / ${String(n).padStart(2, '0')}</p><div class="fs-dots" role="group" aria-label="${esc(label)}: steps">${steps.map((s, i) => `<button class="fs-dot" type="button" aria-label="Step ${i + 1}: ${esc(s.title)}"${i === 0 ? ' aria-current="step"' : ''}></button>`).join('')}</div></div>` : ''}
  </div>
  ${steps.map((_, k) => `<i class="fs-snap" style="--k:${k}" aria-hidden="true"></i>`).join('')}
</section>`;
}

// page hero as a flick stage: step 1 carries the page's real H1 + lead, `more` adds steps from the page's own headings
function heroStage({ label, kind = 'press', eyebrowT, h1, aw, lead, icon = 'spark', head = '', cta = '', info, more = [] }) {
  const steps = [{ tag: 'h1', kicker: eyebrowT, title: h1, aw, sub: lead, icon, info }, ...more];
  const tiles = kind === 'press' || kind === 'palm' || kind === 'spark' ? steps.map((s, i) => ({ icon: s.icon || 'spark', for: [i] })) : [];
  return fstage({ label, kind, hero: true, head, cta, tiles, steps });
}

// ---------- data from content ----------
const home = lines('home.md');
const H = p => home.find(l => l.startsWith(p));
const portfolioL = lines('portfolio.md');
const PORT = portfolioL.filter(l => l.startsWith('- ')).map(l => {
  const parts = l.slice(2).split(' · ');
  const url = parts[3].split(/\s+/)[0];
  const name = parts[0];
  let desc = parts[2], note = '';
  const m = desc.match(/^(.*?)\s*\((E-Commerce)\)\s*(Store Made on Shopify)$/);
  if (m) { desc = m[1]; note = `(${m[2]}) ${m[3]}`; }
  const key = name === 'Rangrez' ? 'therangrez' : name.toLowerCase().replace(/\s+/g, '');
  const img = fs.existsSync(path.join(WR, 'site-assets/portfolio', key + '.jpg')) ? key + '.jpg' : null;
  return { name, cat: parts[1], desc, note, url, img, isNew: name === 'Rangrez', offline: ['Ever Growwl', 'ZENB'].includes(name) };
}).sort((a, b) => (a.offline - b.offline) || (b.isNew - a.isNew)); // live sites first, Rangrez (new) leads, offline tiles last
const homeWork = home.filter(l => l.startsWith('- ')).map(l => { const p = l.slice(2).split(' · '); return { name: p[0], cat: p[1], desc: p[2] }; });

function workCard(p, R, i) {
  const visual = p.img ? `<img src="${R}assets/img/work/${p.img}" alt="${esc(p.name)} website homepage" width="960" height="600" loading="lazy" decoding="async">` : `<span class="letter" aria-hidden="true">${p.name[0]}</span>`;
  const tag = p.offline ? 'div' : 'a';
  const href = p.offline ? '' : ` href="${p.url}" target="_blank" rel="noopener"`;
  return `<${tag} class="glass card work reveal"${href}>
    <div class="shot${p.img ? '' : ' shot-letter'}">${visual}${p.isNew ? '<span class="badge">NEW</span>' : ''}</div>
    <div class="work-meta"><p class="mono">${esc(p.cat)}</p><h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p>${p.note ? `<p class="note">${esc(p.note)}</p>` : ''}${p.offline ? '' : `<span class="more mono">Visit Site ↗</span>`}</div>
  </${tag}>`;
}

// one flick step per project: the hand holds a glass card with the screenshot (letter card when offline)
const hostOf = u => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
function workSteps(R) {
  return PORT.map((p, i) => ({
    kicker: `${p.cat}${p.isNew ? ' · New' : ''}`, title: p.name, sub: p.desc,
    info: p.offline ? null : { label: `Project ${nn(i)} / ${PORT.length}`, text: p.note ? `${hostOf(p.url)} · ${p.note}` : hostOf(p.url) },
    link: p.offline ? null : { href: p.url, label: 'Visit Site', ext: true },
    visual: p.img ? { type: 'card', img: `${R}assets/img/work/${p.img}`, alt: `${p.name} website homepage` } : { type: 'card', letter: p.name[0] },
  }));
}

// ================= PAGES =================

// ----- Home -----
{
  const R = '';
  const faqs = []; for (let i = 0; i < home.length; i++) if (home[i].startsWith('Q: ')) faqs.push([home[i].slice(3), home[i + 1].slice(3)]);
  const tools = [['adobe-2048x506.webp', 'Adobe'], ['semrush.png', 'Semrush'], ['blender-logo-2048x555.webp', 'Blender'], ['wix-studio-1-1-2048x341.png', 'Wix Studio'], ['unreal-logo-2048x545.webp', 'Unreal Engine'], ['figma_logo_white.svg', 'Figma'], ['webflow-2048x364.webp', 'Webflow'], ['shopify-2048x597.webp', 'Shopify'], ['wordpress-logo-2048x423.webp', 'WordPress']];
  const heroStage = fstage({
    label: 'Our services', kind: 'press', hero: true,
    tiles: SVC_ORDER.map((k, i) => ({ icon: SVC_ICON[k], for: [i] })),
    steps: SVC_ORDER.map((k, i) => ({
      tag: i === 0 ? 'h1' : 'h2', title: i === 0 ? strip(home[1]) : svc[k].title, line2: i === 0 ? svc[k].title : '',
      aw: i === 0 ? 'Success' : SVC_AW[k], accent: SCENES[SKEY[k]].accent,
      kicker: i === 0 ? home[0] : `Service ${nn(i)} / 08`, sub: svc[k].intro, icon: SVC_ICON[k],
      info: { label: "What's included", items: svc[k].inc.slice(0, 3) },
      link: { href: `services/${k}.html`, label: `Explore ${SVC_SHORT[k]}` },
    })),
    cta: `<a class="btn btn-primary" href="contact.html">Let's Collaborate ${ic('arrow')}</a><a class="btn btn-ghost" href="services.html">Explore services ${ic('right')}</a>`,
  });
  const workStage = fstage({
    label: 'Our work', kind: 'card', id: 'work',
    head: `${eyebrow(H('Our Work'))}<h2>${esc(strip(H("## Brands We've")))}</h2>`,
    steps: workSteps(R),
    cta: `<a class="btn btn-primary" href="portfolio.html">View All Projects ${ic('arrow')}</a>`,
  });
  // Owner, 6 Dec 2026: count all the services here (one step per service), not the web-dev process.
  const processStage = fstage({
    label: 'Our services, counted', kind: 'count',
    head: `${eyebrow('What We Do')}<h2>${['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'][SVC_ORDER.length] || SVC_ORDER.length} services. Count them.</h2>`,
    tiles: SVC_ORDER.map((_, i) => ({ text: nn(i), for: [i] })),
    steps: SVC_ORDER.map((k, i) => ({
      kicker: `Service ${nn(i)} / ${String(SVC_ORDER.length).padStart(2, '0')}`, title: svc[k].title, sub: svc[k].intro,
      accent: SCENES[SKEY[k]].accent, icon: SVC_ICON[k],
      link: { href: `services/${k}.html`, label: `Explore ${SVC_SHORT[k]}` },
    })),
  });
  const body = `
${heroStage}
<section class="sec" id="vision"><div class="wrap split">
  <div class="reveal"><h2 class="h-lg">${esc(strip(H('## From Vision')))}</h2><p class="lead">${esc(H('We Partner'))}</p></div>
  ${hand('hand-spark', 'hand-side')}
</div></section>
<section class="sec"><div class="wrap">
  ${eyebrow(H('To help you grow'))}
  <div class="sec-head"><h2 class="h-lg">Services</h2><a class="link-more mono" href="services.html">All services →</a></div>
  <div class="grid g2">${SVC_ORDER.map((k, i) => svcCard(k, i, R, { cta: 'Learn More', active: k === 'web-dev' })).join('')}</div>
</div></section>
<section class="sec quote"><div class="wrap reveal">
  <p class="h-lg">${esc(H('At Branding Hours, design'))}</p>
  <p class="lead">${esc(H('Every solution we craft'))}</p>
  <a class="btn btn-ghost" href="contact.html">${esc(H('Get in touch with us!').replace(/\s*<.*>$/, ''))} ${ic('arrow')}</a>
</div></section>
${results(R)}
${workStage}
${processStage}
<section class="sec"><div class="wrap">
  ${eyebrow(H('TOOLS WE USE'))}
  <h2 class="h-lg reveal">${esc(strip(H("## Tools That")))}</h2>
  <ul class="tools reveal">${tools.map(([f, n]) => `<li class="glass"><img src="assets/img/tools/${f}" alt="${n}" loading="lazy"></li>`).join('')}</ul>
</div></section>
<section class="sec"><div class="wrap split-faq">
  <div>${eyebrow(H('Frequently Asked Questions'))}<h2 class="h-lg reveal">${esc(strip(H("## Got Questions")))}</h2><a class="link-more mono" href="faq.html">More answers →</a></div>
  ${faqList(faqs)}
</div></section>`;
  page('index.html', {
    title: 'Branding Hours | Digital Marketing & Branding Agency in India', active: 'home',
    desc: 'Branding Hours is a digital marketing and branding agency: SEO, AEO & GEO, social media, paid media, website development, branding, photography, Hotstar/OTT and influencer marketing.',
    body, ld: [{ '@context': 'https://schema.org', '@type': 'Organization', name: 'Branding Hours', url: 'https://brandinghours.com/', email: EMAIL, telephone: '+919871741353', address: ADDRESS, sameAs: SOCIAL.map(s => s[1]) }, faqLd(faqs)],
  });
}

// ----- About -----
{
  const a = lines('about.md');
  const steps = []; a.forEach((l, i) => { if (l.startsWith('### ')) steps.push([strip(l), a[i + 1]]); });
  const vi = a.indexOf('## Our Vision');
  const vision = a.slice(vi + 1, a.findIndex(l => l.startsWith("We've Got")));
  const closing = a.find(l => l.startsWith("We've Got"));
  const body = `
${phero({ eyebrowT: a[0], h1: accent(strip(a[1]), 'Strategy'), lead: esc(a[2]), btns: `<a class="btn btn-primary" href="contact.html">Book a Free Consultation ${ic('arrow')}</a>`, handName: 'hand-spark' })}
${fstage({
  label: strip(a[4]), kind: 'palm',
  head: `${eyebrow(a[3])}<h2>${esc(strip(a[4]))}</h2>`,
  tiles: ['search', 'insta', 'mega'].map((icon, i) => ({ icon, for: [i] })),
  steps: steps.map(([h, p], i) => ({ kicker: `Step ${nn(i)}`, title: h.replace(/^\d+\.\s*/, '').replace(/[^\p{L}\p{N}\s'’&-]+$/u, '').trim(), sub: p })),
})}
${fstage({
  label: 'Our Vision', kind: 'spark',
  head: eyebrow('Our Vision'),
  steps: vision.map((v, i) => ({ kicker: `Vision · ${nn(i)}`, title: v })),
})}
<section class="sec band"><div class="wrap glass band-in reveal"><h2 class="h-lg">${esc(closing)}</h2><div class="row-btns"><a class="btn btn-primary" href="contact.html">${esc(a[a.length - 1])} ${ic('arrow')}</a>${waBtn()}</div></div></section>`;
  page('about.html', { title: 'About Branding Hours | Creativity Meets Strategy', desc: a[2] + ' ' + vision[0], active: 'about', body });
}

// ----- Services hub -----
{
  const s = lines('services.md'); const R = '';
  const body = `
${heroStage({
  label: strip(s[1]), eyebrowT: s[0], h1: strip(s[1]), aw: 'Best', lead: s[2], icon: 'spark',
  info: { label: '08 services', items: SVC_ORDER.map(k => SVC_SHORT[k]) },
  more: [
    { kicker: 'Regions', title: 'Regions we serve', icon: 'globe', info: { label: 'Dedicated pages', items: REGIONS.map(r => r[2]) }, link: { href: 'regions/us.html', label: REGIONS[0][2] } },
    { kicker: contactL[0], title: 'Book a Free Consultation', icon: 'phone', sub: contactL[2], link: { href: 'contact.html', label: 'Contact' } },
  ],
  cta: `<a class="btn btn-primary" href="contact.html">Book a Free Consultation ${ic('arrow')}</a>${waBtn()}`,
})}
<section class="sec"><div class="wrap"><div class="grid g2">${SVC_ORDER.map((k, i) => svcCard(k, i, R, { active: k === 'web-dev' })).join('')}</div></div></section>
<section class="sec"><div class="wrap"><div class="glass band-in reveal"><p class="eyebrow">Regions we serve</p><div class="chips">${REGIONS.map(([k, , n]) => `<a class="chip" href="regions/${k}.html">${n} →</a>`).join('')}</div></div></div></section>`;
  page('services.html', { title: 'Digital Marketing Services | Branding Hours', desc: s[2], active: 'services', body });
}

// ----- Service pages -----
// hero flick steps: [title, inc item indexes, icon]. Titles are the service's own included items (shortened where the
// group is named in the item, e.g. SEO / AEO / GEO); body = the matching sentence of whatA (4th web step = staff text).
// [title, inc item indexes, whatA sentence index]. Order follows the scene steps in scenes.mjs (SCENES[key].steps).
const SVC_FLICK = {
  seo: [['SEO', [0, 3, 4, 5, 6], 0], ['AEO', [1, 7], 1], ['GEO', [2, 8], 2]],                                           // SEO / AEO / GEO
  'social-media-marketing': [['Reels & Short Form Video Content', [3, 4], 1], ['Community Management', [0, 1, 5], 0], ['Social Media Advertising', [2, 6], 2]], // Content / Community / Ads
  'paid-media': [['Google Ads', [0, 2, 3], 0], ['Meta Ads', [1, 5, 6], 1], ['YouTube Advertising', [4, 7, 8], 2]],       // Google / Meta / YouTube
  'web-dev': [['Custom Websites', [0, 6, 5], 0], ['Shopify Development', [1, 3], 1], ['Landing Pages', [2, 4], 2], ['Dedicated Developers', [7], -1]], // Custom / Store / Landing page / Developers
  branding: [['Brand Strategy', [0, 3, 6], 0], ['Visual Identity Design', [1, 2], 1], ['Brand Guidelines', [4, 5, 7], 2]], // Strategy / Identity / System
  photography: [['Product Photography', [0, 2], 0], ['Lifestyle / Context Shots', [3, 5], 1], ['Brand Photography', [1, 4], 2]], // E-commerce / Social / Print
  'hotstar-marketing': [['Audience Targeting', [1, 2, 4], 1], ['Video Ad Campaigns', [0, 3], 0], ['Performance Reporting', [6, 5], 2]], // Targeting / Creative / Reporting
  'influencer-marketing': [['Micro Influencer Marketing', [7, 0, 1], 0], ['Macro Influencer Marketing', [8, 5, 6], 1], ['Campaign Strategy', [2, 3, 4, 9], 2]], // Micro / Macro / Campaign
};
const sentences = t => t.split(/(?<=\.)\s+(?=[A-Z])/);
for (const [i, k] of SVC_ORDER.entries()) {
  const d = svc[k]; const R = '../';
  const relCards = d.rel.map(t => svcByTitle[t]).filter(Boolean).map(rk => `<a class="glass card rel reveal" href="${rk}.html"><span class="tile">${ic(SVC_ICON[rk])}</span><h3>${esc(svc[rk].title)}</h3><p>${esc(svc[rk].intro)}</p><span class="more mono">Learn more →</span></a>`).join('');
  let staff = '';
  if (d.extra) {
    const x = d.extra; const stack = x[5].replace('API Integrations', 'API_Integrations').split(' ').map(t => t.replace('_', ' '));
    staff = `<section class="sec"><div class="wrap"><div class="glass card staff is-active reveal">
      <div>${eyebrow(x[0])}<h2 class="h-lg">${esc(strip(x[1]))}</h2><p class="lead">${esc(x[2])}</p><p class="chips">${x[3].split(' · ').map(c => `<span class="chip">${esc(c)}</span>`).join('')}</p></div>
      <div><p class="mono">${esc(x[4])}</p><ul class="stack">${stack.map(t => `<li>${esc(t)}</li>`).join('')}</ul><a class="btn btn-primary" href="#consult">Hire a Developer ${ic('arrow')}</a></div>
    </div></div></section>`;
  }
  const groups = SVC_FLICK[k]; const sent = sentences(d.whatA);
  const heroStage = fstage({
    label: d.title, kind: 'press', hero: true, scene: renderScene(SKEY[k], 0),
    head: `<p class="crumbs mono"><a href="../services.html">Our Services</a> / ${nn(i)}</p><h1>${accent(d.title, SVC_AW[k])}</h1>`,
    steps: groups.map(([t, items, si], gi) => ({
      kicker: `${SCENES[SKEY[k]].steps[gi]} · ${nn(gi)}`, title: t, pose: null,
      sub: si >= 0 ? sent[si] : d.extra[2],
      info: { label: "What's included", items: items.map(j => d.inc[j]) },
    })),
    cta: `<a class="btn btn-primary" href="#consult">Book a Free Consultation ${ic('arrow')}</a>${waBtn()}`,
  });
  const howStage = fstage({
    label: `How we work: ${d.title}`, kind: 'count',
    head: `${eyebrow('How We Work')}<h2>Four steps. Count them.</h2>`,
    tiles: d.steps.map((_, j) => ({ text: nn(j), for: [j] })),
    steps: d.steps.map(([h, p], j) => ({ kicker: `Step ${nn(j)}`, title: h, sub: p })),
  });
  const body = `
${heroStage}
<section class="sec"><div class="wrap split what">
  <div class="reveal">${eyebrow('Overview')}<h2 class="h-lg">${esc(tidy(d.whatQ))}</h2><p class="lead">${esc(d.whatA)}</p></div>
  <figure class="glass svc-img reveal"><img src="../assets/img/services/${SVC_IMG[k]}" alt="${esc(d.title)} illustration" width="800" height="800" loading="lazy"></figure>
</div></section>
<section class="sec"><div class="wrap">
  ${eyebrow('Scope')}<h2 class="h-lg reveal">What's Included</h2>
  <ol class="inc">${d.inc.map((t, j) => `<li class="glass reveal"><span class="mono">${String(j + 1).padStart(2, '0')}</span>${esc(t)}</li>`).join('')}</ol>
</div></section>
${staff}
${howStage}
<section class="sec"><div class="wrap">
  ${eyebrow('Industries We Serve')}<h2 class="h-lg reveal">Who Is This For?</h2>
  <div class="grid g4">${d.ind.map(([h, p]) => `<article class="glass card ind reveal"><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join('')}</div>
</div></section>
<section class="sec"><div class="wrap split-faq">
  <div>${eyebrow('FAQ')}<h2 class="h-lg reveal">Frequently Asked Questions</h2></div>
  ${faqList(d.faq)}
</div></section>
<section class="sec"><div class="wrap">
  ${eyebrow('Keep Exploring')}<h2 class="h-lg reveal">Related Services</h2>
  <div class="grid g3">${relCards}</div>
</div></section>
<section class="sec cta-form" id="consult"><div class="wrap split">
  <div class="reveal">${eyebrow('Ready to get started?')}<h2 class="h-xl">Let's build something great together.</h2><p class="lead">Reach out and let's discuss how we can help your brand grow with ${esc(d.title)}.</p>
  <div class="row-btns"><a class="btn btn-primary" href="../contact.html">Book a Free Consultation ${ic('arrow')}</a>${waBtn('Chat on WhatsApp')}</div></div>
  ${leadForm(R, k, `<h3>Interested in ${esc(d.title)}?</h3>`).replace('{SUBMIT}', 'Book Free Consultation')}
</div></section>`;
  page(`services/${k}.html`, { title: `${d.title} Services | Branding Hours`, desc: d.intro, active: 'services', body, ld: faqLd(d.faq), bodyClass: `svc svc-${SKEY[k]}`, css: ['scenes.css'] });
}

// ----- Portfolio -----
{
  const R = '';
  const body = `
${phero({ eyebrowT: portfolioL[0], h1: accent(strip(portfolioL[1]), 'Themselves'), lead: esc(portfolioL[2]), btns: `<a class="btn btn-primary" href="contact.html">Book a Free Consultation ${ic('arrow')}</a>`, handName: 'hand-hold-card' })}
${fstage({ label: 'Projects', kind: 'card', head: eyebrow(portfolioL[0]), steps: workSteps(R) })}
<section class="sec"><div class="wrap">
  <div class="sec-head"><p class="giant-count reveal"><span class="num" data-count="${PORT.length}" data-dec="0" data-pre="" data-suf="">${PORT.length}</span><span class="mono">projects</span></p></div>
  <div class="grid g3 work-grid">${PORT.map(p => workCard(p, R)).join('')}</div>
</div></section>
${results(R)}`;
  page('portfolio.html', { title: 'Portfolio | Projects by Branding Hours', desc: portfolioL[2], active: 'work', body });
}

// ----- Contact -----
{
  const c = contactL; const R = '';
  const body = `
${heroStage({
  label: strip(c[1]), eyebrowT: c[0], h1: strip(c[1]), aw: 'Great', lead: c[2], icon: 'mail',
  more: [
    { kicker: 'Phone · Email · WhatsApp', title: strip(c[3]), sub: c[4], icon: 'phone', info: { label: 'Reach us', items: [c[c.indexOf('Phone') + 1], EMAIL, 'WhatsApp'] } },
    { kicker: 'Form', title: strip(c[c.findIndex(l => l.startsWith('### Send'))]), sub: c[c.findIndex(l => l.startsWith('### Send')) + 1], icon: 'pen', link: { href: '#form', label: 'Send Message' } },
  ],
})}
<section class="sec"><div class="wrap split contact">
  <div>
    <h2 class="h-lg reveal">${esc(strip(c[3]))}</h2><p class="lead">${esc(c[4])}</p>
    <div class="cinfo">
      <a class="glass card ci reveal" href="${TEL}"><span class="tile">${ic('phone')}</span><span><span class="mono">Phone</span>${esc(c[c.indexOf('Phone') + 1])}</span></a>
      <a class="glass card ci reveal" href="mailto:${EMAIL}"><span class="tile">${ic('mail')}</span><span><span class="mono">Email</span>${EMAIL}</span></a>
      <div class="glass card ci reveal"><span class="tile">${ic('pin')}</span><span><span class="mono">Address</span>${esc(ADDRESS)}</span></div>
      <a class="glass card ci reveal" href="${WA}" target="_blank" rel="noopener"><span class="tile">${ic('wa')}</span><span><span class="mono">WhatsApp</span>Chat on WhatsApp</span></a>
    </div>
    <p class="mono follow">Follow Us</p>
    <div class="socials big">${SOCIAL.map(([n, u, i]) => `<a href="${u}" target="_blank" rel="noopener">${ic(i)}<span>${n}</span></a>`).join('')}</div>
  </div>
  <div id="form">${leadForm(R, null, `<h3>${esc(strip(c[c.findIndex(l => l.startsWith('### Send'))]))}</h3><p>${esc(c[c.findIndex(l => l.startsWith('### Send')) + 1])}</p>`).replace('{SUBMIT}', 'Send Message')}</div>
</div></section>`;
  page('contact.html', { title: 'Contact Branding Hours | Book a Free Consultation', desc: c[2], active: 'contact', body });
}

// ----- Blog + articles -----
const blogL = lines('blog.md');
const POSTS = [];
for (let i = 3; i < blogL.length; i++) if (blogL[i].startsWith('## ')) POSTS.push({ cat: blogL[i - 1], title: strip(blogL[i]), excerpt: blogL[i + 1], meta: blogL[i + 2] });
const blogFiles = fs.readdirSync(TXT).filter(f => f.startsWith('blog_'));
for (const p of POSTS) {
  const f = blogFiles.find(f => strip(lines(f)[1]) === p.title);
  p.file = f; p.slug = f.replace(/^blog_|\.md$/g, '');
}
{
  const R = '';
  const body = `
${heroStage({
  label: strip(blogL[1]), kind: 'spark', eyebrowT: blogL[0], h1: strip(blogL[1]), aw: 'Growth', lead: blogL[2],
  more: POSTS.map(p => ({ kicker: p.cat, title: p.title, sub: p.excerpt, info: { text: p.meta }, link: { href: `blog/${p.slug}.html`, label: 'Read article' } })),
})}
<section class="sec"><div class="wrap"><div class="grid g3">${POSTS.map((p, i) => `<a class="glass card post reveal${i === 0 ? ' is-active' : ''}" href="blog/${p.slug}.html">
  <div class="post-vis"><span class="giant-num" aria-hidden="true">0${i + 1}</span><span class="tile">${ic(['spark', 'mega', 'search'][i])}</span></div>
  <p class="mono">${esc(p.cat)}</p><h2>${esc(p.title)}</h2><p>${esc(p.excerpt)}</p><p class="mono meta">${esc(p.meta)}</p><span class="more mono">Read article →</span></a>`).join('')}</div>
  <div class="chips center"><a class="chip" href="faq.html">FAQ →</a><a class="chip" href="glossary.html">Digital Marketing Glossary →</a></div>
</div></section>`;
  page('blog.html', { title: 'Blog: SEO, Ads & Digital Growth | Branding Hours', desc: blogL[2], active: 'insights', body });
}
function mdBody(ls) {
  let html = '', list = null; const toc = [];
  const flush = () => { if (list) { html += `<ul>${list.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`; list = null; } };
  for (const l of ls) {
    if (l.startsWith('- ')) { (list ||= []).push(l.slice(2)); continue; }
    flush();
    if (l.startsWith('## ')) { const t = strip(l); const id = slugify(t); toc.push([id, t]); html += `<h2 id="${id}">${esc(t)}</h2>`; }
    else html += `<p>${esc(l)}</p>`;
  }
  flush(); return { html, toc };
}
for (const [pi, p] of POSTS.entries()) {
  const L = lines(p.file); const R = '../';
  const end = L.indexOf('## Frequently Asked Questions');
  const { html, toc } = mdBody(L.slice(4, end));
  toc.push(['faq', 'Frequently Asked Questions']);
  const faqs = structuredFaq(p.file);
  const readT = p.meta.split(' · ')[1];
  const others = POSTS.filter(x => x !== p);
  const body = `
${heroStage({
  label: strip(L[1]), kind: 'spark', eyebrowT: L[0], h1: strip(L[1]), aw: 'Guide', lead: L[3], info: { text: L[2] },
  head: `<p class="crumbs mono"><a href="../blog.html">Blog</a> / ${esc(L[0])} · ${esc(readT)}</p>`,
  more: toc.slice(0, 2).map(([hid, t], j) => { const at = L.findIndex(l => l.startsWith('## ') && strip(l) === t); return { kicker: `Section ${nn(j)}`, title: t, sub: L[at + 1].replace(/^- /, ''), link: { href: `#${hid}`, label: 'Read section' } }; }),
})}
<section class="sec art"><div class="wrap art-grid">
  <nav class="toc" aria-label="On this page"><details open><summary class="mono">On this page</summary><ol>${toc.map(([id, t]) => `<li><a href="#${id}">${esc(t)}</a></li>`).join('')}</ol></details></nav>
  <article class="prose">${html}<h2 id="faq">Frequently Asked Questions</h2>${faqList(faqs)}</article>
  <aside class="art-side"><div class="glass card is-active side-cta"><p class="eyebrow">Free consultation</p><h3>Ready to grow your brand?</h3><p>Let's turn these strategies into real results for your business.</p><a class="btn btn-primary" href="../contact.html">Book a Free Consultation ${ic('arrow')}</a></div></aside>
</div></section>
<section class="sec"><div class="wrap">
  <div class="glass band-in reveal">${eyebrow('Ready to grow your brand?')}<h2 class="h-lg">Let's turn these strategies into real results for your business.</h2><div class="row-btns"><a class="btn btn-primary" href="../contact.html">Book a Free Consultation ${ic('arrow')}</a>${waBtn()}</div></div>
</div></section>
<section class="sec"><div class="wrap">${eyebrow('Keep reading')}<div class="grid g2">${others.map(o => `<a class="glass card post reveal" href="${o.slug}.html"><p class="mono">${esc(o.cat)}</p><h2>${esc(o.title)}</h2><p class="mono meta">${esc(o.meta)}</p><span class="more mono">Read article →</span></a>`).join('')}</div></div></section>`;
  page(`blog/${p.slug}.html`, { title: `${p.title} | Branding Hours`, desc: p.excerpt, active: 'insights', body, ld: [{ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, author: { '@type': 'Organization', name: 'Branding Hours' }, datePublished: new Date(p.meta.split(' · ')[0] + ' UTC').toISOString().slice(0, 10) }, faqLd(faqs)] });
}

// ----- FAQ -----
{
  const f = lines('faq.md'); const faqs = structuredFaq('faq.md');
  const still = f.find(l => l.startsWith('Still have a question? We'));
  const body = `
${heroStage({
  label: strip(f[1]), kind: 'palm', eyebrowT: f[0], h1: strip(f[1]), aw: 'Questions', lead: f[2], icon: 'book',
  more: faqs.slice(0, 2).map(([q, a], i) => ({ kicker: `Question ${nn(i)}`, title: q, sub: a, icon: ['spark', 'coin'][i] })),
})}
<section class="sec"><div class="wrap narrow">${faqList(faqs)}
<div class="glass band-in reveal"><h2 class="h-lg">${esc(still)}</h2><div class="row-btns"><a class="btn btn-primary" href="contact.html">Get in Touch ${ic('arrow')}</a>${waBtn()}</div></div></div></section>`;
  page('faq.html', { title: 'FAQ | Branding Hours Digital Marketing Agency', desc: f[2], active: 'insights', body, ld: faqLd(faqs) });
}

// ----- Glossary -----
{
  const g = lines('glossary.md');
  const cats = Object.entries(glossary).filter(([, v]) => Array.isArray(v) && v.length);
  const LINK = { 'Search & AI': 'seo', 'Paid Media': 'paid-media', 'Social & Content': 'social-media-marketing', 'Web & Analytics': 'web-dev' };
  const body = `
${heroStage({
  label: strip(g[1]), eyebrowT: g[0], h1: strip(g[1]), aw: 'Glossary', lead: g[2], icon: 'book',
  more: cats.map(([c, v]) => ({ kicker: `${v.length} terms`, title: c, sub: `${v[0][0]}: ${v[0][1].replace(/\s*Learn more →\s*$/, '')}`, icon: { 'Search & AI': 'search', 'Paid Media': 'mega', 'Social & Content': 'insta', 'Web & Analytics': 'code' }[c] || 'spark', info: { label: 'Terms', items: v.slice(0, 4).map(x => x[0]) }, link: { href: `#${slugify(c)}`, label: `All ${c} terms` } })),
})}
<section class="sec"><div class="wrap">
  <nav class="chips gnav" aria-label="Glossary categories">${cats.map(([c, v]) => `<a class="chip" href="#${slugify(c)}">${esc(c)} <span class="mono">${v.length}</span></a>`).join('')}</nav>
  ${cats.map(([c, v]) => `<div class="gcat" id="${slugify(c)}">${eyebrow(c)}<h2 class="h-lg reveal">${esc(c)}</h2><div class="grid g2">${v.map(([t, d]) => `<article class="glass card term reveal" id="${slugify(t)}"><h3>${esc(t)}</h3><p>${esc(d.replace(/\s*Learn more →\s*$/, ''))}</p><a class="more mono" href="services/${LINK[c]}.html">Learn more →</a></article>`).join('')}</div></div>`).join('')}
  <div class="glass band-in reveal">${eyebrow(g[g.length - 3])}<h2 class="h-lg">${esc(strip(g[g.length - 2]))}</h2><div class="row-btns"><a class="btn btn-primary" href="contact.html">${esc(g[g.length - 1])} ${ic('arrow')}</a></div></div>
</div></section>`;
  page('glossary.html', { title: 'Digital Marketing Glossary | Branding Hours', desc: g[2], active: 'insights', body, ld: { '@context': 'https://schema.org', '@type': 'DefinedTermSet', name: 'Digital Marketing Glossary', hasDefinedTerm: cats.flatMap(([, v]) => v.map(([t, d]) => ({ '@type': 'DefinedTerm', name: t, description: d.replace(/\s*Learn more →\s*$/, '') }))) } });
}

// ----- Regions -----
for (const [code, file, country] of REGIONS) {
  const L = lines(file); const R = '../';
  const wi = L.indexOf('WhatsApp Us'); const para = L[wi + 1];
  const whatIdx = L.indexOf('What We Do');
  const reasons = []; for (let i = wi + 2; i < whatIdx; i++) if (L[i].startsWith('### ')) reasons.push([strip(L[i]), L[i + 1]]);
  const svcHead = strip(L[whatIdx + 1]);
  const fIdx = L.indexOf('## Frequently Asked Questions');
  const services = []; for (let i = whatIdx + 2; i < fIdx; i++) if (L[i].startsWith('### ')) services.push([strip(L[i]), L[i + 1]]);
  const faqs = structuredFaq(file);
  const ready = tidy(L.find(l => l.startsWith('Ready to grow in')));
  const RICON = ['clock', 'globe', 'coin'];
  const body = `
${phero({ eyebrowT: L[0], h1: accent(strip(L[1]), { us: 'Partner', uk: 'Online', ca: 'Results', au: 'Profitably' }[code]), lead: esc(L[2]), btns: `<a class="btn btn-primary" href="../contact.html">Book a Free Consultation ${ic('arrow')}</a>${waBtn()}`, handName: 'hand-open-palm-three' })}
<section class="sec"><div class="wrap">
  <p class="lead wide reveal">${esc(para)}</p>
</div></section>
${fstage({
  label: `Why ${country} brands work with us`, kind: 'palm',
  head: eyebrow(L[0]),
  tiles: RICON.map((icon, i) => ({ icon, for: [i] })),
  steps: reasons.map(([h, p], i) => ({ kicker: `${country} · ${nn(i)}`, title: h, sub: p })),
})}
<section class="sec"><div class="wrap">
  ${eyebrow('What We Do')}<h2 class="h-lg reveal">${esc(svcHead)}</h2>
  <div class="grid g4">${services.map(([h, p]) => { const k = svcByTitle[h]; return `<a class="glass card svc-sm reveal" href="../services/${k}.html"><span class="tile">${ic(SVC_ICON[k])}</span><h3>${esc(h)}</h3><p>${esc(p)}</p><span class="more mono">Learn more →</span></a>`; }).join('')}</div>
</div></section>
<section class="sec"><div class="wrap split-faq">
  <div>${eyebrow(country)}<h2 class="h-lg reveal">Frequently Asked Questions</h2></div>
  ${faqList(faqs)}
</div></section>
<section class="sec"><div class="wrap"><div class="glass band-in reveal">
  <h2 class="h-xl">${esc(ready)}</h2><p class="lead">Let's build something great together.</p>
  <div class="row-btns"><a class="btn btn-primary" href="../contact.html">Book a Free Consultation ${ic('arrow')}</a>${waBtn()}</div>
  <p class="chips">${REGIONS.filter(r => r[0] !== code).map(([k, , n]) => `<a class="chip" href="${k}.html">${n} →</a>`).join('')}</p>
</div></div></section>`;
  page(`regions/${code}.html`, { title: `${strip(L[1])} | Branding Hours`, desc: L[2], active: '', body, ld: faqLd(faqs) });
}

// ---------- assets ----------
const A = path.join(OUT, 'assets');
for (const d of ['img/work', 'img/services', 'img/tools']) fs.mkdirSync(path.join(A, d), { recursive: true });
fs.copyFileSync(path.join(HERE, 'src/site.css'), path.join(A, 'site.css'));
fs.copyFileSync(path.join(HERE, 'src/site.js'), path.join(A, 'site.js'));
fs.copyFileSync(path.join(HERE, 'src/flick.css'), path.join(A, 'flick.css'));
fs.copyFileSync(path.join(HERE, 'src/flick.js'), path.join(A, 'flick.js'));
const cp = (from, to) => { if (!fs.existsSync(to) || fs.statSync(to).mtimeMs < fs.statSync(from).mtimeMs) fs.copyFileSync(from, to); };
for (const p of PORT) if (p.img) cp(path.join(WR, 'site-assets/portfolio', p.img), path.join(A, 'img/work', p.img));
for (const f of Object.values(SVC_IMG)) cp(path.join(WR, 'site-assets/services', f), path.join(A, 'img/services', f));
for (const f of ['adobe-2048x506.webp', 'semrush.png', 'blender-logo-2048x555.webp', 'wix-studio-1-1-2048x341.png', 'unreal-logo-2048x545.webp', 'figma_logo_white.svg', 'webflow-2048x364.webp', 'shopify-2048x597.webp', 'wordpress-logo-2048x423.webp']) cp(path.join(WR, 'site-assets/tools', f), path.join(A, 'img/tools', f));
fs.rmSync(path.join(A, 'video'), { recursive: true, force: true }); // the home hero video loop was replaced by the flick hero
fs.copyFileSync(path.join(HERE, 'src/scenes.css'), path.join(A, 'scenes.css'));
// images that need resizing (ffmpeg, only when missing)
const ff = (args) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...args]);
const once = (to, args) => { if (!fs.existsSync(to)) ff([...args, to]); };
for (const h of ['hand-hero-press', 'hand-count-four', 'hand-hold-card', 'hand-open-palm-three', 'hand-reach-cta', 'hand-spark'])
  once(path.join(A, 'img', h + '.jpg'), ['-i', path.join(WR, 'hands', h + '.png'), '-vf', 'scale=1000:-2', '-q:v', '4']);
// flick-stage hands: keep only the porcelain hand (min-channel key + morphological opening removes the baked
// blue tiles and rims), then use its brightness as alpha -> transparent WebP that composites over our own beams/tiles
const MINC = 'min(min(r(X\\,Y)\\,g(X\\,Y))\\,b(X\\,Y))';
// open palm: the baked centre tile's thick glowing rim survives the opening, so black it out of the alpha
// hero-press: two extra opening passes remove the leftover sparkle specks near the fingertip
const OPEN = { 'hero-press': 'erosion,erosion,erosion,erosion,erosion,dilation,dilation,dilation,dilation,dilation' };
const FMASK = { 'open-palm-three': ',drawbox=x=250:y=40:w=500:h=500:color=black:t=fill' };
for (const h of FPOSES)
  once(path.join(A, 'img', `fhand-${h}.webp`), ['-i', path.join(WR, 'hands', `hand-${h}.png`), '-f', 'lavfi', '-i', 'color=c=0xEEF3FF:s=1000x1250', '-filter_complex',
    `[0:v]scale=1000:1250,format=gbrp,geq=r='${MINC}':g='${MINC}':b='${MINC}',curves=all='0/0 0.30/0 0.6/0.55 1/1',format=gray,${OPEN[h] || 'erosion,erosion,erosion,dilation,dilation,dilation'}${FMASK[h] || ''}[a];[1:v]format=rgb24[c];[c][a]alphamerge,format=yuva420p`,
    '-frames:v', '1', '-c:v', 'libwebp', '-quality', '82']);
once(path.join(A, 'img/logo.png'), ['-i', path.join(BRAND, 'assets/logo-bh-light.png'), '-vf', 'scale=504:-2']);
once(path.join(A, 'img/mark.png'), ['-i', path.join(BRAND, 'assets/logo-bh-light.png'), '-vf', 'crop=in_h:in_h:0:0,scale=128:128']);

console.log(`Wrote ${pages.length} pages to ${OUT}`);
pages.forEach(p => console.log('  ' + p));
