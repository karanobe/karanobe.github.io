# karanobe.com

Karan Oberoi's portfolio, built with [Astro](https://astro.build) and deployed on Vercel. Every push builds a preview; `master` is production.

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # writes dist/
npm run check     # type check
```

| Path | What it holds |
| --- | --- |
| `src/data/projects.ts` | Every project: name, link, copy, tools |
| `src/data/site.ts` | Name, email, social links, headshot, form and analytics keys |
| `src/pages`, `src/layouts`, `src/components` | Pages and their sections |
| `src/styles/site.css`, `src/scripts/site.js` | Styles and motion |
| `public/work`, `public/og` | Project screenshots and share images |

## Add a headshot

Save a portrait photo, about 1200 x 1500, as `public/headshot.jpg` and set `headshot: '/headshot.jpg'` in `src/data/site.ts`.

## Update the resume

Edit `src/data/resume.ts`, run `npm run build && npm run resume`, and commit the new PDF. The page and the PDF share that file.

## Add a project

1. Add an entry to `src/data/projects.ts`.
2. Run `npm run shoot -- <slug>` to take screenshots, then `npm run og` for the share images. Run `npm run shoot` alone to retake every site.
3. Commit the entry and the new images.

The screenshot, share image and resume scripts need Playwright: `npm i --no-save playwright && npx playwright install chromium`.

If a client's domain lapses, change the project's `url` to its `vercel.app` address.
