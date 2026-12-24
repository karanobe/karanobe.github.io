// The resume page and the downloadable PDF both come from this file.
// After an edit, run `npm run build && npm run resume` to redraw the PDF.
export const resume = {
  pdf: '/Karan-Oberoi-Resume.pdf',
  updated: '2026-10-09',
  headline: 'Growth Engineering Lead and Senior Frontend Engineer',
  focus: 'E-Commerce, Shopify, Astro, React',
  location: 'Placentia, CA (Remote)',
  // Public page, so the phone number is left off. Add it here to show it on the page and the PDF.
  phone: null as string | null,
  summary:
    'Engineering lead and senior frontend engineer with 10+ years building high-converting sales funnels and Shopify storefronts for direct-to-consumer (DTC) e-commerce brands. Lead a team of 3 developers that delivers 20 to 30 web projects a week, including page builds, A/B tests, tracking, and integrations, for funnels that generated $34M in trailing 12-month revenue. I build the internal tools and processes that remove repeat work: database-driven page templates, a standard spec system, and a self-serve funnel dashboard for project managers. Hands-on with JavaScript, Astro, React, Shopify Liquid, Node.js, MySQL, and AWS. Fully remote for 10 years.',
  skills: [
    { name: 'Frontend', items: 'JavaScript (ES6+), HTML5, CSS3, Astro, React, SolidJS, jQuery, Shopify Liquid, responsive and mobile-first design, page speed and Core Web Vitals' },
    { name: 'Backend and Data', items: 'Node.js, MySQL, SQL, T-SQL, PostgreSQL, Supabase, Turso, Airtable, REST APIs, database schema design' },
    { name: 'E-Commerce and Growth', items: 'Shopify, WooCommerce, WordPress, sales funnels, landing pages, A/B testing, conversion rate optimization (CRO), subscription commerce (Recharge, Skio), Stripe, PayPal, Apple Pay, Google Pay' },
    { name: 'Marketing Technology', items: 'Google Tag Manager (GTM), Google Analytics 4 (GA4), Microsoft Clarity, Klaviyo, Mailchimp, Maropost, Everflow, RedTrack, MaxMind GeoIP, Judge.me, Stamped.io, Reviews.io, UseProof, Vidalytics' },
    { name: 'Cloud and DevOps', items: 'AWS (EC2, S3, CloudFront, Route 53, IAM, Certificate Manager), Vercel, Netlify, Cloudflare, Git, GitHub, DNS, SSL' },
    { name: 'Leadership and Process', items: 'Team leadership, sprint planning, project scoping, stakeholder management, QA process design, technical documentation, developer onboarding and training, AI-assisted development, ClickUp, Jira, Trello, Monday.com' },
  ],
  experience: [
    {
      title: 'Director of Tech Production', company: 'The Hero Company, Remote', dates: 'Nov 2025 – Present',
      points: [
        'Lead production engineering for sales funnels and Shopify storefronts that generated $34M in trailing 12-month revenue for DTC health, supplement, and skincare brands.',
        'Manage a team of 3 developers. Scope 20 to 30 requests each week with marketing and project managers, commit to weekly delivery, assign work by complexity, and reset priorities when urgent requests arrive mid-week.',
        'Raised weekly completion rate from 49.7% to 89.7% by requiring complete assets before work starts and moving the team to a structured pipeline (Ready, In Progress, Review, Rework, Tech Verification, Complete).',
        'Built a web dashboard on the funnel database (Node.js, MySQL) that gives project managers self-serve access to domains, pages, product and campaign IDs, pricing, and A/B test setups, cutting routine status requests to developers.',
        'Reduced production defects with a required pre-review QA checklist covering GTM and GA4 tracking, console errors, and cross-browser testing.',
        'Set up ClickUp boards and workflows that give leadership real-time visibility into tech workload and delivery status.',
        'Lead AI adoption on the team, writing task-specific prompts and workflows that shorten build and debugging time.',
        'Diagnose underperforming test variations and unexpected control page drops for marketing, tracing technical causes and recommending fixes.',
      ],
    },
    {
      title: 'Web Developer (Contractor, then Full-Time)', company: 'The Hero Company, Remote', dates: 'Nov 2017 – Nov 2025',
      points: [
        'Built and maintained 400+ responsive, conversion-focused funnel pages (video sales letters, order pages, upsells, offer walls) as the company’s primary frontend developer. Promoted to Director.',
        'Worked with the CTO to extend the custom funnel management system (Node.js, MySQL), adding page-level fields for video embeds, cookies, and express checkout (PayPal, Apple Pay, Google Pay) so each is configured in data instead of hand-coded per page.',
        'Replaced free-text task notes with a standard spec sheet for page builds and A/B tests, so missing assets are caught before work starts and finished work is verified against a checklist. Kept the process in place through moves from Trello to Jira, Monday.com, and ClickUp.',
        'Wrote the team’s technical documentation and trained 6 developers, with most new hires productive within a few weeks.',
        'Managed and customized 3 Shopify storefronts in Liquid, aligning product pages and checkout with active campaigns. Integrated Recharge and Skio subscriptions and Judge.me, Stamped.io, and Reviews.io reviews.',
        'Implemented tracking and marketing integrations including GTM, GA4, Klaviyo, Maropost, Everflow, RedTrack, Microsoft Clarity, MaxMind GeoIP, and UseProof.',
        'Administered AWS infrastructure (Route 53, EC2, S3, CloudFront, IAM, Certificate Manager), maintaining 99.9% uptime and valid SSL across hundreds of production sites.',
      ],
    },
    {
      title: 'Freelance Web Developer', company: 'Self-employed, Remote', dates: 'Apr 2015 – Present',
      points: [
        'Design and build fast marketing sites for small businesses in Astro, deployed on AWS, Vercel, and Netlify, owning each project from scoping to launch.',
        'Raised Google PageSpeed score from 41 to 100 on a client rebuild (coachnatetntfitness.com).',
        'Built a library of 13+ reusable industry site templates (fitness, restaurant, legal) with an Airtable-backed CMS so clients can edit their own content.',
        'Delivered Shopify and WooCommerce builds with Stripe, PayPal, Meta, and Google Maps integrations. Recent work: trainwithdanww.com, sprigandivy.com, prathaadesignstudio.vercel.app. Portfolio: karanobe.com.',
      ],
    },
    {
      title: 'Software Consultant', company: 'La Mina De Oro, Inc., Norco, CA', dates: 'Sep 2016 – Jan 2018',
      points: [
        'Built custom WordPress and WooCommerce landing and product pages, and connected the warehouse management system to the e-commerce platform using MySQL queries, stored procedures, and BI reporting (iReport).',
      ],
    },
  ],
  education: [
    { school: 'Dev Bootcamp', detail: 'Full Stack Web Development (Ruby, Ruby on Rails, JavaScript, testing, algorithms)', dates: '2016 – 2017' },
    { school: 'University of California, Irvine', detail: 'B.A., Social Ecology', dates: '2009 – 2013' },
  ],
};

/** Site addresses inside the text above that become links. */
export const linked: Record<string, string> = {
  'coachnatetntfitness.com': 'https://www.coachnatetntfitness.com',
  'trainwithdanww.com': 'https://trainwithdanww.com',
  'sprigandivy.com': 'https://sprigandivy.com',
  'prathaadesignstudio.vercel.app': 'https://prathaadesignstudio.vercel.app',
  'karanobe.com': 'https://karanobe.com',
};
