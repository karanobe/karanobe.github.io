import { site } from './site.mjs';
import { projects, groups } from './projects.mjs';

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const abs = (p) => site.url + p;
const json = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
const host = (u) => new URL(u).hostname.replace(/^www\./, '');
const words = (s) => s.split(' ').map((w) => `<span>${esc(w)}</span>`).join(' ');

const arrow = '<svg class="arr" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9 9 3M4 3h5v5"/></svg>';
const chev = '<svg class="arr" viewBox="0 0 12 12" aria-hidden="true"><path d="m4.5 2.5 3.5 3.5-3.5 3.5"/></svg>';
const mark = '<svg class="mark" viewBox="0 0 34 22" aria-hidden="true"><circle cx="11" cy="11" r="10"/><circle cx="23" cy="11" r="10"/></svg>';

/* ---------- images ---------- */
// `shots` is the manifest written by scripts/shoot.mjs: { slug: { home, long, mobile, extra } }
let shots = {};
export const useShots = (m) => { shots = m; };
const file = (p, n) => `/assets/work/${p.slug}/${n}.webp`;

function homeImg(p, { sizes, eager = false, alt = true } = {}) {
  const s = shots[p.slug]?.home;
  if (!s) return '';
  return `<img src="${file(p, 'home-800')}" srcset="${file(p, 'home-800')} 800w, ${file(p, 'home-1600')} 1600w${p.hero ? `, ${file(p, 'home-2400')} 2400w` : ''}" sizes="${sizes}" width="${s.w}" height="${s.h}" alt="${alt ? esc(`${p.name} website home page`) : ''}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}
function longImg(p, alt = '') {
  const s = shots[p.slug]?.long;
  if (!s) return homeImg(p, { sizes: '(max-width:900px) 100vw, 1100px', alt: !!alt });
  return `<img class="long" src="${file(p, 'long')}" width="${s.w}" height="${s.h}" alt="${esc(alt)}" loading="lazy" decoding="async">`;
}
function phone(p, alt = '') {
  const s = shots[p.slug]?.mobile;
  if (!s) return '';
  return `<div class="phone"><img src="${file(p, 'mobile')}" width="${s.w}" height="${s.h}" alt="${esc(alt)}" loading="lazy" decoding="async"></div>`;
}
const browser = (p, inner, extra = '') =>
  `<div class="browser" ${extra}><div class="bar" aria-hidden="true"><i></i><i></i><i></i><b>${esc(host(p.url))}</b></div><div class="screen">${inner}</div></div>`;

/* ---------- shell ---------- */
function page({ path, title, desc, image = '/assets/og/home.png', body, ld = [], noindex = false, cls = '', preload = '' }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${abs(path)}">
<meta name="robots" content="index, follow, max-image-preview:large">`}
<meta name="author" content="${site.name}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${site.name}">
<meta property="og:locale" content="en_US">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${abs(path)}">
<meta property="og:image" content="${abs(image)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(title)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/assets/inter.woff2" as="font" type="font/woff2" crossorigin>
${preload}
<link rel="stylesheet" href="/assets/site.css?v=%CSS%">
<script>document.documentElement.classList.add('js')</script>
<script src="/assets/site.js?v=%JS%" type="module"></script>
<script async src="https://www.googletagmanager.com/gtag/js?id=${site.analytics}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${site.analytics}')</script>
${ld.map(json).join('\n')}
</head>
<body class="${cls}">
<a class="skip" href="#main">Skip to content</a>
<header class="nav"><nav aria-label="Main">
<a class="brand" href="/">${mark}<span>${site.name}</span></a>
<div class="links"><a href="/#work">Work</a><a href="/#services">Services</a><a href="/#about">About</a></div>
<a class="pill small" href="/#contact">Get in touch</a>
</nav></header>
<main id="main">
${body}
</main>
<footer class="foot"><div class="wrap">
<p>© ${new Date().getFullYear()} ${site.name}. Made in ${site.city}, California.</p>
<p class="social"><a href="${site.github}" rel="me">GitHub</a><a href="${site.linkedin}" rel="me">LinkedIn</a><a href="${site.instagram}" rel="me">Instagram</a><a href="mailto:${site.email}">Email</a></p>
</div></footer>
</body>
</html>
`;
}

/* ---------- structured data ---------- */
const person = {
  '@type': 'Person', '@id': `${site.url}/#person`, name: site.name, url: site.url + '/', jobTitle: site.role,
  description: site.description,
  address: { '@type': 'PostalAddress', addressLocality: site.city, addressRegion: site.region, addressCountry: 'US' },
  knowsAbout: ['Frontend development', 'Web design', 'Astro', 'React', 'Next.js', 'Shopify', 'TypeScript', 'Tailwind CSS', 'Technical SEO'],
  sameAs: [site.github, site.linkedin, site.instagram, site.webdesign],
  ...(site.headshot ? { image: abs(site.headshot) } : {}),
};
const website = { '@type': 'WebSite', '@id': `${site.url}/#website`, url: site.url + '/', name: site.name, inLanguage: 'en-US', publisher: { '@id': person['@id'] } };

