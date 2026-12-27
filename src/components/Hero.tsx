'use client';

import React from 'react';
import { motion } from 'motion/react';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';
import { useIntro } from './ShutterIntro';
import { CLINIC_INFO } from '../data/clinic';

const clinicHeroImage = '/images/adc3b4df-a05a-4dc4-8f3b-5fcd07e69401.png';

interface HeroProps {
  onBookClick?: () => void;
  onKalyanModalClick?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBookClick, onKalyanModalClick }) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { introDone } = useIntro();

  return (
    <section
      id="hero-section"
      aria-label="Welcome and specialists introduction"
      className="relative bg-transparent text-white overflow-hidden min-h-[92svh] flex flex-col justify-between"
    >
      {/* 1. Lighter vertical overlay over the whole hero: keeps middle/right luminous with vivid teal */}
      <div
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(11,42,74,.30) 0%, rgba(11,42,74,0) 30%, rgba(11,42,74,0) 75%, rgba(11,42,74,.35) 100%)',
        }}
        aria-hidden="true"
      />

      {/* 2. Light left text scrim for WCAG AA text readability without obscuring the teal gradient */}
      <div
        className="absolute inset-y-0 left-0 w-full lg:w-3/5 pointer-events-none z-0"
        style={{
          background:
            'linear-gradient(to right, rgba(11,42,74,.35) 0%, rgba(11,42,74,0) 55%)',
        }}
        aria-hidden="true"
      />

      {/* Main Hero Container */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 w-full flex-1 flex flex-col justify-center pt-24 min-[400px]:pt-28 sm:pt-32 lg:pt-40 pb-10 lg:pb-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-8 items-center flex-1">
          {/* Mobile & Tablet Top Photo (seamless all-edge fade into teal/navy background) */}
          <div className="block lg:hidden relative w-full h-[38svh] min-h-[230px] max-h-[380px] sm:h-[44svh] sm:max-h-[430px] -mx-4 sm:-mx-6 px-4 sm:px-6 overflow-hidden">
            {/* Arch line behind doctors */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none z-0"
              viewBox="0 0 400 480"
              fill="none"
              aria-hidden="true"
            >
              <motion.path
                d="M 40,440 C 40,120 360,100 370,440"
                stroke="#1AA3A5"
                strokeWidth="1.5"
                strokeOpacity="0.7"
                strokeLinecap="round"
                initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
                animate={introDone ? { pathLength: 1, opacity: 0.7 } : undefined}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              />
            </svg>

            {/* Mobile Photo with 4-edge nested linear gradient masks: 0 hard edges */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={introDone ? { opacity: 1 } : undefined}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="relative w-full h-full"
              style={{
                maskImage:
                  'linear-gradient(to bottom, transparent 0%, #000 15%, #000 78%, transparent 100%)',
                WebkitMaskImage:
                  'linear-gradient(to bottom, transparent 0%, #000 15%, #000 78%, transparent 100%)',
              }}
            >
              <div
                className="w-full h-full relative"
                style={{
                  maskImage:
                    'linear-gradient(to right, transparent 0%, #000 16%, #000 84%, transparent 100%)',
                  WebkitMaskImage:
                    'linear-gradient(to right, transparent 0%, #000 16%, #000 84%, transparent 100%)',
                }}
              >
                <img
                  src={clinicHeroImage}
                  alt="Modern dental operatory and advanced dental chairs at Dr. Patil's Advanced Dental Care Kharghar"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-[center_42%]"
                  style={{
                    filter: 'brightness(1) contrast(1.03) saturate(1.05)',
                  }}
                />

                {/* Navy edge blend layer: rgba(11,42,74,.5) fading to transparent */}
                <div
                  className="absolute inset-0 pointer-events-none z-10"
                  style={{
                    background: [
                      'linear-gradient(to right, rgba(11,42,74,0.5) 0%, transparent 20%)',
                      'linear-gradient(to left, rgba(11,42,74,0.5) 0%, transparent 20%)',
                      'linear-gradient(to bottom, rgba(11,42,74,0.5) 0%, transparent 18%)',
                      'linear-gradient(to top, rgba(11,42,74,0.5) 0%, transparent 22%)',
                    ].join(', '),
                  }}
                  aria-hidden="true"
                />
              </div>
            </motion.div>
          </div>

          {/* LEFT COLUMN: Cols 1-6 (Primary Copy & Actions) */}
          <div className="lg:col-span-6 flex flex-col justify-center min-w-0 text-left z-10">
            {/* H1 Heading: Line reveal, max 2 lines on desktop */}
            <div className="overflow-hidden">
              <motion.h1
                initial={prefersReducedMotion ? false : { y: '100%', opacity: 0 }}
                animate={introDone ? { y: 0, opacity: 1 } : undefined}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="font-display font-medium text-white max-w-[16ch]"
                style={{
                  fontSize: 'clamp(2rem, 5.2vw, 4.5rem)',
                  lineHeight: 1.06,
                  textWrap: 'balance',
                }}
              >
                Orthodontic &amp; Implant Dentistry in Kharghar
              </motion.h1>
            </div>

            {/* Sub-heading: 24px gap above, Fraunces italic, Teal 100 #D9EFEF */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={introDone ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.6, delay: prefersReducedMotion ? 0 : 0.25 }}
              className="font-display italic text-[#D9EFEF] font-normal leading-snug tracking-tight"
              style={{
                fontSize: 'clamp(1.25rem, 2vw, 1.75rem)',
                marginTop: '24px',
              }}
            >
              Two experts, one destination for your SMILE
            </motion.p>

            {/* "Led by" line: Instrument Sans 500, size clamp(1.0625rem, 1.5vw, 1.25rem), text-white/[0.92], 12px gap above */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={introDone ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.6, delay: prefersReducedMotion ? 0 : 0.35 }}
              className="font-sans font-medium text-white/[0.92] max-w-[32ch]"
              style={{
                fontSize: 'clamp(1.0625rem, 1.5vw, 1.25rem)',
                marginTop: '18px',
                textWrap: 'balance',
              }}
            >
              Led by Dr. Tanvi &amp; Dr. Piyush Patil
            </motion.p>

            {/* Action Buttons: 40px gap above, 52px height, 24px horizontal padding, full-rounded */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={introDone ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.6, delay: prefersReducedMotion ? 0 : 0.45 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
              style={{ marginTop: '40px' }}
            >
              {/* Primary: Solid Teal 500 background with Navy 900 text */}
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center h-[52px] px-6 rounded-full bg-[#1AA3A5] text-[#0B2A4A] text-base font-sans font-medium hover:bg-white transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B2A4A]"
              >
                Book Appointment
              </button>

              {/* Secondary: 1px white/40 outline, white text */}
              <a
                href="https://wa.me/919820820316?text=Hello%20Dr.%20Patil%27s%20Advanced%20Dental%20Care%2C%20I%20would%20like%20to%20inquire%20about%20dental%20and%20orthodontic%20treatment%20at%20your%20clinic."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center h-[52px] px-6 rounded-full border border-white/40 text-white text-base font-sans font-medium hover:border-white transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B2A4A]"
              >
                WhatsApp Us
              </a>
            </motion.div>

            {/* Credentials Line: 48px gap above, plain text separated by thin dividers, white at 85%, 14px */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={introDone ? { opacity: 1 } : undefined}
              transition={{ duration: 0.6, delay: prefersReducedMotion ? 0 : 0.55 }}
              className="text-[14px] text-white/[0.85] font-sans"
              style={{ marginTop: '48px' }}
            >
              {/* Desktop single line */}
              <div className="hidden sm:flex items-center gap-3">
                <span>MDS Orthodontics</span>
                <span className="text-white/30" aria-hidden="true">|</span>
                <span>Gold Medalist</span>
                <span className="text-white/30" aria-hidden="true">|</span>
                <span>Implantologist</span>
              </div>

              {/* Mobile 2 lines */}
              <div className="flex flex-col gap-1 sm:hidden">
                <div className="flex items-center gap-2">
                  <span>MDS Orthodontics</span>
                  <span className="text-white/30" aria-hidden="true">|</span>
                  <span>Gold Medalist</span>
                </div>
                <span>Implantologist</span>
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Cols 7-12 (Desktop Photo with seamless 4-edge fade & thin teal arch) */}
          <div className="hidden lg:flex lg:col-span-6 relative h-[620px] items-center justify-center">
            {/* ONE thin teal arch line behind photo */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none z-0"
              viewBox="0 0 540 640"
              fill="none"
              aria-hidden="true"
            >
              <motion.path
                d="M 50,580 C 60,180 460,150 490,600"
                stroke="#1AA3A5"
                strokeWidth="1.5"
                strokeOpacity="0.7"
                strokeLinecap="round"
                initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
                animate={introDone ? { pathLength: 1, opacity: 0.7 } : undefined}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              />
            </svg>

            {/* Doctors Photo: nested top/bottom and left/right fade masks to guarantee ZERO hard edges on all 4 sides */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={introDone ? { opacity: 1 } : undefined}
              transition={{ duration: 0.8, delay: prefersReducedMotion ? 0 : 0.3, ease: 'easeOut' }}
              className="relative w-full h-full z-10"
              style={{
                maskImage:
                  'linear-gradient(to bottom, transparent 0%, #000 16%, #000 80%, transparent 100%)',
                WebkitMaskImage:
                  'linear-gradient(to bottom, transparent 0%, #000 16%, #000 80%, transparent 100%)',
              }}
            >
              <div
                className="w-full h-full relative"
                style={{
                  maskImage:
                    'linear-gradient(to right, transparent 0%, #000 20%, #000 82%, transparent 100%)',
                  WebkitMaskImage:
                    'linear-gradient(to right, transparent 0%, #000 20%, #000 82%, transparent 100%)',
                }}
              >
                <img
                  src={clinicHeroImage}
                  alt="Modern dental operatory and advanced dental chairs at Dr. Patil's Advanced Dental Care Kharghar"
                  referrerPolicy="no-referrer"
                  loading="eager"
                  className="w-full h-full object-cover object-[center_42%]"
                  style={{
                    filter: 'brightness(1) contrast(1.03) saturate(1.05)',
                  }}
                />

                {/* Navy edge blend layer: rgba(11,42,74,.5) fading to transparent */}
                <div
                  className="absolute inset-0 pointer-events-none z-10"
                  style={{
                    background: [
                      'linear-gradient(to right, rgba(11,42,74,0.5) 0%, transparent 20%)',
                      'linear-gradient(to left, rgba(11,42,74,0.5) 0%, transparent 20%)',
                      'linear-gradient(to bottom, rgba(11,42,74,0.5) 0%, transparent 18%)',
                      'linear-gradient(to top, rgba(11,42,74,0.5) 0%, transparent 22%)',
                    ].join(', '),
                  }}
                  aria-hidden="true"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* BOTTOM INFO STRIP (transparent with backdrop blur 8px, 1px top border, text rgba(255,255,255,.9), Also at Kalyan in #7FD6D8) */}
      <div className="w-full border-t border-white/[0.14] py-4 sm:py-5 relative z-20 bg-transparent backdrop-blur-[8px]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col md:flex-row md:flex-wrap lg:flex-nowrap md:items-center md:justify-between gap-2.5 md:gap-x-6 md:gap-y-2 text-[13px] sm:text-[14px] text-white/[0.90] font-sans pb-14 md:pb-12 lg:pb-0">
          <span>E/70, HDFC Lane, Sector 12, Kharghar</span>
          <span className="whitespace-normal lg:whitespace-nowrap">
            {CLINIC_INFO.timings.display}
          </span>
          <button
            type="button"
            onClick={onKalyanModalClick}
            className="text-left md:text-right text-[#7FD6D8] underline underline-offset-4 decoration-1 decoration-[#7FD6D8]/60 hover:text-white hover:decoration-white transition-colors cursor-pointer inline-block w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-xs"
          >
            Also at Kalyan
          </button>
        </div>
      </div>
    </section>
  );
};
