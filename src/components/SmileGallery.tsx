'use client';

import React, { useState, useRef, useEffect } from 'react';
import { ZoomIn } from 'lucide-react';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { SmileLightboxModal } from './SmileLightboxModal';
import {
  GALLERY_ITEMS,
  BRACES_CATEGORIES,
  IMPLANT_CATEGORIES,
  GalleryGroup,
  GalleryItem,
} from '../data/gallery';

interface SmileGalleryProps {
  onBookClick?: () => void;
}

export const SmileGallery: React.FC<SmileGalleryProps> = ({ onBookClick }) => {
  const publishedItems = GALLERY_ITEMS.filter((item) => !item.isPlaceholder);
  const bracesCount = publishedItems.filter((item) => item.group === 'braces').length;
  const implantsCount = publishedItems.filter((item) => item.group === 'implants').length;
  const availableGroups: GalleryGroup[] = [
    ...(bracesCount > 0 ? (['braces'] as const) : []),
    ...(implantsCount > 0 ? (['implants'] as const) : []),
  ];

  const initialGroup: GalleryGroup = availableGroups[0] || 'braces';
  const initialCase =
    publishedItems.find((item) => item.group === initialGroup)?.id || '';

  const [selectedGroup, setSelectedGroup] = useState<GalleryGroup>(initialGroup);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeCaseId, setActiveCaseId] = useState<string>(initialCase);
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);
  const [lightboxCaseId, setLightboxCaseId] = useState<string>(initialCase);
  const [isFading, setIsFading] = useState<boolean>(false);

  const categoryTabsContainerRef = useRef<HTMLDivElement | null>(null);
  const activeTabRef = useRef<HTMLButtonElement | null>(null);

  // Filter published items by group and drop categories with zero real cases
  const groupItems = publishedItems.filter((item) => item.group === selectedGroup);
  const rawCategories = selectedGroup === 'braces' ? BRACES_CATEGORIES : IMPLANT_CATEGORIES;
  const categories = rawCategories.filter(
    (cat) => cat === 'All' || groupItems.some((item) => item.category === cat)
  );
  const filteredCases =
    selectedCategory === 'All'
      ? groupItems
      : groupItems.filter((item) => item.category === selectedCategory);

  const activeCase =
    filteredCases.find((c) => c.id === activeCaseId) || filteredCases[0] || groupItems[0];

  const isFirstRender = useRef(true);

  // Auto-scroll active category tab into view horizontally inside container on mobile (only on user interaction, never on initial mount)
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (activeTabRef.current && categoryTabsContainerRef.current) {
      const container = categoryTabsContainerRef.current;
      const tab = activeTabRef.current;
      const tabOffset = tab.offsetLeft - container.offsetLeft;
      const scrollPosition = tabOffset - container.clientWidth / 2 + tab.clientWidth / 2;
      container.scrollTo({
        left: Math.max(0, scrollPosition),
        behavior: 'smooth',
      });
    }
  }, [selectedCategory, selectedGroup]);

  // Handle switching top-level group (Braces | Implants)
  const handleGroupSwitch = (group: GalleryGroup) => {
    if (group === selectedGroup) return;
    setIsFading(true);
    setTimeout(() => {
      setSelectedGroup(group);
      setSelectedCategory('All');
      const nextGroupCases = publishedItems.filter((item) => item.group === group);
      if (nextGroupCases.length > 0) {
        setActiveCaseId(nextGroupCases[0].id);
      }
      setIsFading(false);
    }, 150);
  };

  // Handle switching category tab
  const handleCategoryChange = (category: string) => {
    if (category === selectedCategory) return;
    setIsFading(true);
    setTimeout(() => {
      setSelectedCategory(category);
      const nextCases =
        category === 'All'
          ? groupItems
          : groupItems.filter((item) => item.category === category);
      if (nextCases.length > 0 && !nextCases.some((c) => c.id === activeCaseId)) {
        setActiveCaseId(nextCases[0].id);
      }
      setIsFading(false);
    }, 120);
  };

  // Keyboard navigation for category tabs (roving tabindex)
  const handleCategoryKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) => {
    const total = categories.length;
    let nextIndex = currentIndex;

    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      nextIndex = (currentIndex + 1) % total;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      nextIndex = (currentIndex - 1 + total) % total;
    } else if (e.key === 'Home') {
      e.preventDefault();
      nextIndex = 0;
    } else if (e.key === 'End') {
      e.preventDefault();
      nextIndex = total - 1;
    }

    if (nextIndex !== currentIndex) {
      handleCategoryChange(categories[nextIndex]);
      const nextBtn = categoryTabsContainerRef.current?.querySelectorAll<HTMLButtonElement>(
        '[role="tab"]'
      )[nextIndex];
      nextBtn?.focus();
    }
  };

  // Keyboard navigation for top-level group switch
  const handleGroupKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, current: GalleryGroup) => {
    if (availableGroups.length < 2) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const nextGroup: GalleryGroup = current === 'braces' ? 'implants' : 'braces';
      handleGroupSwitch(nextGroup);
    }
  };

  const openLightbox = (caseId: string) => {
    setLightboxCaseId(caseId);
    setIsLightboxOpen(true);
  };

  const getCategoryCount = (category: string) =>
    category === 'All'
      ? groupItems.length
      : groupItems.filter((item) => item.category === category).length;

  if (publishedItems.length === 0) return null;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="scroll-mt-24 py-16 lg:py-24 bg-transparent text-white relative overflow-hidden border-b border-white/10"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        {/* Section Header: H2 + 1 short sentence */}
        <header className="mb-8 lg:mb-10 text-left">
          <div className="inline-flex items-center gap-2 mb-3">
            <span
              className="w-2 h-2 rounded-full bg-[#1AA3A5]"
              aria-hidden="true"
            />
            <span className="text-xs font-sans uppercase tracking-[0.14em] text-[#1AA3A5] font-semibold">
              Smile Gallery
            </span>
          </div>

          <h2 id="gallery-heading" className="heading-h2 max-w-[22ch]">
            Clinical before and after smile results
          </h2>

          <p className="mt-4 body-copy">
            Drag the slider to compare pre-treatment alignment with finished orthodontic outcomes from our clinic.
          </p>
        </header>

        {/* Top-level switch shown only when more than one treatment group has published photos */}
        {availableGroups.length > 1 && (
          <div
            role="tablist"
            aria-label="Clinical Treatment Group"
            className="flex flex-wrap items-center gap-6 sm:gap-8 mb-5 border-b border-white/10 pb-2 text-left"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedGroup === 'braces'}
              id="tab-group-braces"
              tabIndex={selectedGroup === 'braces' ? 0 : -1}
              onClick={() => handleGroupSwitch('braces')}
              onKeyDown={(e) => handleGroupKeyDown(e, 'braces')}
              className={`relative font-display text-[1.125rem] sm:text-[1.25rem] pb-2 inline-flex items-baseline gap-2 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1AA3A5] rounded-sm ${
                selectedGroup === 'braces'
                  ? 'text-white font-medium'
                  : 'text-white/60 hover:text-white/90'
              }`}
            >
              <span>Braces</span>
              <span className="font-sans text-xs tabular-nums text-[#7FD6D8]/80 font-medium">
                ({bracesCount})
              </span>
              {selectedGroup === 'braces' && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 w-full h-[2px] bg-[#1AA3A5] transition-all duration-200 origin-left"
                />
              )}
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={selectedGroup === 'implants'}
              id="tab-group-implants"
              tabIndex={selectedGroup === 'implants' ? 0 : -1}
              onClick={() => handleGroupSwitch('implants')}
              onKeyDown={(e) => handleGroupKeyDown(e, 'implants')}
              className={`relative font-display text-[1.125rem] sm:text-[1.25rem] pb-2 inline-flex items-baseline gap-2 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1AA3A5] rounded-sm ${
                selectedGroup === 'implants'
                  ? 'text-white font-medium'
                  : 'text-white/60 hover:text-white/90'
              }`}
            >
              <span>Implants</span>
              <span className="font-sans text-xs tabular-nums text-[#7FD6D8]/80 font-medium">
                ({implantsCount})
              </span>
              {selectedGroup === 'implants' && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 w-full h-[2px] bg-[#1AA3A5] transition-all duration-200 origin-left"
                />
              )}
            </button>
          </div>
        )}

        {/* Category Tabs: single-row horizontal scroll on mobile (<768px), clean multi-line wrap on tablets & desktop (md+) */}
        <div className="relative mb-6 sm:mb-8 w-full">
          <div
            ref={categoryTabsContainerRef}
            role="tablist"
            aria-label={`${selectedGroup === 'braces' ? 'Braces' : 'Implants'} Treatment Categories`}
            className="flex items-center gap-x-5 sm:gap-x-6 md:gap-y-2 overflow-x-auto md:overflow-visible flex-nowrap md:flex-wrap scroll-smooth scrollbar-none snap-x py-2 pr-10 md:pr-0 text-left"
            style={{ WebkitOverflowScrolling: 'touch' }}
          >
            {categories.map((category, index) => {
              const isSelected = selectedCategory === category;
              const count = getCategoryCount(category);
              return (
                <button
                  key={category}
                  ref={isSelected ? activeTabRef : null}
                  type="button"
                  role="tab"
                  id={`tab-category-${category.toLowerCase().replace(/\s+/g, '-')}`}
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => handleCategoryChange(category)}
                  onKeyDown={(e) => handleCategoryKeyDown(e, index)}
                  className={`relative font-sans text-[14px] sm:text-[15px] whitespace-nowrap min-h-[38px] inline-flex items-center gap-1.5 pb-1.5 transition-colors duration-200 cursor-pointer flex-shrink-0 snap-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1AA3A5] rounded-sm ${
                    isSelected
                      ? 'text-white font-medium'
                      : 'text-white/70 hover:text-white/95'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`text-xs tabular-nums ${
                      isSelected ? 'text-[#7FD6D8]' : 'text-white/45'
                    }`}
                  >
                    ({count})
                  </span>
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 w-full h-[2px] bg-[#1AA3A5] transition-all duration-200 origin-left"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Soft fade mask gradient on right edge for mobile horizontal scroll */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 bottom-0 w-10 bg-gradient-to-l from-[#0B2A4A] to-transparent md:hidden"
          />
        </div>

        {/* Tabpanel for Results Grid with Crossfade (250ms opacity transition) & min-height */}
        <div
          role="tabpanel"
          id="gallery-results-panel"
          aria-labelledby={`tab-category-${selectedCategory.toLowerCase().replace(/\s+/g, '-')}`}
          className={`transition-opacity duration-250 min-h-[440px] flex flex-col justify-start ${
            isFading ? 'opacity-0' : 'opacity-100'
          }`}
        >
          {filteredCases.length === 0 ? (
            /* Empty state required: one short muted line */
            <div className="py-20 text-center">
              <p className="text-[15px] text-white/60 font-sans">
                Results coming soon.
              </p>
            </div>
          ) : (
            <>
              {/* Main Case Content: Slider + Concise Summary */}
              {activeCase && (
                <div className="bg-[#0B2A4A] rounded-[6px] border border-white/10 p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center text-left">
                  <div className="lg:col-span-7 min-w-0">
                    <BeforeAfterSlider
                      key={activeCase.id}
                      beforeImage={activeCase.beforeImage}
                      afterImage={activeCase.afterImage}
                      beforeLabel="Before"
                      afterLabel="After"
                      beforeAlt={`Before: ${activeCase.title}`}
                      afterAlt={`After: ${activeCase.title}`}
                      onExpand={() => openLightbox(activeCase.id)}
                    />
                  </div>

                  <div className="lg:col-span-5 flex flex-col justify-center min-w-0 text-left">
                    <div className="flex flex-wrap items-center gap-2 text-sm text-white/75 font-sans mb-2">
                      <span className="px-2 py-0.5 rounded-[4px] bg-[#1AA3A5]/20 text-[#D9EFEF] border border-[#1AA3A5]/40 text-xs font-medium">
                        {activeCase.category}
                      </span>
                      <span aria-hidden="true" className="text-white/30">·</span>
                      <span>{activeCase.duration}</span>
                      <span aria-hidden="true" className="text-white/30">·</span>
                      <span>{activeCase.specialist}</span>
                    </div>

                    <h3 className="heading-h3 text-white">
                      {activeCase.title}
                    </h3>

                    <p className="mt-4 body-copy">
                      {activeCase.description}
                    </p>

                    <div className="mt-6 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => openLightbox(activeCase.id)}
                        aria-label={`Open full-screen lightbox for ${activeCase.title}`}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-[#071C33]/80 hover:bg-[#1AA3A5] text-white hover:text-[#0B2A4A] text-xs font-sans font-medium transition-colors cursor-pointer shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1AA3A5]"
                      >
                        <ZoomIn className="w-3.5 h-3.5" />
                        <span>Enlarge &amp; view full details</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Case Gallery Cards with 5% scale & grayscale(100%) to grayscale(0%) 400ms ease-in-out transition */}
              <div className="mt-6 sm:mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 text-left">
                {filteredCases.map((c) => {
                  const isSelected = c.id === activeCase?.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        setActiveCaseId(c.id);
                        openLightbox(c.id);
                      }}
                      className={`group relative rounded-[6px] overflow-hidden border text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1AA3A5] transition-colors duration-200 ${
                        isSelected
                          ? 'border-[#1AA3A5] bg-[#0E3256]'
                          : 'border-white/10 bg-[#0B2A4A] hover:border-white/30'
                      }`}
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#071C33]">
                        <img
                          src={c.afterImage}
                          alt={`${c.title} finished smile result`}
                          className="smile-gallery-image w-full h-full object-cover transition-[transform,filter] duration-[400ms] ease-in-out grayscale group-hover:grayscale-0 group-hover:scale-[1.05]"
                          style={{
                            transition: 'transform 400ms ease-in-out, filter 400ms ease-in-out',
                          }}
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B2A4A]/80 via-transparent to-transparent pointer-events-none" />

                        {/* Category Badge on Thumbnail */}
                        <div className="absolute top-2 left-2 z-10 pointer-events-none max-w-[calc(100%-1rem)]">
                          <span className="inline-block truncate max-w-full px-2 py-0.5 rounded-[4px] bg-[#0B2A4A]/90 border border-white/15 text-[10px] font-sans font-medium text-[#D9EFEF] shadow-sm">
                            {c.category}
                          </span>
                        </div>

                        {/* Hover Overlay Hint to Enlarge */}
                        <div className="absolute inset-0 bg-[#071C33]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0B2A4A]/90 border border-white/20 text-[11px] text-[#D9EFEF] font-sans font-medium shadow-md">
                            <ZoomIn className="w-3 h-3 text-[#1AA3A5]" />
                            <span>Click to enlarge</span>
                          </span>
                        </div>
                      </div>

                      <div className="p-2.5 sm:p-3">
                        <p className="text-xs font-medium text-white truncate">{c.tabLabel}</p>
                        <p className="text-[11px] text-white/60">{c.duration}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>

        {/* Full-Screen Lightbox Modal for Smile Gallery */}
        <SmileLightboxModal
          isOpen={isLightboxOpen}
          onClose={() => setIsLightboxOpen(false)}
          cases={filteredCases.length > 0 ? filteredCases : groupItems}
          initialCaseId={lightboxCaseId}
          onBookClick={onBookClick}
        />

      </div>
    </section>
  );
};
