import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import './globals.css';
import '../styles/custom.scss';
import {
  buildClinicJsonLdGraph,
  getCurrentSiteUrl,
  SEO_CONFIG,
} from '../lib/seo';
import { GA4_MEASUREMENT_ID } from '../lib/analytics';

export const viewport: Viewport = {
  themeColor: '#0B2A4A',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = await getCurrentSiteUrl();

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: SEO_CONFIG.title,
      template: `%s | ${SEO_CONFIG.siteName}`,
    },
    description: SEO_CONFIG.description,
    keywords: SEO_CONFIG.keywords,
    authors: [{ name: 'Dr. Tanvi Patil' }, { name: 'Dr. Piyush Patil' }],
    creator: SEO_CONFIG.siteName,
    publisher: SEO_CONFIG.siteName,
    category: 'Dentistry & Orthodontics',
    applicationName: SEO_CONFIG.siteName,
    referrer: 'origin-when-cross-origin',
    formatDetection: {
      telephone: true,
      email: false,
      address: true,
    },
    alternates: {
      canonical: '/',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    icons: {
      icon: [{ url: SEO_CONFIG.ogImage, type: 'image/jpeg' }],
      apple: [{ url: SEO_CONFIG.ogImage, type: 'image/jpeg' }],
      shortcut: SEO_CONFIG.ogImage,
    },
    manifest: '/manifest.webmanifest',
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      url: '/',
      siteName: SEO_CONFIG.siteName,
      title: SEO_CONFIG.title,
      description: SEO_CONFIG.description,
      images: [
        {
          url: SEO_CONFIG.ogImage,
          width: 1600,
          height: 1467,
          alt: SEO_CONFIG.ogImageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: SEO_CONFIG.title,
      description: SEO_CONFIG.description,
      images: [SEO_CONFIG.ogImage],
    },
    ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION
      ? { verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } }
      : {}),
    other: {
      'geo.region': 'IN-MH',
      'geo.placename': 'Kharghar, Navi Mumbai; Kalyan East',
      'geo.position': '19.039004;73.066208',
      ICBM: '19.039004, 73.066208',
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const siteUrl = await getCurrentSiteUrl();
  const jsonLdGraph = buildClinicJsonLdGraph(siteUrl);

  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..600;1,9..144,400..600&family=Instrument+Sans:ital,wght@0,400..600;1,400..600&display=swap"
          rel="stylesheet"
        />
        <link
          rel="alternate"
          type="text/plain"
          href="/llms.txt"
          title="Clinic Answer Engine Summary"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
        />
      </head>
      <body className="bg-[#071C33] text-[#D9EFEF] antialiased selection:bg-[#0bbcce]/30 selection:text-white">
        {children}
        {GA4_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${GA4_MEASUREMENT_ID}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
