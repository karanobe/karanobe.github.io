import { site } from '../data/site';
import type { Project } from '../data/projects';
import manifest from '../data/shots.json';

type Size = { w: number; h: number };
interface Shots { home?: Size; long?: Size; mobile?: Size; extra?: number[]; extraH?: number }

/** Screenshot sizes, written by scripts/shoot.mjs. */
export const shotsOf = (p: Project): Shots => (manifest as Record<string, Shots>)[p.slug] ?? {};
export const shot = (p: Project, name: string) => `/work/${p.slug}/${name}.webp`;
export const homeSet = (p: Project) => [800, 1600, ...(p.hero ? [2400] : [])].map((w) => `${shot(p, `home-${w}`)} ${w}w`).join(', ');
export const host = (url: string) => new URL(url).hostname.replace(/^www\./, '');
export const abs = (path: string) => site.url + path;
export const pathOf = (p: Project) => `/projects/${p.slug}/`;
