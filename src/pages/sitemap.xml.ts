import { projects } from '../data/projects';
import { abs, fresh, pathOf } from '../lib/work';

const day = new Date().toISOString().slice(0, 10);
const entry = (path: string, image: string) => `<url><loc>${abs(path)}</loc><lastmod>${day}</lastmod><image:image><image:loc>${abs(fresh(image))}</image:loc></image:image></url>`;

export const GET = () => new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${[entry('/', '/og/home.png'), entry('/resume/', '/og/home.png'), ...projects.map((p) => entry(pathOf(p), `/og/${p.slug}.png`))].join('\n')}
</urlset>
`, { headers: { 'Content-Type': 'application/xml' } });
