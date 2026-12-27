'use client';

import React from 'react';
import { Phone, MessageSquare, Calendar } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinic';
import { CLINICS_CONFIG } from '../data/clinics.config';

interface MobileActionBarProps {
  onBookClick?: () => void;
}

export const MobileActionBar: React.FC<MobileActionBarProps> = ({
  onBookClick,
}) => {
  return (
    <nav
      aria-label="Quick clinic actions"
      className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-[#071A2F]/95 backdrop-blur-md border-t border-white/15 px-3 pt-2"
      style={{
        paddingBottom: 'calc(8px + env(safe-area-inset-bottom, 0px))',
      }}
    >
      <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
        <a
          href={`tel:${CLINIC_INFO.phoneRaw}`}
          className="min-h-[44px] rounded-full border border-white/15 text-white/90 hover:text-[#0bbcce] hover:border-[#0bbcce]/50 active:scale-[0.98] text-xs font-sans font-medium inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0bbcce]"
        >
          <Phone className="w-3.5 h-3.5 text-[#0bbcce] shrink-0" aria-hidden="true" />
          <span>Call</span>
        </a>

        <a
          href={CLINICS_CONFIG.kharghar.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] rounded-full border border-white/15 text-white/90 hover:text-[#0bbcce] hover:border-[#0bbcce]/50 active:scale-[0.98] text-xs font-sans font-medium inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0bbcce]"
        >
          <MessageSquare
            className="w-3.5 h-3.5 text-[#0bbcce] shrink-0"
            aria-hidden="true"
          />
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={onBookClick}
          className="min-h-[44px] rounded-full bg-[#0bbcce] text-[#071A2F] hover:bg-white active:scale-[0.98] text-xs font-sans font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Book</span>
        </button>
      </div>
    </nav>
  );
};
