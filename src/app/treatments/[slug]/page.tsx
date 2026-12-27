import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check, Clock, MapPin, ShieldCheck } from 'lucide-react';
import {
  getTreatmentPage,
  getTreatmentUrl,
  TREATMENT_PAGE_SLUGS,
  type TreatmentPageContent,
} from '../../../data/treatmentPages';
import { CLINIC_LIST, CLINICS_CONFIG } from '../../../data/clinics.config';
import { CLINIC_INFO } from '../../../data/clinic';
import { getCurrentSiteUrl, resolveSiteUrl, SEO_CONFIG } from '../../../lib/seo';
import { TreatmentPageActions } from '../../../components/TreatmentPageActions';

export const dynamicParams = false;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return TREATMENT_PAGE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const content = getTreatmentPage(slug);

  if (!content) {
    return { title: 'Treatment Not Found' };
  }

  const canonicalPath = `/treatments/${content.slug}`;
  const siteUrl = resolveSiteUrl();

  return {
    title: content.seoTitle,
    description: content.metaDescription,
    keywords: content.keywords,
    alternates: { canonical: canonicalPath },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      url: canonicalPath,
      siteName: SEO_CONFIG.siteName,
      title: content.seoTitle,
      description: content.metaDescription,
      images: [
        {
          url: SEO_CONFIG.ogImage,
          width: 1200,
          height: 630,
          alt: SEO_CONFIG.ogImageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: content.seoTitle,
      description: content.metaDescription,
      images: [SEO_CONFIG.ogImage],
    },
    robots: { index: true, follow: true },
  };
}

function buildTreatmentJsonLd(siteUrl: string, content: TreatmentPageContent) {
  const pageUrl = getTreatmentUrl(siteUrl, content.slug);
  const clinicId = `${siteUrl}/#clinic-kharghar`;
  const websiteId = `${siteUrl}/#website`;
  const webpageId = `${pageUrl}/#webpage`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalProcedure',
        '@id': `${pageUrl}/#procedure`,
        name: content.h1,
        alternateName: content.seoTitle,
        description: content.metaDescription,
        url: pageUrl,
        image: `${siteUrl}${content.heroImage}`,
        provider: { '@id': clinicId },
        medicalSpecialty: content.slug === 'braces-aligners' || content.slug === 'kids-dentistry'
          ? 'Orthodontics'
          : content.slug === 'dental-implants'
          ? 'Prosthodontics'
          : 'Dentistry',
      },
      {
        '@type': 'WebPage',
        '@id': webpageId,
        url: pageUrl,
        name: content.seoTitle,
        description: content.metaDescription,
        isPartOf: { '@id': websiteId },
        about: { '@id': `${pageUrl}/#procedure` },
        inLanguage: 'en-IN',
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: `${siteUrl}${content.heroImage}`,
        },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['h1', '#treatment-overview', '#treatment-process', '#treatment-faqs'],
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}/#faq`,
        url: `${pageUrl}#treatment-faqs`,
        mainEntity: content.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}/#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Comprehensive Dental Expertise',
            item: `${siteUrl}/#advance-treatments`,
          },
          { '@type': 'ListItem', position: 3, name: content.h1, item: pageUrl },
        ],
      },
    ],
  };
}

