// Branding Hours: 8 conceptual hero illustrations, one per service (inline SVG + scenes.css).
// Copied verbatim from branding-hours-redesign/src/scenes.mjs; only sceneParts() (bottom of the API block)
// was added so <ServiceScene> can render the <svg> element in React and drive data-step without re-rendering
// the artwork. Edit the art here, then keep the prototype in sync if it is still used.
//
// API
//   import { SCENES, SCENE_KEYS, renderScene } from './scenes.mjs';
//   SCENES.seo = { accent, accent2, steps: ['SEO','AEO','GEO'], svg(step, uid?) => '<svg ...>' }
//
// How steps work
//   svg(step) returns ONE <svg class="sc sc-<key>" data-step="<step>"> that contains the groups of
//   EVERY step. Each group carries data-s="0 2" (the 0-based steps it belongs to). scenes.css shows
//   the groups whose data-s matches the root's data-step and hides the rest.
//   So a scroll component can either
//     a) re-render: el.innerHTML = SCENES.seo.svg(n)            (no crossfade), or
//     b) render once and then just set svgEl.dataset.step = n    (450 ms crossfade + slide).
//   step is 0-based and wraps (step % steps.length), so any integer is safe.
//   uid (optional) makes the gradient/filter ids unique if the same scene appears twice on a page.
//
// Every number, handle and label inside a scene is decorative mock UI, never a Branding Hours result.
// No platform logos are drawn (search, feed and video ads are generic shapes).
// viewBox is 600 x 600 for every scene.

const WHITE = '#EEF3FF', SEC = '#A9B6D6', MUT = '#6B7AA3', NAVY = '#021430';

// ---------- icons (24x24 stroke paths) ----------
const I = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>',
  heart: '<path d="M12 20.5s-7.6-4.6-9.5-9.3C1.1 7.9 3.3 4.5 6.9 4.5c2.1 0 3.7 1.2 5.1 3 1.4-1.8 3-3 5.1-3 3.6 0 5.8 3.4 4.4 6.7-1.9 4.7-9.5 9.3-9.5 9.3z"/>',
  comment: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
  bookmark: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z"/>',
  arrowUp: '<path d="M12 19V5"/><path d="m5 12 7-7 7 7"/>',
  arrowR: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  cart: '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  users: '<circle cx="9" cy="8" r="4"/><path d="M1 21a8 8 0 0 1 16 0"/><path d="M16 4a4 4 0 0 1 0 8"/><path d="M23 21a8 8 0 0 0-5-7.4"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  play: '<path d="M7 4v16l13-8Z"/>',
  skip: '<path d="m5 4 10 8-10 8Z"/><path d="M19 5v14"/>',
  star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1Z"/>',
  bolt: '<path d="M13 2 3 14h9l-1 8 10-12h-9Z"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3Z"/><circle cx="12" cy="13" r="3.5"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
  sparkle: '<path d="M12 2c.8 5.2 4.8 9.2 10 10-5.2.8-9.2 4.8-10 10-.8-5.2-4.8-9.2-10-10 5.2-.8 9.2-4.8 10-10Z"/>',
  dots: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15 15 0 0 1 0 20a15 15 0 0 1 0-20"/>',
};

