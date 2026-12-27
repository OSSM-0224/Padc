'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { TrustVideo } from '../data/trustVideos';
import { TrustCard } from './TrustCard';
import { useAudio } from '../context/AudioContext';
import { useMediaQuery } from '../hooks/useMediaQuery';

export interface VideoShowcaseProps {
  sectionId: string;
  heading: string;
  intro: string;
  videos: TrustVideo[];
  backgroundColor?: string;
  className?: string;
}

export const VideoShowcase: React.FC<VideoShowcaseProps> = ({
  sectionId,
  heading,
  intro,
  videos,
  backgroundColor = 'bg-[#0B2A4A]',
  className = '',
}) => {
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const { activeVideoId, setActiveVideoId } = useAudio();
  const [isInView, setIsInView] = useState<boolean>(true);
  const sectionRef = useRef<HTMLElement | null>(null);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    containScroll: 'trimSnaps',
    loop: false,
  });

  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    const index = emblaApi.selectedScrollSnap();
    setSelectedIndex(index);
    const activeVideo = videos[index];
    if (activeVideo) {
      setActiveVideoId(activeVideo.id, activeVideo.title, activeVideo.specialistName);
    }
  }, [emblaApi, setActiveVideoId, videos]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi, onSelect]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleActivate = (id: string) => {
    const targetVideo = videos.find((v) => v.id === id);
    if (targetVideo) {
      setActiveVideoId(targetVideo.id, targetVideo.title, targetVideo.specialistName);
    } else {
      setActiveVideoId(id);
    }

    if (!isDesktop && emblaApi) {
      const idx = videos.findIndex((v) => v.id === id);
      if (idx !== -1) {
        emblaApi.scrollTo(idx);
      }
    }
  };

  const isSectionActive = videos.some((v) => v.id === activeVideoId);

  return (
    <section
      ref={sectionRef}
      id={sectionId}
      aria-labelledby={`${sectionId}-heading`}
      className={`relative ${backgroundColor} text-white py-16 sm:py-20 lg:py-28 overflow-hidden select-none ${className}`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header: H2 + 1 short sentence */}
        <header className="mb-8 sm:mb-10 lg:mb-14 text-left">
          <h2
            id={`${sectionId}-heading`}
            className="font-display text-white text-[26px] min-[400px]:text-[28px] sm:text-[34px] lg:text-[40px] leading-[1.12] tracking-[-0.01em] max-w-[28ch]"
          >
            {heading}
          </h2>

          <p className="mt-4 text-[15px] sm:text-[16px] text-[#D9EFEF]/80 font-sans max-w-[48ch] leading-relaxed">
            {intro}
          </p>
        </header>

        {/* Desktop View: 3 cards side by side */}
        {isDesktop ? (
          <div
            className="flex items-start gap-6 w-full"
            role="region"
            aria-label={`${heading} video showcase`}
          >
            {videos.map((video) => (
              <TrustCard
                key={video.id}
                video={video}
                isActive={activeVideoId === video.id}
                isAnyActive={isSectionActive}
                isDesktop={true}
                isInView={isInView}
                onActivate={handleActivate}
              />
            ))}
          </div>
        ) : (
          /* Mobile & Tablet View: Embla Carousel with equal-height slides */
          <div className="w-full" role="region" aria-label={`${heading} carousel`}>
            <div className="overflow-hidden -mx-4 px-4 sm:-mx-6 sm:px-6" ref={emblaRef}>
              <div className="flex touch-pan-y items-stretch -ml-4 sm:-ml-6">
                {videos.map((video) => (
                  <div
                    key={video.id}
                    className="flex-[0_0_88%] min-[480px]:flex-[0_0_76%] sm:flex-[0_0_54%] md:flex-[0_0_46%] min-w-0 pl-4 sm:pl-6 h-full flex flex-col"
                  >
                    <TrustCard
                      video={video}
                      isActive={activeVideoId === video.id}
                      isAnyActive={isSectionActive}
                      isDesktop={false}
                      isInView={isInView}
                      onActivate={handleActivate}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Mobile Carousel Pagination Dots */}
            <div
              className="flex items-center justify-start gap-2 mt-6"
              role="tablist"
              aria-label="Treatment video slides"
            >
              {videos.map((v, index) => {
                const isSelected = selectedIndex === index;
                return (
                  <button
                    key={v.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Slide ${index + 1}: ${v.title}`}
                    onClick={() => emblaApi?.scrollTo(index)}
                    className="flex items-center justify-center w-8 h-8 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1AA3A5] cursor-pointer"
                  >
                    <span
                      className={`block rounded-full transition-all duration-200 ${
                        isSelected
                          ? 'w-6 h-2 bg-[#1AA3A5]'
                          : 'w-2 h-2 bg-white/30 hover:bg-white/50'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
