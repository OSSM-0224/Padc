'use client';

import React from 'react';
import { X } from 'lucide-react';

interface KalyanModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookClick: () => void;
}

export const KalyanModal: React.FC<KalyanModalProps> = ({
  isOpen,
  onClose,
  onBookClick,
}) => {
  if (!isOpen) return null;

  const whatsAppHref = `https://wa.me/919820820316?text=${encodeURIComponent(
    "Hello Dr. Patil's Advanced Dental Care, I would like to book an appointment at your Kalyan East branch."
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#071C33]/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="kalyan-modal-title"
    >
      <div className="relative w-full max-w-lg bg-[#0B2A4A] text-white rounded-[6px] border border-white/15 p-5 sm:p-8 max-h-[92dvh] overflow-y-auto text-left">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-4 right-4 p-2 rounded-full text-white/75 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0bbcce] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 id="kalyan-modal-title" className="heading-h3">
          Kalyan East Clinic
        </h3>

        <p className="mt-4 body-copy">
          Shop No 3, Shiv Durga Apartment, Chinchpada Road (beside Pratik Photo Studio), Kalyan East, Maharashtra 421306
        </p>

        <p className="mt-4 text-sm text-white/75 font-sans">
          Mon–Sat: 10:00 am – 2:00 pm &amp; 5:30 pm – 9:30 pm · +91 98208 20316
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <button
            type="button"
            onClick={() => {
              onClose();
              onBookClick();
            }}
            className="flex-1 py-3 px-6 rounded-full bg-[#0bbcce] text-[#0B2A4A] text-sm font-sans font-medium hover:bg-white transition-colors cursor-pointer"
          >
            Book Appointment
          </button>

          <a
            href={whatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 py-3 px-6 rounded-full border border-white/25 text-white hover:border-[#0bbcce] text-sm font-sans font-medium transition-colors cursor-pointer inline-flex items-center justify-center"
          >
            WhatsApp Kalyan
          </a>
        </div>
      </div>
    </div>
  );
};
