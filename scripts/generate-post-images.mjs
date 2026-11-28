// Renders cover images for LinkedIn posts (data/linkedin-posts.json) into
// public/posts/<id>.jpg. Each cover is plain HTML/SVG rendered by Puppeteer.
// Usage: node scripts/generate-post-images.mjs [post-id ...]
import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, '../public/posts');

const W = 1080;
const H = 1350;

// Palette shared by every cover, close to the hand-made coffee illustration
const C = {
  bg: '#141A33',
  panel: '#1C2445',
  line: 'rgba(245,236,217,.14)',
  cream: '#F5ECD9',
  muted: '#B8B0A0',
  amber: '#F2B544',
  coral: '#E8735A',
  blue: '#7FA6F5',
  green: '#7BCB94',
};

const shell = (body) => `<!doctype html><html><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=JetBrains+Mono:wght@500&family=Inter:wght@500;600&display=block" rel="stylesheet">
<style>
  *{margin:0;box-sizing:border-box}
  body{width:${W}px;height:${H}px;background:${C.bg};color:${C.cream};
    font-family:Inter,-apple-system,'Segoe UI',sans-serif;overflow:hidden;
    background-image:radial-gradient(ellipse 900px 500px at 50% -10%,rgba(127,166,245,.16),transparent 70%)}
  .wrap{height:100%;padding:70px 64px 64px;display:flex;flex-direction:column;gap:40px}
  .eyebrow{font-family:'JetBrains Mono',ui-monospace,monospace;font-size:24px;letter-spacing:.2em;
    text-transform:uppercase;color:${C.muted};text-align:center}
  h1{font-family:'Bricolage Grotesque',Inter,sans-serif;font-weight:800;font-size:92px;line-height:1;
    letter-spacing:-.03em;text-align:center;margin-top:-14px}
  h1 em{font-style:normal;color:${C.amber}}
  .art{flex:1;min-height:0;display:flex;flex-direction:column;gap:22px}
  .art > *{min-height:0}
  .foot{font-family:'Bricolage Grotesque',Inter,sans-serif;font-weight:600;font-size:40px;text-align:center}
  .foot em{font-style:normal;color:${C.amber}}
  .mono{font-family:'JetBrains Mono',ui-monospace,monospace}
</style></head><body><div class="wrap">${body}</div></body></html>`;

// ---------------------------------------------------------------------------
// Refactoring post: tangled function -> small clean functions, plus the 5 steps
// ---------------------------------------------------------------------------
const codeLine = (indent, width, color) =>
  `<div style="height:18px;border-radius:9px;margin:0 0 20px ${indent * 30}px;width:calc(${width}% - ${indent * 30}px);background:${color}"></div>`;

const before = [
  [0, 62], [1, 84], [2, 96], [3, 88], [4, 80], [3, 94], [2, 72], [4, 90], [5, 82],
  [3, 98], [1, 66], [2, 92], [4, 86], [1, 58],
].map(([i, w], n) => codeLine(i, w, n % 3 === 1 ? 'rgba(232,115,90,.75)' : 'rgba(245,236,217,.28)')).join('');

const fnBlock = (name, lines) => `
  <div style="border:1px solid ${C.line};border-radius:16px;padding:18px 20px 6px;background:rgba(123,203,148,.06)">
    <div class="mono" style="font-size:22px;color:${C.green};margin-bottom:14px">def ${name}()</div>
    ${lines.map(w => codeLine(1, w, 'rgba(245,236,217,.32)')).join('')}
  </div>`;

const steps = ['Tests first', 'Small commits', 'Type hints', 'ruff / black', 'Feature flags'];

