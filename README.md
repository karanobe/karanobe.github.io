# karanobe.com

Static site served by GitHub Pages from the root of `master`. The HTML in the root, `projects/`, `thank-you/` and `assets/` is generated, so edit `src/` and rebuild.

| Path | What it holds |
| --- | --- |
| `src/projects.mjs` | Every project: name, link, copy, tools |
| `src/site.mjs` | Name, email, social links, headshot, form and analytics keys |
| `src/templates.mjs`, `src/site.css`, `src/site.js` | Pages, styles, motion |

## Commands

```sh
npm install          # once
npm run build        # regenerate the site
npm run shoot        # retake screenshots of every live site
npm run shoot feteio # or just one
npm run og           # redraw the share images
npm run serve        # preview at http://localhost:4321
```

`shoot` and `og` need Playwright with Chromium installed.

## Add a headshot

1. Save a portrait photo, about 1200 x 1500, as `assets/headshot.jpg`.
2. In `src/site.mjs`, set `headshot: '/assets/headshot.jpg'`.
3. Run `npm run build` and commit.

## Add a project

Add an entry to `src/projects.mjs`, then run `npm run shoot <slug>`, `npm run og` and `npm run build`.
