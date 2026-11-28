import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.resolve(__dirname, '../public');

// Strip the SVG's fixed size and animations so it scales and renders statically
const logo = fs
  .readFileSync(path.join(publicDir, 'favicon.svg'), 'utf8')
  .replace(/<svg width="32" height="32"/, '<svg width="100%" height="100%"')
  .replace(/<animate[^>]*\/>/g, '');

const BG = '#000000';

const ogHtml = `<!doctype html><html><head><meta charset="utf-8"><style>
  *{margin:0;box-sizing:border-box}
  body{width:1200px;height:630px;background:${BG};font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;color:#F8FAFC;position:relative;overflow:hidden}
  .glow{position:absolute;inset:0;background:radial-gradient(ellipse 700px 420px at 15% 10%,rgba(59,130,246,.22),transparent 70%),radial-gradient(ellipse 600px 380px at 95% 100%,rgba(34,197,94,.14),transparent 70%)}
  .wrap{position:relative;height:100%;padding:80px 90px;display:flex;flex-direction:column;justify-content:space-between}
  .logo{width:104px;height:104px;padding:14px;border-radius:24px;background:#111111;border:1px solid rgba(255,255,255,.12)}
  h1{font-size:84px;line-height:1.05;font-weight:700;letter-spacing:-2px}
  .headline{margin-top:22px;font-size:40px;font-weight:500;color:#60A5FA}
  .bar{width:120px;height:6px;border-radius:3px;background:linear-gradient(90deg,#3B82F6,#22C55E);margin-bottom:34px}
  .domain{font-size:30px;color:#94A3B8;letter-spacing:.5px}
</style></head><body><div class="glow"></div><div class="wrap">
  <div class="logo">${logo}</div>
  <div><div class="bar"></div><h1>Abishek Moses Raj</h1><div class="headline">Senior Python &amp; GenAI Engineer</div></div>
  <div class="domain">abishekmosesraj.com</div>
</div></body></html>`;

const iconHtml = (size) => `<!doctype html><html><head><meta charset="utf-8"><style>
  *{margin:0}body{width:${size}px;height:${size}px;background:${BG};display:flex;align-items:center;justify-content:center}
  .l{width:${Math.round(size * 0.72)}px;height:${Math.round(size * 0.72)}px}
</style></head><body><div class="l">${logo}</div></body></html>`;

const jobs = [
  { html: ogHtml, w: 1200, h: 630, out: 'og.png' },
  { html: iconHtml(180), w: 180, h: 180, out: 'apple-touch-icon.png' },
  { html: iconHtml(96), w: 96, h: 96, out: 'favicon-96x96.png' },
];

const browser = await puppeteer.launch({ headless: true });
for (const { html, w, h, out } of jobs) {
  const page = await browser.newPage();
  await page.setViewport({ width: w, height: h, deviceScaleFactor: 1 });
  await page.setContent(html, { waitUntil: 'load' });
  await page.screenshot({ path: path.join(publicDir, out), clip: { x: 0, y: 0, width: w, height: h } });
  await page.close();
  console.log(`✓ ${out} (${w}x${h})`);
}
await browser.close();
