'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { ADVANCE_TREATMENTS } from '../data/advanceTreatments';
import { TREATMENT_PAGES } from '../data/treatmentPages';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';

interface AdvanceTreatmentsProps {
  onBookClick?: () => void;
}

export const AdvanceTreatments: React.FC<AdvanceTreatmentsProps> = ({ onBookClick }) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [activeId, setActiveId] = useState<string>(ADVANCE_TREATMENTS[0].id);
  const [mobileExpandedId, setMobileExpandedId] = useState<string | null>(ADVANCE_TREATMENTS[0].id);

  const toggleMobileAccordion = (id: string) => {
    setMobileExpandedId((prev) => (prev === id ? null : id));
    setActiveId(id);
  };

  return (
    <section
      id="advance-treatments"
      aria-labelledby="advance-treatments-heading"
      className="scroll-mt-20 py-16 sm:py-20 lg:py-28 bg-[#EEF5F6] text-[#0B2A4A] relative overflow-x-clip border-b border-[#0B2A4A]/10"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* ============================================================== */}
        {/* DESKTOP LAYOUT (5/7 split, sticky left)                        */}
        {/* ============================================================== */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:gap-12 xl:gap-16 items-start">
          {/* LEFT COLUMN: Sticky Preview Panel (cols 1-5, sticky at top 120px) */}
          <div className="lg:col-span-5 lg:sticky lg:top-[120px] self-start space-y-6">
            <header className="text-left">
              <h2
                id="advance-treatments-heading"
                className="font-display font-medium text-[#0B2A4A] leading-[1.12] tracking-tight"
                style={{ fontSize: 'clamp(2rem, 3.4vw, 3rem)' }}
              >
                Comprehensive Dental Expertise
              </h2>
              <p className="mt-3 text-[24px] font-sans text-[#3D5266]">
                All in one place
              </p>
            </header>

            {/* Large Preview Panel: 4:5 ratio, 6px radius, 400ms crossfade */}
            <div className="relative aspect-[4/5] w-full rounded-[6px] overflow-hidden bg-[#0B2A4A] shadow-[0_12px_36px_rgba(11,42,74,0.12)] border border-[#0B2A4A]/15">
              {ADVANCE_TREATMENTS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <div
                    key={item.id}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 w-full h-full ${
                      prefersReducedMotion
                        ? isActive
                          ? 'opacity-100 z-10'
                          : 'opacity-0 z-0 pointer-events-none'
                        : `transition-opacity duration-400 ease-in-out ${
                            isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                          }`
                    }`}
                  >
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.alt || item.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      /* Clean Navy 900 panel with a thin teal arch line and Fraunces title */
                      <div className="w-full h-full bg-[#0B2A4A] p-8 flex flex-col justify-between relative overflow-hidden text-white">
                        <svg
                          className="absolute inset-0 w-full h-full pointer-events-none"
                          viewBox="0 0 400 500"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M 50,450 C 50,140 350,120 370,470"
                            stroke="#1AA3A5"
                            strokeWidth="1.5"
                            strokeOpacity="0.6"
                            strokeLinecap="round"
                          />
                        </svg>

                        <div className="relative z-10 text-xs font-sans tracking-widest text-[#1AA3A5] uppercase">
                          Specialist Care
                        </div>

                        <div className="relative z-10 my-auto">
                          <h3 className="font-display text-3xl xl:text-4xl text-white font-medium tracking-tight">
                            {item.title}
                          </h3>
                          <p className="mt-3 text-sm text-[#D9EFEF]/80 font-sans max-w-[28ch]">
                            {item.description}
                          </p>
                        </div>

                        <div className="relative z-10 text-xs font-sans text-white/50">
                          Dr. Patil&apos;s Advanced Dental Care
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN: Single-column list of 10 rows (cols 6-12) */}
          <div className="lg:col-span-7 flex flex-col">
            <ul
              className="divide-y divide-[#0B2A4A]/[0.12] border-t border-b border-[#0B2A4A]/[0.12]"
              aria-label="Comprehensive dental treatments"
            >
              {ADVANCE_TREATMENTS.map((item) => {
                const isActive = activeId === item.id;
                const hasDetailPage = Boolean(item.slug && TREATMENT_PAGES[item.slug]);
                const rowContent = (
                  <div
                    className={`flex flex-col transition-transform duration-300 ease-out ${
                      prefersReducedMotion ? '' : isActive ? 'translate-x-2' : 'translate-x-0'
                    }`}
                  >
                    {/* Treatment Title: Fraunces 1.5rem-1.75rem, Navy */}
                    <span className="font-display text-[1.5rem] lg:text-[1.75rem] font-medium leading-[1.2] text-[#0B2A4A] tracking-tight">
                      {item.title}
                    </span>

                    {/* Descriptor: 15px, #3D5266, 60% opacity by default, 100% when active */}
                    <span
                      className={`mt-1.5 text-[15px] font-sans text-[#3D5266] transition-opacity duration-300 ${
                        isActive ? 'opacity-100' : 'opacity-60'
                      }`}
                    >
                      {item.description}
                    </span>

                    {hasDetailPage && (
                      <span className="mt-2 inline-flex items-center gap-1 text-xs font-sans font-medium text-[#0E8385]">
                        View treatment details
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    )}
                  </div>
                );

                return (
                  <li
                    key={item.id}
                    tabIndex={hasDetailPage ? undefined : 0}
                    role={hasDetailPage ? undefined : 'button'}
                    aria-pressed={hasDetailPage ? undefined : isActive}
                    onMouseEnter={() => setActiveId(item.id)}
                    onFocus={() => setActiveId(item.id)}
                    className={`group relative py-7 px-2 rounded-[4px] transition-all ${
                      hasDetailPage
                        ? ''
                        : 'cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1AA3A5]'
                    }`}
                  >
                    {hasDetailPage ? (
                      <Link
                        href={`/treatments/${item.slug}`}
                        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1AA3A5] rounded-[4px]"
                      >
                        {rowContent}
                      </Link>
                    ) : (
                      rowContent
                    )}

                    {/* Active state: 2px teal line sweeps in under the row from left to right */}
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-0 left-0 right-0 h-[2px] bg-[#1AA3A5] transition-transform duration-300 ease-out origin-left ${
                        prefersReducedMotion
                          ? isActive
                            ? 'opacity-100'
                            : 'opacity-0'
                          : isActive
                          ? 'scale-x-100 opacity-100'
                          : 'scale-x-0 opacity-0'
                      }`}
                    />
                  </li>
                );
              })}
            </ul>

            {/* Last element below list: "Book Appointment" text-style button (outline navy) */}
            <div className="mt-8 pt-2">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#0B2A4A] text-[#0B2A4A] text-sm font-sans font-medium hover:bg-[#0B2A4A] hover:text-white transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1AA3A5]"
              >
                <span>Book Appointment</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* MOBILE & TABLET LAYOUT (Accordion, no sticky panel)            */}
        {/* ============================================================== */}
        <div className="block lg:hidden">
          <header className="text-left mb-7 sm:mb-8">
            <h2
              className="font-display font-medium text-[#0B2A4A] leading-[1.15] tracking-tight text-[26px] min-[400px]:text-3xl sm:text-4xl"
            >
              Comprehensive Dental Expertise
            </h2>
            <p className="mt-2 text-base sm:text-lg font-sans text-[#3D5266]">
              All in one place
            </p>
          </header>

          <div
            className="divide-y divide-[#0B2A4A]/[0.12] border-t border-b border-[#0B2A4A]/[0.12]"
            role="region"
            aria-label="Mobile treatments accordion"
          >
            {ADVANCE_TREATMENTS.map((item) => {
              const isOpen = mobileExpandedId === item.id;
              const hasDetailPage = Boolean(item.slug && TREATMENT_PAGES[item.slug]);
              return (
                <div key={item.id} className="py-1.5 sm:py-2">
                  {/* Tap Target (at least 56px high) */}
                  <button
                    type="button"
                    onClick={() => toggleMobileAccordion(item.id)}
                    aria-expanded={isOpen}
                    className="w-full min-h-[56px] py-3 sm:py-3.5 flex items-center justify-between text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1AA3A5] rounded-[4px]"
                  >
                    <span className="font-display text-[1.15rem] min-[400px]:text-[1.25rem] sm:text-[1.375rem] font-medium text-[#0B2A4A] tracking-tight pr-4">
                      {item.title}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 stroke-[1.5] text-[#0B2A4A] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : 'rotate-0'
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {/* Expanded Content */}
                  {isOpen && (
                    <div className="pb-6 pt-1 space-y-4">
                      {/* Descriptor */}
                      <p className="text-[15px] font-sans text-[#3D5266]">
                        {item.description}
                      </p>

                      {hasDetailPage && (
                        <Link
                          href={`/treatments/${item.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-sans font-medium text-[#0E8385] underline underline-offset-4"
                        >
                          <span>View treatment details</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                      )}

                      {/* 16:10 Image or Fallback Navy 900 panel */}
                      <div className="relative aspect-[16/10] w-full rounded-[6px] overflow-hidden bg-[#0B2A4A] border border-[#0B2A4A]/15 shadow-sm">
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.alt || item.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-[#0B2A4A] p-6 flex flex-col justify-between relative overflow-hidden text-white">
                            <svg
                              className="absolute inset-0 w-full h-full pointer-events-none"
                              viewBox="0 0 320 200"
                              fill="none"
                              aria-hidden="true"
                            >
                              <path
                                d="M 30,180 C 30,60 280,50 300,190"
                                stroke="#1AA3A5"
                                strokeWidth="1.5"
                                strokeOpacity="0.6"
                                strokeLinecap="round"
                              />
                            </svg>
                            <span className="text-xs font-sans tracking-widest text-[#1AA3A5] uppercase">
                              Specialist Care
                            </span>
                            <div className="my-auto">
                              <h3 className="font-display text-xl text-white font-medium">
                                {item.title}
                              </h3>
                            </div>
                            <span className="text-xs font-sans text-white/50">
                              Dr. Patil&apos;s Advanced Dental Care
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Book Appointment link */}
                      <div>
                        <button
                          type="button"
                          onClick={onBookClick}
                          className="inline-flex items-center gap-1.5 text-sm font-sans font-medium text-[#0B2A4A] underline underline-offset-4 hover:text-[#1AA3A5] transition-colors cursor-pointer"
                        >
                          <span>Book Appointment</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-7">
            <button
              type="button"
              onClick={onBookClick}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-[#0B2A4A] text-[#0B2A4A] text-sm font-sans font-medium hover:bg-[#0B2A4A] hover:text-white transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1AA3A5]"
            >
              <span>Book Appointment</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
