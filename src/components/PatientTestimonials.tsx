'use client';

import React, { useState, useEffect, useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { motion } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, ExternalLink, Quote } from 'lucide-react';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';
import { CLINICS_CONFIG } from '../data/clinics.config';
import { PATIENT_TESTIMONIALS, TestimonialItem } from '../data/testimonials';

export type { TestimonialItem };

export const PatientTestimonials: React.FC = () => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    containScroll: 'trimSnaps',
    loop: false,
  });

  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);
  const [canScrollPrev, setCanScrollPrev] = useState<boolean>(false);
  const [canScrollNext, setCanScrollNext] = useState<boolean>(true);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    setScrollSnaps(emblaApi.scrollSnapList());
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', () => {
      setScrollSnaps(emblaApi.scrollSnapList());
      onSelect();
    });
  }, [emblaApi, onSelect]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="scroll-mt-24 py-16 lg:py-24 bg-transparent text-white relative overflow-hidden border-b border-white/10 select-none"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        {/* Section Header + Carousel Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 lg:mb-12">
          <header className="text-left">
            <div className="inline-flex items-center gap-2 mb-3">
              <span
                className="w-2 h-2 rounded-full bg-[#0bbcce]"
                aria-hidden="true"
              />
              <span className="text-xs font-sans uppercase tracking-[0.14em] text-[#0bbcce] font-semibold">
                PATIENT STORIES
              </span>
            </div>

            <h2 id="testimonials-heading" className="heading-h2 max-w-[18ch]">
              What our patients say about their smiles
            </h2>

            <p className="mt-4 body-copy">
              Verified experiences from patients treated by Dr. Tanvi Patil and Dr. Piyush Patil.
            </p>
          </header>

          {/* Right Header Controls: Google Reviews Badge + Prev/Next Buttons */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={CLINICS_CONFIG.kharghar.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-4 py-2 rounded-full bg-[#0B2A4A] border border-[#0bbcce]/40 text-sm font-sans text-white hover:border-[#0bbcce] transition-colors inline-flex items-center gap-2"
            >
              <Star
                className="w-4 h-4 text-[#0bbcce] fill-current"
                aria-hidden="true"
              />
              <span className="font-medium">Google Reviews</span>
              <ExternalLink
                className="w-3.5 h-3.5 text-[#0bbcce]"
                aria-hidden="true"
              />
            </a>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={scrollPrev}
                disabled={!canScrollPrev}
                aria-label="Previous testimonials"
                className="w-11 h-11 rounded-full bg-[#0B2A4A] border border-white/15 flex items-center justify-center text-white hover:border-[#0bbcce] hover:text-[#0bbcce] disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0bbcce]"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={scrollNext}
                disabled={!canScrollNext}
                aria-label="Next testimonials"
                className="w-11 h-11 rounded-full bg-[#0B2A4A] border border-white/15 flex items-center justify-center text-white hover:border-[#0bbcce] hover:text-[#0bbcce] disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0bbcce]"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Embla Carousel / Responsive 3-Column Grid */}
        <div
          className="overflow-hidden -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0"
          ref={emblaRef}
          role="region"
          aria-label="Patient testimonials carousel"
        >
          <div className="flex touch-pan-y -ml-4 sm:-ml-6">
            {PATIENT_TESTIMONIALS.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="flex-[0_0_88%] min-[480px]:flex-[0_0_76%] sm:flex-[0_0_50%] lg:flex-[0_0_33.3333%] min-w-0 pl-4 sm:pl-6"
              >
                <article className="h-full rounded-2xl bg-[#0B2A4A]/85 border border-white/10 hover:border-[#0bbcce]/45 p-5 sm:p-6 flex flex-col justify-between transition-colors duration-200 backdrop-blur-md">
                  <div>
                    {/* Top Meta: 5 Stars + Treatment Label */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <div
                        className="flex items-center gap-1 text-[#0bbcce]"
                        aria-label="5 out of 5 stars"
                      >
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-4 h-4 fill-current"
                            aria-hidden="true"
                          />
                        ))}
                      </div>

                      <span className="text-xs sm:text-sm font-sans text-[#0bbcce] font-medium">
                        {item.treatment}
                      </span>
                    </div>

                    {/* Patient Quote */}
                    <div className="relative">
                      <Quote
                        className="w-5 h-5 text-[#0bbcce]/30 mb-2"
                        aria-hidden="true"
                      />
                      <p className="text-[15px] sm:text-base text-white/85 font-sans leading-[1.6] text-left">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                    </div>
                  </div>

                  {/* Attribution Footer */}
                  <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-end justify-between gap-x-3 gap-y-1 text-left">
                    <div className="min-w-0">
                      <h3 className="font-display text-base sm:text-lg text-white font-medium truncate">
                        {item.patientName}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/65 font-sans truncate">
                        {item.patientMeta}
                      </p>
                    </div>

                    <span className="text-xs sm:text-sm text-white/75 font-sans shrink-0">
                      {item.specialist}
                    </span>
                  </div>
                </article>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Pagination Dots */}
        {scrollSnaps.length > 1 && (
          <div
            className="flex items-center justify-start gap-2 mt-6"
            role="tablist"
            aria-label="Testimonial slides"
          >
            {scrollSnaps.map((_, index) => {
              const isSelected = selectedIndex === index;
              return (
                <button
                  key={index}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`Go to testimonial group ${index + 1}`}
                  onClick={() => emblaApi?.scrollTo(index)}
                  className="flex items-center justify-center w-8 h-8 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0bbcce] cursor-pointer"
                >
                  <span
                    className={`block rounded-full transition-all duration-200 ${
                      isSelected
                        ? 'w-6 h-2 bg-[#0bbcce]'
                        : 'w-2 h-2 bg-white/30 hover:bg-white/50'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default PatientTestimonials;
