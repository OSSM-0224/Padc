import { headers } from 'next/headers';
import { CLINIC_COORDINATES, CLINIC_INFO } from '../data/clinic';
import { CLINICS_CONFIG } from '../data/clinics.config';
import { ADVANCE_TREATMENTS } from '../data/advanceTreatments';
import { getTreatmentUrl } from '../data/treatmentPages';
import { CLINIC_FAQS } from '../data/faqs';
import { PATIENT_TESTIMONIALS } from '../data/testimonials';

export const SEO_CONFIG = {
  // 51 chars — concise, branded, fits within 30-60 char search title budget
  title: "Dr. Patil's Advanced Dental Care | Braces, Implants",
  // 147 chars — clear clinical + local CTA, fits within 120-160 char meta description budget
  description:
    'Specialist braces, clear aligners & dental implants in Kharghar and Kalyan by Dr. Tanvi & Dr. Piyush Patil (MDS). Book your 3D consultation today.',
  siteName: "Dr. Patil's Advanced Dental Care",
  logo: '/images/pdac_logo.jpeg',
  ogImage: '/images/og-preview.jpg',
  ogImageAlt:
    "Dr. Patil's Advanced Dental Care — Specialist Orthodontics & Implant Dentistry by Dr. Tanvi & Dr. Piyush Patil in Kharghar and Kalyan",
  keywords: [
    'orthodontist Kharghar',
    'dental clinic Kharghar',
    'dental implants Kharghar',
    'braces specialist Navi Mumbai',
    'clear aligners Kharghar',
    'Dr. Tanvi Patil orthodontist',
    'Dr. Piyush Patil implantologist',
    'dental clinic Kalyan East',
    'root canal treatment Kharghar',
    'kids dentist Kharghar',
    'smile makeover Navi Mumbai',
    '3D digital dental scan Kharghar',
  ],
};

function isValidHttpUrl(value: string | undefined): value is string {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed || trimmed === 'MY_APP_URL') return false;
  return /^https?:\/\/[^/\s]+/i.test(trimmed);
}

/**
 * Resolves the canonical origin URL safely across Cloud Run (APP_URL),
 * incoming HTTP headers, or localhost during dev/build.
 */
export function resolveSiteUrl(requestOrigin?: string): string {
  const candidates = [
    process.env.APP_URL,
    process.env.NEXT_PUBLIC_SITE_URL,
    requestOrigin,
  ];

  for (const candidate of candidates) {
    if (isValidHttpUrl(candidate)) {
      return candidate.replace(/\/+$/, '');
    }
  }

  return 'http://localhost:3000';
}

/** Resolves the current request origin (falls back to APP_URL / localhost). */
export async function getCurrentSiteUrl(): Promise<string> {
  const headerList = await headers();
  const host = headerList.get('x-forwarded-host') || headerList.get('host');
  const proto = headerList.get('x-forwarded-proto') || 'https';
  const requestOrigin = host ? `${proto}://${host}` : undefined;
  return resolveSiteUrl(requestOrigin);
}

