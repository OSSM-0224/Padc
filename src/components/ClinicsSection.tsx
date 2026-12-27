'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'motion/react';
import {
  CLINICS_CONFIG,
  CLINIC_LIST,
  ClinicId,
} from '../data/clinics.config';
import { ClinicCard } from './ClinicCard';
import { useMediaQuery, usePrefersReducedMotion } from '../hooks/useMediaQuery';

const LazyClinicMap = dynamic(() => import('./ClinicMap'), {
  ssr: false,
  loading: () => <MapSkeleton className="h-full min-h-[320px] w-full" />,
});

interface ClinicsSectionProps {
  onBookClick?: () => void;
}

const MapSkeleton: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    className={`rounded-2xl border border-[#0bbcce]/30 bg-[#071A2F] flex flex-col items-center justify-center p-8 text-center animate-pulse ${className}`}
    aria-label="Loading clinic map"
  >
    <div className="w-10 h-10 rounded-full bg-[#0bbcce]/20 border border-[#0bbcce]/40 mb-3" />
    <p className="text-sm font-sans text-white/60">Loading interactive clinic map…</p>
  </div>
);

export const ClinicsSection: React.FC<ClinicsSectionProps> = ({
  onBookClick,
}) => {
  const [activeClinicId, setActiveClinicId] = useState<ClinicId>('kharghar');
  const prefersReducedMotion = usePrefersReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const isTablet = useMediaQuery('(min-width: 768px) and (max-width: 1023px)');
  const isMobile = !isDesktop && !isTablet;

  const activeClinic = CLINICS_CONFIG[activeClinicId];
  const otherClinic =
    activeClinicId === 'kharghar'
      ? CLINICS_CONFIG.kalyan
      : CLINICS_CONFIG.kharghar;

  return (
    <section
      id="location"
      aria-labelledby="clinics-section-heading"
      className="scroll-mt-24 relative py-16 sm:py-20 lg:py-24 text-white overflow-x-clip"
      style={{
        background:
          'linear-gradient(180deg, rgba(7, 26, 47, 0.82) 0%, #071A2F 20%, #061729 62%, #051424 100%)',
      }}
    >
      {/* Clean, diffused ambient teal glow behind the interactive map (fades out cleanly before footer) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 55% at 72% 48%, rgba(26, 163, 165, 0.09), transparent 72%), radial-gradient(ellipse 45% 45% at 18% 25%, rgba(26, 163, 165, 0.05), transparent 70%)',
        }}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        {/* Section Header */}
        <motion.header
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-8 lg:mb-12 text-left"
        >
          <div className="inline-flex items-center gap-2 mb-3">
            <span
              className="w-2 h-2 rounded-full bg-[#0bbcce]"
              aria-hidden="true"
            />
            <span className="text-xs font-sans uppercase tracking-[0.14em] text-[#0bbcce] font-semibold">
              OUR CLINICS
            </span>
          </div>

          <h2
            id="clinics-section-heading"
            className="heading-h2 max-w-[20ch]"
          >
            Visit our modern clinics
          </h2>

          <p className="mt-4 body-copy">
            Full-time specialist orthodontic care and scheduled consultations.
          </p>
        </motion.header>

        {/* ============================================================
            MOBILE LAYOUT (<768px):
            Header → Segmented Switch → Active Card → Map (320px) → Other Card
           ============================================================ */}
        <div className="md:hidden space-y-6">
          {/* Mobile Segmented Switch */}
          <div
            role="tablist"
            aria-label="Select clinic location"
            className="grid grid-cols-2 gap-1.5 p-1.5 rounded-2xl bg-[#071A2F]/90 border border-white/10"
          >
            {CLINIC_LIST.map((clinic) => {
              const selected = clinic.id === activeClinicId;
              return (
                <button
                  key={clinic.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveClinicId(clinic.id)}
                  className={`min-h-[44px] px-2.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-sans font-medium whitespace-nowrap transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0bbcce] ${
                    selected
                      ? 'bg-[#0bbcce] text-[#071A2F] font-semibold shadow-md'
                      : 'text-white/75 hover:text-white'
                  }`}
                >
                  {clinic.shortLabel}
                </button>
              );
            })}
          </div>

          {/* 1. Active Clinic Card */}
          <ClinicCard
            clinic={activeClinic}
            isActive={true}
            onSelect={setActiveClinicId}
            onBookClick={onBookClick}
          />

          {/* 2. Interactive Map (~320px height) */}
          {isMobile && (
            <LazyClinicMap
              activeClinicId={activeClinicId}
              onSelectClinic={setActiveClinicId}
              className="h-[320px] w-full"
            />
          )}

          {/* 3. Other Clinic Card */}
          <ClinicCard
            clinic={otherClinic}
            isActive={false}
            onSelect={setActiveClinicId}
            onBookClick={onBookClick}
          />
        </div>

        {/* ============================================================
            TABLET LAYOUT (768px – 1023px):
            Cards in 2 Columns Above → Full-Width Map Below
           ============================================================ */}
        <div className="hidden md:block lg:hidden space-y-6">
          <div
            role="tablist"
            aria-label="Clinic locations"
            className="grid grid-cols-2 gap-6 items-stretch"
          >
            {CLINIC_LIST.map((clinic, idx) => (
              <motion.div
                key={clinic.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="h-full"
              >
                <ClinicCard
                  clinic={clinic}
                  isActive={clinic.id === activeClinicId}
                  onSelect={setActiveClinicId}
                  onBookClick={onBookClick}
                />
              </motion.div>
            ))}
          </div>

          {isTablet && (
            <LazyClinicMap
              activeClinicId={activeClinicId}
              onSelectClinic={setActiveClinicId}
              className="h-[440px] w-full"
            />
          )}
        </div>

        {/* ============================================================
            DESKTOP LAYOUT (>=1024px):
            2-Column: Left (~45%) Stacked Clinic Cards | Right (~55%) Sticky Tall Map
           ============================================================ */}
        <div className="hidden lg:grid lg:grid-cols-[45%_1fr] lg:gap-8 lg:items-stretch">
          {/* Left Column (~45%): Two Clinic Cards Stacked */}
          <div
            role="tablist"
            aria-label="Clinic locations"
            className="flex flex-col justify-between gap-6"
          >
            {CLINIC_LIST.map((clinic, idx) => (
              <motion.div
                key={clinic.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="flex-1"
              >
                <ClinicCard
                  clinic={clinic}
                  isActive={clinic.id === activeClinicId}
                  onSelect={setActiveClinicId}
                  onBookClick={onBookClick}
                />
              </motion.div>
            ))}
          </div>

          {/* Right Column (~55%): Sticky Tall Map Card (min-height ~520px) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="sticky top-28 min-h-[540px] h-full flex flex-col"
          >
            {isDesktop && (
              <LazyClinicMap
                activeClinicId={activeClinicId}
                onSelectClinic={setActiveClinicId}
                className="flex-1 min-h-[540px] w-full"
              />
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ClinicsSection;
