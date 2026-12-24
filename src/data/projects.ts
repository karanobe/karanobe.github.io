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
  /** The site that fills the screen in the opening animation. */
  hero?: boolean;
  /** CSS selector left out of the screenshots. */
  hide?: string;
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
    slug: 'feteio', name: 'Fêteio', url: 'https://feteio.com', group: 'product', hide: 'section:has(.fill)',
    kind: 'Wedding planning software', stack: ['Astro', 'Tailwind CSS'],
    feature: { bg: '#efe8dc', fg: '#1f1a14', line: 'A whole wedding day on one link.' },
    desc: 'Marketing site for Fêteio, planning software that puts a wedding’s timeline, vendors and checklist on one shared link. Built by Karan Oberoi.',
    body: [
      'Fêteio gives wedding and event planners one place to run the day: the timeline, vendors, shot list and checklist, on a single link the couple, vendors and team can all open.',
      'The marketing site explains the product by showing it. Live-looking run sheets, vendor check-ins and phone screens carry the page, so a planner understands what they would get before reading a feature list.',
    ],
    points: ['Product interface built in the page, not pasted in as images', 'Separate paths for planners and for couples', 'Clear pricing with a free trial'],
  },
  {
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
    slug: 'cookies-by-jess', name: 'Cookies By Jess', url: 'https://cookies-by-jess.vercel.app', group: 'business',
    kind: 'Custom bakery', stack: ['HTML', 'CSS', 'JavaScript'],
    feature: { bg: '#c3edce', fg: '#12301d', line: 'A bakery site you can almost taste.' },
    desc: 'Website for Cookies By Jess, a custom buttercream cookie bakery in Orange, CA, with an interactive occasion picker. Designed and built by Karan Oberoi.',
    body: [
      'Jess bakes soft butter cookies from her grandmother’s recipe and decorates them to match your party. The site had to feel as warm as the product and get people to call or text.',
      'Visitors pick an occasion, from baby showers to business logos, and watch the cookies change color to match. The phone number stays within reach the whole way down, because that is how Jess takes orders.',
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
      'Soft photography and quiet type open the page. Three planning packages follow, from day-of coordination to full planning, so couples can work out what fits before they get in touch.',
    ],
    points: ['Planning packages that are easy to compare', 'Questions couples ask, answered up front', 'Rebuilt from plain HTML to Astro'],
  },
  {
    slug: 'the-audacity-times', name: 'The Audacity Times', url: 'https://theaudacitytimes.vercel.app', group: 'store',
    kind: 'Newspaper print store', stack: ['Astro', 'JavaScript'],
    desc: 'The Audacity Times is an online store styled as a newspaper, selling personalized front-page prints. Designed and built with Astro by Karan Oberoi.',
    body: [
      'An online store that commits to the bit. The Audacity Times sells personalized newspaper prints, so the whole shop is a newspaper, from the masthead and dateline to classifieds and letters to the editor.',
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
    slug: 'prathaa-design-studio', name: 'Prathaa Design Studio', url: 'https://prathaadesignstudio.vercel.app', group: 'business',
    kind: 'Indian bridal and party wear', stack: ['Astro'],
    desc: 'Website for Prathaa Design Studio, an Indian bridal and party wear boutique in Corona, CA. Designed and built with Astro by Karan Oberoi.',
    body: [
      'Prathaa is a boutique in Corona, California for bridal lehengas, sarees, sherwanis and party wear. Visits are by appointment, so the site works as the shop window.',
      'A lookbook with a full-screen viewer shows the embroidery up close, and the appointment form asks about the occasion and date so the studio can prepare.',
    ],
    points: ['Lookbook with a keyboard-friendly image viewer', 'Appointment form built around the event', 'Structured data for local search'],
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
    slug: 'tania-madahar', name: 'Tania Madahar', url: 'https://taniamadahar.vercel.app', group: 'business',
    kind: 'Indian fashion designer', stack: ['Astro', 'Tailwind CSS'],
    desc: 'Website for fashion designer Tania Madahar, who makes custom Indian bridal and occasion wear in California. Built with Astro by Karan Oberoi.',
    body: [
      'Tania Madahar designs custom Indian wear with a modern California feel. The studio is appointment only, so every page leads to booking a consultation.',
      'Real brides and grooms carry the portfolio, and a detailed set of questions covers timing, alterations and what to bring.',
    ],
    points: ['Online booking built into every page', 'Portfolio of real clients', 'Answers that save the studio a phone call'],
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
    kind: 'Web design studio', stack: ['Astro'], code: 'https://github.com/karanobe/karanobewebdesign',
    desc: 'Karan Oberoi Web Design is the studio site for small businesses in Orange County that need a fast website and local search setup.',
    body: [
      'My own studio site, for local businesses in Orange County that need a website without a long agency project.',
      'It lays out services, prices and process up front, so an owner knows what they are getting into before we talk.',
    ],
    points: ['Published prices', 'Pages for services, work and contact', 'Set up for local search'],
  },
  {
    slug: 'sun-coast-sciences', name: 'Sun Coast Sciences', url: 'https://suncoastsciences.com', group: 'store',
    kind: 'Skincare and supplements', stack: ['Shopify', 'Liquid'],
    desc: 'Custom Shopify theme for Sun Coast Sciences, a skincare and supplement brand. Frontend development by Karan Oberoi.',
    body: [
      'I built the frontend for Sun Coast Sciences on a custom Shopify theme shaped around the brand.',
      'That covers the home, about and contact pages, plus the collection and product pages where people compare bundles and subscriptions.',
    ],
    points: ['Custom Shopify theme', 'Bundle and subscription options on product pages', 'Responsive from phone to desktop'],
  },
  {
    slug: 'del-mar-laboratories', name: 'Del Mar Laboratories', url: 'https://delmarlaboratories.com', group: 'store',
    kind: 'Beauty and wellness', stack: ['Shopify', 'Liquid'],
    desc: 'Custom Shopify theme for Del Mar Laboratories, a beauty and wellness brand in San Diego. Frontend development by Karan Oberoi.',
    body: [
      'Del Mar Laboratories sells beauty supplements and serums. I built the storefront as a custom Shopify theme with a light, coastal feel.',
      'Product pages bring together reviews, bundle pricing and subscriptions without crowding the buy button.',
    ],
    points: ['Custom Shopify theme', 'Bundle pricing and subscriptions', 'Home, about, support and store pages'],
  },
  {
    slug: 'radiant-me', name: 'Radiant Me', url: 'https://radiant.me', group: 'store',
    kind: 'Fitness and wellness', stack: ['Shopify', 'Liquid'],
    desc: 'Shopify store for Radiant Me, selling physical and digital wellness products from trainer Marina Santos. Frontend development by Karan Oberoi.',
    body: [
      'Radiant Me sells supplements and digital programs side by side. The store is bright and personal, led by its founder, Marina.',
      'Sale prices and active promotions update across the store on their own, so nothing needs editing by hand when an offer starts or ends.',
    ],
    points: ['Physical and digital products in one store', 'Promotions that update automatically', 'Journal with topic filters'],
  },
  {
    slug: 'karanobephotography', name: 'KaranObe Photography', url: 'https://photography.karanobe.com', group: 'business',
    kind: 'Wedding photography', stack: ['Astro', 'Tailwind CSS'], code: 'https://github.com/karanobe/karanobephotography',
    desc: 'Portfolio and pricing site for KaranObe Photography, a California wedding photography business. Built with Astro by Karan Oberoi.',
    body: [
      'The site for my own photography business, covering weddings, elopements and engagements in California.',
      'Galleries come first, followed by simple pricing and a short form that asks for the event date.',
    ],
    points: ['Photo galleries', 'Pricing for each type of session', 'Smooth page transitions'],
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