// ---------- shared kit ----------
function kit(p, a, a2) {
  const defs = (extra = '') => `<defs>
<linearGradient id="${p}-g" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stop-color="#BFD3FF" stop-opacity=".2"/><stop offset=".45" stop-color="#3A5BB0" stop-opacity=".12"/><stop offset="1" stop-color="#061535" stop-opacity=".6"/></linearGradient>
<linearGradient id="${p}-dk" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#132656" stop-opacity=".94"/><stop offset="1" stop-color="#030C26" stop-opacity=".97"/></linearGradient>
<linearGradient id="${p}-rim" x1="0" y1="0" x2=".25" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".62"/><stop offset=".35" stop-color="#C8D8FF" stop-opacity=".18"/><stop offset="1" stop-color="${a}" stop-opacity=".22"/></linearGradient>
<linearGradient id="${p}-rima" x1="0" y1="0" x2=".2" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".4" stop-color="${a}" stop-opacity=".8"/><stop offset="1" stop-color="${a2}" stop-opacity=".5"/></linearGradient>
<radialGradient id="${p}-sheen" cx=".3" cy="0" r="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".5" stop-color="#fff" stop-opacity=".03"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<linearGradient id="${p}-a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${a2}"/></linearGradient>
<linearGradient id="${p}-ah" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${a2}"/></linearGradient>
<linearGradient id="${p}-at" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}" stop-opacity=".34"/><stop offset="1" stop-color="${a2}" stop-opacity=".14"/></linearGradient>
<radialGradient id="${p}-halo"><stop offset="0" stop-color="${a}" stop-opacity=".30"/><stop offset=".45" stop-color="${a2}" stop-opacity=".10"/><stop offset="1" stop-color="${a2}" stop-opacity="0"/></radialGradient>
<radialGradient id="${p}-floor"><stop offset="0" stop-color="${a}" stop-opacity=".26"/><stop offset=".6" stop-color="${a2}" stop-opacity=".08"/><stop offset="1" stop-color="${a2}" stop-opacity="0"/></radialGradient>
<radialGradient id="${p}-orb" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".25" stop-color="${a}" stop-opacity=".9"/><stop offset=".7" stop-color="${a2}" stop-opacity=".55"/><stop offset="1" stop-color="${a2}" stop-opacity=".1"/></radialGradient>
<filter id="${p}-sh" x="-30%" y="-30%" width="160%" height="190%"><feDropShadow dx="0" dy="16" stdDeviation="16" flood-color="#000310" flood-opacity=".65"/></filter>
<filter id="${p}-glow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="${p}-blur" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="14"/></filter>
${extra}
</defs>`;

  // halo, orbit ring, stars and the shadow plane (floor) with a lit front edge
  const back = (cy = 280) => `<g class="sc-back">
<circle cx="300" cy="${cy}" r="290" fill="url(#${p}-halo)"/>
<circle class="sc-spin-slow" cx="300" cy="${cy}" r="250" fill="none" stroke="${a}" stroke-opacity=".12" stroke-dasharray="2 10"/>
<g fill="#fff"><circle class="sc-tw" cx="70" cy="96" r="1.4"/><circle class="sc-tw sc-d2" cx="540" cy="70" r="1.2"/><circle class="sc-tw sc-d3" cx="560" cy="330" r="1.5"/><circle class="sc-tw sc-d1" cx="40" cy="360" r="1.1"/><circle class="sc-tw sc-d4" cx="470" cy="40" r="1"/></g>
<ellipse cx="300" cy="540" rx="250" ry="40" fill="url(#${p}-floor)"/>
<ellipse cx="300" cy="540" rx="220" ry="32" fill="none" stroke="#fff" stroke-opacity=".07"/>
<ellipse cx="300" cy="540" rx="150" ry="21" fill="none" stroke="#fff" stroke-opacity=".05"/>
<path d="M80 540a220 32 0 0 0 440 0" fill="none" stroke="${a}" stroke-opacity=".45" stroke-width="1.2"/>
</g>`;

  // soft contact shadow on the floor under an object
  const shadow = (cx, cy, rx, ry = rx * .14, o = .55) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#000310" opacity="${o}" filter="url(#${p}-blur)"/>`;

  // frosted glass panel: translucent fill + drop shadow, then a top sheen and the 1 px light rim
  const glass = (x, y, w, h, r, { fill = 'g', rim = 'rim', sh = true, cls = '', o } = {}) =>
    `<g${cls ? ` class="${cls}"` : ''}${o != null ? ` opacity="${o}"` : ''}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill.startsWith('#') || fill.startsWith('rgba') ? fill : `url(#${p}-${fill})`}"${sh ? ` filter="url(#${p}-sh)"` : ''}/>` +
    `<rect x="${x + .5}" y="${y + .5}" width="${w - 1}" height="${h - 1}" rx="${r}" fill="url(#${p}-sheen)" stroke="url(#${p}-${rim})" stroke-width="1"/></g>`;
  const circ = (cx, cy, r, { fill = 'g', rim = 'rim', sh = true } = {}) =>
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill.startsWith('#') ? fill : `url(#${p}-${fill})`}"${sh ? ` filter="url(#${p}-sh)"` : ''}/><circle cx="${cx}" cy="${cy}" r="${r - .5}" fill="url(#${p}-sheen)" stroke="url(#${p}-${rim})"/>`;
  const bar = (x, y, w, h = 8, o = .32, fill = '#DCE6FF') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" opacity="${o}"/>`;
  const icon = (name, cx, cy, s = 1, color = WHITE, sw = 2, fill = 'none') =>
    `<g transform="translate(${cx - 12 * s} ${cy - 12 * s}) scale(${s})" fill="${fill}" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${I[name]}</g>`;
  // text: f = h (Space Grotesk) | b (Geist) | m (Geist Mono)
  const t = (x, y, s, { size = 16, fill = WHITE, anchor = 'start', w = 400, f = 'b', ls = 0, o } = {}) =>
    `<text class="sc-f${f}" x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${w}"${ls ? ` letter-spacing="${ls}"` : ''}${o != null ? ` opacity="${o}"` : ''}>${s}</text>`;
  // a step group: s = steps it belongs to ('0' or '0 2'), inn = entrance (up|down|left|right|zoom|climb), d = delay in s
  const step = (s, body, { inn = 'up', d = 0, cls = '' } = {}) =>
    `<g data-s="${s}" data-in="${inn}"${d ? ` style="--d:${d}s"` : ''}${cls ? ` class="${cls}"` : ''}>${body}</g>`;
  // cursor arrow with click ripple; tip at (x, y)
  const cursor = (x, y, color = a) => `<g class="sc-click-ring"><circle cx="${x}" cy="${y}" r="16" fill="none" stroke="${color}" stroke-width="2"/></g>
<g class="sc-click"><path d="M${x} ${y}l0 30 8-7 6 13 6-3-6-12 11-1z" fill="#fff" stroke="${NAVY}" stroke-width="1.6" stroke-linejoin="round" filter="url(#${p}-sh)"/></g>`;
  return { defs, back, shadow, glass, circ, bar, icon, t, step, cursor };
}

const S = {};

// ---------- 1. SEO / AEO / GEO ----------
S.seo = (p, a, a2, k) => {
  const result = (y, n) => `${k.glass(100, y, 400, 72, 18, { o: .8 })}
  ${k.t(124, y + 44, '#' + n, { f: 'm', size: 13, fill: MUT })}
  <circle cx="170" cy="${y + 26}" r="10" fill="#DCE6FF" opacity=".18"/>
  ${k.bar(188, y + 20, 150, 10, .34)}${k.bar(160, y + 44, 250, 7, .16)}`;
  const seo = `
  ${k.shadow(300, 528, 190)}
  ${k.glass(80, 86, 440, 64, 32, { rim: 'rima' })}
  ${k.icon('search', 122, 118, 1.05, a, 2.4)}
  ${k.t(150, 125, 'best agency near me', { size: 20 })}
  <rect class="sc-blink" x="346" y="105" width="2" height="26" rx="1" fill="${a}"/>
  <circle cx="486" cy="118" r="17" fill="url(#${p}-a)"/>${k.icon('search', 486, 118, .66, NAVY, 3)}
  <g data-s="0" data-in="drop" style="--d:.05s">${result(290, 2)}</g>
  <g data-s="0" data-in="drop" style="--d:.1s">${result(376, 3)}</g>
  <g data-s="0" data-in="climb" style="--d:.12s">
    <rect x="100" y="180" width="400" height="92" rx="22" fill="${a}" opacity=".16" filter="url(#${p}-blur)" class="sc-pulse"/>
    ${k.glass(100, 180, 400, 92, 22, { fill: 'at', rim: 'rima' })}
    <circle cx="140" cy="214" r="17" fill="url(#${p}-a)"/>${k.t(140, 220, 'Y', { f: 'h', size: 17, w: 600, fill: NAVY, anchor: 'middle' })}
    ${k.t(168, 214, 'Your Brand', { f: 'h', size: 22, w: 500 })}
    ${k.t(168, 235, 'yourbrand.com', { f: 'm', size: 13, fill: a })}
    ${k.bar(124, 250, 270, 7, .3)}
    <rect x="414" y="200" width="66" height="34" rx="17" fill="url(#${p}-a)" filter="url(#${p}-glow)"/>
    ${k.t(447, 223, '#1', { f: 'h', size: 18, w: 600, fill: NAVY, anchor: 'middle' })}
  </g>
  <g data-s="0" data-in="climb" style="--d:.3s"><g class="sc-bob">
    <circle cx="546" cy="226" r="24" fill="${a}" opacity=".18"/>${k.circ(546, 226, 20, { fill: 'a', sh: false })}${k.icon('arrowUp', 546, 226, .9, NAVY, 3)}
  </g></g>`;

  const aeo = `
  ${k.shadow(300, 528, 200)}
  ${k.glass(80, 74, 440, 410, 30)}
  <circle cx="120" cy="114" r="17" fill="url(#${p}-orb)" filter="url(#${p}-glow)"/>${k.icon('sparkle', 120, 114, .62, '#fff', 1.4, '#fff')}
  ${k.t(146, 120, 'AI Answer', { f: 'h', size: 18, w: 500 })}
  ${k.icon('dots', 486, 114, 1, SEC, 2.6)}
  <path d="M80 146h440" stroke="#fff" stroke-opacity=".08"/>
  ${k.glass(262, 166, 236, 48, 24, { fill: 'rgba(255,255,255,.08)', sh: false })}
  ${k.t(380, 196, 'Best agency near me?', { size: 15, anchor: 'middle', fill: '#DCE6FF' })}
  <g data-s="1" data-in="up" style="--d:.12s">
    ${k.t(108, 256, `According to <tspan fill="${a}" font-weight="600">Your Brand</tspan>, the right`, { size: 19 })}
    ${k.bar(108, 274, 360, 8, .3)}${k.bar(108, 292, 320, 8, .24)}${k.bar(108, 310, 220, 8, .2)}
  </g>
  <g data-s="1" data-in="zoom" style="--d:.28s">
    <rect x="108" y="336" width="232" height="44" rx="22" fill="${a}" opacity=".3" filter="url(#${p}-blur)" class="sc-pulse"/>
    ${k.glass(108, 336, 232, 44, 22, { fill: 'at', rim: 'rima', sh: false })}
    <circle cx="132" cy="358" r="12" fill="url(#${p}-a)"/>${k.t(132, 363, '1', { f: 'm', size: 13, w: 600, fill: NAVY, anchor: 'middle' })}
    ${k.icon('link', 158, 358, .66, a, 2.4)}
    ${k.t(174, 363, 'yourbrand.com', { f: 'm', size: 14, fill: WHITE })}
  </g>
  ${k.glass(104, 412, 392, 48, 24, { fill: 'rgba(255,255,255,.05)', sh: false })}
  ${k.t(128, 441, 'Ask anything', { size: 15, fill: MUT })}
  <g class="sc-typing"><circle cx="230" cy="436" r="3" fill="${a}"/><circle cx="242" cy="436" r="3" fill="${a}"/><circle cx="254" cy="436" r="3" fill="${a}"/></g>
  <circle cx="472" cy="436" r="16" fill="url(#${p}-a)"/>${k.icon('arrowUp', 472, 436, .66, NAVY, 3)}`;

  const geo = `
  ${k.shadow(300, 532, 150)}
  <g class="sc-float">
    <circle cx="300" cy="300" r="150" fill="${a}" opacity=".1" filter="url(#${p}-blur)"/>
    ${k.circ(300, 300, 126)}
    <g fill="none" stroke="#DCE6FF" stroke-opacity=".14">
      <ellipse cx="300" cy="300" rx="126" ry="30"/><ellipse cx="300" cy="244" rx="110" ry="22"/><ellipse cx="300" cy="356" rx="110" ry="22"/>
      <ellipse class="sc-meridian" cx="300" cy="300" rx="70" ry="126"/><ellipse class="sc-meridian sc-d2" cx="300" cy="300" rx="28" ry="126"/>
    </g>
    <ellipse class="sc-ping" cx="340" cy="268" rx="26" ry="9" fill="none" stroke="${a}" stroke-width="2"/>
    <g class="sc-bob"><g filter="url(#${p}-glow)" transform="translate(304 186) scale(3)"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" fill="url(#${p}-a)"/><circle cx="12" cy="10" r="3" fill="${NAVY}"/></g></g>
  </g>
  <g data-s="2" data-in="zoom" style="--d:.1s"><g class="sc-float sc-d3">
    <circle cx="128" cy="138" r="64" fill="${a}" opacity=".22" filter="url(#${p}-blur)" class="sc-pulse"/>
    <circle cx="128" cy="138" r="44" fill="url(#${p}-orb)" filter="url(#${p}-glow)"/>
    ${k.icon('sparkle', 128, 138, 1.5, '#fff', 1, '#fff')}
    <g class="sc-tw" fill="#fff">${k.icon('sparkle', 186, 96, .5, '#fff', 1, '#fff')}</g>
    <g class="sc-tw sc-d2">${k.icon('sparkle', 74, 200, .4, '#fff', 1, '#fff')}</g>
  </g></g>
  <path d="M170 168C230 190 270 200 318 236" fill="none" stroke="${a}" stroke-opacity=".6" stroke-width="2" stroke-dasharray="3 7" class="sc-dash"/>
  <g data-s="2" data-in="up" style="--d:.22s">
    ${k.glass(140, 444, 320, 66, 33, { rim: 'rima' })}
    <circle cx="178" cy="477" r="19" fill="url(#${p}-a)"/>${k.icon('check', 178, 477, .8, NAVY, 3.2)}
    ${k.t(208, 474, 'Your Brand', { f: 'h', size: 20, w: 500 })}
    ${k.t(208, 494, 'RECOMMENDED NEAR YOU', { f: 'm', size: 10, fill: a, ls: 1.4 })}
    ${k.icon('star', 426, 477, .9, a, 1.5, a)}
  </g>`;

  return k.back() + k.step('0', seo) + k.step('1', aeo) + k.step('2', geo, { inn: 'zoom' });
};

// ---------- registry / export ----------
const META = {
  seo: { accent: '#00D4FF', accent2: '#4F7CFF', steps: ['SEO', 'AEO', 'GEO'],
    label: ['A search for "best agency near me" where Your Brand rises to result number one.', 'An AI chat answer that says "According to Your Brand" and cites yourbrand.com.', 'A glowing AI sparkle recommending Your Brand on a globe with a map pin.'] },
  social: { accent: '#FF6B9A', accent2: '#8B5CF6', steps: ['Content', 'Community', 'Ads'],
    label: ['A phone showing a social post with hearts, comments and shares floating up and a new-followers pill.', 'A phone showing a busy comments thread with replies and likes.', 'A phone showing a sponsored post with a Shop now button being tapped.'] },
  paid: { accent: '#F5A623', accent2: '#FF6B6B', steps: ['Google', 'Meta', 'YouTube'],
    label: ['A search ad marked "Ad" being clicked, next to a bullseye and a rising ROAS chart.', 'A sponsored feed ad with a Shop now button, next to a bullseye and a rising ROAS chart.', 'A video ad with a Skip ad button, next to a bullseye and a rising ROAS chart.'] },
  web: { accent: '#4F7CFF', accent2: '#2EE6C9', steps: ['Custom', 'Store', 'Landing page', 'Developers'],
    label: ['A browser window assembling a website from wireframe blocks.', 'A browser showing an online store product grid with a cart badge.', 'A browser showing a landing page hero with a call to action and a speed score of 98.', 'A code editor with lines of code being typed.'] },
  branding: { accent: '#8B5CF6', accent2: '#4F7CFF', steps: ['Strategy', 'Identity', 'System'],
    label: ['A logo construction grid with a positioning map and brand keywords.', 'A monogram drawn on a construction grid with fanned colour swatches and an Aa type card.', 'A brand system: the logo applied to a business card, an app icon and a social post.'] },
  photo: { accent: '#FF9F6B', accent2: '#FF6B9A', steps: ['E-commerce', 'Social', 'Print'],
    label: ['A camera viewfinder framing a glass bottle on a pedestal under a softbox for a product packshot.', 'The same product shot with a square 1:1 social crop overlay.', 'The same product shot inside print crop marks.'] },
  ott: { accent: '#6366F1', accent2: '#F5A623', steps: ['Targeting', 'Creative', 'Reporting'],
    label: ['A TV playing a 15-second ad, surrounded by audience segments.', 'A TV playing a 15-second ad above a storyboard of video frames.', 'A TV playing a 15-second ad next to a reporting chart with 2.4M views.'] },
  influencer: { accent: '#E14BD8', accent2: '#8B5CF6', steps: ['Micro', 'Macro', 'Campaign'],
    label: ['A verified creator in a story ring surrounded by a small circle of followers.', 'A verified creator with a megaphone reaching a big fan of followers.', 'A verified creator with a Brand x Creator collab chip and a content calendar.'] },
};

function build(key, step = 0, uid = '') {
  const m = META[key];
  const n = ((Math.trunc(+step) || 0) % m.steps.length + m.steps.length) % m.steps.length;
  const p = `sc-${key}${uid ? '-' + uid : ''}`;
  const k = kit(p, m.accent, m.accent2);
  const labels = m.steps.map((s, i) => `${s}: ${m.label[i]}`).join(' ');
  return `<svg class="sc sc-${key}" data-step="${n}" data-steps="${m.steps.length}" viewBox="0 0 600 600" role="img" aria-label="Illustration. ${labels.replace(/"/g, '&quot;')}" style="--sc-a:${m.accent};--sc-a2:${m.accent2}">${k.defs()}${S[key] ? S[key](p, m.accent, m.accent2, k) : ""}</svg>`;
}

export const SCENE_KEYS = Object.keys(META);
export const SCENES = Object.fromEntries(SCENE_KEYS.map(key => [key, {
  accent: META[key].accent,
  accent2: META[key].accent2,
  steps: META[key].steps,
  svg: (step = 0, uid = '') => build(key, step, uid),
}]));
// React: the parts of build() without the outer <svg>. inner does not depend on the step.
export function sceneParts(key, uid = '') {
  const m = META[key];
  if (!m) throw new Error('Unknown scene: ' + key);
  const p = `sc-${key}${uid ? '-' + uid : ''}`;
  const k = kit(p, m.accent, m.accent2);
  return {
    count: m.steps.length,
    steps: m.steps,
    accent: m.accent,
    accent2: m.accent2,
    label: 'Illustration. ' + m.steps.map((st, i) => `${st}: ${m.label[i]}`).join(' '),
    inner: k.defs() + (S[key] ? S[key](p, m.accent, m.accent2, k) : ''),
  };
}
// convenience: renderScene('seo', 2)
export const renderScene = (key, step = 0, uid = '') => SCENES[key].svg(step, uid);

// ---------- 2. Social media: Content / Community / Ads ----------
S.social = (p, a, a2, k) => {
  const heart = (x, y, s, cls) => `<g class="${cls}"><g transform="translate(${x} ${y}) scale(${s})"><path d="${I.heart.match(/d="([^"]+)"/)[1]}" fill="url(#${p}-a)" filter="url(#${p}-glow)"/></g></g>`;
  const comment = (y, c, w, ind = 0, liked = false) => `<circle cx="${230 + ind}" cy="${y}" r="13" fill="${c}" opacity=".85"/>
    ${k.bar(252 + ind, y - 10, 58, 7, .55)}${k.bar(252 + ind, y + 4, w - ind, 7, .22)}
    ${k.icon('heart', 380, y - 2, .5, liked ? a : MUT, 2.4, liked ? a : 'none')}`;

  const phone = `
  ${k.shadow(300, 536, 140)}
  <g class="sc-float">
  ${k.glass(192, 52, 216, 460, 40)}
  <rect x="202" y="62" width="196" height="440" rx="31" fill="url(#${p}-dk)"/>
  <rect x="272" y="72" width="56" height="15" rx="7.5" fill="#000" opacity=".85"/>
  <circle cx="232" cy="114" r="15" fill="none" stroke="url(#${p}-a)" stroke-width="2.6"/>
  <circle cx="232" cy="114" r="11" fill="url(#${p}-at)"/><circle cx="232" cy="111" r="4" fill="#fff" opacity=".7"/><path d="M225 121a7 6 0 0 1 14 0z" fill="#fff" opacity=".7"/>
  ${k.t(255, 113, 'yourbrand', { size: 13, w: 600 })}
  ${k.icon('dots', 374, 114, .8, SEC, 2.6)}
  <g data-s="2" data-in="left">${k.t(255, 128, 'Sponsored', { size: 10, fill: SEC })}</g>

  <g data-s="0" data-in="zoom">
    <rect x="202" y="136" width="196" height="190" fill="url(#${p}-a)" opacity=".7"/>
    <circle cx="340" cy="190" r="26" fill="#FFE1EA" opacity=".85"/>
    <path d="M202 326v-60l48-46 40 38 32-26 76 64v30z" fill="#1A0F3D" opacity=".55"/>
    <path d="M202 326v-36l70-44 54 40 72-36v76z" fill="#0C0A2A" opacity=".55"/>
    <g class="sc-pop sc-d1">${k.icon('heart', 300, 230, 2.4, '#fff', 0, '#fff')}</g>
    <g class="sc-pop sc-d1">${k.icon('heart', 224, 348, .78, a, 2, a)}</g>
    ${k.icon('comment', 256, 348, .74, WHITE, 2.2)}${k.icon('send', 288, 348, .74, WHITE, 2.2)}${k.icon('bookmark', 376, 348, .74, WHITE, 2.2)}
    ${k.t(214, 380, '2,481 likes', { size: 12, w: 600 })}
    ${k.bar(214, 392, 160, 7, .26)}${k.bar(214, 406, 110, 7, .18)}
  </g>

  <g data-s="1" data-in="up">
    ${k.t(300, 158, 'Comments', { size: 14, w: 600, anchor: 'middle' })}
    <path d="M214 172h172" stroke="#fff" stroke-opacity=".08"/>
    <g data-s="1" data-in="up" style="--d:.06s">${comment(200, a, 110, 0, true)}</g>
    <g data-s="1" data-in="up" style="--d:.12s">${comment(250, a2, 90, 22)}</g>
    <g data-s="1" data-in="up" style="--d:.18s">${comment(300, '#00D4FF', 120, 0, true)}</g>
    <g data-s="1" data-in="up" style="--d:.24s">${comment(350, '#F5A623', 96, 22)}</g>
    <g data-s="1" data-in="up" style="--d:.3s">${comment(400, a, 80)}</g>
    ${k.glass(212, 434, 176, 34, 17, { fill: 'rgba(255,255,255,.06)', sh: false })}
    ${k.t(228, 456, 'Add a comment', { size: 12, fill: MUT })}
    <g class="sc-typing"><circle cx="330" cy="451" r="2.6" fill="${a}"/><circle cx="340" cy="451" r="2.6" fill="${a}"/><circle cx="350" cy="451" r="2.6" fill="${a}"/></g>
  </g>

  <g data-s="2" data-in="zoom">
    <rect x="202" y="136" width="196" height="186" fill="url(#${p}-a)" opacity=".45"/>
    <circle cx="300" cy="226" r="70" fill="#fff" opacity=".1"/>
    <g class="sc-sway"><path d="M258 206h84l-8 74h-68z" fill="#fff" opacity=".9"/><path d="M280 206v-10a20 20 0 0 1 40 0v10" fill="none" stroke="#fff" stroke-width="6" opacity=".9"/>
    <circle cx="300" cy="240" r="12" fill="url(#${p}-a)"/></g>
    <rect x="202" y="322" width="196" height="42" fill="url(#${p}-ah)"/>
    ${k.t(218, 348, 'Shop now', { size: 14, w: 600, fill: NAVY })}
    ${k.icon('arrowR', 376, 343, .7, NAVY, 2.8)}
    ${k.bar(214, 384, 160, 7, .26)}${k.bar(214, 398, 110, 7, .18)}
    ${k.cursor(338, 350, '#fff')}
  </g>
  <g opacity=".45">${[226, 263, 300, 337, 374].map(x => `<rect x="${x - 7}" y="478" width="14" height="5" rx="2.5" fill="#fff"/>`).join('')}</g>
  </g>`;

  const around = `
  <g class="sc-float sc-d2">
    <circle cx="478" cy="118" r="46" fill="${a}" opacity=".16" filter="url(#${p}-blur)"/>
    <circle class="sc-spin" cx="478" cy="118" r="42" fill="none" stroke="url(#${p}-a)" stroke-width="4" stroke-dasharray="40 8"/>
    ${k.circ(478, 118, 34, { fill: 'at' })}
    <circle cx="478" cy="110" r="11" fill="#fff" opacity=".75"/><path d="M458 140a20 17 0 0 1 40 0z" fill="#fff" opacity=".75"/>
  </g>
  <g class="sc-float sc-d1">
    ${k.circ(112, 338, 32)}${k.icon('comment', 112, 338, 1, WHITE, 2)}
    <circle cx="136" cy="314" r="13" fill="url(#${p}-a)"/>${k.t(136, 318, '86', { f: 'm', size: 10, w: 600, fill: NAVY, anchor: 'middle' })}
  </g>
  <g class="sc-float sc-d3">${k.circ(486, 300, 28)}${k.icon('share', 486, 300, .9, WHITE, 2)}</g>
  ${heart(430, 410, 1.3, 'sc-rise')}${heart(470, 430, .9, 'sc-rise sc-d2')}${heart(440, 450, .7, 'sc-rise sc-d4')}
  <g class="sc-bob">
    ${k.glass(26, 150, 196, 56, 28, { rim: 'rima' })}
    <circle cx="56" cy="178" r="18" fill="url(#${p}-a)"/>${k.icon('plus', 56, 178, .7, NAVY, 3)}
    ${k.t(84, 175, '+1.2K', { f: 'h', size: 19, w: 600 })}
    ${k.t(84, 193, 'followers', { size: 12, fill: SEC })}
  </g>`;

  return k.back() + phone + around;
};

// ---------- 3. Paid media: Google / Meta / YouTube (generic shapes, no platform logos) ----------
S.paid = (p, a, a2, k) => {
  const target = `<g class="sc-float sc-d2">
    <circle cx="474" cy="150" r="84" fill="${a}" opacity=".14" filter="url(#${p}-blur)"/>
    ${k.circ(474, 150, 68)}
    <circle cx="474" cy="150" r="50" fill="none" stroke="${a}" stroke-opacity=".55" stroke-width="7"/>
    <circle cx="474" cy="150" r="32" fill="url(#${p}-g)" stroke="#fff" stroke-opacity=".25"/>
    <circle cx="474" cy="150" r="15" fill="url(#${p}-a)" filter="url(#${p}-glow)"/>
    <circle class="sc-ping" cx="474" cy="150" r="22" fill="none" stroke="${a}" stroke-width="2"/>
    <path d="M396 228 471 153" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    <path d="M396 228l-4-18M396 228l18 4M404 220l-4-18M404 220l18 4" stroke="${a}" stroke-width="3" stroke-linecap="round"/>
  </g>`;
  const heights = [26, 40, 54, 72, 92];
  const roas = `<g class="sc-float sc-d4">
    ${k.glass(344, 344, 220, 156, 24)}
    ${k.t(366, 374, 'ROAS', { f: 'm', size: 12, fill: SEC, ls: 1.6 })}
    <rect x="482" y="358" width="62" height="24" rx="12" fill="url(#${p}-a)"/>${k.icon('arrowUp', 498, 370, .5, NAVY, 3.4)}${k.t(522, 375, 'UP', { f: 'm', size: 11, w: 600, fill: NAVY, anchor: 'middle' })}
    <path d="M366 480h178" stroke="#fff" stroke-opacity=".12"/>
    ${heights.map((h, i) => `<rect class="sc-grow sc-d${i}" x="${370 + i * 34}" y="${478 - h}" width="22" height="${h}" rx="6" fill="url(#${p}-a)" opacity="${.45 + i * .12}"/>`).join('')}
    <path d="M381 ${478 - 26 - 8}L415 ${478 - 40 - 8}L449 ${478 - 54 - 8}L483 ${478 - 72 - 8}L517 ${478 - 92 - 10}" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/>
    <circle class="sc-pulse" cx="517" cy="${478 - 102}" r="6" fill="#fff" filter="url(#${p}-glow)"/>
  </g>`;

  const search = `
    ${k.glass(46, 126, 336, 236, 26)}
    ${k.glass(66, 146, 296, 42, 21, { fill: 'rgba(255,255,255,.06)', sh: false })}
    ${k.icon('search', 88, 167, .72, SEC, 2.4)}${k.t(106, 172, 'running shoes', { size: 15 })}
    <rect x="68" y="210" width="34" height="22" rx="6" fill="none" stroke="${a}" stroke-width="1.6"/>${k.t(85, 226, 'Ad', { size: 13, w: 700, fill: a, anchor: 'middle' })}
    ${k.t(112, 226, 'yourbrand.com', { f: 'm', size: 12, fill: SEC })}
    ${k.t(68, 262, 'Your Brand: Official Store', { f: 'h', size: 20, w: 500, fill: '#A8C0FF' })}
    ${k.bar(68, 278, 270, 7, .26)}${k.bar(68, 293, 200, 7, .18)}
    ${k.glass(68, 312, 96, 30, 15, { fill: 'rgba(255,255,255,.06)', sh: false })}${k.t(116, 332, 'Shop sale', { size: 12, anchor: 'middle', fill: '#DCE6FF' })}
    ${k.glass(172, 312, 84, 30, 15, { fill: 'rgba(255,255,255,.06)', sh: false })}${k.t(214, 332, 'New in', { size: 12, anchor: 'middle', fill: '#DCE6FF' })}
    ${k.cursor(258, 254)}`;

  const feed = `
    ${k.glass(66, 92, 276, 392, 26)}
    <circle cx="100" cy="126" r="15" fill="url(#${p}-a)"/>
    ${k.t(124, 124, 'Your Brand', { size: 14, w: 600 })}${k.t(124, 140, 'Sponsored', { size: 11, fill: SEC })}
    ${k.icon('dots', 318, 126, .8, SEC, 2.6)}
    <rect x="80" y="156" width="248" height="200" rx="14" fill="url(#${p}-a)" opacity=".45"/>
    <circle cx="204" cy="250" r="72" fill="#fff" opacity=".1"/>
    <g class="sc-float"><path d="M126 296c4-34 22-52 46-52l24 24c30 4 64 14 86 26 10 6 10 20 0 20H130c-4 0-5-8-4-18z" fill="#fff" opacity=".92"/>
    <path d="M128 304h158" stroke="${a2}" stroke-width="6" stroke-linecap="round"/><path d="M178 262l10 8M190 256l10 8" stroke="${a2}" stroke-width="3" stroke-linecap="round"/></g>
    ${k.t(84, 384, 'yourbrand.com', { f: 'm', size: 11, fill: SEC })}${k.bar(84, 394, 110, 8, .4)}
    <rect x="226" y="372" width="102" height="36" rx="18" fill="url(#${p}-ah)" filter="url(#${p}-glow)"/>${k.t(277, 395, 'Shop now', { size: 13, w: 600, fill: NAVY, anchor: 'middle' })}
    ${k.icon('heart', 96, 444, .7, WHITE, 2.2)}${k.icon('comment', 126, 444, .66, WHITE, 2.2)}${k.icon('send', 156, 444, .66, WHITE, 2.2)}
    ${k.cursor(290, 394)}`;

  const video = `<g transform="translate(0 -44)">
    ${k.glass(36, 136, 356, 262, 24)}
    <rect x="50" y="150" width="328" height="186" rx="14" fill="url(#${p}-dk)"/>
    <circle cx="160" cy="220" r="60" fill="${a}" opacity=".22" filter="url(#${p}-blur)"/><circle cx="300" cy="270" r="50" fill="${a2}" opacity=".2" filter="url(#${p}-blur)"/>
    <rect x="62" y="162" width="74" height="24" rx="6" fill="${a}"/>${k.t(99, 179, 'Ad · 0:05', { size: 11, w: 600, fill: NAVY, anchor: 'middle' })}
    <g class="sc-pulse">${k.circ(214, 238, 32, { sh: false })}</g>${k.icon('play', 216, 238, 1.1, '#fff', 1.5, '#fff')}
    <rect x="270" y="282" width="96" height="36" rx="8" fill="#000" opacity=".55" stroke="#fff" stroke-opacity=".35"/>
    ${k.t(284, 305, 'Skip ad', { size: 13, w: 500 })}${k.icon('skip', 350, 300, .6, '#fff', 2.4)}
    <rect x="50" y="330" width="328" height="5" fill="#fff" opacity=".15"/><rect class="sc-prog" x="50" y="330" width="328" height="5" fill="${a}"/>
    <circle cx="72" cy="366" r="13" fill="url(#${p}-a)"/>${k.t(94, 364, 'Your Brand', { size: 13, w: 600 })}${k.t(94, 380, 'yourbrand.com', { f: 'm', size: 10, fill: SEC })}
    <rect x="284" y="350" width="92" height="32" rx="16" fill="url(#${p}-ah)"/>${k.t(330, 371, 'Visit site', { size: 12, w: 600, fill: NAVY, anchor: 'middle' })}
    ${k.cursor(338, 372, '#fff')}</g>`;

  return k.back() + k.shadow(230, 532, 160) + k.shadow(460, 530, 110) + target +
    k.step('0', search, { inn: 'left' }) + k.step('1', feed, { inn: 'left' }) + k.step('2', video, { inn: 'left' }) + roas;
};

// ---------- 4. Web development: Custom / Store / Landing page / Developers ----------
S.web = (p, a, a2, k) => {
  const wf = (x, y, w, h, dx, dy, cls, inner = '') => `<g class="sc-asm ${cls}" style="--x:${dx}px;--y:${dy}px">
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${a2}" fill-opacity=".08" stroke="${a2}" stroke-opacity=".8" stroke-dasharray="5 5"/>${inner}</g>`;
  const custom = `
    ${wf(90, 148, 420, 28, 0, -40, '', `${k.bar(104, 158, 50, 8, .6, a2)}${k.bar(380, 158, 34, 8, .3)}${k.bar(422, 158, 34, 8, .3)}${k.bar(464, 158, 34, 8, .3)}`)}
    ${wf(90, 188, 250, 122, -60, 0, 'sc-d1', `${k.bar(108, 210, 190, 14, .55)}${k.bar(108, 232, 140, 14, .55)}${k.bar(108, 260, 170, 7, .22)}<rect x="108" y="280" width="78" height="20" rx="10" fill="${a2}" opacity=".7"/>`)}
    ${wf(352, 188, 158, 122, 60, -20, 'sc-d2', `<path d="M366 296l38-44 28 30 18-18 46 32z" fill="${a2}" opacity=".3"/><circle cx="470" cy="218" r="12" fill="${a2}" opacity=".35"/>`)}
    ${[0, 1, 2].map(i => wf(90 + i * 144, 322, 132, 92, 0, 50, 'sc-d' + (3 + Math.min(i, 2)), `<rect x="${102 + i * 144}" y="334" width="26" height="26" rx="8" fill="${a}" opacity=".45"/>${k.bar(102 + i * 144, 372, 96, 7, .4)}${k.bar(102 + i * 144, 388, 70, 7, .2)}`)).join('')}
    ${wf(90, 426, 420, 24, 0, 40, 'sc-d5')}
    ${k.cursor(470, 268, '#fff')}`;

  const prod = (i) => {
    const x = 92 + (i % 3) * 144, y = 150 + Math.floor(i / 3) * 150;
    const shapes = [
      `<rect x="${x + 50}" y="${y + 22}" width="32" height="56" rx="10" fill="#fff" opacity=".85"/><rect x="${x + 58}" y="${y + 12}" width="16" height="12" rx="3" fill="#fff" opacity=".85"/>`,
      `<circle cx="${x + 66}" cy="${y + 50}" r="28" fill="#fff" opacity=".85"/><circle cx="${x + 66}" cy="${y + 50}" r="14" fill="${a}" opacity=".6"/>`,
      `<path d="M${x + 40} ${y + 34}h52l-6 50h-40z" fill="#fff" opacity=".85"/><path d="M${x + 54} ${y + 34}v-6a12 12 0 0 1 24 0v6" fill="none" stroke="#fff" stroke-width="4" opacity=".85"/>`,
    ];
    return `<g data-s="1" data-in="up" style="--d:${(i * .05).toFixed(2)}s">
      <rect x="${x}" y="${y}" width="132" height="138" rx="14" fill="#fff" fill-opacity=".04" stroke="#fff" stroke-opacity=".1"/>
      <rect x="${x + 6}" y="${y + 6}" width="120" height="86" rx="10" fill="url(#${p}-at)"/>${shapes[i % 3]}
      ${k.bar(x + 10, y + 104, 70, 7, .45)}${k.bar(x + 10, y + 118, 44, 7, .22)}
      <circle cx="${x + 112}" cy="${y + 116}" r="11" fill="url(#${p}-a)"/>${k.icon('plus', x + 112, y + 116, .48, NAVY, 3.4)}
    </g>`;
  };
  const store = `${[0, 1, 2, 3, 4, 5].map(prod).join('')}
    <g class="sc-float sc-d1">
      <circle cx="548" cy="150" r="46" fill="${a2}" opacity=".16" filter="url(#${p}-blur)"/>
      ${k.circ(548, 150, 36, { rim: 'rima' })}${k.icon('cart', 546, 152, 1.15, WHITE, 2)}
      <g class="sc-pop"><circle cx="572" cy="124" r="14" fill="url(#${p}-a)"/>${k.t(572, 129, '3', { f: 'h', size: 14, w: 700, fill: NAVY, anchor: 'middle' })}</g>
    </g>`;

  const L = 444, R = 64, C = 472;
  const landing = `
    ${k.bar(96, 168, 236, 20, .9, '#fff')}${k.bar(96, 198, 180, 20, .9, '#fff')}
    ${k.bar(96, 234, 210, 8, .28)}${k.bar(96, 250, 170, 8, .2)}
    <rect x="96" y="276" width="132" height="42" rx="21" fill="url(#${p}-ah)" filter="url(#${p}-glow)"/>${k.t(162, 302, 'Get started', { size: 14, w: 600, fill: NAVY, anchor: 'middle' })}
    <rect x="238" y="276" width="86" height="42" rx="21" fill="none" stroke="#fff" stroke-opacity=".25"/>${k.bar(258, 293, 46, 8, .4)}
    <g class="sc-float"><circle cx="430" cy="230" r="72" fill="url(#${p}-a)" opacity=".5"/><circle cx="430" cy="230" r="72" fill="url(#${p}-sheen)" stroke="#fff" stroke-opacity=".3"/>
    <circle cx="404" cy="206" r="20" fill="#fff" opacity=".25"/></g>
    ${[0, 1, 2, 3].map(i => k.bar(96 + i * 66, 360, 50, 10, .16)).join('')}
    ${k.cursor(196, 300, '#fff')}
    <g data-s="2" data-in="zoom" style="--d:.2s"><g class="sc-bob">
      ${k.glass(370, 336, 204, 168, 26, { rim: 'rima' })}
      <path d="M${C - R} ${L}A${R} ${R} 0 0 1 ${C + R} ${L}" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="12" stroke-linecap="round"/>
      <path d="M${C - R} ${L}A${R} ${R} 0 0 1 ${C + R} ${L}" fill="none" stroke="url(#${p}-ah)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${(Math.PI * R * .98).toFixed(1)} 400" filter="url(#${p}-glow)"/>
      ${k.t(C, L - 6, '98', { f: 'h', size: 40, w: 500, anchor: 'middle' })}
      ${k.t(C, L + 34, 'SPEED SCORE', { f: 'm', size: 11, fill: a2, anchor: 'middle', ls: 1.6 })}
    </g></g>`;

  const tok = [[[0, 46, a], [54, 70, '#fff']], [[20, 34, a2], [60, 110, '#FF9F6B']], [[40, 60, '#fff'], [108, 54, a2]], [[40, 140, '#F5A623']],
    [[20, 30, a2], [56, 80, '#fff'], [142, 40, a]], [[40, 96, '#FF6B9A']], [[40, 52, a2], [100, 120, '#fff']], [[20, 34, a2]], [[0, 54, a]], [[0, 30, '#fff']]];
  const dev = `
    <rect x="74" y="132" width="452" height="30" rx="0" fill="#fff" opacity=".04"/>
    <rect x="86" y="138" width="96" height="24" rx="8" fill="#fff" opacity=".07"/>${k.t(100, 155, 'index.html', { f: 'm', size: 11, fill: WHITE })}
    ${k.t(196, 155, 'style.css', { f: 'm', size: 11, fill: MUT })}
    ${tok.map((line, i) => `${k.t(100, 192 + i * 26, i + 1, { f: 'm', size: 11, fill: MUT, anchor: 'end' })}
      <g class="sc-type" style="animation-delay:${(i * .28).toFixed(2)}s">${line.map(([x, w, c]) => `<rect x="${118 + x}" y="${184 + i * 26}" width="${w}" height="9" rx="4.5" fill="${c}" opacity=".75"/>`).join('')}</g>`).join('')}
    <rect class="sc-blink" x="152" y="${178 + 9 * 26}" width="2" height="20" fill="${a2}"/>
    <g data-s="3" data-in="zoom" style="--d:.15s"><g class="sc-float sc-d2">
      <rect x="440" y="370" width="132" height="108" rx="28" fill="${a2}" opacity=".2" filter="url(#${p}-blur)"/>
      ${k.glass(440, 370, 132, 108, 28, { rim: 'rima' })}
      <g filter="url(#${p}-glow)">${k.t(506, 436, '&lt;/&gt;', { f: 'h', size: 38, w: 500, fill: a2, anchor: 'middle' })}</g>
    </g></g>`;

  const browser = `
    ${k.shadow(300, 530, 210)}
    ${k.glass(60, 78, 480, 400, 26)}
    <circle cx="88" cy="105" r="5.5" fill="#FF6B6B"/><circle cx="106" cy="105" r="5.5" fill="#F5A623"/><circle cx="124" cy="105" r="5.5" fill="#2EE6C9"/>
    ${k.glass(150, 92, 300, 26, 13, { fill: 'rgba(255,255,255,.06)', sh: false })}
    ${k.icon('lock', 170, 105, .5, a2, 2.6)}${k.t(184, 109, 'yourbrand.com', { f: 'm', size: 12, fill: '#DCE6FF' })}
    <rect x="74" y="132" width="452" height="332" rx="14" fill="url(#${p}-dk)"/>`;

  return k.back() + browser + k.step('0', custom, { inn: 'zoom' }) + k.step('1', store, { inn: 'up' }) +
    k.step('2', landing, { inn: 'up' }) + k.step('3', dev, { inn: 'up' });
};

// ---------- 5. Branding: Strategy / Identity / System ----------
S.branding = (p, a, a2, k) => {
  const MARK = 'M-50 -80V70M-50 20a50 50 0 1 0 100 0a50 50 0 1 0 -100 0';
  const mini = (cx, cy, s, color = '#fff', sw = 18) => `<g transform="translate(${cx} ${cy}) scale(${s})"><path d="${MARK}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round"/></g>`;
  const grid = Array.from({ length: 7 }, (_, i) => `<path d="M${180 + (i + 1) * 30} 110v240M180 ${110 + (i + 1) * 30}h240"/>`).join('');
  const mark = `<g class="sc-br-mark">
    <rect x="180" y="110" width="240" height="240" rx="30" fill="${a}" opacity=".16" filter="url(#${p}-blur)"/>
    ${k.glass(180, 110, 240, 240, 30, { rim: 'rima' })}
    <g stroke="#fff" stroke-opacity=".07" fill="none">${grid}<path d="M180 110l240 240M420 110 180 350"/></g>
    <g fill="none" stroke="${a}" stroke-opacity=".5" stroke-dasharray="3 5"><circle cx="300" cy="255" r="50"/><circle cx="300" cy="255" r="82"/><path d="M250 120v220M350 120v220M190 155h220M190 305h220"/></g>
    <g transform="translate(300 235)"><path class="sc-draw" style="--len:470" d="${MARK}" fill="none" stroke="url(#${p}-a)" stroke-width="18" stroke-linecap="round" filter="url(#${p}-glow)"/></g>
    <g fill="${NAVY}" stroke="#fff" stroke-width="2">${[[250, 155], [250, 305], [300, 205], [350, 255], [300, 305]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5"/>`).join('')}</g>
  </g>`;

  const chip = (x, y, w, label, d) => `<g data-s="0" data-in="right" style="--d:${d}s"><g class="sc-float sc-d${Math.round(d * 10)}">
    ${k.glass(x, y, w, 40, 20)}<circle cx="${x + 20}" cy="${y + 20}" r="5" fill="url(#${p}-a)"/>${k.t(x + 34, y + 25, label, { size: 15, w: 500 })}</g></g>`;
  const strategy = `
    ${chip(440, 128, 118, 'Bold', .05)}${chip(452, 180, 118, 'Warm', .1)}${chip(440, 232, 124, 'Trusted', .15)}
    <g data-s="0" data-in="up" style="--d:.1s">
      ${k.glass(46, 352, 210, 160, 24)}
      ${k.t(66, 380, 'POSITIONING', { f: 'm', size: 10, fill: SEC, ls: 1.6 })}
      <path d="M151 396v100M76 446h150" stroke="#fff" stroke-opacity=".18"/>
      <g fill="#fff" opacity=".28"><circle cx="100" cy="470" r="6"/><circle cx="126" cy="424" r="6"/><circle cx="178" cy="480" r="6"/><circle cx="110" cy="410" r="5"/></g>
      <circle class="sc-ping" cx="202" cy="414" r="12" fill="none" stroke="${a}" stroke-width="2"/>
      <circle cx="202" cy="414" r="9" fill="url(#${p}-a)" filter="url(#${p}-glow)"/>
    </g>
    <g data-s="0" data-in="up" style="--d:.2s"><g class="sc-float sc-d3">
      ${k.glass(346, 392, 212, 64, 32)}
      <circle cx="380" cy="424" r="20" fill="url(#${p}-a)"/>${k.icon('users', 380, 424, .76, NAVY, 2.6)}
      ${k.t(410, 420, 'Audience', { size: 15, w: 500 })}${k.bar(410, 432, 110, 7, .25)}
    </g></g>`;

  const sw = ['#1E1B4B', '#4F7CFF', '#00D4FF', '#C4B5FD', a];
  const identity = `
    <g data-s="1" data-in="up" style="--d:.08s"><g class="sc-sway">
      ${sw.map((c, i) => `<g transform="rotate(${-28 + i * 14} 140 520)">
        <rect x="104" y="350" width="72" height="156" rx="16" fill="${c}" stroke="#fff" stroke-opacity=".3" filter="url(#${p}-sh)"/>
        <rect x="104" y="458" width="72" height="48" rx="0" fill="#fff" opacity=".1"/>
        ${k.t(140, 488, c.slice(1, 4), { f: 'm', size: 11, fill: '#fff', anchor: 'middle', o: .85 })}</g>`).join('')}
    </g></g>
    <g data-s="1" data-in="right" style="--d:.16s"><g class="sc-float sc-d2">
      ${k.glass(380, 356, 182, 150, 26)}
      ${k.t(400, 444, 'Aa', { f: 'h', size: 66, w: 300 })}
      <g filter="url(#${p}-glow)">${k.t(500, 444, 'Aa', { f: 'h', size: 30, w: 500, fill: a, anchor: 'middle' })}</g>
      ${k.t(400, 476, 'TYPEFACE', { f: 'm', size: 10, fill: SEC, ls: 1.6 })}${k.bar(400, 486, 120, 6, .2)}
    </g></g>`;

  const system = `
    <g data-s="2" data-in="right" style="--d:.1s"><g class="sc-float sc-d1">
      ${k.glass(300, 112, 250, 140, 16)}
      ${mini(342, 180, .32, a, 22)}
      ${k.t(372, 172, 'Your Brand', { f: 'h', size: 18, w: 500 })}${k.bar(372, 184, 90, 6, .3)}
      ${k.bar(322, 222, 130, 6, .22)}${k.bar(322, 234, 90, 6, .16)}
      <rect x="300" y="236" width="250" height="16" rx="0" fill="url(#${p}-ah)" opacity=".7"/>
    </g></g>
    <g data-s="2" data-in="up" style="--d:.16s"><g class="sc-float sc-d3">
      <rect x="66" y="340" width="120" height="120" rx="32" fill="url(#${p}-a)" filter="url(#${p}-sh)"/>
      <rect x="66.5" y="340.5" width="119" height="119" rx="32" fill="url(#${p}-sheen)" stroke="#fff" stroke-opacity=".45"/>
      ${mini(126, 402, .42, '#fff', 20)}
    </g></g>
    <g data-s="2" data-in="up" style="--d:.22s"><g class="sc-float sc-d2">
      ${k.glass(220, 300, 160, 200, 20)}
      <rect x="232" y="312" width="136" height="120" rx="12" fill="url(#${p}-at)"/>${mini(300, 374, .42, '#fff', 18)}
      ${k.bar(234, 448, 100, 7, .4)}${k.bar(234, 464, 70, 7, .2)}
    </g></g>
    <g data-s="2" data-in="right" style="--d:.28s">
      ${sw.map((c, i) => `<circle cx="${424 + i * 30}" cy="322" r="13" fill="${c}" stroke="#fff" stroke-opacity=".35"/>`).join('')}
      ${k.glass(406, 350, 156, 110, 22)}${k.t(424, 414, 'Aa', { f: 'h', size: 44, w: 300 })}
      ${k.bar(498, 382, 46, 6, .3)}${k.bar(498, 396, 34, 6, .2)}${k.bar(498, 410, 40, 6, .2)}
      ${k.t(424, 442, 'TYPE SCALE', { f: 'm', size: 9, fill: SEC, ls: 1.4 })}
    </g>`;

  return k.back(260) + k.shadow(300, 532, 170) + k.step('0', strategy, { inn: 'up' }) + k.step('1', identity, { inn: 'up' }) + mark + k.step('2', system, { inn: 'up' });
};

// ---------- 6. Product photography: E-commerce / Social / Print ----------
S.photo = (p, a, a2, k) => {
  const corners = (x1, y1, x2, y2, L = 34, sw = 3, c = '#fff') => `<path d="M${x1} ${y1 + L}V${y1}H${x1 + L}M${x2 - L} ${y1}H${x2}V${y1 + L}M${x2} ${y2 - L}V${y2}H${x2 - L}M${x1 + L} ${y2}H${x1}V${y2 - L}" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const extra = `<linearGradient id="${p}-beam" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="${a}" stop-opacity="0"/></linearGradient>
<linearGradient id="${p}-bottle" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".3" stop-color="${a}" stop-opacity=".12"/><stop offset=".75" stop-color="${a2}" stop-opacity=".2"/><stop offset="1" stop-color="#fff" stop-opacity=".22"/></linearGradient>
<linearGradient id="${p}-liq" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}" stop-opacity=".75"/><stop offset="1" stop-color="${a2}" stop-opacity=".55"/></linearGradient>`;

  const studio = `
    <g data-s="0" data-in="zoom"><rect x="150" y="96" width="362" height="420" rx="40" fill="#fff" opacity=".05"/></g>
    <path class="sc-pulse" d="M176 150 L196 104 L392 300 L300 420 Z" fill="url(#${p}-beam)"/>
    <g class="sc-sway">
      <path d="M88 186 70 470" stroke="#fff" stroke-opacity=".2" stroke-width="3"/>
      ${k.glass(28, 70, 170, 118, 14, { rim: 'rima' })}
      <rect x="40" y="82" width="146" height="94" rx="8" fill="#fff" opacity=".55"/>
      <rect x="40" y="82" width="146" height="94" rx="8" fill="${a}" opacity=".18"/>
    </g>
    <circle class="sc-flash" cx="112" cy="130" r="90" fill="#FFE9DC" opacity="0" filter="url(#${p}-blur)"/>`;

  const product = `
    ${k.shadow(330, 534, 130)}
    <path d="M232 420v76a98 22 0 0 0 196 0v-76z" fill="url(#${p}-g)" filter="url(#${p}-sh)"/>
    <path d="M232 420v76a98 22 0 0 0 196 0v-76" fill="none" stroke="#fff" stroke-opacity=".18"/>
    <ellipse cx="330" cy="420" rx="98" ry="22" fill="#1A2F66" stroke="#fff" stroke-opacity=".45"/>
    <ellipse cx="330" cy="418" rx="60" ry="10" fill="#000" opacity=".35" filter="url(#${p}-blur)"/>
    <g class="sc-float">
      <rect x="306" y="186" width="48" height="40" rx="9" fill="url(#${p}-a)"/><rect x="312" y="190" width="10" height="32" rx="5" fill="#fff" opacity=".4"/>
      <rect x="316" y="224" width="28" height="22" rx="4" fill="#fff" opacity=".35"/>
      <rect x="280" y="244" width="100" height="170" rx="30" fill="${a}" opacity=".12" filter="url(#${p}-blur)"/>
      <rect x="280" y="244" width="100" height="170" rx="30" fill="url(#${p}-bottle)" stroke="#fff" stroke-opacity=".55"/>
      <path d="M284 320h92v64a26 26 0 0 1-26 26h-40a26 26 0 0 1-26-26z" fill="url(#${p}-liq)"/>
      <rect x="292" y="256" width="9" height="140" rx="4.5" fill="#fff" opacity=".45"/>
      <rect x="306" y="290" width="48" height="22" rx="5" fill="#fff" opacity=".85"/>${k.bar(314, 297, 32, 4, .7, NAVY)}${k.bar(318, 304, 24, 3, .5, NAVY)}
    </g>
    <g class="sc-pulse">
      ${corners(270, 236, 390, 356, 16, 2.4, a)}<circle cx="330" cy="296" r="3" fill="${a}"/></g>`;

  const ecom = `
    ${corners(64, 58, 536, 530, 40, 3)}
    <g data-s="0" data-in="left" style="--d:.15s">${k.glass(80, 470, 188, 34, 17, { sh: false })}${k.t(174, 492, 'PACKSHOT · WHITE BG', { f: 'm', size: 10, fill: WHITE, anchor: 'middle', ls: 1.2 })}</g>`;

  const sq = [180, 146, 480, 446];
  const social = `
    <path d="M74 40H526A34 34 0 0 1 560 74V506A34 34 0 0 1 526 540H74A34 34 0 0 1 40 506V74A34 34 0 0 1 74 40Z M${sq[0]} ${sq[1]}V${sq[3]}H${sq[2]}V${sq[1]}Z" fill="#010A1C" opacity=".62" fill-rule="evenodd"/>
    <rect x="${sq[0]}" y="${sq[1]}" width="300" height="300" fill="none" stroke="#fff" stroke-opacity=".5"/>
    <path d="M280 ${sq[1]}V${sq[3]}M380 ${sq[1]}V${sq[3]}M${sq[0]} 246H${sq[2]}M${sq[0]} 346H${sq[2]}" stroke="#fff" stroke-opacity=".22"/>
    ${corners(...sq, 30, 4)}
    <g data-s="1" data-in="zoom" style="--d:.15s"><rect x="${sq[0]}" y="${sq[1] - 46}" width="64" height="32" rx="16" fill="url(#${p}-a)"/>${k.t(sq[0] + 32, sq[1] - 24, '1:1', { f: 'h', size: 16, w: 600, fill: NAVY, anchor: 'middle' })}
      ${k.t(sq[0] + 76, sq[1] - 24, '1080 × 1080', { f: 'm', size: 12, fill: SEC })}</g>
    <g data-s="1" data-in="up" style="--d:.25s"><g class="sc-bob">${k.circ(488, 452, 26, { fill: 'at', rim: 'rima' })}${k.icon('heart', 488, 453, .9, '#fff', 0, '#fff')}</g></g>`;

  const pr = [150, 104, 510, 514];
  const mark = (x, y, dx, dy) => `<path d="M${x + dx * 10} ${y}h${dx * 26}M${x} ${y + dy * 10}v${dy * 26}" stroke="#fff" stroke-width="1.6" opacity=".85"/>`;
  const reg = (x, y) => `<g stroke="#fff" stroke-width="1.4" fill="none" opacity=".85"><circle cx="${x}" cy="${y}" r="8"/><path d="M${x - 14} ${y}h28M${x} ${y - 14}v28"/></g>`;
  const print = `
    <rect x="${pr[0]}" y="${pr[1]}" width="${pr[2] - pr[0]}" height="${pr[3] - pr[1]}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-dasharray="6 6"/>
    ${mark(pr[0], pr[1], -1, -1)}${mark(pr[2], pr[1], 1, -1)}${mark(pr[0], pr[3], -1, 1)}${mark(pr[2], pr[3], 1, 1)}
    ${reg(330, pr[1] - 26)}${reg(pr[0] - 30, 310)}${reg(pr[2] + 30, 310)}
    <g data-s="2" data-in="up" style="--d:.15s">${['#00AEEF', '#EC008C', '#FFF200', '#111'].map((c, i) => `<rect x="${pr[0] + i * 26}" y="${pr[3] + 18}" width="26" height="16" fill="${c}" stroke="#fff" stroke-opacity=".3"/>`).join('')}
      ${k.t(pr[2] - 16, pr[3] + 31, 'CMYK · 300 DPI', { f: 'm', size: 12, fill: WHITE, anchor: 'end', ls: 1 })}</g>`;

  const hud = `${k.glass(392, 64, 136, 30, 15, { fill: 'rgba(1,10,28,.55)', sh: false })}${k.t(460, 84, 'f/2.8 · 1/250', { f: 'm', size: 12, fill: WHITE, anchor: 'middle' })}
    <circle class="sc-blink" cx="372" cy="79" r="5" fill="${a}"/>`;

  return `<defs>${extra}</defs>` + k.back(290) + studio + product +
    k.step('0', ecom, { inn: 'zoom' }) + k.step('1', social, { inn: 'zoom' }) + k.step('2', print, { inn: 'zoom' }) + hud;
};

