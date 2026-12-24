// Builds the site into the repository root, which GitHub Pages serves as is.
import { createHash } from 'node:crypto';
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site } from '../src/site.mjs';
import { projects } from '../src/projects.mjs';
import { home, project, thanks, notFound, useShots } from '../src/templates.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const put = async (p, s) => { const f = join(root, p); await mkdir(dirname(f), { recursive: true }); await writeFile(f, s); };
const hash = (s) => createHash('sha256').update(s).digest('hex').slice(0, 8);

const manifest = join(root, 'assets/work/shots.json');
useShots(existsSync(manifest) ? JSON.parse(await readFile(manifest, 'utf8')) : {});

const css = await readFile(join(root, 'src/site.css'), 'utf8');
const js = await readFile(join(root, 'src/site.js'), 'utf8');
await put('assets/site.css', css);
await put('assets/site.js', js);
await cp(join(root, 'src/inter.woff2'), join(root, 'assets/inter.woff2'));
const html = (s) => s.replace('%CSS%', hash(css)).replace('%JS%', hash(js));

await rm(join(root, 'projects'), { recursive: true, force: true });
await put('index.html', html(home()));
await put('404.html', html(notFound()));
await put('thank-you/index.html', html(thanks()));
for (const p of projects) await put(`projects/${p.slug}/index.html`, html(project(p)));

const day = new Date().toISOString().slice(0, 10);
const url = (path, img) => `<url><loc>${site.url}${path}</loc><lastmod>${day}</lastmod><image:image><image:loc>${site.url}${img}</image:loc></image:image></url>`;
await put('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${[url('/', '/assets/og/home.png'), ...projects.map((p) => url(`/projects/${p.slug}/`, `/assets/og/${p.slug}.png`))].join('\n')}
</urlset>
`);
// the previous site registered this address, so it keeps working
await put('sitemap-index.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><sitemap><loc>${site.url}/sitemap.xml</loc></sitemap></sitemapindex>\n`);
await put('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
await put('site.webmanifest', JSON.stringify({
  name: `${site.name}, ${site.role}`, short_name: site.name, start_url: '/', display: 'browser', theme_color: '#ffffff', background_color: '#ffffff',
  icons: [192, 512].map((n) => ({ src: `/android-chrome-${n}x${n}.png`, sizes: `${n}x${n}`, type: 'image/png' })),
}, null, 2) + '\n');
await put('.nojekyll', '');
console.log(`Built ${projects.length + 3} pages.`);
