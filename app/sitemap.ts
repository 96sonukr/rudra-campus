import type { MetadataRoute } from 'next';
import { COURSE_STREAMS } from '@/src/lib/constants';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.APP_URL || 'https://rudracampus.example';

  const staticRoutes = [
    '',
    '/about',
    '/colleges',
    '/compare',
    '/courses',
    '/universities',
    '/scholarships',
    '/study-abroad',
    '/career-guidance',
    '/admission-assistance',
    '/articles',
    '/contact',
    '/faq',
    '/privacy-policy',
    '/terms',
    '/disclaimer',
    '/login',
    '/register',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  const courseRoutes = COURSE_STREAMS.map((c) => ({
    url: `${baseUrl}/courses/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...courseRoutes];
}