const refactoring = shell(`
  <div class="eyebrow">Refactoring in Python · a new-year habit</div>
  <h1>Could this be <em>better?</em></h1>
  <div class="art">
    <div style="flex:1;display:grid;grid-template-columns:1fr 70px 1fr;align-items:stretch;gap:0;min-height:0">
      <div style="background:${C.panel};border:3px solid ${C.coral};border-radius:26px;padding:30px 28px;display:flex;flex-direction:column">
        <div class="mono" style="font-size:24px;color:${C.coral};margin-bottom:22px">def do_everything():</div>
        ${before}
        <div style="margin-top:auto;font-size:26px;font-weight:600;color:${C.coral}">It works. Nobody wants to touch it.</div>
      </div>
      <div style="display:flex;align-items:center;justify-content:center">
        <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="${C.amber}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
      </div>
      <div style="background:${C.panel};border:3px solid ${C.green};border-radius:26px;padding:30px 28px;display:flex;flex-direction:column;gap:18px">
        ${fnBlock('load_orders', [70, 52])}
        ${fnBlock('apply_discounts', [78, 60])}
        ${fnBlock('send_receipt', [64, 44])}
        <div class="mono" style="display:flex;align-items:center;gap:12px;font-size:23px;color:${C.green};padding:16px 20px;border-radius:16px;background:rgba(123,203,148,.12)">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="${C.green}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12l5 5L20 6"/></svg>
          pytest: 12 passed
        </div>
        <div style="margin-top:auto;font-size:26px;font-weight:600;color:${C.green}">Readable. Tested. Easy to change.</div>
      </div>
    </div>
    <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
      ${steps.map((s, i) => `<div style="display:flex;align-items:center;gap:10px;padding:12px 18px;border-radius:999px;background:rgba(245,236,217,.07);border:1px solid ${C.line};font-size:24px;font-weight:600">
        <span class="mono" style="color:${C.amber}">${i + 1}</span>${s}</div>`).join('')}
    </div>
  </div>
  <div class="foot">Pick one messy function <em>this week.</em></div>
`);

// ---------------------------------------------------------------------------
// Pani puri post: the hand-made landscape illustration, framed in the shared
// dark portrait layout. The full-size original is linked from the site.
// ---------------------------------------------------------------------------
const paniPuriArt = `data:image/jpeg;base64,${fs
  .readFileSync(path.join(outDir, 'pani-puri-load-balancing-full.jpg'))
  .toString('base64')}`;

const why = [
  'Websites crash during high traffic',
  'Users face frustrating delays',
  'Some servers burn out while others sit idle',
];

const paniPuri = shell(`
  <div class="eyebrow">Load balancing, at a pani puri stall</div>
  <h1>Serve <em>smarter,</em><br>not harder</h1>
  <div class="art" style="justify-content:center;gap:34px">
    <div style="border:3px solid ${C.amber};border-radius:26px;overflow:hidden;background:${C.panel}">
      <img src="${paniPuriArt}" style="display:block;width:100%;height:auto" alt="">
    </div>
    <div style="background:${C.panel};border:1px solid ${C.line};border-radius:22px;padding:26px 30px">
      <div class="mono" style="font-size:22px;letter-spacing:.16em;text-transform:uppercase;color:${C.coral};margin-bottom:16px">Without smart load balancing</div>
      ${why.map(w => `<div style="display:flex;gap:14px;align-items:baseline;font-size:28px;line-height:1.5"><span style="color:${C.coral}">×</span>${w}</div>`).join('')}
    </div>
  </div>
  <div class="foot">Requests are customers. <em>Servers are helpers.</em></div>
`);

const covers = {
  'refactoring-new-year': refactoring,
  'pani-puri-load-balancing': paniPuri,
};

const only = process.argv.slice(2);
const browser = await puppeteer.launch({ headless: true });
for (const [id, html] of Object.entries(covers)) {
  if (only.length && !only.includes(id)) continue;
  const page = await browser.newPage();
  await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
  await page.setContent(html, { waitUntil: 'networkidle0' });
  await page.evaluate(() => document.fonts.ready);
  const out = path.join(outDir, `${id}.jpg`);
  await page.screenshot({ path: out, type: 'jpeg', quality: 88, clip: { x: 0, y: 0, width: W, height: H } });
  await page.close();
  console.log(`✓ posts/${id}.jpg (${W}x${H})`);
}
await browser.close();