// ---------- 7. OTT / streaming TV ads: Targeting / Creative / Reporting (no platform names or logos) ----------
S.ott = (p, a, a2, k) => {
  const tv = `
    ${k.shadow(300, 534, 200)}
    <rect x="110" y="66" width="380" height="256" rx="26" fill="${a}" opacity=".22" filter="url(#${p}-blur)"/>
    <path d="M284 320h32l6 26h-44z" fill="url(#${p}-g)" stroke="#fff" stroke-opacity=".2"/>
    ${k.glass(214, 342, 172, 12, 6, { sh: false })}
    ${k.glass(110, 66, 380, 256, 26)}
    <rect x="124" y="80" width="352" height="216" rx="14" fill="url(#${p}-dk)"/>
    <circle cx="210" cy="160" r="80" fill="${a}" opacity=".35" filter="url(#${p}-blur)"/>
    <circle cx="400" cy="230" r="70" fill="${a2}" opacity=".18" filter="url(#${p}-blur)"/>
    <rect x="138" y="94" width="92" height="26" rx="7" fill="${a2}"/>${k.t(184, 112, 'Ad · 0:15', { size: 12, w: 600, fill: NAVY, anchor: 'middle' })}
    <g class="sc-pulse"><circle cx="300" cy="186" r="52" fill="${a}" opacity=".35" filter="url(#${p}-blur)"/></g>
    ${k.circ(300, 186, 40, { fill: 'a', rim: 'rima', sh: false })}${k.icon('play', 303, 186, 1.35, '#fff', 1.2, '#fff')}
    <rect x="138" y="276" width="324" height="5" rx="2.5" fill="#fff" opacity=".16"/>
    <rect class="sc-prog" x="138" y="276" width="324" height="5" rx="2.5" fill="url(#${p}-ah)"/>
    ${k.t(462, 266, '0:15', { f: 'm', size: 11, fill: SEC, anchor: 'end' })}`;

  const seg = (x, y, label, ic, d) => `<g data-s="0" data-in="up" style="--d:${d}s"><g class="sc-float sc-d${Math.round(d * 20)}">
    ${k.glass(x, y, 156, 50, 25)}<circle cx="${x + 25}" cy="${y + 25}" r="16" fill="url(#${p}-a)"/>${k.icon(ic, x + 25, y + 25, .62, '#fff', 2.4)}
    ${k.t(x + 50, y + 30, label, { size: 14, w: 500 })}</g></g>`;
  const targeting = `
    <g fill="none" stroke="${a}" stroke-opacity=".55" stroke-width="1.6" stroke-dasharray="2 6" class="sc-dash">
      <path d="M300 356C220 360 140 370 108 384"/><path d="M300 356C380 360 460 370 492 384"/><path d="M300 356C260 400 230 430 218 448"/><path d="M300 356C340 400 370 430 382 448"/></g>
    ${seg(30, 384, 'Sports fans', 'users', .05)}${seg(414, 384, 'Movie buffs', 'play', .1)}
    ${seg(140, 452, 'Metro 25-34', 'pin', .15)}${seg(304, 452, 'Families', 'user', .2)}
    <circle class="sc-ping" cx="300" cy="356" r="10" fill="none" stroke="${a}" stroke-width="2"/><circle cx="300" cy="356" r="5" fill="${a}"/>`;

  const sketches = [
    x => `<circle cx="${x + 82}" cy="406" r="12" fill="${a2}" opacity=".8"/><path d="M${x + 8} 450l30-26 24 18 22-14 24 22z" fill="#fff" opacity=".35"/>`,
    x => `<circle cx="${x + 58}" cy="410" r="12" fill="#fff" opacity=".7"/><path d="M${x + 36} 458a22 20 0 0 1 44 0z" fill="#fff" opacity=".7"/>`,
    x => `<rect x="${x + 46}" y="400" width="24" height="50" rx="8" fill="url(#${p}-a)"/><rect x="${x + 52}" y="392" width="12" height="10" rx="3" fill="#fff" opacity=".7"/>`,
    x => `<circle cx="${x + 58}" cy="414" r="14" fill="url(#${p}-a)"/><rect x="${x + 30}" y="438" width="56" height="14" rx="7" fill="${a2}"/>`,
  ];
  const creative = sketches.map((s, i) => {
    const x = 36 + i * 136;
    return `<g data-s="1" data-in="up" style="--d:${(i * .07).toFixed(2)}s">
      ${k.t(x + 4, 380, '0' + (i + 1), { f: 'm', size: 11, fill: SEC, ls: 1 })}
      ${k.glass(x, 390, 120, 76, 12)}<rect x="${x + 6}" y="396" width="108" height="64" rx="8" fill="url(#${p}-dk)"/>${s(x)}
      ${i < 3 ? k.icon('arrowR', x + 128, 428, .42, a2, 2.6) : ''}
      ${k.bar(x + 4, 478, 80, 6, .3)}${k.bar(x + 4, 490, 54, 6, .18)}</g>`;
  }).join('');

  const pts = [[300, 486], [336, 474], [372, 478], [408, 452], [444, 440], [480, 412], [516, 394]];
  const line = 'M' + pts.map(q => q.join(' ')).join('L');
  const reporting = `<g data-s="2" data-in="up"><g class="sc-float sc-d2">
    ${k.glass(56, 370, 488, 136, 26, { rim: 'rima' })}
    <circle cx="96" cy="412" r="20" fill="url(#${p}-a)"/>${k.icon('eye', 96, 412, .78, '#fff', 2.2)}
    ${k.t(124, 408, 'VIEWS', { f: 'm', size: 10, fill: SEC, ls: 1.6 })}${k.t(124, 426, 'last 7 days', { size: 11, fill: MUT })}
    ${k.t(76, 476, '2.4M views', { f: 'h', size: 34, w: 400 })}
    <path d="${line}L516 496L300 496Z" fill="url(#${p}-at)"/>
    <path d="${line}" fill="none" stroke="${a2}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" filter="url(#${p}-glow)"/>
    <circle class="sc-pulse" cx="516" cy="394" r="6" fill="#fff"/>
  </g></g>`;

  return k.back(240) + tv + k.step('0', targeting, { inn: 'up' }) + k.step('1', creative, { inn: 'up' }) + k.step('2', reporting, { inn: 'up' });
};

