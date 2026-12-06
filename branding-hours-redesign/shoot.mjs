// Screenshot checker: node shoot.mjs [--full] page.html ...   (no installs; uses Chrome DevTools protocol)
// Emulates true 390 px and 1440 px viewports (plain --window-size clamps narrow windows on Windows),
// saves to ./checks/<page>-<width>.png and prints any horizontal overflow it finds.
// Flick stages:
//   --step N          open page.html?step=N and capture one viewport  -> checks/<page>-<width>-step<N>.png
//   --steps A-B       same for every step A..B
//   --fs K            target the K-th flick stage on the page (default 1)
//   --w 390,1440      widths to shoot (default both)
//   --reduce          emulate prefers-reduced-motion (flick stages fall back to stacked sections)
//   --scrolltest      scroll the page top to bottom in small steps and report JS errors (no screenshots)
import { spawn } from 'node:child_process';
import path from 'node:path';
import fs from 'node:fs';
import os from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const opt = k => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const full = args.includes('--full');
const scrolltest = args.includes('--scrolltest');
const valued = ['--step', '--steps', '--fs', '--w'];
const files = args.filter((a, i) => !a.startsWith('--') && !valued.includes(args[i - 1]));
const widths = (opt('--w') || '390,1440').split(',').map(Number);
let steps = null;
if (opt('--step')) steps = [+opt('--step')];
if (opt('--steps')) { const [a, b] = opt('--steps').split('-').map(Number); steps = Array.from({ length: b - a + 1 }, (_, i) => a + i); }
const fsq = opt('--fs') ? `&fs=${opt('--fs')}` : '';
const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe'].find(fs.existsSync);
const ud = fs.mkdtempSync(path.join(os.tmpdir(), 'bh-shoot-'));
const port = 9333;
const proc = spawn(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--remote-debugging-port=${port}`, `--user-data-dir=${ud}`, '--no-first-run', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws;
for (let i = 0; i < 50 && !ws; i++) {
  try { const t = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); const pg = t.find(x => x.type === 'page'); if (pg) ws = pg.webSocketDebuggerUrl; } catch { }
  if (!ws) await sleep(200);
}
const sock = new WebSocket(ws); await new Promise(r => sock.onopen = r);
let id = 0; const pend = new Map(); const errors = [];
sock.onmessage = m => {
  const d = JSON.parse(m.data);
  if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); return; }
  if (d.method === 'Runtime.exceptionThrown') errors.push(d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text);
  if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') errors.push(d.params.args.map(a => a.value ?? a.description).join(' '));
  if (d.method === 'Log.entryAdded' && d.params.entry.level === 'error' && !/favicon|fonts\.g/.test(d.params.entry.url || '')) errors.push(d.params.entry.text + ' ' + (d.params.entry.url || ''));
};
const send = (method, params = {}) => new Promise(r => { const i = ++id; pend.set(i, r); sock.send(JSON.stringify({ id: i, method, params })); });
const ev = async expr => (await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true })).result.result.value;
await send('Page.enable'); await send('Runtime.enable'); await send('Log.enable');
if (args.includes('--reduce')) await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
fs.mkdirSync(path.join(HERE, 'checks'), { recursive: true });
const OVERFLOW = `(()=>{const W=document.documentElement.clientWidth;const bad=[];document.querySelectorAll('body *').forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&r.right>W+1&&!e.closest('.wordmark,.site-foot .hand,.mmenu,.dd-menu,.hero-video,.fs-nums,.fs-vis-box')){bad.push(e.tagName+'.'+[...e.classList].join('.')+' r='+Math.round(r.right))}});return {W,sw:document.documentElement.scrollWidth,h:document.documentElement.scrollHeight,bad:bad.slice(0,8)}})()`;
const vp = w => ({ width: w, height: w < 500 ? 844 : 900, deviceScaleFactor: 1, mobile: w < 500 });

for (const f of files) {
  const url = pathToFileURL(path.join(HERE, 'out', f)).href;
  const base = f.replace(/\.html$/, '').replace(/\//g, '-');
  for (const w of widths) {
    await send('Emulation.setDeviceMetricsOverride', vp(w));
    if (scrolltest) {
      errors.length = 0;
      await send('Page.navigate', { url }); await sleep(2000);
      const H = await ev('document.documentElement.scrollHeight');
      const stepPx = Math.round(vp(w).height / 3);
      for (let y = 0; y <= H; y += stepPx) { await ev(`window.scrollTo({top:${y},behavior:'instant'})`); await sleep(60); }
      await sleep(800);
      const stages = await ev(`[...document.querySelectorAll('.fstage')].map(s=>s.getAttribute('aria-label')+':'+s.querySelectorAll('.fs-step').length+(s.classList.contains('fs-ready')?' ready':' NOT READY')).join(', ')`);
      console.log(`${base}-${w} scrolled ${H}px; stages: ${stages || 'none'}; JS errors: ${errors.length ? errors.join(' | ') : 'none'}`);
      continue;
    }
    if (steps) {
      for (const n of steps) {
        await send('Page.navigate', { url: `${url}?step=${n}${fsq}` });
        await sleep(2600);
        const v = await ev(OVERFLOW);
        const shot = await send('Page.captureScreenshot', { format: 'png' });
        const name = `${base}-${w}-step${n}.png`;
        fs.writeFileSync(path.join(HERE, 'checks', name), Buffer.from(shot.result.data, 'base64'));
        console.log(name, v.sw > v.W ? `HORIZONTAL SCROLL ${v.sw}>${v.W}` : 'no h-scroll', v.bad.length ? 'overflowing: ' + v.bad.join(', ') : '', errors.length ? 'JS errors: ' + errors.splice(0).join(' | ') : '');
      }
      continue;
    }
    await send('Page.navigate', { url });
    await sleep(2500);
    // reveal everything + finish counters so the static capture shows final state
    await send('Runtime.evaluate', { expression: `document.querySelectorAll('.reveal').forEach(e=>e.classList.add('in'));document.querySelectorAll('[data-count]').forEach(e=>e.textContent=e.dataset.pre+(+e.dataset.count).toLocaleString('en-IN',{minimumFractionDigits:+e.dataset.dec,maximumFractionDigits:+e.dataset.dec})+e.dataset.suf);` });
    await sleep(1000);
    const v = await ev(OVERFLOW);
    const H = full ? Math.min(v.h, 16000) : 2400;
    await send('Emulation.setDeviceMetricsOverride', { width: w, height: H, deviceScaleFactor: 1, mobile: w < 500 });
    await sleep(2200);
    const shot = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: w, height: H, scale: 1 } });
    const name = `${base}-${w}${full ? '-full' : ''}${args.includes('--reduce') ? '-reduced' : ''}.png`;
    fs.writeFileSync(path.join(HERE, 'checks', name), Buffer.from(shot.result.data, 'base64'));
    console.log(name, `page height ${v.h}`, v.sw > v.W ? `HORIZONTAL SCROLL ${v.sw}>${v.W}` : 'no h-scroll', v.bad.length ? 'overflowing: ' + v.bad.join(', ') : '');
  }
}
sock.close(); proc.kill();
