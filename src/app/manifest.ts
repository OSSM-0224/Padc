import type { MetadataRoute } from 'next';
import { SEO_CONFIG } from '../lib/seo';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SEO_CONFIG.siteName,
    short_name: "Dr. Patil's Dental",
    description: SEO_CONFIG.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#071C33',
    theme_color: '#0B2A4A',
    lang: 'en-IN',
    categories: ['medical', 'health'],
    icons: [
      {
        src: '/images/pdac_logo.jpeg',
        sizes: '1600x1467',
        type: 'image/jpeg',
      },
    ],
  };
}