export default async function TreatmentPage({ params }: PageProps) {
  const { slug } = await params;
  const content = getTreatmentPage(slug);

  if (!content) {
    notFound();
  }

  const siteUrl = await getCurrentSiteUrl();
  const jsonLd = buildTreatmentJsonLd(siteUrl, content);
  const whatsappHref = `https://wa.me/${CLINIC_INFO.phoneRaw}?text=${encodeURIComponent(
    `Hello Dr. Tanvi & Dr. Piyush Patil, I would like to know more about ${content.h1} at Dr. Patil's Advanced Dental Care.`
  )}`;

  return (
    <div className="min-h-screen bg-[#0B2A4A] text-[#D9EFEF] font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Site header for treatment pages (links back to the main homepage) */}
      <header className="sticky top-0 z-40 border-b border-[#D9EFEF]/10 bg-[#0B2A4A]/95 backdrop-blur-md">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-3 text-[#D9EFEF] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1AA3A5] rounded"
          >
            <img
              src="/images/pdac_logo.jpeg"
              alt={`${CLINIC_INFO.name} logo`}
              className="w-10 h-10 rounded-full object-cover border border-[#1AA3A5]/40"
            />
            <span className="font-display text-base sm:text-lg leading-tight max-w-[200px] sm:max-w-none">
              {CLINIC_INFO.name}
            </span>
          </Link>

          <div className="hidden sm:block">
            <TreatmentPageActions
              treatmentId={content.treatmentId}
              treatmentSlug={content.slug}
              treatmentTitle={content.h1}
              whatsappHref={whatsappHref}
              variant="compact"
            />
          </div>

          <Link
            href="/#advance-treatments"
            className="inline-flex items-center gap-1.5 text-sm text-[#D9EFEF]/80 hover:text-[#25D0D2] transition-colors sm:hidden"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>All treatments</span>
          </Link>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="border-b border-[#D9EFEF]/10">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14 lg:py-20">
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#D9EFEF]/60">
                <li>
                  <Link href="/" className="hover:text-[#25D0D2] transition-colors">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link
                    href="/#advance-treatments"
                    className="hover:text-[#25D0D2] transition-colors"
                  >
                    Treatments
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-[#D9EFEF]">
                  {content.h1}
                </li>
              </ol>
            </nav>

            <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-7">
                <p className="text-xs font-sans tracking-[0.2em] uppercase text-[#25D0D2]">
                  Specialist Dental Care · Kharghar &amp; Kalyan East
                </p>
                <h1
                  className="mt-4 font-display font-medium leading-[1.08] tracking-tight text-white"
                  style={{ fontSize: 'clamp(2.4rem, 5vw, 4.25rem)' }}
                >
                  {content.h1}
                </h1>
                <p className="mt-6 text-lg sm:text-xl text-[#D9EFEF]/85 leading-relaxed max-w-[60ch]">
                  {content.lead}
                </p>

                <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#1AA3A5]/40 bg-[#1AA3A5]/10 px-4 py-2 text-sm text-[#D9EFEF]">
                  <ShieldCheck className="w-4 h-4 text-[#25D0D2]" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold text-white">{content.specialistName}</strong>
                    {' · '}
                    {content.specialistRole}
                  </span>
                </div>

                <div className="mt-8">
                  <TreatmentPageActions
                    treatmentId={content.treatmentId}
                    treatmentSlug={content.slug}
                    treatmentTitle={content.h1}
                    whatsappHref={whatsappHref}
                  />
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] lg:aspect-[4/5] w-full rounded-[8px] overflow-hidden border border-[#D9EFEF]/15 bg-[#071C33] shadow-[0_18px_50px_rgba(0,0,0,0.28)]">
                  <img
                    src={content.heroImage}
                    alt={content.heroAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Key facts */}
        <section aria-label="Treatment at a glance" className="border-b border-[#D9EFEF]/10 bg-[#071C33]/60">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 py-8 grid sm:grid-cols-3 gap-6">
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#25D0D2] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="text-xs uppercase tracking-[0.16em] text-[#25D0D2]">Appointments</h2>
                <p className="mt-1 text-sm text-[#D9EFEF]/85 leading-relaxed">{content.sittings}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#25D0D2] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="text-xs uppercase tracking-[0.16em] text-[#25D0D2]">Recovery</h2>
                <p className="mt-1 text-sm text-[#D9EFEF]/85 leading-relaxed">{content.recovery}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#25D0D2] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="text-xs uppercase tracking-[0.16em] text-[#25D0D2]">Available at</h2>
                <p className="mt-1 text-sm text-[#D9EFEF]/85 leading-relaxed">
                  Kharghar (Main Clinic) &amp; Kalyan East (Consultation Clinic)
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Overview & highlights */}
        <section id="treatment-overview" className="bg-[#EEF5F6] text-[#0B2A4A]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20 lg:py-24">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              <div className="lg:col-span-7">
                <h2
                  className="font-display font-medium leading-[1.12] tracking-tight"
                  style={{ fontSize: 'clamp(1.8rem, 3vw, 2.75rem)' }}
                >
                  About {content.h1.toLowerCase()}
                </h2>
                <div className="mt-6 space-y-5 text-base sm:text-lg text-[#3D5266] leading-relaxed">
                  {content.overview.map((paragraph) => (
                    <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-[8px] border border-[#0B2A4A]/15 bg-white/70 p-6 sm:p-8">
                  <h3 className="font-display text-xl sm:text-2xl font-medium text-[#0B2A4A]">
                    Why patients choose this care
                  </h3>
                  <ul className="mt-6 space-y-4">
                    {content.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#3D5266]">
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1AA3A5]/15 text-[#0E8385]">
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="treatment-process" className="border-y border-[#D9EFEF]/10">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20 lg:py-24">
            <p className="text-xs font-sans tracking-[0.2em] uppercase text-[#25D0D2]">
              What to expect
            </p>
            <h2
              className="mt-3 font-display font-medium leading-[1.12] tracking-tight text-white"
              style={{ fontSize: 'clamp(1.8rem, 3vw, 2.75rem)' }}
            >
              Step-by-step treatment journey
            </h2>

            <ol className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {content.process.map((step, index) => (
                <li
                  key={step.title}
                  className="rounded-[8px] border border-[#D9EFEF]/12 bg-[#071C33]/60 p-6"
                >
                  <span className="font-display text-2xl text-[#25D0D2]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-3 font-display text-lg sm:text-xl font-medium text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-[#D9EFEF]/75 leading-relaxed">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Aftercare */}
        <section className="bg-[#EEF5F6] text-[#0B2A4A]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20">
            <h2
              className="font-display font-medium leading-[1.12] tracking-tight"
              style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)' }}
            >
              Aftercare &amp; recovery guidance
            </h2>
            <ul className="mt-8 grid sm:grid-cols-2 gap-4">
              {content.aftercare.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-[6px] border border-[#0B2A4A]/12 bg-white/70 p-5 text-sm sm:text-base text-[#3D5266]"
                >
                  <Check className="w-4 h-4 text-[#0E8385] shrink-0 mt-1" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQs (SSR-accessible for Google & answer engines) */}
        <section id="treatment-faqs" className="border-t border-[#D9EFEF]/10">
          <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20 lg:py-24">
            <p className="text-xs font-sans tracking-[0.2em] uppercase text-[#25D0D2]">
              Patient questions
            </p>
            <h2
              className="mt-3 font-display font-medium leading-[1.12] tracking-tight text-white"
              style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)' }}
            >
              Frequently asked questions
            </h2>

            <div className="mt-8 divide-y divide-[#D9EFEF]/15 border-y border-[#D9EFEF]/15">
              {content.faqs.map((faq) => (
                <details key={faq.question} className="group py-5">
                  <summary className="cursor-pointer list-none flex items-center justify-between gap-4 text-base sm:text-lg font-medium text-white marker:hidden">
                    <span>{faq.question}</span>
                    <span className="text-[#25D0D2] text-xl leading-none group-open:rotate-45 transition-transform">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 pr-8 text-sm sm:text-base text-[#D9EFEF]/80 leading-relaxed">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Branches & directions */}
        <section id="locations" className="bg-[#071C33]/70 border-y border-[#D9EFEF]/10">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20">
            <h2
              className="font-display font-medium leading-[1.12] tracking-tight text-white"
              style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)' }}
            >
              Book {content.h1.toLowerCase()} at our clinics
            </h2>
            <p className="mt-3 text-base text-[#D9EFEF]/75 max-w-[65ch]">
              Consultations are available at both branches. Call or WhatsApp{' '}
              <a
                href={`tel:${CLINIC_INFO.phoneRaw}`}
                className="text-[#25D0D2] hover:underline"
              >
                {CLINIC_INFO.phone}
              </a>{' '}
              to schedule your visit.
            </p>

            <div className="mt-8 grid md:grid-cols-2 gap-5">
              {CLINIC_LIST.map((clinic) => (
                <div
                  key={clinic.id}
                  className="rounded-[8px] border border-[#D9EFEF]/12 bg-[#0B2A4A] p-6"
                >
                  <p className="text-xs uppercase tracking-[0.16em] text-[#25D0D2]">
                    {clinic.roleBadge}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-medium text-white">
                    {clinic.name}
                  </h3>
                  <p className="mt-3 text-sm text-[#D9EFEF]/80 leading-relaxed">
                    {clinic.address}
                  </p>
                  <p className="mt-2 text-sm text-[#D9EFEF]/70">
                    {clinic.scheduleRows[0]?.days}: {clinic.scheduleRows[0]?.hours}
                  </p>
                  <a
                    href={clinic.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#25D0D2] hover:text-white transition-colors"
                  >
                    Get Directions
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <TreatmentPageActions
                treatmentId={content.treatmentId}
                treatmentSlug={content.slug}
                treatmentTitle={content.h1}
                whatsappHref={whatsappHref}
              />
            </div>
            <p className="mt-4 text-xs text-[#D9EFEF]/50">
              {CLINICS_CONFIG.kharghar.name} · {CLINIC_INFO.leadDoctors} (
              {CLINIC_INFO.credentials.fullLine})
            </p>
          </div>
        </section>

        {/* Related treatment pages (internal linking) */}
        <section>
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-display text-xl sm:text-2xl font-medium text-white">
                Explore related treatments
              </h2>
              <Link
                href="/#advance-treatments"
                className="inline-flex items-center gap-1.5 text-sm text-[#25D0D2] hover:text-white transition-colors"
              >
                <span>All 10 treatments</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              {content.relatedSlugs.map((relatedSlug) => {
                const related = getTreatmentPage(relatedSlug);
                if (!related) return null;
                return (
                  <Link
                    key={relatedSlug}
                    href={`/treatments/${relatedSlug}`}
                    className="group rounded-[8px] border border-[#D9EFEF]/12 bg-[#071C33]/60 p-5 hover:border-[#25D0D2]/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1AA3A5]"
                  >
                    <span className="font-display text-lg text-white group-hover:text-[#25D0D2] transition-colors">
                      {related.h1}
                    </span>
                    <p className="mt-1.5 text-sm text-[#D9EFEF]/70 line-clamp-2">
                      {related.metaDescription}
                    </p>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
