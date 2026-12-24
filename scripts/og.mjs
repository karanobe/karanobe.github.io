// Renders the 1200x630 share images from the saved screenshots into public/og/.
import { mkdir, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { site } from '../src/data/site.ts';
import { projects } from '../src/data/projects.ts';

const { chromium } = createRequire(import.meta.url)('playwright');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
await mkdir(join(root, 'public/og'), { recursive: true });
const b64 = async (f, t) => `data:${t};base64,${(await readFile(join(root, f))).toString('base64')}`;
const font = await b64('src/fonts/inter.woff2', 'font/woff2');
const shot = async (p) => (existsSync(join(root, `public/work/${p.slug}/home-1600.webp`)) ? b64(`public/work/${p.slug}/home-1600.webp`, 'image/webp') : '');
const base = `<style>@font-face{font-family:I;src:url(${font});font-weight:100 900}*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;overflow:hidden;font-family:I;letter-spacing:-.035em;color:#1d1d1f;background:#fff;position:relative}h1{font-weight:600;line-height:1}img{display:block}</style>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
const save = async (name, html) => {
  await page.setContent(base + html);
  await page.evaluate(() => document.fonts.ready);
  await sharp(await page.screenshot()).png({ palette: true, quality: 90 }).toFile(join(root, `public/og/${name}.png`));
};
for (const p of projects) {
  await save(p.slug, `<body style="background:${p.feature?.bg || '#f5f5f7'};color:${p.feature?.fg || '#1d1d1f'}"><div style="padding:52px 64px 0;display:flex;justify-content:space-between;align-items:end"><h1 style="font-size:${p.name.length > 18 ? 56 : 72}px">${esc(p.name)}</h1><p style="font-size:24px;letter-spacing:-.01em;opacity:.7">${site.name}</p></div><img src="${await shot(p)}" style="width:1072px;margin:40px 64px 0;border-radius:18px;box-shadow:0 20px 70px rgb(0 0 0/.3)">`);
}
const pick = ['prathaa-design-studio', 'sugarloom-cookies', 'sprig-and-ivy', 'built-by-nate', 'told-beautifully', 'jillaw'].map((s) => projects.find((p) => p.slug === s));
const tiles = await Promise.all(pick.map(shot));
await save('home', `<h1 style="font-size:132px;letter-spacing:-.055em;text-align:center;padding-top:70px">${site.name}</h1><p style="font-size:32px;letter-spacing:-.02em;color:#6e6e73;text-align:center;margin-top:18px">${site.role} in Orange County, California</p><div style="display:grid;grid-template-columns:repeat(3,440px);gap:18px;justify-content:center;margin-top:54px">${tiles.map((s) => `<img src="${s}" style="width:440px;height:275px;object-fit:cover;object-position:top;border-radius:14px;box-shadow:0 0 0 1px rgb(0 0 0/.08)">`).join('')}</div>`);
await browser.close();
console.log(`Rendered ${projects.length + 1} share images.`);
