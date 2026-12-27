'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Calendar,
  Columns2,
} from 'lucide-react';
import { BeforeAfterSlider } from './BeforeAfterSlider';

export interface GalleryCase {
  id: string;
  tabLabel: string;
  title: string;
  duration: string;
  specialist: string;
  description: string;
  beforeImage: string;
  afterImage: string;
  category?: string;
}

interface SmileLightboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  cases: GalleryCase[];
  initialCaseId?: string;
  onBookClick?: () => void;
}

type ViewMode = 'after' | 'before' | 'compare';

const MIN_ZOOM = 1;
const MAX_ZOOM = 3;
const ZOOM_STEP = 0.5;

export const SmileLightboxModal: React.FC<SmileLightboxModalProps> = ({
  isOpen,
  onClose,
  cases,
  initialCaseId,
  onBookClick,
}) => {
  const [activeId, setActiveId] = useState<string>(initialCaseId || cases[0]?.id || '');
  const [viewMode, setViewMode] = useState<ViewMode>('after');
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState<boolean>(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const pointerStartRef = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);
  const didDragRef = useRef<boolean>(false);

  const resetZoomAndPan = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setIsPanning(false);
  }, []);

  // Sync activeId & reset view state every time modal opens or initialCaseId changes
  useEffect(() => {
    if (!isOpen) return;
    const targetId =
      initialCaseId && cases.some((c) => c.id === initialCaseId)
        ? initialCaseId
        : cases[0]?.id || '';
    setActiveId(targetId);
    setViewMode('after');
    resetZoomAndPan();
  }, [isOpen, initialCaseId, cases, resetZoomAndPan]);

  const currentIndex = Math.max(
    0,
    cases.findIndex((c) => c.id === activeId)
  );
  const currentCase = cases[currentIndex] || cases[0];

  const handleSelectCase = useCallback(
    (id: string) => {
      setActiveId(id);
      resetZoomAndPan();
    },
    [resetZoomAndPan]
  );

  const handlePrev = useCallback(() => {
    if (cases.length <= 1) return;
    const nextIdx = (currentIndex - 1 + cases.length) % cases.length;
    handleSelectCase(cases[nextIdx].id);
  }, [currentIndex, cases, handleSelectCase]);

  const handleNext = useCallback(() => {
    if (cases.length <= 1) return;
    const nextIdx = (currentIndex + 1) % cases.length;
    handleSelectCase(cases[nextIdx].id);
  }, [currentIndex, cases, handleSelectCase]);

  const handleViewModeChange = (mode: ViewMode) => {
    setViewMode(mode);
    resetZoomAndPan();
  };

  const clampPan = useCallback(
    (nextX: number, nextY: number, targetZoom: number) => {
      if (targetZoom <= 1 || !stageRef.current) {
        return { x: 0, y: 0 };
      }
      const rect = stageRef.current.getBoundingClientRect();
      const maxX = ((targetZoom - 1) * rect.width) / 2;
      const maxY = ((targetZoom - 1) * rect.height) / 2;
      return {
        x: Math.max(-maxX, Math.min(maxX, nextX)),
        y: Math.max(-maxY, Math.min(maxY, nextY)),
      };
    },
    []
  );

  const applyZoom = useCallback(
    (nextZoom: number) => {
      const clamped = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, Number(nextZoom.toFixed(2))));
      setZoom(clamped);
      if (clamped <= 1) {
        setPan({ x: 0, y: 0 });
      } else {
        setPan((prev) => clampPan(prev.x, prev.y, clamped));
      }
    },
    [clampPan]
  );

  const handleZoomIn = useCallback(() => {
    applyZoom(zoom + ZOOM_STEP);
  }, [zoom, applyZoom]);

  const handleZoomOut = useCallback(() => {
    applyZoom(zoom - ZOOM_STEP);
  }, [zoom, applyZoom]);

  // Pointer drag-to-pan + click-to-toggle-zoom
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (viewMode === 'compare') return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    didDragRef.current = false;
    pointerStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
    };
    if (zoom > 1) {
      setIsPanning(true);
      e.currentTarget.setPointerCapture?.(e.pointerId);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointerStartRef.current) return;
    const dx = e.clientX - pointerStartRef.current.x;
    const dy = e.clientY - pointerStartRef.current.y;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      didDragRef.current = true;
    }
    if (zoom > 1 && isPanning) {
      setPan(
        clampPan(
          pointerStartRef.current.panX + dx,
          pointerStartRef.current.panY + dy,
          zoom
        )
      );
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartRef.current && !didDragRef.current && viewMode !== 'compare') {
      // Single click toggles between 1x and 2x zoom
      if (zoom === 1) {
        applyZoom(2);
      } else {
        resetZoomAndPan();
      }
    }
    pointerStartRef.current = null;
    setIsPanning(false);
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  // Handle keyboard events (Escape, Left, Right, +, -, 0)
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isSliderFocused = target?.getAttribute('role') === 'slider';

      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowLeft' && !isSliderFocused) {
        handlePrev();
      } else if (e.key === 'ArrowRight' && !isSliderFocused) {
        handleNext();
      } else if ((e.key === '+' || e.key === '=') && viewMode !== 'compare') {
        e.preventDefault();
        handleZoomIn();
      } else if (e.key === '-' && viewMode !== 'compare') {
        e.preventDefault();
        handleZoomOut();
      } else if (e.key === '0' && viewMode !== 'compare') {
        e.preventDefault();
        resetZoomAndPan();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    isOpen,
    onClose,
    handlePrev,
    handleNext,
    handleZoomIn,
    handleZoomOut,
    resetZoomAndPan,
    viewMode,
  ]);

  // Lock body scroll when modal is active
  useEffect(() => {
    if (!isOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen]);

  if (!isOpen || !currentCase || typeof document === 'undefined') return null;

  const currentImage = viewMode === 'before' ? currentCase.beforeImage : currentCase.afterImage;
  const currentAlt =
    viewMode === 'before'
      ? `Pre-treatment baseline condition for ${currentCase.title}`
      : `Finished clinical orthodontic result for ${currentCase.title}`;

  const modalContent = (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-5 lg:p-8 bg-[#051424]/92 backdrop-blur-xl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={onClose}
    >
      {/* Modal Dialog Card */}
      <div
        className="relative w-full max-w-6xl max-h-[95dvh] bg-[#0B2A4A] text-white rounded-[8px] border border-white/15 shadow-2xl flex flex-col overflow-hidden text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header Bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-white/10 bg-[#071C33]/85 shrink-0">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <span className="w-2 h-2 rounded-full bg-[#1AA3A5] shrink-0" aria-hidden="true" />
            <span className="text-xs font-sans uppercase tracking-[0.12em] text-[#1AA3A5] font-semibold truncate">
              Clinical Case Lightbox
            </span>
            <span aria-hidden="true" className="text-white/20">|</span>
            <span className="text-xs text-white/70 font-sans whitespace-nowrap">
              Case {currentIndex + 1} of {cases.length}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close full-screen lightbox (Escape)"
            className="p-1.5 rounded-full text-white/75 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1AA3A5] cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto overscroll-contain">
          {/* Enlarged Image Presentation Stage */}
          <div className="relative bg-[#051424] flex items-center justify-center px-3 sm:px-14 py-4 sm:py-5">
            {/* Previous Case Button */}
            {cases.length > 1 && (
              <button
                type="button"
                onClick={handlePrev}
                aria-label="View previous smile case"
                className="hidden sm:flex items-center justify-center absolute left-3 z-20 p-2.5 rounded-full bg-[#0B2A4A]/90 hover:bg-[#1AA3A5] text-white hover:text-[#0B2A4A] border border-white/15 transition-all shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1AA3A5] cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            {/* Next Case Button */}
            {cases.length > 1 && (
              <button
                type="button"
                onClick={handleNext}
                aria-label="View next smile case"
                className="hidden sm:flex items-center justify-center absolute right-3 z-20 p-2.5 rounded-full bg-[#0B2A4A]/90 hover:bg-[#1AA3A5] text-white hover:text-[#0B2A4A] border border-white/15 transition-all shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1AA3A5] cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}

            {viewMode === 'compare' ? (
              <div className="w-full max-w-4xl mx-auto">
                <BeforeAfterSlider
                  key={`${currentCase.id}-lightbox-compare`}
                  beforeImage={currentCase.beforeImage}
                  afterImage={currentCase.afterImage}
                  beforeLabel="Before"
                  afterLabel="After"
                  beforeAlt={`Before: ${currentCase.title}`}
                  afterAlt={`After: ${currentCase.title}`}
                  stageClassName="h-[46vh] sm:h-[58vh] lg:h-[64vh] min-h-[300px]"
                  fullColor
                />
              </div>
            ) : (
              <div
                ref={stageRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className={`relative w-full max-w-5xl h-[46vh] sm:h-[58vh] lg:h-[64vh] min-h-[300px] rounded-[6px] overflow-hidden bg-[#071C33] border border-white/10 flex items-center justify-center select-none ${
                  zoom > 1
                    ? isPanning
                      ? 'cursor-grabbing'
                      : 'cursor-grab'
                    : 'cursor-zoom-in'
                }`}
                style={{ touchAction: zoom > 1 ? 'none' : 'pan-y' }}
                title={zoom > 1 ? 'Drag to pan or click to reset zoom' : 'Click to zoom in 2x'}
              >
                <img
                  key={`${currentCase.id}-${viewMode}`}
                  src={currentImage}
                  alt={currentAlt}
                  draggable={false}
                  className="w-full h-full object-contain select-none will-change-transform"
                  style={{
                    transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                    transition: isPanning ? 'none' : 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                />

                {/* Corner Stage Label */}
                <div className="absolute top-3 left-3 pointer-events-none">
                  <span className="px-3 py-1 rounded-[4px] bg-[#0B2A4A]/90 border border-white/15 text-xs font-sans font-medium text-white shadow-sm">
                    {viewMode === 'after' ? 'Finished Smile Outcome' : 'Pre-treatment Baseline'}
                  </span>
                </div>

                {/* Zoom Hint Badge when at 1x */}
                {zoom === 1 && (
                  <div className="absolute bottom-3 right-3 pointer-events-none hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] bg-[#0B2A4A]/85 border border-white/10 text-[11px] text-white/75 font-sans">
                    <ZoomIn className="w-3 h-3 text-[#1AA3A5]" />
                    <span>Click image to zoom 2x</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Dedicated Toolbar Strip Below Stage (never covers image) */}
          <div className="px-4 sm:px-6 py-3 bg-[#071C33] border-y border-white/10 flex flex-wrap items-center justify-between gap-3">
            {/* View Mode Toggle + Mobile Case Arrows */}
            <div className="flex flex-wrap items-center gap-2">
              {cases.length > 1 && (
                <div className="flex sm:hidden items-center gap-1 mr-1">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="View previous smile case"
                    className="p-2 rounded-full bg-[#0B2A4A] border border-white/15 text-white/85 hover:text-white cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="View next smile case"
                    className="p-2 rounded-full bg-[#0B2A4A] border border-white/15 text-white/85 hover:text-white cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              <div className="inline-flex items-center bg-[#0B2A4A] p-1 rounded-full border border-white/15">
                <button
                  type="button"
                  onClick={() => handleViewModeChange('after')}
                  className={`px-3 sm:px-4 py-1.5 rounded-full text-xs font-sans transition-colors cursor-pointer ${
                    viewMode === 'after'
                      ? 'bg-[#1AA3A5] text-[#0B2A4A] font-semibold shadow-sm'
                      : 'text-white/75 hover:text-white'
                  }`}
                >
                  After Result
                </button>
                <button
                  type="button"
                  onClick={() => handleViewModeChange('before')}
                  className={`px-3 sm:px-4 py-1.5 rounded-full text-xs font-sans transition-colors cursor-pointer ${
                    viewMode === 'before'
                      ? 'bg-[#1AA3A5] text-[#0B2A4A] font-semibold shadow-sm'
                      : 'text-white/75 hover:text-white'
                  }`}
                >
                  Before
                </button>
                <button
                  type="button"
                  onClick={() => handleViewModeChange('compare')}
                  className={`inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 rounded-full text-xs font-sans transition-colors cursor-pointer ${
                    viewMode === 'compare'
                      ? 'bg-[#1AA3A5] text-[#0B2A4A] font-semibold shadow-sm'
                      : 'text-white/75 hover:text-white'
                  }`}
                >
                  <Columns2 className="w-3.5 h-3.5" />
                  <span>Compare</span>
                </button>
              </div>
            </div>

            {/* Interactive Zoom Controls (active in After / Before modes) */}
            {viewMode !== 'compare' && (
              <div className="flex items-center gap-1.5 bg-[#0B2A4A] px-2 py-1 rounded-full border border-white/15">
                <button
                  type="button"
                  onClick={handleZoomOut}
                  disabled={zoom <= MIN_ZOOM}
                  aria-label="Zoom out"
                  title="Zoom out (-)"
                  className="p-1.5 rounded-full text-white/80 hover:text-white hover:bg-white/10 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1AA3A5]"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="min-w-[3.25rem] text-center text-xs font-sans font-medium text-white/90 tabular-nums">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={handleZoomIn}
                  disabled={zoom >= MAX_ZOOM}
                  aria-label="Zoom in"
                  title="Zoom in (+)"
                  className="p-1.5 rounded-full text-white/80 hover:text-white hover:bg-white/10 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1AA3A5]"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                {zoom > 1 && (
                  <button
                    type="button"
                    onClick={resetZoomAndPan}
                    aria-label="Reset zoom"
                    title="Reset zoom (0)"
                    className="ml-0.5 px-2 py-1 rounded-full text-[11px] font-sans text-[#7FD6D8] hover:text-white hover:bg-white/10 inline-flex items-center gap-1 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1AA3A5]"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset</span>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Treatment Details Strip */}
          <div className="p-5 sm:p-7 bg-[#0B2A4A] text-left">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
              <div className="max-w-2xl">
                {/* Meta details */}
                <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-white/75 font-sans mb-2">
                  {currentCase.category && (
                    <span className="px-2.5 py-0.5 rounded-[4px] bg-[#1AA3A5] text-[#0B2A4A] font-semibold text-xs">
                      {currentCase.category}
                    </span>
                  )}
                  <span className="px-2.5 py-0.5 rounded-[4px] bg-[#1AA3A5]/20 text-[#D9EFEF] border border-[#1AA3A5]/40 font-medium text-xs">
                    {currentCase.tabLabel}
                  </span>
                  <span aria-hidden="true" className="text-white/30">·</span>
                  <span>{currentCase.duration} duration</span>
                  <span aria-hidden="true" className="text-white/30">·</span>
                  <span>{currentCase.specialist}</span>
                </div>

                {/* Title */}
                <h3 id="lightbox-title" className="heading-h3 text-white text-lg sm:text-xl">
                  {currentCase.title}
                </h3>

                {/* Treatment Description */}
                <p className="mt-2 text-sm sm:text-base text-white/80 leading-relaxed max-w-2xl">
                  {currentCase.description}
                </p>
              </div>

              {/* Call-to-action button */}
              {onBookClick && (
                <div className="flex sm:flex-shrink-0 items-center">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onBookClick();
                    }}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#1AA3A5] hover:bg-white text-[#0B2A4A] text-sm font-sans font-medium transition-colors shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1AA3A5]"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book Consultation for this Care</span>
                  </button>
                </div>
              )}
            </div>

            {/* Quick-switch Thumbnails row inside Lightbox */}
            {cases.length > 1 && (
              <div className="mt-6 pt-5 border-t border-white/10">
                <p className="text-xs text-white/60 font-sans uppercase tracking-[0.08em] mb-3">
                  Other clinical cases in smile gallery
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
                  {cases.map((c, idx) => {
                    const isCurrent = c.id === currentCase.id;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => {
                          handleSelectCase(c.id);
                          setViewMode('after');
                        }}
                        className={`group relative rounded-[4px] overflow-hidden border text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1AA3A5] transition-all ${
                          isCurrent
                            ? 'border-[#1AA3A5] ring-2 ring-[#1AA3A5]/50'
                            : 'border-white/15 opacity-75 hover:opacity-100 hover:border-white/40'
                        }`}
                      >
                        <div className="aspect-[16/9] w-full bg-[#071C33] overflow-hidden">
                          <img
                            src={c.afterImage}
                            alt={c.title}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                            loading="lazy"
                          />
                        </div>
                        <div className="p-1.5 bg-[#071C33]">
                          <p className="text-[11px] font-medium text-white truncate">
                            {idx + 1}. {c.tabLabel}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};
