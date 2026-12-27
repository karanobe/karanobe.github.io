// Structured data for search engines.
import { resume } from '../data/resume';
import { site } from '../data/site';
import { projects, type Project } from '../data/projects';
import { abs, fresh, pathOf } from './work';

const home = `${site.url}/`;
const person = {
  '@type': 'Person', '@id': `${site.url}/#person`, name: site.name, url: home, jobTitle: site.role,
  description: site.description,
  address: { '@type': 'PostalAddress', addressLocality: site.city, addressRegion: site.region, addressCountry: 'US' },
  knowsAbout: ['Frontend development', 'Web design', 'Astro', 'React', 'Next.js', 'Shopify', 'TypeScript', 'Tailwind CSS', 'Technical SEO'],
  sameAs: [site.github, site.linkedin, site.instagram, site.webdesign],
  ...(site.headshot ? { image: abs(site.headshot) } : {}),
};
const service = {
  '@type': 'Service', '@id': `${site.url}/#service`, name: 'Website design and development', serviceType: 'Web design', url: home, provider: { '@id': person['@id'] },
  areaServed: [
    ...[site.city, ...site.nearby].map((name) => ({ '@type': 'City', name: `${name}, ${site.region}` })),
    { '@type': 'AdministrativeArea', name: 'Orange County, California' },
    { '@type': 'Country', name: 'United States' },
  ],
};
const website = { '@type': 'WebSite', '@id': `${site.url}/#website`, url: home, name: site.name, inLanguage: 'en-US', publisher: { '@id': person['@id'] } };

export const resumeSchema = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    { ...person, alumniOf: resume.education.map((e) => ({ '@type': 'EducationalOrganization', name: e.school })) },
    website,
    { '@type': 'ProfilePage', '@id': `${site.url}/resume/#page`, url: abs('/resume/'), name: `Resume of ${site.name}`, dateModified: resume.updated, isPartOf: { '@id': website['@id'] }, mainEntity: { '@id': person['@id'] } },
  ],
});

export const homeSchema = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    person,
    service,
    website,
    { '@type': 'ProfilePage', '@id': `${site.url}/#page`, url: home, name: site.title, description: site.description, isPartOf: { '@id': website['@id'] }, mainEntity: { '@id': person['@id'] } },
    { '@type': 'ItemList', name: 'Projects by Karan Oberoi', numberOfItems: projects.length, itemListElement: projects.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(pathOf(p)), name: p.name })) },
  ],
});

export const projectSchema = (p: Project) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CreativeWork', '@id': `${abs(pathOf(p))}#work`, name: p.name, headline: `${p.name}: ${p.kind}`, description: p.desc,
      url: abs(pathOf(p)), image: abs(fresh(`/og/${p.slug}.png`)), sameAs: p.url, genre: p.kind, keywords: p.stack.join(', '),
      creator: { '@type': 'Person', '@id': person['@id'], name: site.name, url: home },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: home },
        { '@type': 'ListItem', position: 2, name: p.name, item: abs(pathOf(p)) },
      ],
    },
  ],
});
