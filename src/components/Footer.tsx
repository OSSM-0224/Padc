'use client';

import React from 'react';
import { ClinicsSection } from './ClinicsSection';
import BeamWordmarkFooter, {
  FooterColumn,
  FooterCredit,
  FooterSocial,
} from './ui/beam-wordmark-footer';
import { CLINIC_INFO } from '../data/clinic';
import { CLINICS_CONFIG } from '../data/clinics.config';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';

interface FooterProps {
  onBookClick?: () => void;
  onKalyanModalClick?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onBookClick,
  onKalyanModalClick,
}) => {
  const prefersReducedMotion = usePrefersReducedMotion();

  const handleFooterLinkClick = (_label: string, href?: string) => {
    if (!href) return;

    if (href === '#book-appointment') {
      onBookClick?.();
      return;
    }

    if (href === '#kalyan-modal') {
      onKalyanModalClick?.();
      return;
    }

    if (href.startsWith('#')) {
      const target = document.querySelector(href);
      if (target) {
        const headerOffset = 80;
        const elementPosition =
          target.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = elementPosition - headerOffset;
        window.scrollTo({
          top: offsetPosition,
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
        });
      }
    }
  };

  const footerActions: FooterSocial[] = [
    {
      label: 'Book Appointment',
      href: '#book-appointment',
      icon: (
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3.5" y="4.5" width="17" height="16" rx="2.5" />
          <path d="M8 2.5v4M16 2.5v4M3.5 9.5h17" />
        </g>
      ),
    },
    {
      label: `Call ${CLINIC_INFO.phone}`,
      href: `tel:${CLINIC_INFO.phoneRaw}`,
      icon: (
        <path
          d="M5.4 4.5h3.1l1.5 3.8-1.9 1.5a12.5 12.5 0 0 0 6.1 6.1l1.5-1.9 3.8 1.5v3.1a1.8 1.8 0 0 1-2 1.8C10 19.8 4.2 14 3.6 6.5a1.8 1.8 0 0 1 1.8-2Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ),
    },
    {
      label: 'WhatsApp Clinic',
      href: CLINICS_CONFIG.kharghar.whatsappUrl,
      icon: (
        <path
          d="M12 3.5a8.5 8.5 0 0 0-7.3 12.9L3.5 20.5l4.3-1.1A8.5 8.5 0 1 0 12 3.5Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ),
    },
    {
      label: 'Google Reviews',
      href: CLINICS_CONFIG.kharghar.googleReviewsUrl,
      icon: (
        <path
          d="m12 3.8 2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4-3.9-3.8 5.4-.8L12 3.8Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ),
    },
  ];

  const footerCredits: FooterCredit[] = [
    {
      lead: 'Led by ',
      label: CLINIC_INFO.leadDoctors,
    },
    {
      label: CLINIC_INFO.credentials.fullLine,
    },
    {
      lead: 'Hours: ',
      label: CLINIC_INFO.timings.plain,
    },
    {
      lead: 'Kharghar · ',
      label: 'Also at Kalyan East Clinic',
      href: '#kalyan-modal',
    },
  ];

  const footerColumns: FooterColumn[] = [
    {
      title: 'Treatments & Care',
      links: [
        { label: 'Orthodontic Videos', href: '#trust-showcase' },
        { label: 'Dental Implant Videos', href: '#implant-videos' },
        { label: 'Advance Treatments', href: '#advance-treatments' },
        { label: 'Smile Gallery', href: '#gallery' },
        { label: 'Patient Reviews', href: '#testimonials' },
      ],
    },
    {
      title: 'Clinic & Booking',
      links: [
        { label: 'Book Appointment', href: '#book-appointment' },
        { label: 'Clinics & Directions', href: '#location' },
        { label: 'Kalyan East Clinic', href: '#kalyan-modal' },
        { label: 'Frequently Asked Questions', href: '#faq' },
        { label: 'Google Reviews', href: CLINICS_CONFIG.kharghar.googleReviewsUrl },
      ],
    },
  ];

  return (
    <div className="bg-transparent text-white font-sans">
      {/* Clinics & Interactive OpenStreetMap Section */}
      <ClinicsSection onBookClick={onBookClick} />

      {/* Beam Wordmark Footer */}
      <BeamWordmarkFooter
        brand={CLINIC_INFO.name}
        wordmark="Dr. Patil's"
        company={CLINIC_INFO.name}
        socials={footerActions}
        credits={footerCredits}
        columns={footerColumns}
        onLinkClick={handleFooterLinkClick}
        background="#051424"
        ink="#EEF5F6"
        muted="#94B3C4"
        accent="#1AA3A5"
        wordTop="#144B73"
        wordFoot="#071A2F"
        fontSans="'Instrument Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
        fontWordmark="'Fraunces', Georgia, serif"
        wordWeight={500}
        cut={0.14}
        seamlessTop
      />
    </div>
  );
};
