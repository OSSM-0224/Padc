'use client';

import React, { useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { BookingModal } from './BookingModal';
import { trackEvent } from '../lib/analytics';

interface TreatmentPageActionsProps {
  treatmentId: string;
  treatmentSlug: string;
  treatmentTitle: string;
  whatsappHref: string;
  variant?: 'primary' | 'compact';
}

export const TreatmentPageActions: React.FC<TreatmentPageActionsProps> = ({
  treatmentId,
  treatmentSlug,
  treatmentTitle,
  whatsappHref,
  variant = 'primary',
}) => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const handleBookClick = () => {
    trackEvent('book_appointment_click', {
      treatment_slug: treatmentSlug,
      treatment_name: treatmentTitle,
      source: 'treatment_page',
    });
    setIsBookingOpen(true);
  };

  const handleWhatsAppClick = () => {
    trackEvent('whatsapp_click', {
      treatment_slug: treatmentSlug,
      treatment_name: treatmentTitle,
      source: 'treatment_page',
    });
  };

  const buttonSize =
    variant === 'compact'
      ? 'px-5 py-2.5 text-sm'
      : 'px-7 py-3.5 text-sm sm:text-base';

  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleBookClick}
          className={`inline-flex items-center gap-2 rounded-full bg-[#1AA3A5] text-[#051424] font-sans font-semibold hover:bg-[#25D0D2] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CE0E2] ${buttonSize}`}
        >
          <span>Book Appointment</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleWhatsAppClick}
          className={`inline-flex items-center gap-2 rounded-full border border-[#D9EFEF]/35 text-[#D9EFEF] font-sans font-medium hover:border-[#25D0D2] hover:text-white transition-colors ${buttonSize}`}
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span>WhatsApp Us</span>
        </a>
      </div>

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        initialTreatmentId={treatmentId}
      />
    </>
  );
};