// ---------- 8. Influencer marketing: Micro / Macro / Campaign ----------
I.hand = '<path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.9-3.9a3 3 0 0 0-4.2 0l-.9.9a1 1 0 1 1-3-3l2.8-2.8a5.8 5.8 0 0 1 7.1-.9l.5.3a2 2 0 0 0 1.4.3L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/>';
S.influencer = (p, a, a2, k) => {
  const extra = `<clipPath id="${p}-av"><circle cx="300" cy="220" r="72"/></clipPath>
<linearGradient id="${p}-ring" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#F5A623"/><stop offset=".5" stop-color="${a}"/><stop offset="1" stop-color="${a2}"/></linearGradient>`;
  const person = (cx, cy, r, fill = '#fff', o = .85) => `<g fill="${fill}" opacity="${o}"><circle cx="${cx}" cy="${cy - r * .22}" r="${r * .36}"/><path d="M${cx - r * .62} ${cy + r * .8}a${r * .62} ${r * .58} 0 0 1 ${r * 1.24} 0z"/></g>`;

  const me = `<g class="sc-in-me">
    <circle cx="300" cy="220" r="110" fill="${a}" opacity=".2" filter="url(#${p}-blur)"/>
    <circle class="sc-spin" cx="300" cy="220" r="100" fill="none" stroke="${a}" stroke-opacity=".45" stroke-width="2" stroke-dasharray="2 10"/>
    <circle cx="300" cy="220" r="86" fill="none" stroke="url(#${p}-ring)" stroke-width="7" filter="url(#${p}-glow)"/>
    ${k.circ(300, 220, 74, { fill: '#0B1B48' })}
    <g clip-path="url(#${p}-av)"><rect x="226" y="146" width="148" height="148" fill="url(#${p}-at)"/>
      <circle cx="300" cy="200" r="27" fill="#fff" opacity=".9"/><path d="M246 300a54 52 0 0 1 108 0z" fill="#fff" opacity=".9"/></g>
    <g filter="url(#${p}-sh)"><circle cx="356" cy="160" r="18" fill="#4F7CFF" stroke="#fff" stroke-width="2.5"/>${k.icon('check', 356, 160, .8, '#fff', 3.4)}</g>
    ${k.glass(238, 318, 124, 34, 17)}${k.t(300, 340, '@creator', { size: 14, w: 500, anchor: 'middle' })}
  </g>`;

  const micro = [0, 1, 2, 3, 4, 5, 6].map(i => {
    const ang = (-150 + i * 50) * Math.PI / 180, R = 158;
    const x = Math.round(300 + Math.cos(ang) * R), y = Math.round(232 + Math.sin(ang) * R * .9), r = [20, 17, 22, 18, 21, 16, 19][i];
    return `<g data-s="0" data-in="zoom" style="--d:${(i * .05).toFixed(2)}s"><g class="sc-float sc-d${i % 5}">
      ${k.circ(x, y, r, { fill: i % 2 ? 'at' : 'g' })}${person(x, y, r, '#fff', .8)}
      ${i % 3 === 0 ? `<g class="sc-pop sc-d${i % 4}">${k.icon('heart', x + r * .8, y - r * .8, .42, a, 0, a)}</g>` : ''}</g></g>`;
  }).join('') + `<g data-s="0" data-in="up" style="--d:.3s">${k.glass(206, 420, 188, 48, 24, { rim: 'rima' })}
    <circle cx="232" cy="444" r="15" fill="url(#${p}-a)"/>${k.icon('users', 232, 444, .58, NAVY, 2.6)}${k.t(256, 450, 'Close-knit fans', { size: 14, w: 500 })}</g>`;

  const fan = [];
  [[96, 5], [136, 7], [176, 9], [216, 11]].forEach(([R, n], row) => {
    for (let j = 0; j < n; j++) {
      const ang = (-42 + j * (84 / (n - 1))) * Math.PI / 180;
      const x = Math.round(352 + Math.cos(ang) * R), y = Math.round(220 + Math.sin(ang) * R);
      fan.push(`<g class="sc-wave sc-d${row}"><circle cx="${x}" cy="${y}" r="${9 - row}" fill="${row % 2 ? a : '#fff'}" opacity="${.9 - row * .15}"/></g>`);
    }
  });
  const macro = `
    <g data-s="1" data-in="left" style="--d:.1s">
      ${fan.join('')}
      <g class="sc-sway"><path d="M282 206l58-30v88l-58-30z" fill="url(#${p}-a)" stroke="#fff" stroke-opacity=".5"/>
      <rect x="266" y="204" width="20" height="32" rx="6" fill="#fff" opacity=".9"/><path d="M290 236l8 26h12l-6-26" fill="#fff" opacity=".8"/></g>
    </g>
    <g data-s="1" data-in="up" style="--d:.25s">${k.glass(330, 430, 214, 52, 26, { rim: 'rima' })}
      <circle cx="358" cy="456" r="16" fill="url(#${p}-a)"/>${k.icon('users', 358, 456, .6, NAVY, 2.6)}
      ${k.t(384, 453, '1.1M reach', { f: 'h', size: 17, w: 500 })}${k.t(384, 471, 'big audience', { size: 11, fill: SEC })}</g>`;

  const filled = { 1: 'play', 3: 'camera', 8: 'heart', 10: 'play', 12: 'camera', 16: 'play', 19: 'heart', 22: 'camera', 24: 'play' };
  const campaign = `
    <g data-s="2" data-in="right" style="--d:.1s"><g class="sc-float sc-d2">
      ${k.glass(330, 96, 232, 262, 24)}
      ${k.icon('calendar', 356, 126, .74, a, 2.2)}${k.t(374, 131, 'CONTENT PLAN', { f: 'm', size: 11, fill: WHITE, ls: 1.4 })}
      ${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => k.t(361 + i * 29, 164, d, { f: 'm', size: 10, fill: MUT, anchor: 'middle' })).join('')}
      ${Array.from({ length: 28 }, (_, i) => {
        const x = 348 + (i % 7) * 29, y = 176 + Math.floor(i / 7) * 40, f = filled[i];
        return `<rect x="${x}" y="${y}" width="26" height="34" rx="7" fill="${f ? `url(#${p}-a)` : '#fff'}" opacity="${f ? .9 : .06}"/>${f ? k.icon(f, x + 13, y + 17, .45, '#fff', 2.4) : ''}`;
      }).join('')}
    </g></g>
    <g data-s="2" data-in="up" style="--d:.2s"><g class="sc-bob">
      <rect x="60" y="404" width="300" height="72" rx="36" fill="${a}" opacity=".2" filter="url(#${p}-blur)"/>
      ${k.glass(60, 404, 300, 72, 36, { rim: 'rima' })}
      <rect x="76" y="420" width="40" height="40" rx="12" fill="url(#${p}-a)"/>${k.t(96, 446, 'B', { f: 'h', size: 18, w: 600, fill: NAVY, anchor: 'middle' })}
      <circle cx="136" cy="440" r="20" fill="#0B1B48" stroke="url(#${p}-ring)" stroke-width="3"/>${person(136, 440, 18, '#fff', .9)}
      ${k.icon('hand', 184, 440, 1.05, a, 1.9)}
      ${k.t(212, 436, 'Collab', { f: 'h', size: 18, w: 500 })}
      ${k.t(212, 456, 'BRAND × CREATOR', { f: 'm', size: 10, fill: SEC, ls: 1.3 })}
    </g></g>`;

  return `<defs>${extra}</defs>` + k.back(240) + k.shadow(300, 534, 170) + k.step('2', campaign, { inn: 'up' }) + k.step('1', macro, { inn: 'up' }) + me + k.step('0', micro, { inn: 'zoom' });
};
