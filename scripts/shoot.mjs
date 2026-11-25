// Screenshot helper for chapters. Usage:
//   node scripts/shoot.mjs <url> <outDir> [--chapter=<id>] [--steps=5] [--width=1440] [--height=900] [--mobile] [--reduced]
// Scrolls through the page (or one chapter) in equal steps and saves a PNG per step, plus logs console errors.
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
// Playwright is preinstalled machine-wide (not a project dependency); resolve it through CommonJS so NODE_PATH applies.
const { chromium, devices } = createRequire(import.meta.url)('playwright');

const [, , url, outDir, ...rest] = process.argv;
if (!url || !outDir) { console.error('usage: node scripts/shoot.mjs <url> <outDir> [--chapter=id] [--steps=5] [--mobile] [--reduced]'); process.exit(1); }
const opt = Object.fromEntries(rest.map((a) => { const m = a.match(/^--([^=]+)(?:=(.*))?$/); return m ? [m[1], m[2] ?? true] : [a, true]; }));
const steps = Number(opt.steps || 5);
mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch();
const context = await browser.newContext({
  ...(opt.mobile ? devices['iPhone 13'] : { viewport: { width: Number(opt.width || 1440), height: Number(opt.height || 900) }, deviceScaleFactor: 1 }),
  reducedMotion: opt.reduced ? 'reduce' : 'no-preference',
  locale: 'ar-SA',
});
const page = await context.newPage();
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push(String(e)));
await page.goto(url, { waitUntil: 'networkidle' });
await page.waitForTimeout(4200); // let the approved hero entrance finish

const range = await page.evaluate((id) => {
  const doc = document.documentElement;
  if (!id) return { top: 0, bottom: doc.scrollHeight - window.innerHeight };
  const el = document.getElementById(id);
  if (!el) return null;
  const top = el.getBoundingClientRect().top + window.scrollY;
  const bottom = Math.min(top + el.offsetHeight - window.innerHeight, doc.scrollHeight - window.innerHeight);
  return { top, bottom: Math.max(top, bottom) };
}, opt.chapter || null);
if (!range) { console.error('chapter not found:', opt.chapter); process.exit(2); }

for (let i = 0; i <= steps; i++) {
  const y = range.top + ((range.bottom - range.top) * i) / steps;
  await page.evaluate((yy) => window.scrollTo({ top: yy, behavior: 'instant' }), y);
  await page.waitForTimeout(450);
  const file = `${outDir}/${opt.chapter || 'page'}-${String(i).padStart(2, '0')}.png`;
  await page.screenshot({ path: file });
  console.log('saved', file, 'scrollY=', Math.round(y));
}
const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
console.log('horizontal overflow px:', overflow);
console.log('console errors:', errors.length ? errors : 'none');
await browser.close();
