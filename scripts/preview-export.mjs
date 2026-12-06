// Turns the static export (./out) into a self-contained copy for the owner's private preview link (./.preview).
// The preview host serves files under an unknown base path, so root-relative URLs ("/about/", "/_next/…", "/assets/…")
// would break. This script:
//   - flattens every page to the top level (about/index.html -> about.html, services/seo/ -> services-seo.html),
//     so one relative prefix ("") works for the HTML, the JS chunks and their runtime-built paths;
//   - rewrites "/_next/", "/assets/" and "/data/" to relative paths in HTML, JS and CSS;
//   - injects a tiny script that turns internal link clicks into plain page loads (the Next router would
//     otherwise navigate to root-relative URLs) and stops the contact forms posting (the preview has no PHP);
//   - copies only the asset files the pages reference.
// Usage: npm run build && node scripts/preview-export.mjs
// Preview only: the live site deploys ./out unchanged.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'out'), DEST = path.join(ROOT, '.preview');
const SKIP = new Set(['redesign-demo', '404']);

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
  const p = path.join(d, e.name);
  return e.isDirectory() ? walk(p) : [p];
});
const rel = (p) => path.relative(OUT, p).split(path.sep).join('/');

// 1. Pages: route -> flat file name
const pages = {};
for (const f of walk(OUT).map(rel)) {
  if (!f.endsWith('index.html')) continue;
  const dir = f.slice(0, -'index.html'.length).replace(/\/$/, '');
  if (SKIP.has(dir.split('/')[0])) continue;
  pages['/' + (dir ? dir + '/' : '')] = { src: f, file: dir ? dir.replace(/\//g, '-') + '.html' : 'index.html' };
}
const ROUTES = Object.fromEntries(Object.entries(pages).map(([r, p]) => [r, p.file]));
const mapHref = (h) => {
  const m = h.match(/^(\/[^?#]*)([?#].*)?$/);
  if (!m) return null;
  const p = m[1].endsWith('/') ? m[1] : m[1] + '/';
  return ROUTES[p] ? ROUTES[p] + (m[2] || '') : null;
};

const relAssets = (s) => s
  .replace(/(["'`(]|&quot;)\/_next\//g, '$1next/') // the preview host reserves names starting with "_"
  .replace(/(["'`(]|&quot;)\/(assets|data)\//g, '$1$2/');

const SHIM = `<script>(function(){var R=${JSON.stringify(ROUTES)};
function map(h){var m=h.match(/^(\\/[^?#]*)([?#].*)?$/);if(!m)return null;var p=m[1].slice(-1)=="/"?m[1]:m[1]+"/";return R[p]?R[p]+(m[2]||""):null}
addEventListener("click",function(e){if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey)return;var a=e.target.closest&&e.target.closest("a[href]");if(!a||a.target==="_blank")return;
var raw=a.getAttribute("href");if(!raw||raw.charAt(0)=="#"||/^(mailto|tel|https?):/i.test(raw)&&a.origin!==location.origin)return;
var to=raw.charAt(0)=="/"&&raw.charAt(1)!="/"?map(raw):(a.origin===location.origin?a.href:null);if(!to)return;
e.preventDefault();e.stopImmediatePropagation();location.href=to},true);
addEventListener("submit",function(e){var f=e.target;if(!/mail_handler/.test(f.getAttribute("action")||""))return;e.preventDefault();e.stopImmediatePropagation();
if(f.querySelector(".pv-note"))return;var n=document.createElement("p");n.className="pv-note";n.setAttribute("role","status");n.style.cssText="margin:14px 0 0;color:#00D4FF;font-size:14px";
n.textContent="Preview only: on the live site this form sends your message to contact@brandinghours.com.";f.appendChild(n)},true);})();</script>`;

fs.rmSync(DEST, { recursive: true, force: true });
fs.mkdirSync(DEST, { recursive: true });
const write = (f, s) => { const p = path.join(DEST, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); };
const corpus = [];

// 2. HTML
for (const { src, file } of Object.values(pages)) {
  let s = fs.readFileSync(path.join(OUT, src), 'utf8');
  s = s.replace(/href="(\/[^"]*)"/g, (all, h) => { const t = mapHref(h); return t ? `href="${t}"` : all; });
  s = relAssets(s);
  s = s.replace(/<head>/, '<head>' + SHIM);
  write(file, s); corpus.push(s);
}

// 3. JS and CSS under _next (written to next/)
for (const p of walk(path.join(OUT, '_next'))) {
  const f = rel(p).replace(/^_next\//, 'next/');
  if (f.endsWith('.js')) {
    const s = relAssets(fs.readFileSync(p, 'utf8'));
    write(f, s); corpus.push(s);
  } else if (f.endsWith('.css')) {
    const s = fs.readFileSync(p, 'utf8')
      .replace(/url\((["']?)\/_next\/static\//g, 'url($1../')
      .replace(/url\((["']?)\/assets\//g, 'url($1../../../assets/');
    write(f, s); corpus.push(s);
  } else {
    fs.mkdirSync(path.dirname(path.join(DEST, f)), { recursive: true });
    fs.copyFileSync(p, path.join(DEST, f));
  }
}

// 4. Assets the pages reference (exact files, or every file matching a runtime-built prefix such as assets/hands/fhand-)
const want = new Set();
for (const s of corpus) for (const m of s.matchAll(/assets\/[A-Za-z0-9_\-./ %]+/g)) {
  const ref = decodeURIComponent(m[0]).replace(/[.\s]+$/, '');
  const full = path.join(OUT, ref);
  if (fs.existsSync(full) && fs.statSync(full).isFile()) { want.add(ref); continue; }
  const dir = path.dirname(full), base = path.basename(full);
  if (fs.existsSync(dir) && fs.statSync(dir).isDirectory()) for (const n of fs.readdirSync(dir)) {
    if (n.startsWith(base) && fs.statSync(path.join(dir, n)).isFile()) want.add(rel(path.join(dir, n)));
  }
}
for (const f of want) { fs.mkdirSync(path.dirname(path.join(DEST, f)), { recursive: true }); fs.copyFileSync(path.join(OUT, f), path.join(DEST, f)); }
for (const n of fs.readdirSync(path.join(OUT, 'data'))) { fs.mkdirSync(path.join(DEST, 'data'), { recursive: true }); fs.copyFileSync(path.join(OUT, 'data', n), path.join(DEST, 'data', n)); }

const all = walk(DEST);
const bytes = all.reduce((n, p) => n + fs.statSync(p).size, 0);
console.log(`${Object.keys(pages).length} pages, ${want.size} assets, ${all.length} files, ${(bytes / 1048576).toFixed(1)} MB -> .preview/`);
