// Screenshot checker for the static export (adapted from branding-hours-redesign/shoot.mjs).
// Serves ./out on a local port itself (no installs), drives headless Chrome over CDP with true
// device-metrics emulation, writes PNGs to ./.checks and reports sideways overflow + JS errors.
//   node scripts/shoot.mjs / /redesign-demo/          top 2400 px of each page at 390 and 1440
//   --full                 whole page (capped at 16000 px)
//   --steps 1-3 [--fs K]   one viewport per flick step via ?step=N&fs=K
//   --w 390,1440           widths
//   --reduce               emulate prefers-reduced-motion
//   --nojs                 JavaScript disabled
//   --bottom               scroll to the end and capture the last viewport (footer)
//   --flicktest            real wheel ticks / touch swipes on the first stage: each must land exactly one step on
//   --menu                 390: open the mobile menu; 1440: hover the Services dropdown
//   --scrolltest           scroll top to bottom, report stages + JS errors (no screenshots)
import { spawn } from 'node:child_process';
import http from 'node:http';
import path from 'node:path';
import fs from 'node:fs';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'out'), CHECKS = path.join(ROOT, '.checks');
const args = process.argv.slice(2);
const opt = k => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const valued = ['--steps', '--fs', '--w'];
const pages = args.filter((a, i) => !a.startsWith('--') && !valued.includes(args[i - 1]));
const widths = (opt('--w') || '390,1440').split(',').map(Number);
let steps = null;
if (opt('--steps')) { const [a, b] = opt('--steps').split('-').map(Number); steps = Array.from({ length: (b || a) - a + 1 }, (_, i) => a + i); }
const fsq = opt('--fs') ? `&fs=${opt('--fs')}` : '';
const flicktest = args.includes('--flicktest'), menu = args.includes('--menu'), bottom = args.includes('--bottom'), full = args.includes('--full'), reduce = args.includes('--reduce'), nojs = args.includes('--nojs'), scrolltest = args.includes('--scrolltest');

// ---- static server for out/ (trailingSlash export: /x/ -> /x/index.html) ----
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.ico': 'image/x-icon', '.txt': 'text/plain', '.xml': 'application/xml', '.mp4': 'video/mp4' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let f = path.join(OUT, p);
  if (!f.startsWith(OUT)) { res.writeHead(403).end(); return; }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f) && fs.existsSync(f + '.html')) f += '.html';
  if (!fs.existsSync(f)) { res.writeHead(404).end('not found'); return; }
  res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const BASE = `http://127.0.0.1:${server.address().port}`;

