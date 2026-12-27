import type { MetadataRoute } from 'next';
import { headers } from 'next/headers';
import { resolveSiteUrl } from '../lib/seo';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const headerList = await headers();
  const host = headerList.get('x-forwarded-host') || headerList.get('host');
  const proto = headerList.get('x-forwarded-proto') || 'https';
  const requestOrigin = host ? `${proto}://${host}` : undefined;
  const siteUrl = resolveSiteUrl(requestOrigin);

  const lastModified = new Date();

  return [
    {
      url: `${siteUrl}/`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${siteUrl}/llms.txt`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ];
}
