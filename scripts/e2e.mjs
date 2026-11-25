// Full-page end-to-end validation of the scroll story.
// Usage: node scripts/e2e.mjs [url] [outDir]
// Runs desktop, mobile and reduced-motion passes; clicks, keyboard, link targets, brand colour scan,
// heading order, overflow at several widths, console errors, long tasks while scrolling. Exits 1 on any FAIL.
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync } from 'node:fs';
const { chromium, devices } = createRequire(import.meta.url)('playwright');

const url = process.argv[2] || 'http://127.0.0.1:8080';
const out = process.argv[3] || '/tmp/claude-0/e2e';
mkdirSync(out, { recursive: true });
const results = [];
const check = (name, ok, detail = '') => { results.push({ name, ok: !!ok, detail }); console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + detail : ''}`); };
const CHAPTERS = ['hero', 'challenge', 'foundation', 'method', 'systems', 'trust', 'services', 'finale'];

const browser = await chromium.launch();

async function newPage(opts = {}, reduced = false) {
  const context = await browser.newContext({ ...opts, reducedMotion: reduced ? 'reduce' : 'no-preference', locale: 'ar-SA' });
  const page = await context.newPage();
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto(url, { waitUntil: 'networkidle' });
  return { page, context, errors };
}

const scrollTo = (page, y) => page.evaluate((yy) => window.scrollTo({ top: yy, behavior: 'instant' }), y);
const chapterTop = (page, id) => page.evaluate((i) => { const el = document.getElementById(i); return el ? el.getBoundingClientRect().top + window.scrollY : null; }, id);
// Wait for a smooth scroll to finish: scrollY unchanged across two consecutive samples (max 5 s).
const settle = async (page) => {
  let last = -1, still = 0;
  for (let i = 0; i < 34; i++) {
    await page.waitForTimeout(150);
    const y = await page.evaluate(() => window.scrollY);
    still = Math.abs(y - last) < 1 ? still + 1 : 0;
    last = y;
    if (still >= 2 && i >= 3) break;
  }
};
const overflow = (page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

// ---------- Desktop pass ----------
{
  const { page, context, errors } = await newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  await page.waitForTimeout(4300);
  check('document is Arabic RTL', await page.evaluate(() => document.documentElement.lang === 'ar' && document.documentElement.dir === 'rtl'));
  check('exactly one h1', (await page.locator('h1').count()) === 1);
  for (const id of CHAPTERS) check(`chapter #${id} exists with data-chapter`, (await page.locator(`#${id}[data-chapter="${id}"]`).count()) === 1);
  const h2s = await page.evaluate(() => [...document.querySelectorAll('main h2')].map((h) => h.closest('[data-chapter]')?.id));
  check('one h2 per chapter after the hero, in order', JSON.stringify(h2s) === JSON.stringify(CHAPTERS.slice(1)), JSON.stringify(h2s));
  // Walk the whole page in viewport steps, screenshot per chapter at 3 points, collect long tasks
  await page.evaluate(() => { window.__long = 0; new PerformanceObserver((l) => { window.__long += l.getEntries().length; }).observe({ type: 'longtask', buffered: true }); });
  const total = await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
  for (let y = 0; y <= total; y += 300) { await scrollTo(page, y); await page.waitForTimeout(40); }
  const longTasks = await page.evaluate(() => window.__long);
  check('few long tasks while scrolling the whole page', longTasks < 25, `${longTasks} long tasks`);
  for (const id of CHAPTERS) {
    const top = await chapterTop(page, id);
    const h = await page.evaluate((i) => document.getElementById(i).offsetHeight, id);
    const range = Math.max(0, h - 900);
    for (const [k, f] of [['a', 0], ['b', 0.5], ['c', 0.98]]) {
      await scrollTo(page, Math.min(top + range * f, total)); await page.waitForTimeout(500);
      await page.screenshot({ path: `${out}/desktop-${id}-${k}.png` });
    }
  }
  check('no horizontal overflow at 1440', (await overflow(page)) === 0, `${await overflow(page)}px`);
  // Brand: amber must not appear outside SVG (logo spark)
  const amber = await page.evaluate(() => {
    const bad = [];
    const isAmber = (c) => /rgba?\(242,\s*169,\s*59/.test(c) || /rgba?\(255,\s*227,\s*168/.test(c);
    for (const el of document.querySelectorAll('body *:not(svg):not(svg *)')) {
      const cs = getComputedStyle(el);
      if (isAmber(cs.color) || isAmber(cs.backgroundColor) || isAmber(cs.borderTopColor)) bad.push(el.tagName + '.' + el.className);
      if (bad.length > 5) break;
    }
    return bad;
  });
  check('amber appears only inside the logo', amber.length === 0, amber.join(', '));
  check('all images have alt attributes', await page.evaluate(() => [...document.images].every((i) => i.hasAttribute('alt'))));
  // Header nav clicks
  await scrollTo(page, 0); await page.waitForTimeout(300);
  for (const [label, id] of [['منهجنا', 'method'], ['أنظمتنا', 'systems'], ['عملاؤنا', 'trust'], ['خدماتنا', 'services'], ['من نحن', 'foundation']]) {
    const link = page.locator(`header nav a[href="#${id}"]`).first();
    if (!(await link.count())) { check(`nav link ${label}`, false, 'missing'); continue; }
    await scrollTo(page, 0); await page.waitForTimeout(400);
    await link.click(); await settle(page);
    const rect = await page.evaluate((i) => document.getElementById(i).getBoundingClientRect().top, id);
    check(`nav click ${label} lands on #${id}`, (await page.evaluate(() => location.hash)) === `#${id}` && rect <= 120 && rect >= -5, `top=${Math.round(rect)}`);
  }
  // Chapter rail
  const rail = page.locator('nav[aria-label="فصول القصة"] a');
  check('chapter rail has 8 links', (await rail.count()) === 8, `${await rail.count()}`);
  if (await rail.count()) { await rail.nth(5).click(); await settle(page); check('rail click reaches #trust', (await page.evaluate(() => location.hash)) === '#trust'); }
  // CTA links
  const wa = await page.locator('a[href^="https://wa.me/966538493402"]').count();
  check('WhatsApp links present (≥4)', wa >= 4, `${wa}`);
  check('email link present', (await page.locator('a[href="mailto:info@waqqad.sa"]').count()) >= 1);
  const prod = await page.evaluate(() => [...document.querySelectorAll('a[href^="https://waqqad.sa/"]')].map((a) => a.getAttribute('href')));
  check('six product links to waqqad.sa', ['makoom', 'mosaed', 'hafez', 'oboor', 'miqdar', 'masar'].every((s) => prod.includes(`https://waqqad.sa/${s}`)), prod.filter((v, i, a) => a.indexOf(v) === i).join(' '));
  // Keyboard: first tabs (fresh load, so the sequential-focus start point is the document start)
  await page.goto(url, { waitUntil: 'networkidle' }); await page.waitForTimeout(600);
  await page.keyboard.press('Tab');
  const first = await page.evaluate(() => document.activeElement?.textContent?.trim());
  check('first Tab lands on the skip link', first === 'انتقل إلى المحتوى الرئيسي', first);
  let hiddenFocus = 0, steps = 0;
  for (let i = 0; i < 60; i++) {
    await page.keyboard.press('Tab'); steps++;
    const info = await page.evaluate(() => { const a = document.activeElement; if (!a || a === document.body) return null; const r = a.getBoundingClientRect(); const cs = getComputedStyle(a); return { w: r.width, h: r.height, vis: cs.visibility, op: cs.opacity, tag: a.tagName }; });
    if (info && (info.w === 0 || info.h === 0 || info.vis === 'hidden' || info.op === '0')) hiddenFocus++;
  }
  check('Tab never lands on invisible controls (60 tabs)', hiddenFocus === 0, `${hiddenFocus} hidden focus stops`);
  // Foundation spark ignites near the end of its scene and settles away
  const fTop = await chapterTop(page, 'foundation');
  const fH = await page.evaluate(() => document.getElementById('foundation').querySelector('div')?.offsetHeight || 0);
  await scrollTo(page, fTop + Math.max(0, fH - 900) * 0.97); await page.waitForTimeout(900);
  check('foundation spark lit at scene end', await page.evaluate(() => !!document.querySelector('#foundation svg.wq')?._lit));
  await scrollTo(page, 0); await page.waitForTimeout(900);
  check('foundation spark settled when away', !(await page.evaluate(() => document.querySelector('#foundation svg.wq')?._lit)));
  // Finale ignites in view
  const finTop = await chapterTop(page, 'finale');
  await scrollTo(page, finTop - 120); await page.waitForTimeout(1000);
  check('finale spark lit in view', await page.evaluate(() => !!document.querySelector('#finale svg.wq')?._lit));
  check('no console errors (desktop)', errors.length === 0, errors.slice(0, 3).join(' | '));
  await context.close();
}

// ---------- Width sweep ----------
for (const w of [360, 375, 768, 1024, 1280]) {
  const { page, context } = await newPage({ viewport: { width: w, height: 800 }, deviceScaleFactor: 1 });
  await page.waitForTimeout(1500);
  const total = await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
  let maxOv = 0;
  for (let y = 0; y <= total; y += 500) { await scrollTo(page, y); await page.waitForTimeout(60); maxOv = Math.max(maxOv, await overflow(page)); }
  check(`no horizontal overflow at ${w}px while scrolling`, maxOv === 0, `${maxOv}px`);
  await context.close();
}

// ---------- Mobile pass ----------
{
  const { page, context, errors } = await newPage({ ...devices['iPhone 13'] });
  await page.waitForTimeout(4300);
  const menuBtn = page.locator('button[aria-label="فتح القائمة"]');
  check('mobile menu button exists', (await menuBtn.count()) === 1);
  if (await menuBtn.count()) {
    await menuBtn.click(); await page.waitForTimeout(300);
    await page.screenshot({ path: `${out}/mobile-menu.png` });
    check('mobile menu opens', (await page.locator('#mobile-menu').count()) === 1);
    await page.keyboard.press('Escape'); await page.waitForTimeout(900);
    check('Escape closes the mobile menu', (await page.locator('#mobile-menu').count()) === 0 && (await menuBtn.getAttribute('aria-expanded')) === 'false');
  }
  const total = await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
  for (const id of CHAPTERS) {
    const top = await chapterTop(page, id);
    const h = await page.evaluate((i) => document.getElementById(i).offsetHeight, id);
    const vh = await page.evaluate(() => window.innerHeight);
    for (const [k, f] of [['a', 0], ['b', 0.5], ['c', 0.98]]) { await scrollTo(page, Math.min(top + Math.max(0, h - vh) * f, total)); await page.waitForTimeout(450); await page.screenshot({ path: `${out}/mobile-${id}-${k}.png` }); }
  }
  const small = await page.evaluate(() => { let n = 0; for (const el of document.querySelectorAll('main p, main li, main a, main button')) { const fs = parseFloat(getComputedStyle(el).fontSize); const r = el.getBoundingClientRect(); if (r.width > 0 && fs < 12) n++; } return n; });
  check('no text under 12px on mobile', small === 0, `${small} elements`);
  check('no console errors (mobile)', errors.length === 0, errors.slice(0, 3).join(' | '));
  await context.close();
}

// ---------- Reduced motion pass ----------
{
  const { page, context, errors } = await newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 }, true);
  await page.waitForTimeout(1500);
  const tall = await page.evaluate(() => [...document.querySelectorAll('[data-chapter]')].filter((s) => s.offsetHeight > 2.6 * window.innerHeight).map((s) => s.id));
  check('reduced motion: no pinned (very tall) chapters', tall.length === 0, tall.join(','));
  await page.screenshot({ path: `${out}/reduced-full.png`, fullPage: true });
  const finTop = await chapterTop(page, 'finale');
  await scrollTo(page, finTop - 120); await page.waitForTimeout(900);
  check('reduced motion: finale spark stays a diamond', !(await page.evaluate(() => document.querySelector('#finale svg.wq')?._lit)));
  check('no console errors (reduced motion)', errors.length === 0, errors.slice(0, 3).join(' | '));
  await context.close();
}

await browser.close();
const failed = results.filter((r) => !r.ok);
writeFileSync(`${out}/report.json`, JSON.stringify(results, null, 2));
console.log(`\n${results.length - failed.length}/${results.length} checks passed. Screenshots in ${out}`);
process.exit(failed.length ? 1 : 0);
