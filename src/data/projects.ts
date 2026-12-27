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
    feature: { bg: '#efe8dc', fg: '#1f1a14', line: 'A whole wedding day on one link.' },
    desc: 'Marketing site for Fêteio, planning software that puts a wedding’s timeline, vendors and contracts on one shared link. Built by Karan Oberoi.',
    body: [
      'Fêteio gives wedding and event planners one place to run the day: the timeline, vendors, shot list and checklist, on a single link the couple, vendors and team can all open.',
      'The marketing site explains the product by showing it. Live-looking run sheets, vendor check-ins and phone screens carry the page, so a planner understands what they would get before reading a feature list.',
      'The business side gets the same treatment. Contracts that both partners sign on their phones and invoices that track to paid each have their own page.',
    ],
    points: ['Product interface built in the page, not pasted in as images', 'Separate paths for planners and for couples', 'Clear pricing with a free trial'],
  },
  {
    soon: true,
    slug: 'told-beautifully', name: 'Told Beautifully', url: 'https://toldbeautifully-hdnb.vercel.app', group: 'store', hero: true,
    kind: 'Personalized art prints', stack: ['Next.js', 'React'],
    feature: { bg: '#dfe3dc', fg: '#1c211b', line: 'Art prints for the days that matter.' },
    desc: 'Told Beautifully is a store for custom art prints of births, weddings, trips and pets, with an instant on-screen proof. Built with Next.js by Karan Oberoi.',
    body: [
      'Told Beautifully turns a photo and a date into a designed art print. Births, weddings, trips, pets and love notes each have their own layout.',
      'Type a name and a day and the print responds: the weekday, the moon phase, the birthstone and the flower are worked out for you. The proof on screen is what gets printed, so there is nothing to wait for before ordering.',
    ],
    points: ['Live print editor with an exact proof before checkout', 'Date details worked out automatically', 'Six print designs from one shared layout system'],
  },
  {
    slug: 'sugarloom-cookies', name: 'Sugarloom Cookies', url: 'https://sugarloom-cookies.vercel.app', group: 'business',
    kind: 'Bakery demo site', stack: ['HTML', 'CSS', 'JavaScript'],
    feature: { bg: '#c3edce', fg: '#12301d', line: 'A bakery site you can almost taste.' },
    desc: 'Sugarloom Cookies is a demo website for a made-up custom cookie bakery, with an interactive occasion picker. Designed and built by Karan Oberoi.',
    body: [
      'Sugarloom Cookies is a made-up bakery, built to show what a small food business could have. The site had to feel as warm as the product and get people to call or text.',
      'Visitors pick an occasion, from baby showers to business logos, and watch the cookies change color to match. The phone number stays within reach the whole way down, because that is how a small bakery takes orders.',
    ],
    points: ['Occasion picker that recolors the illustration', 'Call, text or send an order request from any section', 'Menu, hours and local search details in one page'],
  },
  {
    slug: 'built-by-nate', name: 'BuiltByNate', url: 'https://www.coachnatetntfitness.com', group: 'business',
    kind: 'Personal training', stack: ['Astro'],
    feature: { bg: '#0d0d0d', fg: '#f5f5f7', line: 'Straight talk, then a free first session.' },
    desc: 'BuiltByNate is the website of Nate Castillo, a personal trainer in Orange, CA who coaches adults over 35. Built with Astro by Karan Oberoi.',
    body: [
      'Nate coaches men and women over 35 in Orange, California. Most of them have been let down by a trainer before, so the site leads with the thing that removes the risk: a real first session, free.',
      'Each section answers the next question a nervous first-timer would ask, from what happens in the hour to what it costs afterward. Lead tracking shows Nate which ads bring in real clients.',
    ],
    points: ['Step-by-step look at the free first session', 'Lead-source tracking on calls, texts and forms', 'Written and structured for local search'],
  },
  {
    slug: 'sprig-and-ivy', name: 'Sprig & Ivy', url: 'https://sprigandivy.com', group: 'business',
    kind: 'Wedding and event planning', stack: ['Astro'], code: 'https://github.com/karanobe/sprigandivy-astro',
    feature: { bg: '#26332a', fg: '#f2f0e8', line: 'Calm, for people planning a wedding.' },
    desc: 'Website for Sprig & Ivy, a wedding and event planner in Orange County, CA. Designed and rebuilt in Astro by Karan Oberoi.',
    body: [
      'Sprig & Ivy plans weddings, showers, birthdays and everything around them. Their site has two jobs: set the mood, then make the next step obvious.',
      'Quiet type and a gallery of real weddings set the scene. Three planning packages follow, from day-of coordination to full planning, each with its own page, so couples can work out what fits. Then they check their date.',
    ],
    points: ['A page for each planning package and for events', 'Questions couples ask, answered up front', 'Rebuilt from plain HTML to Astro'],
  },
  {
    soon: true,
    slug: 'the-audacity-times', name: 'The Audacity Times', url: 'https://theaudacitytimes.vercel.app', group: 'store',
    kind: 'Newspaper print store', stack: ['Astro', 'JavaScript'],
    desc: 'The Audacity Times is an online store styled as a newspaper, selling personalized front-page prints. Designed and built with Astro by Karan Oberoi.',
    body: [
      'An online store that commits to the bit. The Audacity Times sells personalized newspaper prints, so the whole shop is a newspaper, from the masthead and dateline to classifieds and a note from the editor.',
      'Shoppers choose a headline, add a photo and a date, and see the finished front page before they buy.',
    ],
    points: ['Live preview of the personalized front page', 'Custom cart and checkout flow', 'Prints made to order and shipped by a print partner'],
  },
  {
    slug: 'train-with-dan', name: 'Train With Dan', url: 'https://trainwithdanww.com', group: 'business',
    kind: 'Strength coaching', stack: ['Astro'],
    desc: 'Website for Dan Figueroa, a personal trainer in Orange, CA who coaches men over 35. Designed and built with Astro by Karan Oberoi.',
    body: [
      'Dan coaches men over 35 in Orange, California, many of them dads with long hours and a sore back. The site matches his style: big type, full-width gym photography and no wasted words.',
      'Training, nutrition and programming each get a plain explanation, then the page walks through the process and ends at a free strategy call.',
    ],
    points: ['Bold type over full-width photography', 'Clear walk-through of how coaching works', 'One call to action from top to bottom'],
  },
  {
    slug: 'prathaa-design-studio', name: 'Prathaa Design Studio', url: 'https://prathaadesignstudio.com', group: 'business', stop: 4380,
    kind: 'Indian wedding wear', stack: ['Astro'],
    desc: 'Website for Prathaa Design Studio, an Indian wedding wear studio in Corona, CA with pop-up shops in four cities. Designed and built by Karan Oberoi.',
    body: [
      'Prathaa sells Indian wedding wear from a studio in Corona, California, and at pop-up shops in Phoenix, Las Vegas and the Bay Area. The site starts where the clothes do, with the fabric: pick a cloth and the opening screen drapes itself in it.',
      'From there it explains things couples rarely get told, like how an outfit is made and which fabric suits which event. Each city has its own page, and the inquiry form asks for the date, place and colors, so the studio can prepare for a visit.',
    ],
    points: ['Cloth picker that changes the opening screen', 'Fabric guide and a palette for each wedding event', 'A page for every pop-up city, built for local search'],
  },
  {
    slug: 'jillaw', name: 'Jawandha Injury Law', url: 'https://jillaw.com', group: 'business',
    kind: 'Personal injury law firm', stack: ['HTML', 'CSS', 'JavaScript'],
    desc: 'Website for Jawandha Injury Law, a personal injury firm in San Ramon, CA. Designed and built by Karan Oberoi to make a free consultation easy to reach.',
    body: [
      'People visit a personal injury lawyer’s site on a bad day. This one keeps its voice calm, says what the firm does and puts a free consultation one tap away.',
      'Every practice area, from car accidents to premises liability, is explained on its own, with the attorney’s background and a blog a click further in.',
    ],
    points: ['Each practice area explained', 'Attorney profile, legal services and blog', 'Phone number and consultation always close by'],
  },
  {
    slug: 'astro-shopify', name: 'AstroShopify', url: 'https://store.karanobe.com', group: 'store',
    kind: 'Headless Shopify storefront', stack: ['Astro', 'Svelte', 'Tailwind CSS', 'Shopify'], code: 'https://github.com/karanobe/astro-shopify',
    desc: 'AstroShopify is an open-source headless Shopify storefront built with Astro, Svelte and Tailwind CSS by Karan Oberoi.',
    body: [
      'A headless Shopify storefront, and an open-source one. Astro renders the pages, Svelte handles the parts that move, and Shopify keeps doing what it does best behind the scenes.',
      'Product pages ship very little JavaScript. Only the interactive pieces, like the cart drawer and product options, load code in the browser.',
    ],
    points: ['Products and cart from the Shopify Storefront API', 'Interactive parts load on their own', 'Source code on GitHub'],
  },
  {
    slug: 'tania-oberoi', name: 'Tania Oberoi', url: 'https://taniaoberoi.vercel.app', group: 'business',
    kind: 'Indian bridal wear', stack: ['Astro'],
    desc: 'Website for Tania Oberoi, a custom Indian bridal and party wear studio in California, built around color. Designed and built with Astro by Karan Oberoi.',
    body: [
      'Brides often start with a color, so this site does too. Pick a fabric swatch and the whole opening screen changes with it: the outfit, the background and the name of the shade.',
      'The gallery is sorted the same way, from rani pink to ivory. Services and lead times are set out plainly, and every page leads to the consultation form. The studio is no longer taking orders, so the site stays up as a portfolio piece.',
    ],
    points: ['Fabric swatches that recolor the opening screen', 'Bridal gallery arranged by color', 'Lead times and common questions answered up front'],
  },
  {
    slug: 'fresh-eats', name: 'Fresh Eats', url: 'https://fresheats.karanobe.com', group: 'product',
    kind: 'Meal delivery', stack: ['Astro', 'Tailwind CSS'],
    desc: 'Fresh Eats is a meal delivery website with fixed and build-your-own menus, built with Astro and Tailwind CSS by Karan Oberoi.',
    body: [
      'Fresh Eats is a site for a weekly meal delivery service. A dark interface lets the food photography do the selling.',
      'The path is short: see how it works, choose a fixed menu or build your own, and send the order.',
    ],
    points: ['Fixed chef menus or build your own from the full menu', 'Three-step explanation of the service', 'Dark theme built around the food'],
  },
  {
    slug: '40-min-method', name: '40-Min Method', url: 'https://dailyshred.vercel.app', group: 'product',
    kind: 'Training programs', stack: ['Astro'],
    desc: '40-Min Method sells strength programs matched to your equipment and schedule, with a quiz to find the right plan. Built with Astro by Karan Oberoi.',
    body: [
      'Forty minutes, whatever equipment you have. 40-Min Method sells training programs sorted by the two things that decide whether you stick with one: your gear and your week.',
      'A short quiz points people to the right plan, and an account keeps the programs they own.',
    ],
    points: ['Quiz that recommends a plan', 'Nine plans across three equipment levels', 'Sign-in for purchased programs'],
  },
  {
    slug: 'apex-prints', name: 'Apex Prints', url: 'https://apexprints.vercel.app', group: 'store',
    kind: 'Art print store', stack: ['Next.js', 'React'],
    desc: 'Apex Prints is a Next.js store for made-to-order sports, film and music art prints, designed and built by Karan Oberoi.',
    body: [
      'Apex Prints is a store for made-to-order wall art drawn from sports, film, music and sneakers.',
      'The layout behaves like a gallery wall. Large artwork, quick category filters and a slide-out cart keep attention on the prints.',
    ],
    points: ['Category filters that respond instantly', 'Slide-out cart', 'Optimized images at every size'],
  },
  {
    slug: 'karan-oberoi-web-design', name: 'Karan Oberoi Web Design', url: 'https://webdesign.karanobe.com', group: 'business',
    kind: 'Web design for wedding businesses', stack: ['Astro'], code: 'https://github.com/karanobe/karanobewebdesign',
    desc: 'My web design studio site for wedding planners, photographers, venues and bridal studios in Orange County, CA. Designed and built by Karan Oberoi.',
    body: [
      'My own studio site, for wedding planners, photographers, venues and bridal studios. It opens like an invitation: an envelope with recent projects tucked inside.',
      'Each kind of business gets its own page, because planners and venues are booked in different ways. Prices, timeline and process are all published, so an owner knows what they are getting into before we talk.',
    ],
    points: ['Envelope opening made from real project screens', 'A page for each kind of wedding business', 'Published prices and a two-week timeline'],
  },
  {
    slug: 'karanobephotography', name: 'KaranObe Photography', url: 'https://photography.karanobe.com', group: 'business',
    kind: 'Wedding photography concept', stack: ['HTML', 'CSS', 'JavaScript'], code: 'https://github.com/karanobe/karanobephotography',
    desc: 'KaranObe Photography is a website concept for an imaginary wedding photographer, following one day of light. Designed and built by Karan Oberoi.',
    body: [
      'This is a concept site for a wedding photographer who doesn’t exist. Photographers talk about light, so the home page is a single day: drag the sun across the opening scene and it moves from dawn to noon to golden hour to night.',
      'One part is useful to anyone. Pick a date and a place, and the golden hour calculator works out when the light will be good. The photographs are stock from Pexels, with every photographer credited.',
    ],
    points: ['Opening scene you relight by dragging the sun', 'Golden hour calculator that runs in the browser', 'Written by hand, with no framework or trackers'],
  },
  {
    slug: 'kosskollective', name: 'KossKollective', url: 'https://playlab.karanobe.com', group: 'product',
    kind: 'Games for kids', stack: ['Astro', 'JavaScript'], code: 'https://github.com/karanobe/playlab',
    desc: 'KossKollective is a free, ad-free collection of 16 browser games for kids, with no accounts or tracking. Built with Astro by Karan Oberoi.',
    body: [
      'Sixteen small games for kids, free to play. No ads, no accounts, no tracking and nothing to buy.',
      'It is screen time a parent can hand over without checking first, and a good excuse to build a stacking game.',
    ],
    points: ['16 games that run in the browser', 'No personal data collected', 'Open source'],
  },
];
