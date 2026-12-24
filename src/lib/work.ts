import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { site } from '../data/site';
import type { Project } from '../data/projects';
import manifest from '../data/shots.json';

type Size = { w: number; h: number };
interface Shots { home?: Size; long?: Size; mobile?: Size; extra?: number[]; extraH?: number }

/** Adds a short hash of the file to its address, so browsers fetch a replaced image instead of showing their saved copy. */
const tags = new Map<string, string>();
export const fresh = (path: string) => {
  if (!tags.has(path)) {
    const file = join(process.cwd(), 'public', path);
    tags.set(path, existsSync(file) ? `${path}?v=${createHash('sha256').update(readFileSync(file)).digest('hex').slice(0, 8)}` : path);
  }
  return tags.get(path)!;
};

/** Screenshot sizes, written by scripts/shoot.mjs. */
export const shotsOf = (p: Project): Shots => (manifest as Record<string, Shots>)[p.slug] ?? {};
export const shot = (p: Project, name: string) => fresh(`/work/${p.slug}/${name}.webp`);
export const homeSet = (p: Project) => [800, 1600, ...(p.hero ? [2400] : [])].map((w) => `${shot(p, `home-${w}`)} ${w}w`).join(', ');
export const host = (url: string) => new URL(url).hostname.replace(/^www\./, '');
export const abs = (path: string) => site.url + path;
export const pathOf = (p: Project) => `/projects/${p.slug}/`;
