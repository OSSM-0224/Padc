'use client';

import React, { useRef, useEffect } from 'react';
import { TrustVideo } from '../data/trustVideos';
import { PresenterVideo } from './PresenterVideo';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';

interface TrustCardProps {
  video: TrustVideo;
  isActive: boolean;
  isAnyActive: boolean;
  isDesktop: boolean;
  isInView: boolean;
  onActivate: (id: string) => void;
  onDeactivate?: () => void;
}

export const TrustCard: React.FC<TrustCardProps> = ({
  video,
  isActive,
  isAnyActive,
  isDesktop,
  isInView,
  onActivate,
}) => {
  const videoBgRef = useRef<HTMLVideoElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const videoSrc = video.treatmentVideo || video.backgroundVideo;
  const posterSrc = video.treatmentPoster || video.backgroundPoster;

  useEffect(() => {
    const videoEl = videoBgRef.current;
    if (!videoEl) return;

    if (isInView && (!isDesktop || isActive || !isAnyActive)) {
      videoEl.play().catch(() => {});
    } else {
      videoEl.pause();
    }
  }, [isInView, isDesktop, isActive, isAnyActive]);

  const isDimmed = isDesktop && isAnyActive && !isActive;

  return (
    <article
      aria-labelledby={`trust-card-title-${video.id}`}
      className={`group relative flex flex-col h-full min-w-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isDesktop
          ? prefersReducedMotion
            ? 'flex-1 min-w-0'
            : isActive
            ? 'flex-[1.45_1_0%] min-w-0'
            : isAnyActive
            ? 'flex-[1_1_0%] min-w-0'
            : 'flex-[1_1_0%] min-w-0'
          : 'w-full min-w-0'
      }`}
      onMouseEnter={() => {
        if (isDesktop) onActivate(video.id);
      }}
      onClick={() => onActivate(video.id)}
    >
      {/* Video Container (6px radius, no text overlapping presenter, 4:5 portrait on mobile) */}
      <div
        className={`relative w-full rounded-[6px] overflow-hidden bg-[#0B2A4A] border border-white/10 transition-opacity duration-300 select-none flex-shrink-0 ${
          isDesktop ? 'h-[min(60vh,520px)]' : 'aspect-[4/5] w-full'
        } ${isDimmed ? 'opacity-[0.55]' : 'opacity-100'}`}
      >
        {/* Layer 1: Background Video / Poster */}
        <div className="absolute inset-0 w-full h-full" aria-hidden="true">
          {videoSrc ? (
            <video
              ref={videoBgRef}
              src={videoSrc}
              poster={posterSrc}
              loop
              muted
              playsInline
              preload="none"
              className="w-full h-full object-cover"
            />
          ) : (
            <img
              src={posterSrc}
              alt=""
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-[#0B2A4A] via-[#0B2A4A]/30 to-transparent pointer-events-none" />
        </div>

        {/* Layer 2: Transparent Presenter Video */}
        <div
          className={`absolute inset-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isActive && !prefersReducedMotion ? 'scale-[1.02]' : 'scale-100'
          }`}
        >
          <PresenterVideo
            video={video}
            isActive={isActive}
            isInView={isInView}
          />
        </div>
      </div>

      {/* Real HTML text below card with shared min-height to guarantee layout stability on hover/swipe */}
      <div
        className={`pt-5 min-w-0 transition-opacity duration-300 flex-1 flex flex-col justify-start min-h-[14rem] sm:min-h-[14.5rem] lg:min-h-[15rem] ${
          isDimmed ? 'opacity-[0.55]' : 'opacity-100'
        }`}
      >
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onActivate(video.id);
          }}
          onFocus={() => onActivate(video.id)}
          aria-expanded={isActive}
          className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1AA3A5] rounded-[6px] cursor-pointer block w-full min-w-0"
        >
          <div className="relative inline-block max-w-full">
            <h3
              id={`trust-card-title-${video.id}`}
              className="font-display text-[1.35rem] sm:text-[1.5rem] leading-snug text-white break-words"
            >
              {video.title}
            </h3>

            {/* 2px Teal Underline on Active (animated in, 300ms) */}
            <span
              aria-hidden="true"
              className={`block h-[2px] bg-[#1AA3A5] mt-1.5 transition-all duration-300 origin-left ${
                isActive ? 'w-full opacity-100 scale-x-100' : 'w-0 opacity-0 scale-x-0'
              }`}
            />
          </div>
        </button>

        {/* Description: 15px, rgba(255,255,255,.75), line-height 1.6 */}
        <p className="mt-2 text-[15px] leading-relaxed text-white/75 font-sans break-words max-w-[56ch]">
          {video.description}
        </p>

        {/* Bullet Points: 15px, rgba(255,255,255,.8), line-height 1.5, 8px gap, 4px teal dot marker via ::before, left padding 16px */}
        {video.points && video.points.length > 0 && (
          <ul className="mt-4 space-y-2 text-[15px] leading-[1.5] text-white/80 list-none pl-4 text-left">
            {video.points.map((pt, idx) => (
              <li
                key={idx}
                className="relative pl-3.5 before:content-[''] before:absolute before:left-0 before:top-[0.55em] before:w-1 before:h-1 before:rounded-full before:bg-[#1AA3A5]"
              >
                {pt}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
};
