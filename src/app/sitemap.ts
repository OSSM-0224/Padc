import type { MetadataRoute } from 'next';
import { getCurrentSiteUrl } from '../lib/seo';
import { TREATMENT_PAGE_SLUGS } from '../data/treatmentPages';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = await getCurrentSiteUrl();
  const lastModified = new Date();

  return [
    {
      url: `${siteUrl}/`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...TREATMENT_PAGE_SLUGS.map((slug) => ({
      url: `${siteUrl}/treatments/${slug}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    {
      url: `${siteUrl}/llms.txt`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ];
}
