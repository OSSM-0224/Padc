import { NextRequest } from 'next/server';
import { CLINIC_INFO } from '../../data/clinic';
import { CLINIC_LIST } from '../../data/clinics.config';
import { ADVANCE_TREATMENTS } from '../../data/advanceTreatments';
import { TREATMENT_PAGES } from '../../data/treatmentPages';
import { CLINIC_FAQS } from '../../data/faqs';
import { PATIENT_TESTIMONIALS } from '../../data/testimonials';
import { resolveSiteUrl, SEO_CONFIG } from '../../lib/seo';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const siteUrl = resolveSiteUrl(request.nextUrl.origin);

  const lines: string[] = [
    `# ${CLINIC_INFO.name}`,
    '',
    `> ${SEO_CONFIG.description}`,
    '',
    `Canonical Website: ${siteUrl}/`,
    `Primary Phone / WhatsApp: ${CLINIC_INFO.phone}`,
    `Lead Specialists: ${CLINIC_INFO.leadDoctors} (${CLINIC_INFO.credentials.fullLine})`,
    '',
    '## Specialists',
    '- **Dr. Tanvi Patil** — MDS Orthodontics | Gold Medalist | Specialist Orthodontist (Clear Aligners, Ceramic & Metal Braces, Early Pediatric Orthodontics)',
    '- **Dr. Piyush Patil** — MDS | Implantologist & Dental Surgeon (Dental Implants, 3D Guided Implantology, Root Canal Treatment, Full-Mouth Rehabilitation)',
    '',
    '## Clinic Locations & Timings',
    ...CLINIC_LIST.map((clinic) =>
      [
        `### ${clinic.name} (${clinic.roleBadge})`,
        `- Address: ${clinic.address}`,
        `- Coordinates: ${clinic.coords[0]}, ${clinic.coords[1]}`,
        `- Phone: ${clinic.phone}`,
        ...clinic.scheduleRows.map((row) => `- Hours (${row.days}): ${row.hours}`),
        `- Directions: ${clinic.directionsUrl}`,
        clinic.googleReviewsUrl ? `- Google Reviews: ${clinic.googleReviewsUrl}` : '',
      ]
        .filter(Boolean)
        .join('\n')
    ),
    '',
    '## Dental & Orthodontic Treatments',
    ...ADVANCE_TREATMENTS.map((item) => {
      const slug = item.slug || '';
      const detailUrl = TREATMENT_PAGES[slug] ? ` Details: ${siteUrl}/treatments/${slug}` : '';
      return `- **${item.title}**: ${item.description}${detailUrl}`;
    }),
    '',
    '## Frequently Asked Questions (AEO Quick Answers)',
    ...CLINIC_FAQS.flatMap((faq) => [`### ${faq.question}`, faq.answer, '']),
    '## Verified Google Patient Reviews',
    ...PATIENT_TESTIMONIALS.map(
      (review) =>
        `- **${review.patientName}** (${review.treatment} — ${review.specialist}): "${review.quote}"`
    ),
    '',
  ];

  return new Response(lines.join('\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