/* ---------- home ---------- */
export function home() {
  const feats = projects.filter((p) => p.feature);
  const byName = (s) => projects.find((p) => p.slug === s);
  // Center tile first, then the ring around it.
  const wall = [projects.find((p) => p.hero).slug, 'feteio', 'cookies-by-jess', 'sprig-and-ivy', 'built-by-nate', 'radiant-me', 'the-audacity-times', 'jillaw', 'prathaa-design-studio', 'train-with-dan', 'sun-coast-sciences', 'astro-shopify', 'fresh-eats', 'karanobephotography', 'del-mar-laboratories'].map(byName);
  const spots = [[0, 0], [-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, -1], [-1, 1], [1, 1], [-2, 0], [2, 0], [-2, -1], [2, -1], [-2, 1], [2, 1]];
  const resp = byName('cookies-by-jess');
  const tech = ['astro', 'react', 'next', 'typeScript', 'javaScript', 'tailwindcss', 'shopify', 'liquid', 'nodejs', 'supabase', 'AWS', 'vercel', 'git'];
  const label = { astro: 'Astro', react: 'React', next: 'Next.js', typeScript: 'TypeScript', javaScript: 'JavaScript', tailwindcss: 'Tailwind CSS', shopify: 'Shopify', liquid: 'Liquid', nodejs: 'Node.js', supabase: 'Supabase', AWS: 'AWS', vercel: 'Vercel', git: 'Git' };
  const techRow = tech.map((t) => `<li><img src="/svg/${t}.svg" alt="" width="28" height="28" loading="lazy"${t === 'liquid' ? ' class="ink"' : ''}><span>${label[t]}</span></li>`).join('');

  const body = `
<section class="hero" data-scene="wall">
  <div class="stage">
    <div class="intro">
      <h1><span class="ln"><span>${site.name}</span></span></h1>
      <p class="lede">Frontend developer in Orange County, California. I design and build fast websites and online stores.</p>
      <p class="cta"><a class="pill" href="#work">See the work</a><a class="more" href="#contact">Start a project ${chev}</a></p>
    </div>
    <div class="wall" aria-hidden="true">${wall.map((p, i) => `<div class="tile${i ? '' : ' c'}" style="--x:${spots[i][0]};--y:${spots[i][1]}" data-x="${spots[i][0]}" data-y="${spots[i][1]}">${homeImg(p, { sizes: i ? '(max-width:700px) 60vw, 30vw' : '(max-width:700px) 92vw, 100vw', eager: i === 0, alt: false })}</div>`).join('')}</div>
    <p class="count"><strong>${projects.length} projects.</strong> And counting.</p>
  </div>
</section>

<section class="say wrap" data-scene="read">
  <p>${words('I like websites that load before you notice, move the way you expect, and make the next step obvious. I’ve built them for bakers, trainers, lawyers, wedding planners and a few ideas of my own.')}</p>
</section>

<section class="feats" id="work" aria-labelledby="work-h">
  <h2 id="work-h" class="big wrap rv">Selected work.</h2>
  ${feats.map((p, i) => `<article class="feat" data-scene="feat" style="--bg:${p.feature.bg};--fg:${p.feature.fg};z-index:${i + 1}">
    <div class="pin"><div class="sheet">
      <div class="copy"><p class="kind">${esc(p.name)}</p><h3>${esc(p.feature.line)}</h3>
      <p class="cta"><a class="pill inv" href="${p.url}" target="_blank" rel="noopener">Visit site ${arrow}</a><a class="more" href="/projects/${p.slug}/" aria-label="About the ${esc(p.name)} project">About the project ${chev}</a></p></div>
      <div class="set">${browser(p, longImg(p, `${p.name} website, ${p.kind.toLowerCase()}`))}${phone(p)}</div>
    </div></div>
  </article>`).join('\n')}
</section>

<section class="all wrap" aria-labelledby="all-h">
  <div class="head rv"><h2 id="all-h" class="big">Everything else.</h2>
  <div class="seg" role="group" aria-label="Filter projects"><button type="button" data-f="all" aria-pressed="true">All</button>${Object.entries(groups).map(([k, v]) => `<button type="button" data-f="${k}" aria-pressed="false">${v}</button>`).join('')}</div></div>
  <ul class="grid">${projects.filter((p) => !p.feature).map((p) => card(p)).join('')}</ul>
</section>

<section class="serv" id="services" aria-labelledby="serv-h"><div class="wrap">
  <h2 id="serv-h" class="big rv">From first sketch<br>to first customer.</h2>
  <div class="bento">
    <div class="cell wide rv" data-demo="resize"><div class="tx"><h3>Fits every screen</h3><p>One layout that adapts from a phone to a desktop, designed for both from the start.</p></div>
      <div class="fit" aria-hidden="true"><div class="fitbox">${shots[resp.slug]?.mobile ? `<img class="d" src="${file(resp, 'home-800')}" alt="" loading="lazy" width="800" height="500"><img class="m" src="${file(resp, 'mobile')}" alt="" loading="lazy" width="585" height="1266">` : homeImg(resp, { sizes: '600px', alt: false })}</div></div></div>
    <div class="cell dark rv"><div class="tx"><h3>Motion with a reason</h3><p>Movement that shows where things come from and what to do next. It switches off for people who prefer less.</p></div>
      <svg class="ease" viewBox="0 0 300 160" aria-hidden="true"><path class="ax" d="M20 140H280M20 140V20"/><path class="cv" pathLength="1" d="M20 140C60 20 110 20 280 20"/><circle r="7"/></svg></div>
    <div class="cell rv"><div class="tx"><h3>Stores that sell</h3><p>Shopify themes, headless storefronts and custom carts, down to the checkout button.</p></div>
      <div class="buy"><button type="button" data-buy><span class="a">Add to bag</span><span class="b" aria-hidden="true">Added <svg viewBox="0 0 16 16"><path pathLength="1" d="m3 8.5 3.2 3.2L13 5"/></svg></span></button></div></div>
    <div class="cell wide rv" data-demo="search"><div class="tx"><h3>Found on Google</h3><p>Clean markup, structured data and quick pages, so search engines understand the site and people reach it.</p></div>
      <div class="serp" aria-hidden="true"><div class="q"><svg viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3.5 3.5"/></svg><span data-type="custom cookies orange ca"></span></div>
      <div class="res"><small>cookies-by-jess</small><b>Custom Buttercream Cookies in Orange, CA</b><p>Soft butter cookies with buttercream frosting, decorated to your theme and made fresh to order.</p></div></div></div>
    <div class="cell full rv"><div class="tx"><h3>Domain, email, launch</h3><p>I set up the domain and business email, put the site live and stay around afterward to keep it running.</p></div>
      <div class="belt" aria-label="Tools I use"><ul>${techRow}</ul><ul aria-hidden="true">${techRow}</ul></div></div>
  </div>
</div></section>

<section class="about wrap" id="about" aria-labelledby="about-h">
  <div class="face rv">${site.headshot ? `<img src="${site.headshot}" alt="${site.name}" width="1200" height="1500" loading="lazy">` : '<canvas data-mark aria-hidden="true"></canvas>'}</div>
  <div class="bio rv"><h2 id="about-h" class="big">Hi, I’m Karan.</h2>
    <p>I’m a frontend developer who loves making websites that are clean, engaging and easy to use. I’ve worked on everything from sales funnels to online stores, always with an eye on the design and on how it feels to use.</p>
    <p>Away from my desk you’ll find me on a basketball, pickleball or tennis court. If it has a net, I’m in.</p>
    <p class="cta"><a class="more" href="${site.github}">GitHub ${arrow}</a><a class="more" href="${site.linkedin}">LinkedIn ${arrow}</a></p></div>
</section>

<section class="contact" id="contact" aria-labelledby="contact-h"><div class="wrap">
  <div class="rv"><h2 id="contact-h" class="big">Have something<br>in mind?</h2>
  <p class="lede">Tell me what you’re making and when you need it. Or email <a href="mailto:${site.email}">${site.email}</a>.</p></div>
  <form class="rv" action="${site.form.action}" method="POST" data-botpoison-public-key="${site.form.botpoison}">
    <input type="hidden" name="_redirect" value="${site.url}/thank-you/">
    <div class="two"><label for="name">Name<input id="name" name="name" autocomplete="name" required></label>
    <label for="email">Email<input id="email" name="email" type="email" autocomplete="email" required></label></div>
    <label for="message">Message<textarea id="message" name="message" rows="5" required></textarea></label>
    <button class="pill inv" type="submit">Send message</button>
    <p class="err" role="alert" hidden>That didn’t go through. Try again, or email me at <a href="mailto:${site.email}">${site.email}</a>.</p>
  </form>
</div></section>`;

  const ld = [{
    '@context': 'https://schema.org', '@graph': [person, website,
      { '@type': 'ProfilePage', '@id': `${site.url}/#page`, url: site.url + '/', name: site.title, description: site.description, isPartOf: { '@id': website['@id'] }, mainEntity: { '@id': person['@id'] } },
      { '@type': 'ItemList', name: 'Projects by Karan Oberoi', numberOfItems: projects.length, itemListElement: projects.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(`/projects/${p.slug}/`), name: p.name })) }],
  }];
  const c = wall[0];
  const preload = shots[c.slug]?.home ? `<link rel="preload" as="image" href="${file(c, 'home-1600')}" imagesrcset="${file(c, 'home-800')} 800w, ${file(c, 'home-1600')} 1600w, ${file(c, 'home-2400')} 2400w" imagesizes="(max-width:700px) 92vw, 100vw">` : '';
  return page({ path: '/', title: site.title, desc: site.description, body, ld, cls: 'home', preload });
}

