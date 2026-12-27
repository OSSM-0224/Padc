'use client';

import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { useAudio } from '../context/AudioContext';

export const AudioController: React.FC = () => {
  const { isMuted, toggleAudio, activeVideoTitle } = useAudio();

  const dynamicAriaLabel = isMuted
    ? `Unmute ${activeVideoTitle}`
    : `Mute ${activeVideoTitle}`;

  return (
    <div
      className="fixed z-40 pointer-events-auto right-4 md:right-6 bottom-[calc(72px+env(safe-area-inset-bottom,0px))] md:bottom-[calc(16px+env(safe-area-inset-bottom,0px))]"
      style={{
        paddingRight: 'env(safe-area-inset-right, 0px)',
      }}
    >
      <button
        type="button"
        onClick={toggleAudio}
        aria-pressed={!isMuted}
        aria-label={dynamicAriaLabel}
        className={`flex items-center gap-2 max-w-[calc(100vw-2rem)] px-3.5 py-1.5 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-sans font-medium transition-colors duration-150 border cursor-pointer backdrop-blur-md focus-visible:ring-2 focus-visible:ring-[#1AA3A5] focus-visible:outline-none shadow-sm ${
          isMuted
            ? 'bg-[#0B2A4A]/95 text-white/90 border-white/20 hover:border-white/40'
            : 'bg-[#0B2A4A] text-white border-[#1AA3A5]'
        }`}
      >
        {isMuted ? (
          <VolumeX className="w-3.5 h-3.5 md:w-4 md:h-4 text-white/75 shrink-0" aria-hidden="true" />
        ) : (
          <Volume2 className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#1AA3A5] shrink-0" aria-hidden="true" />
        )}
        <span className="truncate">{isMuted ? 'Sound Muted' : `${activeVideoTitle} Audio Active`}</span>
      </button>
    </div>
  );
};
