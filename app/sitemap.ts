
import data from '../data.json';
import type { MetadataRoute } from 'next';

const baseUrl = 'https://www.srinith.in';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    '/',
    '/about',
    '/projects',
    '/contact',
    ...data.projects.map(
      p =>
        '/projects/' +
        p.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/-$/, '')
    ),
  ];

  return pages.map(path => ({
    url: `${baseUrl}${path}`,
  }));
}
