// Prints the built resume page to public/Karan-Oberoi-Resume.pdf. Run `npm run build` first.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { resume } from '../src/data/resume.ts';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2' };
const server = createServer(async (req, res) => {
  const path = normalize(new URL(req.url, 'http://x').pathname).replace(/\/$/, '/index.html');
  try {
    const body = await readFile(join(root, 'dist', path));
    res.writeHead(200, { 'Content-Type': types[extname(path)] ?? 'application/octet-stream' }).end(body);
  } catch { res.writeHead(404).end(); }
});
await new Promise((done) => server.listen(0, '127.0.0.1', done));
const origin = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.route('**/*', (route) => (route.request().url().startsWith(origin) ? route.continue() : route.abort()));
  const res = await page.goto(`${origin}/resume/`);
  if (!res.ok()) throw new Error('No built resume page. Run `npm run build` first.');
  // Fixed weights embed as ordinary fonts. The site's variable font would not, and some resume scanners stumble on that.
  const faces = await Promise.all([400, 600].map(async (weight) => `@font-face{font-family:InterPrint;font-weight:${weight};src:url(data:font/woff2;base64,${(await readFile(join(root, `scripts/fonts/inter-${weight}.woff2`))).toString('base64')})}`));
  await page.addStyleTag({ content: `${faces.join('')}*{font-family:InterPrint!important;font-optical-sizing:none}` });
  await page.evaluate(() => { document.title = 'Karan Oberoi Resume'; return Promise.all([400, 600].map((w) => document.fonts.load(`${w} 12px InterPrint`))).then(() => document.fonts.ready).then(() => {}); });
  await page.pdf({ path: join(root, 'public', resume.pdf), preferCSSPageSize: true, tagged: true });
  console.log(`Wrote public${resume.pdf}`);
} finally { await browser.close(); server.close(); }