export function buildClinicJsonLdGraph(siteUrl: string) {
  const khargharId = `${siteUrl}/#clinic-kharghar`;
  const kalyanId = `${siteUrl}/#clinic-kalyan`;
  const drTanviId = `${siteUrl}/#dr-tanvi-patil`;
  const drPiyushId = `${siteUrl}/#dr-piyush-patil`;
  const websiteId = `${siteUrl}/#website`;
  const webpageId = `${siteUrl}/#webpage`;
  const faqId = `${siteUrl}/#faq`;
  const breadcrumbId = `${siteUrl}/#breadcrumb`;
  const logoUrl = `${siteUrl}${SEO_CONFIG.logo}`;
  const clinicPhotoUrl = `${siteUrl}/images/adc3b4df-a05a-4dc4-8f3b-5fcd07e69401.png`;
  const doctorsPhotoUrl = `${siteUrl}/images/doctors_portrait_1790871900532.jpg`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Dentist', 'MedicalClinic'],
        '@id': khargharId,
        name: CLINIC_INFO.name,
        alternateName: "Dr. Patil's Dental Clinic Kharghar",
        url: siteUrl,
        description: SEO_CONFIG.description,
        logo: {
          '@type': 'ImageObject',
          url: logoUrl,
          width: 1600,
          height: 1467,
        },
        image: [logoUrl, clinicPhotoUrl, doctorsPhotoUrl],
        telephone: CLINIC_INFO.phoneRaw,
        priceRange: '$$',
        currenciesAccepted: 'INR',
        paymentAccepted: 'Cash, UPI, Credit Card, Debit Card, Staged EMI',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'E/70, HDFC Lane, Sector 12',
          addressLocality: 'Kharghar, Panvel',
          addressRegion: 'Maharashtra',
          postalCode: '410210',
          addressCountry: 'IN',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: CLINIC_COORDINATES.kharghar.lat,
          longitude: CLINIC_COORDINATES.kharghar.lng,
        },
        hasMap: CLINICS_CONFIG.kharghar.directionsUrl,
        sameAs: [CLINICS_CONFIG.kharghar.googleReviewsUrl].filter(Boolean),
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
              'Saturday',
            ],
            opens: '10:00',
            closes: '14:00',
          },
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
              'Saturday',
            ],
            opens: '17:30',
            closes: '21:30',
          },
        ],
        medicalSpecialty: [
          'Orthodontics',
          'Prosthodontics',
          'OralSurgery',
          'PediatricDentistry',
        ],
        areaServed: [
          { '@type': 'City', name: 'Kharghar' },
          { '@type': 'City', name: 'Navi Mumbai' },
          { '@type': 'City', name: 'Panvel' },
          { '@type': 'City', name: 'Kalyan' },
          { '@type': 'Place', name: 'Kamothe' },
          { '@type': 'Place', name: 'Kalamboli' },
          { '@type': 'Place', name: 'Taloja' },
        ],
        employee: [{ '@id': drTanviId }, { '@id': drPiyushId }],
        subOrganization: { '@id': kalyanId },
        availableService: ADVANCE_TREATMENTS.map((treatment) => ({
          '@type': 'MedicalProcedure',
          name: treatment.title,
          description: treatment.description,
          url: getTreatmentUrl(siteUrl, treatment.slug || ''),
        })),
        review: PATIENT_TESTIMONIALS.map((review) => ({
          '@type': 'Review',
          author: {
            '@type': 'Person',
            name: review.patientName,
          },
          reviewBody: review.quote,
          itemReviewed: {
            '@id': khargharId,
          },
          reviewRating: {
            '@type': 'Rating',
            ratingValue: 5,
            bestRating: 5,
            worstRating: 1,
          },
        })),
      },
      {
        '@type': ['Dentist', 'MedicalClinic'],
        '@id': kalyanId,
        name: `${CLINIC_INFO.name} — Kalyan East Clinic`,
        url: `${siteUrl}/#location`,
        telephone: CLINICS_CONFIG.kalyan.phoneRaw,
        parentOrganization: { '@id': khargharId },
        address: {
          '@type': 'PostalAddress',
          streetAddress:
            'Shop No 3, Shiv Durga Apartment, Chinchpada Road (beside Pratik Photo Studio)',
          addressLocality: 'Kalyan East, Kalyan',
          addressRegion: 'Maharashtra',
          postalCode: '421306',
          addressCountry: 'IN',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: CLINIC_COORDINATES.kalyan.lat,
          longitude: CLINIC_COORDINATES.kalyan.lng,
        },
        hasMap: CLINICS_CONFIG.kalyan.directionsUrl,
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
              'Saturday',
            ],
            opens: '10:00',
            closes: '14:00',
          },
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
              'Saturday',
            ],
            opens: '17:30',
            closes: '22:00',
          },
        ],
      },
      {
        '@type': 'Physician',
        '@id': drTanviId,
        name: 'Dr. Tanvi Patil',
        jobTitle: 'MDS Orthodontics — Specialist Orthodontist',
        medicalSpecialty: 'Orthodontics',
        worksFor: { '@id': khargharId },
        image: `${siteUrl}/images/presenter_tanvi_1790871974308.jpg`,
      },
      {
        '@type': 'Physician',
        '@id': drPiyushId,
        name: 'Dr. Piyush Patil',
        jobTitle: 'MDS (Gold Medalist) — Implantologist & Dental Surgeon',
        honorificSuffix: 'MDS, Gold Medalist',
        medicalSpecialty: 'Prosthodontics',
        worksFor: { '@id': khargharId },
        image: `${siteUrl}/images/presenter_piyush_1790871990954.jpg`,
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: siteUrl,
        name: CLINIC_INFO.name,
        description: SEO_CONFIG.description,
        inLanguage: 'en-IN',
        publisher: { '@id': khargharId },
      },
      {
        '@type': 'WebPage',
        '@id': webpageId,
        url: siteUrl,
        name: SEO_CONFIG.title,
        description: SEO_CONFIG.description,
        isPartOf: { '@id': websiteId },
        about: { '@id': khargharId },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: logoUrl,
        },
        inLanguage: 'en-IN',
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: [
            'h1',
            '#doctors-heading',
            '#trust-showcase-heading',
            '#advance-treatments-heading',
            '#faq-heading',
            '#clinics-section-heading',
          ],
        },
      },
      {
        '@type': 'FAQPage',
        '@id': faqId,
        url: `${siteUrl}/#faq`,
        mainEntity: CLINIC_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': breadcrumbId,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: siteUrl,
          },
        ],
      },
    ],
  };
}
