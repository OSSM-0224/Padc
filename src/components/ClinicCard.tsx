'use client';

import React from 'react';
import {
  MapPin,
  Clock,
  Phone,
  Navigation,
  Calendar,
  ExternalLink,
} from 'lucide-react';
import { ClinicConfig, ClinicId } from '../data/clinics.config';
import { useOpenStatus } from '../hooks/useOpenStatus';

interface ClinicCardProps {
  clinic: ClinicConfig;
  isActive: boolean;
  onSelect: (id: ClinicId) => void;
  onBookClick?: () => void;
}

export const ClinicCard: React.FC<ClinicCardProps> = ({
  clinic,
  isActive,
  onSelect,
  onBookClick,
}) => {
  const status = useOpenStatus(clinic.id);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect(clinic.id);
    }
  };

  return (
    <div
      role="tab"
      tabIndex={0}
      aria-selected={isActive}
      aria-label={`${clinic.name} — ${clinic.roleBadge}. Click to view on map.`}
      onClick={() => onSelect(clinic.id)}
      onKeyDown={handleKeyDown}
      className={`group relative rounded-2xl p-4 sm:p-6 transition-all duration-300 flex flex-col justify-between h-full cursor-pointer select-none backdrop-blur-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0bbcce] hover:-translate-y-0.5 ${
        isActive
          ? 'bg-white/[0.05] border border-[#0bbcce] shadow-[0_0_32px_rgba(11,188,206,0.18)]'
          : 'bg-white/[0.03] border border-white/10 hover:border-[#0bbcce]/45 hover:bg-white/[0.04]'
      }`}
    >
      {/* Top & Body Content */}
      <div className="space-y-4">
        {/* Top Row: Clinic Name (Serif) + Role Pill */}
        <div className="flex flex-wrap items-start justify-between gap-2">
          <h3 className="font-display text-xl sm:text-2xl text-white font-medium leading-snug">
            {clinic.name}
          </h3>

          <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-sans font-semibold tracking-wide shrink-0 ${
              clinic.isPrimary
                ? 'bg-[#0bbcce] text-[#071A2F]'
                : 'border border-[#0bbcce]/50 text-[#0bbcce] bg-[#0bbcce]/10'
            }`}
          >
            {clinic.roleBadge}
          </span>
        </div>

        {/* Live Status Badge + Rating Chip + Viewing on Map Indicator */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Live IST Status Pill */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#071A2F]/80 border border-white/10 text-xs font-sans">
            <span
              className={`w-2 h-2 rounded-full shrink-0 ${
                status.statusType === 'open'
                  ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]'
                  : status.statusType === 'appointment'
                  ? 'bg-amber-400'
                  : 'bg-amber-500'
              }`}
              aria-hidden="true"
            />
            <span className="text-white/85 font-medium">{status.label}</span>
          </div>

          {/* Google Reviews Chip */}
          {clinic.googleReviewsLabel && clinic.googleReviewsUrl && (
            <a
              href={clinic.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={`View ${clinic.name} reviews on Google`}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#071A2F]/90 border border-[#0bbcce]/35 text-xs font-sans font-medium text-[#0bbcce] hover:bg-[#0bbcce]/15 hover:text-white transition-colors"
            >
              <span>{clinic.googleReviewsLabel}</span>
              <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
            </a>
          )}

          {/* Active Map Indicator */}
          {isActive && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0bbcce]/15 text-[#0bbcce] text-xs font-sans font-medium ml-auto">
              <span
                className="w-1.5 h-1.5 rounded-full bg-[#0bbcce] animate-pulse"
                aria-hidden="true"
              />
              <span>Viewing on map</span>
            </span>
          )}
        </div>

        {/* Address with MapPin Icon */}
        <div className="flex items-start gap-3 pt-1">
          <MapPin
            className="w-4 h-4 text-[#0bbcce] shrink-0 mt-1"
            aria-hidden="true"
          />
          <p className="text-sm sm:text-[15px] text-white/80 leading-relaxed font-sans">
            {clinic.address}
          </p>
        </div>

        {/* Clean Timings Mini-Table with Today Highlighted */}
        <div className="flex items-start gap-3">
          <Clock
            className="w-4 h-4 text-[#0bbcce] shrink-0 mt-2"
            aria-hidden="true"
          />
          <div className="flex-1 rounded-xl bg-[#071A2F]/60 border border-white/10 p-3 space-y-1.5 text-xs sm:text-sm font-sans">
            {clinic.scheduleRows.map((row) => {
              const isTodayRow = row.isSundayRow
                ? status.isSunday
                : !status.isSunday;
              return (
                <div
                  key={row.days}
                  className={`flex flex-wrap items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg transition-colors ${
                    isTodayRow
                      ? 'bg-[#0bbcce]/12 text-white font-medium border border-[#0bbcce]/25'
                      : 'text-white/60'
                  }`}
                >
                  <span className="flex items-center gap-1.5 shrink-0">
                    <span>{row.days}</span>
                    {isTodayRow && (
                      <span className="text-[11px] text-[#0bbcce] font-semibold">
                        (Today)
                      </span>
                    )}
                  </span>
                  <span className="text-left sm:text-right">{row.hours}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer: 3 Action Buttons (Compact Mobile & Tablet: 2-button grid + Book below; Wide Mobile & Desktop: 3 in one row) */}
      <div
        className="mt-6 pt-4 border-t border-white/10 grid grid-cols-2 min-[480px]:grid-cols-3 md:grid-cols-2 xl:grid-cols-3 gap-2.5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 1. Primary CTA: Call */}
        <a
          href={`tel:${clinic.phoneRaw}`}
          aria-label={`Call ${clinic.name} at ${clinic.phone}`}
          className="min-h-[44px] px-3 sm:px-4 py-2.5 rounded-xl bg-[#0bbcce] text-[#071A2F] text-sm font-sans font-semibold hover:bg-white active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 shadow-[0_0_16px_rgba(11,188,206,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Call</span>
        </a>

        {/* 2. Outlined CTA: Directions */}
        <a
          href={clinic.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Get Google Maps directions to ${clinic.name}`}
          className="min-h-[44px] px-3 sm:px-4 py-2.5 rounded-xl border border-white/20 bg-white/[0.02] text-white/90 text-sm font-sans font-medium hover:border-[#0bbcce] hover:text-[#0bbcce] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0bbcce]"
        >
          <Navigation className="w-4 h-4 text-[#0bbcce] shrink-0" aria-hidden="true" />
          <span>Directions</span>
        </a>

        {/* 3. Ghost/Link CTA: Book Appointment */}
        {onBookClick ? (
          <button
            type="button"
            onClick={onBookClick}
            aria-label={`Book appointment at ${clinic.name}`}
            className="col-span-2 min-[480px]:col-span-1 md:col-span-2 xl:col-span-1 min-h-[44px] px-3 py-2.5 rounded-xl text-white/80 hover:text-[#0bbcce] hover:bg-white/[0.04] active:scale-[0.98] text-sm font-sans font-medium transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0bbcce]"
          >
            <Calendar className="w-4 h-4 text-[#0bbcce] shrink-0" aria-hidden="true" />
            <span className="whitespace-nowrap">Book Visit</span>
          </button>
        ) : (
          <a
            href={clinic.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Book appointment via WhatsApp at ${clinic.name}`}
            className="col-span-2 min-[480px]:col-span-1 md:col-span-2 xl:col-span-1 min-h-[44px] px-3 py-2.5 rounded-xl text-white/80 hover:text-[#0bbcce] hover:bg-white/[0.04] active:scale-[0.98] text-sm font-sans font-medium transition-all duration-200 flex items-center justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0bbcce]"
          >
            <Calendar className="w-4 h-4 text-[#0bbcce] shrink-0" aria-hidden="true" />
            <span className="whitespace-nowrap">Book Visit</span>
          </a>
        )}
      </div>
    </div>
  );
};

export default ClinicCard;
