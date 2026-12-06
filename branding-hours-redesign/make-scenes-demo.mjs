// Writes src/scenes-demo.html with an inline (classic-script) copy of scenes.mjs, so it works from file://
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
const SRC = fileURLToPath(new URL('./src/', import.meta.url));
const code = fs.readFileSync(SRC + 'scenes.mjs', 'utf8').replace(/^export /gm, '');
const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Service scenes demo | Branding Hours</title>
<meta name="description" content="Internal demo of the eight animated service illustrations for the Branding Hours website redesign.">
<meta name="robots" content="noindex">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600&family=Geist+Mono:wght@400;500&family=Space+Grotesk:wght@300;400;500&display=swap">
<link rel="stylesheet" href="scenes.css">
<style>
  *{box-sizing:border-box}
  body{margin:0;min-height:100vh;color:#EEF3FF;font:400 15px/1.5 "Geist",system-ui,sans-serif;-webkit-font-smoothing:antialiased;
    background:radial-gradient(60% 50% at 85% 0%,rgba(79,124,255,.22),transparent 70%),radial-gradient(50% 60% at 0% 60%,rgba(60,40,160,.22),transparent 70%),linear-gradient(180deg,#010A1C 0%,#021430 45%,#0B0E36 100%);background-attachment:fixed}
  header{max-width:1400px;margin:0 auto;padding:28px 24px 8px;display:flex;flex-wrap:wrap;gap:16px;align-items:end;justify-content:space-between}
  h1{font:300 34px/1.1 "Space Grotesk",system-ui,sans-serif;letter-spacing:-.02em;margin:0}
  .eb{font:500 11px/1 "Geist Mono",monospace;letter-spacing:.16em;text-transform:uppercase;color:#00D4FF;margin:0 0 10px}
  .all{display:flex;gap:8px;flex-wrap:wrap}
  main{max-width:1400px;margin:0 auto;padding:16px 24px 48px;display:grid;gap:20px;grid-template-columns:1fr}
  @media(min-width:700px){main{grid-template-columns:1fr 1fr}}
  @media(min-width:1100px){main{grid-template-columns:repeat(3,1fr)}}
  .card{position:relative;border-radius:24px;padding:16px 16px 10px;background:linear-gradient(160deg,rgba(40,70,140,.18),rgba(6,18,48,.45));border:1px solid rgba(190,210,255,.14);box-shadow:inset 0 1px 0 rgba(255,255,255,.07)}
  .top{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}
  h2{font:400 18px/1.2 "Space Grotesk",system-ui,sans-serif;margin:0;display:flex;align-items:center;gap:8px}
  h2 i{width:8px;height:8px;border-radius:50%;background:var(--a);box-shadow:0 0 10px var(--a)}
  .tabs{display:flex;gap:6px;flex-wrap:wrap}
  button{font:500 12px/1 "Geist",system-ui,sans-serif;color:#C9D5F2;background:rgba(255,255,255,.04);border:1px solid rgba(190,210,255,.16);border-radius:999px;padding:8px 11px;min-height:32px;cursor:pointer}
  button[aria-pressed="true"]{color:#021430;background:var(--a,#00D4FF);border-color:transparent}
  button:focus-visible{outline:2px solid #00D4FF;outline-offset:2px}
  .stage{margin-top:6px}
</style>
</head>
<body>
<header>
  <div><p class="eb">Website redesign · internal check</p><h1>Service scenes, 8 × steps</h1></div>
  <div class="all" aria-label="Step every scene"><button data-all="-1">Prev all</button><button data-all="1">Next all</button></div>
</header>
<main id="grid"></main>
<script>
${code}
const NAMES = { seo: 'SEO / AEO / GEO', social: 'Social media', paid: 'Paid media', web: 'Website development', branding: 'Branding and strategy', photo: 'Product photography', ott: 'OTT advertising', influencer: 'Influencer marketing' };
const q = new URLSearchParams(location.search);
const start = Math.max(1, parseInt(q.get('step') || '1', 10)) - 1;
const grid = document.getElementById('grid');
const state = {};
for (const key of SCENE_KEYS) {
  const sc = SCENES[key];
  const card = document.createElement('section');
  card.className = 'card'; card.style.setProperty('--a', sc.accent);
  card.innerHTML = '<div class="top"><h2><i></i>' + NAMES[key] + '</h2><div class="tabs">' +
    sc.steps.map((s, i) => '<button data-i="' + i + '">' + s + '</button>').join('') + '</div></div><div class="stage">' + sc.svg(0) + '</div>';
  grid.append(card);
  const svg = card.querySelector('svg');
  const set = n => { n = ((n % sc.steps.length) + sc.steps.length) % sc.steps.length; state[key] = n; svg.dataset.step = n;
    card.querySelectorAll('[data-i]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === n)); };
  card.querySelectorAll('[data-i]').forEach(b => b.onclick = () => set(+b.dataset.i));
  set(start);
  state[key + ':set'] = set;
}
document.querySelectorAll('[data-all]').forEach(b => b.onclick = () => { for (const key of SCENE_KEYS) state[key + ':set'](state[key] + +b.dataset.all); });
</script>
</body>
</html>
`;
fs.writeFileSync(SRC + 'scenes-demo.html', html);
console.log('demo written', html.length);
