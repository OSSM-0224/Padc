'use client';

import React, { useState, useRef, useCallback, useEffect } from 'react';
import { ChevronsLeftRight, Maximize2 } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeAlt?: string;
  afterAlt?: string;
  beforeLabel?: string;
  afterLabel?: string;
  className?: string;
  stageClassName?: string;
  fullColor?: boolean;
  onExpand?: () => void;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  beforeImage,
  afterImage,
  beforeAlt = 'Before orthodontic treatment',
  afterAlt = 'After orthodontic treatment outcome',
  beforeLabel = 'Before',
  afterLabel = 'After',
  className = '',
  stageClassName = 'h-[230px] min-[380px]:h-[280px] sm:h-[360px] lg:h-[380px]',
  fullColor = false,
  onExpand,
}) => {
  const [sliderPosition, setSliderPosition] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const width = rect.width;
    if (width <= 0) return;
    const x = clientX - rect.left;
    let percentage = (x / width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPosition(percentage);
  }, []);

  const onMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsDragging(true);
    handleMove(e.clientX);
  };

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        handleMove(e.clientX);
      }
    };
    const onMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, [isDragging, handleMove]);

  const onTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  const onTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSliderPosition((prev) => Math.max(0, prev - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSliderPosition((prev) => Math.min(100, prev + 5));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setSliderPosition(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setSliderPosition(100);
    }
  };

  const imgEffectClasses = fullColor
    ? 'w-full h-full object-cover pointer-events-none select-none'
    : `smile-gallery-image w-full h-full object-cover pointer-events-none origin-center transition-[transform,filter] duration-[400ms] ease-in-out motion-reduce:transition-none motion-reduce:transform-none ${
        isDragging
          ? 'grayscale-0 contrast-100 scale-[1.05]'
          : 'grayscale contrast-[1.02] group-hover:grayscale-0 group-hover:contrast-100 group-hover:scale-[1.05] group-focus-visible:grayscale-0 group-focus-visible:scale-[1.05] scale-100'
      }`;

  return (
    <div className={`relative flex flex-col select-none ${className}`}>
      <div
        ref={containerRef}
        onKeyDown={onKeyDown}
        onMouseDown={onMouseDown}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        tabIndex={0}
        role="slider"
        aria-label="Before and after orthodontic comparison slider"
        aria-valuenow={Math.round(sliderPosition)}
        aria-valuemin={0}
        aria-valuemax={100}
        className={`relative w-full ${stageClassName} rounded-[6px] overflow-hidden cursor-ew-resize bg-[#071C33] border border-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1AA3A5] group`}
      >
        {/* Layer 1: AFTER image */}
        <div className="absolute inset-0 w-full h-full pointer-events-none">
          <img
            src={afterImage}
            alt={afterAlt}
            referrerPolicy="no-referrer"
            className={imgEffectClasses}
            style={
              fullColor
                ? undefined
                : { transition: 'transform 400ms ease-in-out, filter 400ms ease-in-out' }
            }
            loading="lazy"
          />
          {!fullColor && (
            <div className="absolute inset-0 bg-gradient-to-t from-[#071C33]/60 via-transparent to-transparent pointer-events-none" />
          )}
        </div>

        {/* Layer 2: BEFORE image */}
        <div
          className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden"
          style={{
            clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`,
          }}
        >
          <img
            src={beforeImage}
            alt={beforeAlt}
            referrerPolicy="no-referrer"
            className={imgEffectClasses}
            style={
              fullColor
                ? undefined
                : { transition: 'transform 400ms ease-in-out, filter 400ms ease-in-out' }
            }
            loading="lazy"
          />
          {!fullColor && (
            <div className="absolute inset-0 bg-gradient-to-t from-[#071C33]/60 via-transparent to-transparent pointer-events-none" />
          )}
        </div>

        {/* Scrimmed Corner Labels (14px minimum) & Enlarge Lightbox Button */}
        <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-20 pointer-events-none">
          <span className="px-2.5 sm:px-3 py-1 rounded-[6px] bg-[#0B2A4A]/90 text-xs sm:text-sm font-sans text-white">
            {beforeLabel}
          </span>
        </div>

        <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 flex items-center gap-1.5 sm:gap-2">
          {onExpand && (
            <button
              type="button"
              onMouseDown={(e) => e.stopPropagation()}
              onTouchStart={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                onExpand();
              }}
              aria-label="Enlarge in full-screen lightbox modal"
              title="View full-screen image and treatment details"
              className="px-2.5 py-1 rounded-[6px] bg-[#0B2A4A]/90 hover:bg-[#1AA3A5] text-white/90 hover:text-[#0B2A4A] text-xs font-sans font-medium transition-colors cursor-pointer border border-white/20 shadow-md flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1AA3A5]"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Enlarge</span>
            </button>
          )}
          <span className="px-2.5 sm:px-3 py-1 rounded-[6px] bg-[#0B2A4A]/90 text-xs sm:text-sm font-sans text-white pointer-events-none">
            {afterLabel}
          </span>
        </div>

        {/* Center Vertical Divider & Handle */}
        <div
          className="absolute top-0 bottom-0 z-30 pointer-events-none"
          style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
        >
          <div className="w-[2px] h-full bg-[#1AA3A5]" />

          <div
            className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#0B2A4A] border-2 border-[#1AA3A5] flex items-center justify-center text-white transition-transform duration-150 ${
              isDragging ? 'scale-110' : 'group-hover:scale-105'
            }`}
          >
            <ChevronsLeftRight className="w-4 h-4 text-[#1AA3A5]" />
          </div>
        </div>
      </div>

      {/* Preset Comparison Buttons (max 3 words each, 14px) */}
      <div className="flex items-center justify-between mt-4 text-sm font-sans text-white/75">
        <button
          type="button"
          onClick={() => setSliderPosition(100)}
          className={`hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1AA3A5] rounded-sm ${
            sliderPosition >= 90 ? 'text-white font-medium' : ''
          }`}
        >
          Before
        </button>

        <button
          type="button"
          onClick={() => setSliderPosition(50)}
          className={`hover:text-white transition-colors cursor-pointer px-4 py-1 rounded-full border ${
            sliderPosition >= 40 && sliderPosition <= 60
              ? 'border-[#1AA3A5] text-white'
              : 'border-white/15'
          }`}
        >
          50 / 50
        </button>

        <button
          type="button"
          onClick={() => setSliderPosition(0)}
          className={`hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1AA3A5] rounded-sm ${
            sliderPosition <= 10 ? 'text-white font-medium' : ''
          }`}
        >
          After
        </button>
      </div>
    </div>
  );
};