const card = (p) => `<li data-g="${p.group}" style="view-transition-name:c-${p.slug}"><a href="/projects/${p.slug}/"><div class="pic">${homeImg(p, { sizes: '(max-width:700px) 92vw, (max-width:1100px) 46vw, 380px', alt: false })}</div><h3>${esc(p.name)}</h3><p>${esc(p.kind)}</p></a></li>`;

/* ---------- project ---------- */
export function project(p) {
  const i = projects.indexOf(p);
  const next = projects[(i + 1) % projects.length];
  const extra = shots[p.slug]?.extra || [];
  const path = `/projects/${p.slug}/`;
  const body = `
<article class="proj">
  <header class="wrap top"><p class="crumb"><a href="/#work">Work</a></p>
    <h1><span class="ln"><span>${esc(p.name)}</span></span></h1><p class="lede">${esc(p.kind)}</p>
    <p class="cta"><a class="pill" href="${p.url}" target="_blank" rel="noopener">Visit ${esc(host(p.url))} ${arrow}</a>${p.code ? `<a class="more" href="${p.code}">View the code ${arrow}</a>` : ''}</p></header>
  <div class="lead wrap" data-scene="lead">${browser(p, homeImg(p, { sizes: '(max-width:1240px) 92vw, 1180px', eager: true }))}</div>
  <div class="wrap story">
    <div class="rv">${p.body.map((t) => `<p>${esc(t)}</p>`).join('')}</div>
    <aside class="rv"><h2>What I built</h2><ul>${p.points.map((t) => `<li>${esc(t)}</li>`).join('')}</ul><h2>Made with</h2><p>${p.stack.join(', ')}</p></aside>
  </div>
  ${shots[p.slug]?.long ? `<div class="tour wrap" data-scene="tour"><div class="tourpin">${browser(p, longImg(p, `Scrolling through the ${p.name} website`))}${phone(p, `${p.name} website on a phone`)}</div></div>` : ''}
  ${extra.length ? `<div class="wrap extra">${extra.map((n, k) => `<div class="rv"><img src="${file(p, `extra-${n}`)}" width="1600" height="${shots[p.slug].extraH}" alt="${esc(`${p.name} website, screen ${k + 1}`)}" loading="lazy" decoding="async"></div>`).join('')}</div>` : ''}
</article>
<a class="next" href="/projects/${next.slug}/"><div class="wrap"><p>Next project</p><h2 class="big">${esc(next.name)} ${chev}</h2></div><div class="peek" aria-hidden="true">${homeImg(next, { sizes: '(max-width:900px) 90vw, 900px', alt: false })}</div></a>`;
  const ld = [{
    '@context': 'https://schema.org', '@graph': [
      { '@type': 'CreativeWork', '@id': `${abs(path)}#work`, name: p.name, headline: `${p.name}: ${p.kind}`, description: p.desc, url: abs(path), image: abs(`/assets/og/${p.slug}.png`), sameAs: p.url, genre: p.kind, keywords: p.stack.join(', '), creator: { '@type': 'Person', '@id': person['@id'], name: site.name, url: site.url + '/' } },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: site.url + '/' }, { '@type': 'ListItem', position: 2, name: p.name, item: abs(path) }] }],
  }];
  return page({ path, title: `${p.name}: ${p.kind} | ${site.name}`, desc: p.desc, image: `/assets/og/${p.slug}.png`, body, ld, cls: 'sub' });
}

/* ---------- small pages ---------- */
const note = (h, t, a) => `<section class="note wrap"><canvas data-mark aria-hidden="true"></canvas><h1>${h}</h1><p class="lede">${t}</p><p class="cta">${a}</p></section>`;
export const thanks = () => page({ path: '/thank-you/', title: `Thank you | ${site.name}`, desc: 'Your message was sent.', noindex: true, cls: 'sub', body: note('Message sent.', 'Thanks for writing. I’ll reply as soon as I can.', '<a class="pill" href="/#work">Back to the work</a>') });
export const notFound = () => page({ path: '/404.html', title: `Page not found | ${site.name}`, desc: 'This page doesn’t exist.', noindex: true, cls: 'sub', body: note('This page doesn’t exist.', 'It may have moved when the site was rebuilt.', '<a class="pill" href="/">Go to the home page</a>') });
