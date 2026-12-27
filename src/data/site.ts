// Site-wide settings.
export const site = {
  url: 'https://karanobe.com',
  name: 'Karan Oberoi',
  role: 'Frontend Developer',
  title: 'Karan Oberoi | Frontend Developer in Orange, CA',
  description:
    'Frontend developer and web designer in Orange, CA. Websites and Shopify stores for businesses in Anaheim, Santa Ana, Tustin, Irvine and all of Orange County.',
  email: 'contact@karanobe.com',
  city: 'Orange',
  region: 'CA',
  // Cities around Orange, for the contact section and structured data.
  nearby: ['Anaheim', 'Santa Ana', 'Tustin', 'Villa Park', 'Garden Grove', 'Fullerton', 'Placentia', 'Yorba Linda', 'Irvine'],
  github: 'https://github.com/karanobe',
  linkedin: 'https://www.linkedin.com/in/karanobe/',
  instagram: 'https://www.instagram.com/karanobewebdesign/',
  webdesign: 'https://webdesign.karanobe.com',
  analytics: 'G-GL31041DGQ',
  form: {
    action: 'https://submit-form.com/5faUqQOZb',
    botpoison: 'pk_71acd6f3-014b-44f2-a9af-3300f4baa117',
  },

  // Headshot: add a portrait photo (about 1200 x 1500) at public/headshot.jpg and
  // set this to '/headshot.jpg'. Until then the About section shows the animated mark.
  headshot: null as string | null,
};