// ---- chrome ----
const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(fs.existsSync);
const ud = fs.mkdtempSync(path.join(os.tmpdir(), 'bh-shoot-'));
const port = 9300 + Math.floor(Math.random() * 600);
const proc = spawn(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--remote-debugging-port=${port}`, `--user-data-dir=${ud}`, '--no-first-run', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws;
for (let i = 0; i < 60 && !ws; i++) {
  try { const t = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); const pg = t.find(x => x.type === 'page'); if (pg) ws = pg.webSocketDebuggerUrl; } catch { }
  if (!ws) await sleep(200);
}
const sock = new WebSocket(ws); await new Promise(r => sock.onopen = r);
let id = 0; const pend = new Map(); const errors = [];
sock.onmessage = m => {
  const d = JSON.parse(m.data);
  if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); return; }
  if (d.method === 'Runtime.exceptionThrown') errors.push(d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text);
  if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') errors.push(d.params.args.map(a => a.value ?? a.description).join(' ').slice(0, 300));
  if (d.method === 'Log.entryAdded' && d.params.entry.level === 'error' && !/favicon|googletagmanager/.test(d.params.entry.url || '')) errors.push(d.params.entry.text + ' ' + (d.params.entry.url || ''));
};
const send = (method, params = {}) => new Promise(r => { const i = ++id; pend.set(i, r); sock.send(JSON.stringify({ id: i, method, params })); });
const ev = async expr => (await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true })).result.result?.value;
await send('Page.enable'); await send('Runtime.enable'); await send('Log.enable');
// keep GTM out of local checks
await send('Network.enable'); await send('Network.setBlockedURLs', { urls: ['*googletagmanager.com*'] });
if (reduce) await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
if (nojs) await send('Emulation.setScriptExecutionDisabled', { value: true });
fs.mkdirSync(CHECKS, { recursive: true });
const OVERFLOW = `(()=>{const W=document.documentElement.clientWidth;const bad=[];document.querySelectorAll('body *').forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&r.right>W+1&&!e.closest('.wordmark,.site-foot .hand,.mmenu,.dd-menu,.fs-nums,.fs-vis-box,.skip')){bad.push(e.tagName+'.'+[...e.classList].join('.')+' r='+Math.round(r.right))}});return {W,sw:document.documentElement.scrollWidth,h:document.documentElement.scrollHeight,bad:bad.slice(0,8)}})()`;
const vp = w => ({ width: w, height: w < 500 ? 844 : 900, deviceScaleFactor: 1, mobile: w < 500 });
const tag = (reduce ? '-reduced' : '') + (nojs ? '-nojs' : '');
const report = (name, v) => console.log(name, v ? (v.sw > v.W ? `HORIZONTAL SCROLL ${v.sw}>${v.W}` : 'no h-scroll') : '', v?.bad?.length ? 'overflowing: ' + v.bad.join(', ') : '', errors.length ? 'JS errors: ' + errors.splice(0).join(' | ') : '');

for (const pg of pages) {
  const url = BASE + pg;
  const base = (pg.replace(/^\/|\/$/g, '').replace(/\//g, '-')) || 'home';
  for (const w of widths) {
    await send('Emulation.setDeviceMetricsOverride', vp(w));
    if (scrolltest) {
      errors.length = 0;
      await send('Page.navigate', { url }); await sleep(2500);
      const H = await ev('document.documentElement.scrollHeight');
      for (let y = 0; y <= H; y += Math.round(vp(w).height / 3)) { await ev(`window.scrollTo({top:${y},behavior:'instant'})`); await sleep(60); }
      await sleep(900);
      const st = await ev(`[...document.querySelectorAll('.fstage')].map(s=>s.getAttribute('aria-label')+':'+s.querySelectorAll('.fs-step').length+(s.classList.contains('fs-ready')?' ready':' NOT READY')).join(', ')`);
      console.log(`${base}-${w} scrolled ${H}px; stages: ${st || 'none'}; JS errors: ${errors.length ? errors.splice(0).join(' | ') : 'none'}`);
      continue;
    }
    if (flicktest) {
      errors.length = 0;
      await send('Page.navigate', { url }); await sleep(2500);
      const fsel = `document.querySelectorAll('.fstage')[${(+opt('--fs') || 1) - 1}]`;
      await ev(`window.scrollTo({top:${fsel}.getBoundingClientRect().top+scrollY,behavior:'instant'})`); await sleep(800);
      const state = () => ev(`(()=>{const s=${fsel};const r=s.getBoundingClientRect();const h=r.height/s.querySelectorAll('.fs-step').length;return {p:+(-r.top/h).toFixed(3),ctr:s.querySelector('.fs-ctr b')?.textContent}})()`);
      const log = [JSON.stringify(await state())];
      const mobile = w < 500;
      for (const dir of [1, 1, 1, -1]) {
        if (mobile) {
          const y0 = 600, y1 = 600 - dir * 140;
          await send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 200, y: y0 }] });
          for (let k = 1; k <= 6; k++) { await send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 200, y: y0 + (y1 - y0) * k / 6 }] }); await sleep(16); }
          await send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
        } else {
          await send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: 700, y: 450, deltaX: 0, deltaY: dir * 120 });
        }
        await sleep(1600);
        log.push((dir > 0 ? 'down ' : 'up ') + JSON.stringify(await state()));
      }
      console.log(`${base}-${w} flicktest: ${log.join(' -> ')} ${errors.length ? 'JS errors: ' + errors.splice(0).join(' | ') : ''}`);
      continue;
    }
    if (menu) {
      await send('Page.navigate', { url }); await sleep(2500);
      if (w < 1080) await ev(`document.querySelector('.burger').click()`);
      else { const r = await ev(`(()=>{const b=document.querySelector('.dd>a').getBoundingClientRect();return [b.x+b.width/2,b.y+b.height/2]})()`); await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: r[0], y: r[1] }); }
      await sleep(900);
      const shot = await send('Page.captureScreenshot', { format: 'png' });
      const name = `${base}-${w}-menu${tag}.png`;
      fs.writeFileSync(path.join(CHECKS, name), Buffer.from(shot.result.data, 'base64'));
      report(name, await ev(OVERFLOW)); continue;
    }
    if (steps) {
      for (const n of steps) {
        await send('Page.navigate', { url: `${url}?step=${n}${fsq}` });
        await sleep(3000);
        const v = await ev(OVERFLOW);
        const shot = await send('Page.captureScreenshot', { format: 'png' });
        const name = `${base}-${w}-step${n}${opt('--fs') ? '-fs' + opt('--fs') : ''}${tag}.png`;
        fs.writeFileSync(path.join(CHECKS, name), Buffer.from(shot.result.data, 'base64'));
        report(name, v);
      }
      continue;
    }
    await send('Page.navigate', { url }); await sleep(2800);
    if (bottom) {
      const Hb = await ev('document.documentElement.scrollHeight');
      for (let y = 0; y <= Hb; y += 600) { await ev(`window.scrollTo({top:${y},behavior:'instant'})`); await sleep(40); }
      await ev(`window.scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'})`); await sleep(1500);
      const v = await ev(OVERFLOW);
      const shot = await send('Page.captureScreenshot', { format: 'png' });
      const name = `${base}-${w}-bottom${tag}.png`;
      fs.writeFileSync(path.join(CHECKS, name), Buffer.from(shot.result.data, 'base64'));
      report(name, v); continue;
    }
    if (!nojs) await ev(`document.querySelectorAll('.reveal').forEach(e=>e.classList.add('in'))`);
    const v = await ev(OVERFLOW);
    const H = full ? Math.min(v.h, 16000) : 2400;
    await send('Emulation.setDeviceMetricsOverride', { width: w, height: H, deviceScaleFactor: 1, mobile: w < 500 });
    await sleep(1800);
    const shot = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: w, height: H, scale: 1 } });
    const name = `${base}-${w}${full ? '-full' : ''}${tag}.png`;
    fs.writeFileSync(path.join(CHECKS, name), Buffer.from(shot.result.data, 'base64'));
    report(name + ` (page ${v.h}px)`, v);
  }
}
sock.close(); proc.kill(); server.close();
setTimeout(() => process.exit(0), 300);
