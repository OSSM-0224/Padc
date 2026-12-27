'use client';

import React, { useState } from 'react';
import { ChevronDown, Phone, MessageSquare, Calendar } from 'lucide-react';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';
import { CLINIC_FAQS } from '../data/faqs';

export const FAQAccordion: React.FC<{ onBookClick?: () => void }> = ({
  onBookClick,
}) => {
  const [openId, setOpenId] = useState<string | null>('faq-1');
  const prefersReducedMotion = usePrefersReducedMotion();

  const toggleFAQ = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-24 py-16 sm:py-20 lg:py-24 bg-[#071A2F]/80 backdrop-blur-md text-white relative overflow-hidden border-b border-white/10"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column (5 cols): Header + Direct Support Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6 text-left">
            <div>
              <div className="inline-flex items-center gap-2 mb-3">
                <span
                  className="w-2 h-2 rounded-full bg-[#0bbcce]"
                  aria-hidden="true"
                />
                <span className="text-xs font-sans uppercase tracking-[0.14em] text-[#0bbcce] font-semibold">
                  PATIENT FAQ
                </span>
              </div>

              <h2 id="faq-heading" className="heading-h2 max-w-[18ch]">
                Common questions about orthodontic care
              </h2>

              <p className="mt-4 body-copy">
                Straightforward answers on clear aligners, braces, timelines, and appointments from our specialists.
              </p>
            </div>

            {/* Direct Specialist Help Card */}
            <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 sm:p-6 space-y-4 backdrop-blur-md">
              <h3 className="font-display text-xl text-white font-medium">
                Have a specific question about your smile?
              </h3>
              <p className="text-sm text-white/75 font-sans leading-relaxed">
                Speak directly with our clinic coordinator or book a 3D digital scan with Dr. Tanvi &amp; Dr. Piyush Patil.
              </p>

              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
                {onBookClick && (
                  <button
                    type="button"
                    onClick={onBookClick}
                    className="w-full sm:w-auto justify-center min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0bbcce] text-[#071A2F] text-sm font-sans font-semibold hover:bg-white active:scale-[0.98] transition-all cursor-pointer inline-flex items-center gap-2"
                  >
                    <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Book Appointment</span>
                  </button>
                )}

                <a
                  href="tel:+919820820316"
                  className="flex-1 sm:flex-initial justify-center min-h-[44px] px-4 py-2.5 rounded-xl border border-white/20 text-white/90 hover:border-[#0bbcce] hover:text-[#0bbcce] active:scale-[0.98] text-sm font-sans font-medium transition-all inline-flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 text-[#0bbcce] shrink-0" aria-hidden="true" />
                  <span>Call Clinic</span>
                </a>

                <a
                  href="https://wa.me/919820820316?text=Hello%20Dr.%20Patil%27s%20Advanced%20Dental%20Care%2C%20I%20have%20a%20question%20about%20dental%20treatment."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial justify-center min-h-[44px] px-4 py-2.5 rounded-xl border border-white/20 text-white/90 hover:border-[#0bbcce] hover:text-[#0bbcce] active:scale-[0.98] text-sm font-sans font-medium transition-all inline-flex items-center gap-2"
                >
                  <MessageSquare
                    className="w-4 h-4 text-[#0bbcce] shrink-0"
                    aria-hidden="true"
                  />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column (7 cols): Accordion Items */}
          <div className="lg:col-span-7 space-y-3.5">
            {CLINIC_FAQS.map((faq) => {
              const isOpen = openId === faq.id;
              const contentId = `faq-content-${faq.id}`;
              const buttonId = `faq-button-${faq.id}`;

              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl transition-all duration-200 border backdrop-blur-md ${
                    isOpen
                      ? 'bg-white/[0.05] border-[#0bbcce] shadow-[0_0_24px_rgba(11,188,206,0.14)]'
                      : 'bg-white/[0.03] border-white/10 hover:border-white/25 hover:bg-white/[0.04]'
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      onClick={() => toggleFAQ(faq.id)}
                      aria-expanded={isOpen}
                      aria-controls={contentId}
                      className="w-full text-left p-4 sm:p-6 flex items-center justify-between gap-3 sm:gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0bbcce] rounded-2xl"
                    >
                      <span className="font-display text-base sm:text-lg lg:text-xl text-white font-medium leading-snug pr-1 sm:pr-2">
                        {faq.question}
                      </span>

                      <span
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border transition-all duration-200 ${
                          isOpen
                            ? 'bg-[#0bbcce] text-[#071A2F] border-[#0bbcce] rotate-180'
                            : 'bg-[#071A2F]/80 text-[#0bbcce] border-white/15'
                        }`}
                        aria-hidden="true"
                      >
                        <ChevronDown className="w-4 h-4" />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={contentId}
                    role="region"
                    aria-labelledby={buttonId}
                    aria-hidden={!isOpen}
                    inert={!isOpen || undefined}
                    className={`grid ${
                      prefersReducedMotion
                        ? ''
                        : 'transition-[grid-template-rows,opacity] duration-200 ease-out'
                    } ${
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-4 sm:px-6 pb-5 sm:pb-6 pt-3.5 sm:pt-4 text-sm sm:text-base text-white/80 font-sans leading-relaxed border-t border-white/10">
                        <p>{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
