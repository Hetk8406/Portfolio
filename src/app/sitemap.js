import { caseStudies } from '../data/caseStudies';

const SITE_URL = 'https://hetkikani.vercel.app';

export default function sitemap() {
  const lastModified = new Date();

  const staticRoutes = [
    {
      url: `${SITE_URL}/`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/projects`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/books`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.7,
    },
  ];

  const caseStudyRoutes = caseStudies.map((study) => ({
    url: `${SITE_URL}/projects/${study.slug}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: study.isPrimaryResumeProject ? 0.85 : 0.7,
  }));

  return [...staticRoutes, ...caseStudyRoutes];
}
