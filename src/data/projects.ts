export interface Project {
  slug: string;
  name: string;
  /** Where "Visit site" goes. If a client's domain lapses, use the project's vercel.app address. */
  url: string;
  /** Drives the filter on the home page. */
  group: keyof typeof groups;
  kind: string;
  stack: string[];
  /** Public repository, if there is one. */
  code?: string;
  /** Puts the project in the full-screen showcase. */
  feature?: { bg: string; fg: string; line: string };
  /** Not launched yet: shows a "Launching soon" label. Remove the line on launch day. */
  soon?: boolean;
  /** The site that fills the screen in the opening animation. */
  hero?: boolean;
  /** CSS selector left out of the screenshots. */
  hide?: string;
  /** Where the tall screenshot ends, in pixels, if the page has an awkward stretch further down. */
  stop?: number;
  /** More screens, shown side by side under the tour: a page, and the element to center on. */
  screens?: { url: string; around: string; alt: string }[];
  /** Search description, under 160 characters. */
  desc: string;
  /** Paragraphs on the project page. */
  body: string[];
  points: string[];
}

export const groups = {
  business: 'Local business',
  store: 'Online stores',
  product: 'Products and apps',
};

// Every project on the site, in display order.
export const projects: Project[] = [
  {
    soon: true,
    slug: 'feteio', name: 'Fêteio', url: 'https://feteio.com', group: 'product', hide: '.photo .brief',
    screens: [
      { url: 'https://feteio.com/features/contracts', around: '.shot', alt: 'Fêteio contract screen on a laptop, with the couple signing on a phone' },
      { url: 'https://feteio.com/features/invoices', around: '.shot', alt: 'Fêteio invoice screen with line items and payment status' },
    ],
    kind: 'Wedding planning software', stack: ['Astro', 'Tailwind CSS'],
    feature: { bg: '#efe8dc', fg: '#1f1a14', line: 'The whole wedding day on one link.' },
    desc: 'Fêteio is planning software for wedding and event planners. Marketing site built with Astro and Tailwind CSS by Karan Oberoi.',
    body: [
      'Fêteio is software for wedding and event planners. The timeline, vendors, shot list and checklist are all on one link that everyone can open.',
      'I built the marketing site. Contracts and invoices each have their own page.',
    ],
    points: ['App screens built in HTML and CSS', 'Sections for planners and couples', 'Pricing with a free trial'],
  },
  {
    soon: true,
    slug: 'told-beautifully', name: 'Told Beautifully', url: 'https://toldbeautifully-hdnb.vercel.app', group: 'store', hero: true,
    kind: 'Personalized art prints', stack: ['Next.js', 'React'],
    feature: { bg: '#dfe3dc', fg: '#1c211b', line: 'Custom art prints from a photo and a date.' },
    desc: 'Told Beautifully sells custom art prints for births, weddings, trips and pets. Built with Next.js by Karan Oberoi.',
    body: [
      'Told Beautifully sells custom art prints for births, weddings, trips, pets and love notes.',
      'Type in a name and a date and the print updates as you go. It fills in the weekday, moon phase, birthstone and flower for you.',
    ],
    points: ['Live print editor', 'Proof on screen before checkout', 'Six print designs'],
  },
  {
    slug: 'sugarloom-cookies', name: 'Sugarloom Cookies', url: 'https://sugarloom-cookies.vercel.app', group: 'business',
    kind: 'Bakery demo site', stack: ['HTML', 'CSS', 'JavaScript'],
    feature: { bg: '#c3edce', fg: '#12301d', line: 'Custom cookies from a made-up bakery.' },
    desc: 'A demo website for a made-up cookie bakery, with a menu and order form. Designed and built by Karan Oberoi.',
    body: [
      'Sugarloom isn’t a real bakery. I made it up to show what a small food business could have for a website.',
      'Pick an occasion and the cookies change color. You can call, text or send an order from anywhere on the page.',
    ],
    points: ['Occasion picker', 'Order request form', 'Menu and hours'],
  },
  {
    slug: 'built-by-nate', name: 'BuiltByNate', url: 'https://www.coachnatetntfitness.com', group: 'business',
    kind: 'Personal training', stack: ['Astro'],
    feature: { bg: '#0d0d0d', fg: '#f5f5f7', line: 'Your first session is free.' },
    desc: 'Website for Nate Castillo, a personal trainer in Orange, CA who works with adults over 35. Built with Astro by Karan Oberoi.',
    body: [
      'Nate trains men and women over 35 in Orange, California. The first session is free, so the site leads with that.',
      'It covers what happens in the session and what training costs after. Nate can also see which ads his clients come from.',
    ],
    points: ['PageSpeed score went from 41 to 100', 'Tracking on calls, texts and forms', 'Local SEO'],
  },
  {
    slug: 'sprig-and-ivy', name: 'Sprig & Ivy', url: 'https://sprigandivy.com', group: 'business',
    kind: 'Wedding and event planning', stack: ['Astro'], code: 'https://github.com/karanobe/sprigandivy-astro',
    feature: { bg: '#26332a', fg: '#f2f0e8', line: 'Weddings and events in Orange County.' },
    desc: 'Website for Sprig & Ivy, a wedding and event planner in Orange County, CA. Built with Astro by Karan Oberoi.',
    body: [
      'Sprig & Ivy plans weddings, birthdays and baby showers in Orange County.',
      'Couples can compare three wedding packages, read reviews and ask about a date.',
    ],
    points: ['A page for each package', 'Wedding gallery and FAQs', 'Moved from plain HTML to Astro'],
  },
  {
    soon: true,
    slug: 'the-audacity-times', name: 'The Audacity Times', url: 'https://theaudacitytimes.vercel.app', group: 'store',
    kind: 'Newspaper print store', stack: ['Astro', 'JavaScript'],
    desc: 'The Audacity Times is an online store for personalized newspaper prints. Designed and built with Astro by Karan Oberoi.',
    body: [
      'The Audacity Times sells personalized newspaper prints, so I made the whole store look like a newspaper. It even has classifieds and a note from the editor.',
      'Pick a headline, add a photo and a date, and you’ll see the front page before you buy.',
    ],
    points: ['Live preview', 'Custom cart and checkout', 'Printed and shipped to order'],
  },
  {
    slug: 'train-with-dan', name: 'Train With Dan', url: 'https://trainwithdanww.com', group: 'business',
    kind: 'Strength coaching', stack: ['Astro'],
    desc: 'Website for Dan Figueroa, a personal trainer in Orange, CA who coaches men over 35. Built with Astro by Karan Oberoi.',
    body: [
      'Dan coaches men over 35 in Orange, California. A lot of them are dads who work long hours.',
      'He’s direct, so the site is too. It explains how coaching works and offers a free strategy call.',
    ],
    points: ['Large type and gym photos', 'Training, nutrition and programming', 'One call to action'],
  },
  {
    slug: 'prathaa-design-studio', name: 'Prathaa Design Studio', url: 'https://prathaadesignstudio.com', group: 'business', stop: 4200,
    kind: 'Indian wedding wear', stack: ['Astro'],
    desc: 'Website for Prathaa Design Studio, an Indian bridal and wedding wear studio in Corona, CA. Built with Astro by Karan Oberoi.',
    body: [
      'Prathaa sells lehengas, sarees and sherwanis from a studio in Corona, California. They also hold pop-ups in Phoenix, Las Vegas and the Bay Area.',
      'Pick a color on the home page and the photo and background change with it.',
    ],
    points: ['Fabric guide', 'What to wear to each wedding event', 'A page for each city'],
  },
  {
    slug: 'jillaw', name: 'Jawandha Injury Law', url: 'https://jillaw.com', group: 'business',
    kind: 'Personal injury law firm', stack: ['HTML', 'CSS', 'JavaScript'],
    desc: 'Website for Jawandha Injury Law, a personal injury firm in San Ramon, CA. Designed and built by Karan Oberoi.',
    body: [
      'Jawandha Injury Law is a personal injury firm in San Ramon, California.',
      'People looking for an injury lawyer are already stressed, so I kept the site simple. The phone number and free consultation are easy to find.',
    ],
    points: ['A section for each practice area', 'Attorney profile', 'Blog'],
  },
  {
    slug: 'astro-shopify', name: 'AstroShopify', url: 'https://store.karanobe.com', group: 'store',
    kind: 'Headless Shopify storefront', stack: ['Astro', 'Svelte', 'Tailwind CSS', 'Shopify'], code: 'https://github.com/karanobe/astro-shopify',
    desc: 'An open-source headless Shopify storefront built with Astro, Svelte and Tailwind CSS by Karan Oberoi.',
    body: [
      'This is an open-source headless Shopify storefront. Astro builds the pages and Svelte runs the cart and product options.',
      'Product pages load very little JavaScript.',
    ],
    points: ['Shopify Storefront API', 'Cart drawer', 'Code on GitHub'],
  },
  {
    slug: 'tania-oberoi', name: 'Tania Oberoi', url: 'https://taniaoberoi.vercel.app', group: 'business',
    kind: 'Indian bridal wear', stack: ['Astro'],
    desc: 'Website for Tania Oberoi, a custom Indian bridal and party wear studio in California. Built with Astro by Karan Oberoi.',
    body: [
      'Brides often start with a color. Pick a fabric swatch and the whole opening screen changes to match.',
      'The studio isn’t taking orders anymore, but the site is still up as a portfolio piece.',
    ],
    points: ['Gallery sorted by color', 'Services and lead times', 'Consultation form'],
  },
  {
    slug: 'fresh-eats', name: 'Fresh Eats', url: 'https://fresheats.karanobe.com', group: 'product',
    kind: 'Meal delivery', stack: ['Astro', 'Tailwind CSS'],
    desc: 'Fresh Eats is a weekly meal delivery website with set and build-your-own menus. Built with Astro and Tailwind CSS by Karan Oberoi.',
    body: [
      'Fresh Eats is a site for a weekly meal delivery service. You can pick a set menu or build your own.',
      'I went with a dark background so the food stands out.',
    ],
    points: ['Set chef menus', 'Build-your-own menu', 'How it works in three steps'],
  },
  {
    slug: '40-min-method', name: '40-Min Method', url: 'https://dailyshred.vercel.app', group: 'product',
    kind: 'Training programs', stack: ['Astro'],
    desc: '40-Min Method sells strength programs based on your equipment and schedule. Built with Astro by Karan Oberoi.',
    body: [
      '40-Min Method sells training programs with 40-minute workouts. You choose one based on your equipment and schedule.',
      'If you’re not sure which to get, there’s a short quiz.',
    ],
    points: ['Plan quiz', 'Nine plans, three equipment levels', 'Sign-in for programs you’ve bought'],
  },
  {
    slug: 'apex-prints', name: 'Apex Prints', url: 'https://apexprints.vercel.app', group: 'store',
    kind: 'Art print store', stack: ['Next.js', 'React'],
    desc: 'Apex Prints sells made-to-order sports, film and music art prints. Built with Next.js by Karan Oberoi.',
    body: [
      'Apex Prints sells made-to-order wall art. The prints cover sports, film, music and sneakers.',
      'I kept the layout simple and made the artwork big.',
    ],
    points: ['Category filters', 'Slide-out cart', 'Images sized for each screen'],
  },
  {
    slug: 'karan-oberoi-web-design', name: 'Karan Oberoi Web Design', url: 'https://webdesign.karanobe.com', group: 'business',
    kind: 'Web design for wedding businesses', stack: ['Astro'], code: 'https://github.com/karanobe/karanobewebdesign',
    desc: 'Karan Oberoi’s web design business for wedding planners, photographers, venues and bridal studios in Orange County, CA.',
    body: [
      'This is my web design business. I build one-day websites for wedding planners, photographers, venues and bridal studios.',
      'The home page opens with an envelope full of recent projects.',
    ],
    points: ['A page for each type of business', 'Pricing and process', 'Project pages'],
  },
  {
    slug: 'karanobephotography', name: 'KaranObe Photography', url: 'https://photography.karanobe.com', group: 'business',
    kind: 'Wedding photography concept', stack: ['HTML', 'CSS', 'JavaScript'], code: 'https://github.com/karanobe/karanobephotography',
    desc: 'A concept website for a wedding photographer, with a golden hour calculator. Designed and built by Karan Oberoi.',
    body: [
      'This one’s a concept. The photographer is made up and the photos are from Pexels.',
      'Drag the sun across the home page and the light goes from dawn to night. There’s also a golden hour calculator for any date and place.',
    ],
    points: ['Draggable sun', 'Golden hour calculator', 'No frameworks or trackers'],
  },
  {
    slug: 'kosskollective', name: 'KossKollective', url: 'https://playlab.karanobe.com', group: 'product',
    kind: 'Games for kids', stack: ['Astro', 'JavaScript'], code: 'https://github.com/karanobe/playlab',
    desc: 'KossKollective is a set of 16 free browser games for kids. Built with Astro by Karan Oberoi.',
    body: [
      'KossKollective is a set of 16 free browser games for kids. There are no ads, accounts or tracking.',
    ],
    points: ['Plays in the browser', 'No personal data collected', 'Open source'],
  },
];
