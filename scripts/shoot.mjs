// Captures every project's live site into public/work/<slug>/.
//   npm run shoot               all projects
//   npm run shoot -- feteio     only the ones named
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { projects } from '../src/data/projects.ts';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const file = join(root, 'src/data/shots.json');
const shots = existsSync(file) ? JSON.parse(await readFile(file, 'utf8')) : {};
const only = process.argv.slice(2);
const proxy = process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY } : undefined;
const browser = await chromium.launch({ proxy });

async function open(p, opts, url = p.url) {
  const ctx = await browser.newContext({ ...opts, reducedMotion: 'no-preference' });
  const page = await ctx.newPage();
  const res = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
  if (!res.ok()) throw new Error(`HTTP ${res.status()}`);
  if (new URL(page.url()).hostname.endsWith('vercel.com')) throw new Error('behind Vercel login');
  await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
  if (p.hide) await page.addStyleTag({ content: `${p.hide}{display:none!important}` });
  await page.waitForTimeout(2500);
  return { ctx, page };
}
// Walk down the page so lazy images and scroll reveals settle.
async function walk(page) {
  await page.evaluate(async () => {
    document.documentElement.style.scrollBehavior = 'auto';
    for (let y = 0; y < Math.min(document.body.scrollHeight, 7000); y += 400) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 160)); }
    scrollTo(0, 0);
  });
  await page.waitForTimeout(1200);
}

async function capture(p) {
  const dir = join(root, 'public/work', p.slug);
  try {
    await mkdir(dir, { recursive: true });
    const d = await open(p, { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
    const top = await d.page.screenshot();
    for (const w of [800, 1600]) await sharp(top).resize(w).webp({ quality: 80 }).toFile(join(dir, `home-${w}.webp`));
    // Some layouts scroll inside a full-height box. Grow the window until the page is the scroller again.
    const inner = await d.page.evaluate(() => Math.max(0, ...[...document.querySelectorAll('body *')].filter((e) => e.clientWidth > innerWidth * 0.95 && /auto|scroll/.test(getComputedStyle(e).overflowY)).map((e) => e.scrollHeight)));
    if (inner > 1000) await d.page.setViewportSize({ width: 1440, height: Math.min(inner, 5200) });
    if (p.hero) await sharp(top).resize(2400).webp({ quality: 78 }).toFile(join(dir, 'home-2400.webp'));
    // Scroll-driven reveals never play in a full-page capture, so run them on the clock instead.
    await d.page.addStyleTag({ content: '*{animation-timeline:auto!important}' });
    await walk(d.page);
    const full = await d.page.evaluate(() => document.documentElement.scrollHeight);
    const h = Math.min(full, p.stop ?? 5200);
    const long = await d.page.screenshot({ fullPage: true, clip: { x: 0, y: 0, width: 1440, height: h } });
    await sharp(long, { limitInputPixels: false }).resize(1400).webp({ quality: 72 }).toFile(join(dir, 'long.webp'));
    await d.ctx.close();
    const m = await open(p, { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
    await sharp(await m.page.screenshot()).resize(585).webp({ quality: 80 }).toFile(join(dir, 'mobile.webp'));
    await m.ctx.close();
    const extra = {};
    for (const [i, screen] of (p.screens ?? []).entries()) {
      const s = await open(p, { viewport: { width: 1440, height: 1400 }, deviceScaleFactor: 2 }, screen.url);
      await s.page.addStyleTag({ content: 'h1{visibility:hidden}' });
      const box = await s.page.locator(screen.around).first().boundingBox();
      const clip = { x: 120, y: Math.max(0, Math.round(box.y + box.height / 2 - 375)), width: 1200, height: 750 };
      await sharp(await s.page.screenshot({ clip })).resize(1600).webp({ quality: 80 }).toFile(join(dir, `extra-${i + 1}.webp`));
      await s.ctx.close();
      Object.assign(extra, { extra: [...(extra.extra ?? []), i + 1], extraH: 1000 });
    }
    shots[p.slug] = { ...shots[p.slug], home: { w: 1600, h: 1000 }, long: { w: 1400, h: Math.round((h * 1400) / 1440) }, mobile: { w: 585, h: 1266 }, ...extra };
    console.log('ok  ', p.slug);
  } catch (e) {
    console.log('FAIL', p.slug, p.url, String(e.message).split('\n')[0]);
  }
}
const queue = projects.filter((x) => !only.length || only.includes(x.slug));
await Promise.all([1, 2, 3, 4].map(async () => { while (queue.length) await capture(queue.shift()); }));
await writeFile(file, JSON.stringify(shots, null, 1) + '\n');
await browser.close();
