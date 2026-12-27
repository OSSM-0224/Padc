'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Menu, X, Calendar } from 'lucide-react';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';

const pdacLogo = '/images/pdac_logo.jpeg';

interface NavbarProps {
  onBookClick?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onBookClick }) => {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const prefersReducedMotion = usePrefersReducedMotion();
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // High performance scroll listener using requestAnimationFrame
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY >= 80);
          ticking = false;
        });
        ticking = true;
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track active section for nav links highlight
  useEffect(() => {
    const sectionIds = ['doctors', 'advance-treatments', 'gallery', 'testimonials', 'faq', 'location'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0,
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Body scroll lock & Escape key listener for mobile sheet
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      // Focus close button on open
      setTimeout(() => closeButtonRef.current?.focus(), 50);

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          setMobileMenuOpen(false);
        }
        // Focus trap
        if (e.key === 'Tab' && drawerRef.current) {
          const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
          );
          if (focusables.length === 0) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];

          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      };

      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    } else {
      document.body.style.overflow = '';
    }
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: 'Doctors', href: '#doctors', id: 'doctors' },
    { label: 'Treatments', href: '#advance-treatments', id: 'advance-treatments' },
    { label: 'Smile Gallery', href: '#gallery', id: 'gallery' },
    { label: 'Reviews', href: '#testimonials', id: 'testimonials' },
    { label: 'Clinics & Hours', href: '#location', id: 'location' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
  };

  return (
    <>
      {/* ============================================================== */}
      {/* FIXED FROSTED HEADER                                           */}
      {/* Top state: rgba(11,42,74,.35), blur(16px) saturate(135%)        */}
      {/* Scrolled:  rgba(11,42,74,.72), blur(18px) saturate(140%)        */}
      {/* 250ms ease transition on color, blur, and height              */}
      {/* ============================================================== */}
      <header
        role="banner"
        className={`fixed top-0 left-0 right-0 z-40 w-full pointer-events-auto header-frosted ${
          isScrolled
            ? 'h-16'
            : 'h-[76px] min-[400px]:h-[84px] sm:h-[96px] lg:h-[112px]'
        }`}
        style={{
          backgroundColor: isScrolled ? 'rgba(11, 42, 74, 0.72)' : 'rgba(11, 42, 74, 0.35)',
          backdropFilter: isScrolled ? 'blur(18px) saturate(140%)' : 'blur(16px) saturate(135%)',
          WebkitBackdropFilter: isScrolled ? 'blur(18px) saturate(140%)' : 'blur(16px) saturate(135%)',
          borderBottom: isScrolled
            ? '1px solid rgba(255, 255, 255, 0.12)'
            : '1px solid rgba(255, 255, 255, 0.10)',
          transition: prefersReducedMotion
            ? 'none'
            : 'background-color 250ms ease, backdrop-filter 250ms ease, -webkit-backdrop-filter 250ms ease, height 250ms ease, border-color 250ms ease',
        }}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 h-full flex items-center relative">
          {/* ============================================================== */}
          {/* A. TOP OF PAGE VIEW (isScrolled === false)                     */}
          {/* Centered logo + clinic title (larger), Book Appointment right   */}
          {/* NO nav links, NO second row, NO hamburger at this state        */}
          {/* ============================================================== */}
          <div
            className={`w-full h-full flex items-center justify-between gap-3 relative transition-opacity duration-200 ${
              isScrolled ? 'hidden pointer-events-none opacity-0' : 'flex opacity-100'
            }`}
          >
            {/* Left Spacer (matching right CTA width so center is true-centered on lg+) */}
            <div className="hidden lg:block w-[168px] xl:w-[180px] shrink-0 pointer-events-none" aria-hidden="true" />

            {/* Center Brand Block */}
            <div className="flex-1 flex items-center justify-center md:justify-start lg:justify-center min-w-0">
              <Link
                href="/"
                className="flex items-center justify-center md:justify-start lg:justify-center gap-2 sm:gap-3 lg:gap-4 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-[8px] py-1 text-center md:text-left lg:text-center min-w-0 max-w-full"
              >
                {/* Logo tile: prominent & sharp, rounded with subtle border */}
                <img
                  src={pdacLogo}
                  alt="Dr. Patil's Advanced Dental Care Logo"
                  className="w-9 h-9 min-[400px]:w-10 min-[400px]:h-10 sm:w-12 sm:h-12 md:w-13 md:h-13 lg:w-16 lg:h-16 rounded-[8px] sm:rounded-[10px] object-contain bg-white/95 p-1 border border-white/20 shrink-0 transition-transform duration-200 group-hover:scale-105 shadow-[0_4px_20px_rgba(0,0,0,0.3)]"
                />
                <span className="font-display text-white font-medium tracking-tight text-[15px] min-[375px]:text-[17px] min-[480px]:text-[20px] sm:text-[22px] md:text-[23px] lg:text-[28px] xl:text-[32px] leading-tight lg:whitespace-nowrap drop-shadow-sm">
                  Dr. Patil&apos;s Advanced Dental Care
                </span>
              </Link>
            </div>

            {/* Right CTA: Book Appointment (solid #1AA3A5 with #0B2A4A text) */}
            <div className="hidden md:flex lg:w-[168px] xl:w-[180px] items-center justify-end shrink-0">
              <button
                type="button"
                onClick={onBookClick}
                className={`inline-flex items-center justify-center h-[44px] lg:h-[46px] px-4 lg:px-5 rounded-full bg-[#1AA3A5] text-[#0B2A4A] text-sm lg:text-base font-sans font-medium hover:bg-white transition-colors duration-150 cursor-pointer whitespace-nowrap shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B2A4A] ${
                  prefersReducedMotion ? '' : 'btn-book-pulse'
                }`}
              >
                Book Appointment
              </button>
            </div>
          </div>

          {/* ============================================================== */}
          {/* B. SCROLLED STATE VIEW (isScrolled === true)                   */}
          {/* Compact bar: Left logo+title (18-20px), Center nav links,       */}
          {/* Right Book Appointment (desktop) or calendar icon + hamburger  */}
          {/* ============================================================== */}
          <div
            className={`w-full h-full flex items-center justify-between gap-2 sm:gap-4 transition-opacity duration-200 ${
              isScrolled ? 'flex opacity-100' : 'hidden pointer-events-none opacity-0'
            }`}
          >
            {/* Left: Logo + Clinic Name (compact, truncates gracefully on narrow phones) */}
            <Link
              href="/"
              className="flex items-center gap-2 sm:gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-[6px] py-1 min-w-0 flex-1 lg:flex-initial lg:shrink-0"
            >
              <img
                src={pdacLogo}
                alt="Dr. Patil's Advanced Dental Care Logo"
                className="w-8 h-8 rounded-[6px] object-contain bg-white/95 p-0.5 border border-white/20 shrink-0"
              />
              <span className="font-display text-white font-medium tracking-tight truncate text-[14px] min-[375px]:text-[16px] sm:text-[18px] lg:text-[17px] xl:text-[20px]">
                Dr. Patil&apos;s Advanced Dental Care
              </span>
            </Link>

            {/* Center: Nav links (Desktop only, rgba(255,255,255,.85)) */}
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-4 xl:gap-7 mx-auto"
            >
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className={`relative text-[13px] xl:text-[14px] font-sans transition-colors py-2 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm ${
                      isActive ? 'text-white font-medium' : 'text-white/[0.85] hover:text-white'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-0 left-0 right-0 h-[2px] bg-[#1AA3A5] transition-transform duration-200 origin-left ${
                        isActive
                          ? 'scale-x-100 opacity-100'
                          : 'scale-x-0 opacity-0 group-hover:scale-x-100'
                      }`}
                    />
                  </a>
                );
              })}
            </nav>

            {/* Right: Book Appointment (Desktop/Tablet button, Mobile icon button + Hamburger) */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              {/* Desktop & Tablet CTA */}
              <button
                type="button"
                onClick={onBookClick}
                className={`hidden sm:inline-flex items-center justify-center h-10 px-4 xl:px-5 rounded-full bg-[#1AA3A5] text-[#0B2A4A] text-xs xl:text-sm font-sans font-medium hover:bg-white transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B2A4A] ${
                  prefersReducedMotion ? '' : 'btn-book-pulse'
                }`}
              >
                Book Appointment
              </button>

              {/* Mobile Scrolled State: Book Appointment Icon Button */}
              <button
                type="button"
                onClick={onBookClick}
                aria-label="Book Appointment"
                className={`sm:hidden flex items-center justify-center w-9 h-9 rounded-full bg-[#1AA3A5] text-[#0B2A4A] hover:bg-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                  prefersReducedMotion ? '' : 'btn-book-pulse'
                }`}
              >
                <Calendar className="w-4 h-4" />
              </button>

              {/* Mobile Scrolled State: Hamburger Button */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-expanded={mobileMenuOpen}
                aria-label="Open navigation menu"
                className="lg:hidden flex items-center justify-center w-9 h-9 rounded-[6px] text-white/90 hover:text-white border border-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
              >
                <Menu className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ============================================================== */}
      {/* MOBILE NAVIGATION DRAWER (accessible sheet for scrolled state) */}
      {/* ============================================================== */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          {/* Backdrop overlay with blur */}
          <div
            className="fixed inset-0 bg-[#0B2A4A]/80 backdrop-blur-sm transition-opacity duration-200"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Drawer container */}
          <div
            ref={drawerRef}
            className="fixed top-0 right-0 bottom-0 w-full max-w-[min(20rem,88vw)] bg-[#0B2A4A] border-l border-white/10 p-5 sm:p-6 flex flex-col justify-between shadow-2xl overflow-y-auto"
          >
            <div>
              {/* Header with Close */}
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <img
                    src={pdacLogo}
                    alt="Dr. Patil's Advanced Dental Care Logo"
                    className="w-8 h-8 rounded-[6px] object-contain bg-white/95 p-0.5 border border-white/20"
                  />
                  <span className="font-display text-white text-base font-medium">
                    Dr. Patil&apos;s
                  </span>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="p-2 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <X className="w-6 h-6 text-white" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav aria-label="Mobile primary navigation" className="mt-6 flex flex-col gap-2">
                {navLinks.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(link.href);
                      }}
                      className={`text-base font-sans py-3 px-3 rounded-lg transition-colors flex items-center justify-between ${
                        isActive
                          ? 'text-[#1AA3A5] font-semibold bg-white/5'
                          : 'text-white/85 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#1AA3A5]" aria-hidden="true" />
                      )}
                    </a>
                  );
                })}
              </nav>
            </div>

            {/* Bottom Actions */}
            <div className="pt-6 border-t border-white/10 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onBookClick?.();
                }}
                className="w-full h-12 rounded-full bg-[#1AA3A5] text-[#0B2A4A] font-sans font-medium text-base flex items-center justify-center hover:bg-white transition-colors cursor-pointer"
              >
                Book Appointment
              </button>
              <a
                href="https://wa.me/919820820316?text=Hello%20Dr.%20Patil%27s%20Advanced%20Dental%20Care%2C%20I%20would%20like%20to%20inquire%20about%20dental%20and%20orthodontic%20treatment%20at%20your%20clinic."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-12 rounded-full border border-white/30 text-white font-sans font-medium text-base flex items-center justify-center hover:border-white transition-colors"
              >
                WhatsApp Us
              </a>
              <p className="text-center text-xs text-white/50 pt-2 font-sans">
                Mon-Sat, 10 am - 2 pm / 5:30 pm - 9:30 pm · Kharghar &amp; Kalyan
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
