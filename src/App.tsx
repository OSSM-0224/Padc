
'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { AudioProvider } from './context/AudioContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MeetTheDoctors } from './components/MeetTheDoctors';
import { VideoShowcase } from './components/VideoShowcase';
import { AdvanceTreatments } from './components/AdvanceTreatments';
import { SmileGallery } from './components/SmileGallery';
import { PatientTestimonials } from './components/PatientTestimonials';
import { FAQAccordion } from './components/FAQAccordion';
import { Footer } from './components/Footer';
import { AudioController } from './components/AudioController';
import { MobileActionBar } from './components/MobileActionBar';
import { BookingModal } from './components/BookingModal';
import { KalyanModal } from './components/KalyanModal';
import { FadeInSection } from './components/FadeInSection';
import { IntroProvider, ShutterIntro } from './components/ShutterIntro';
import { TRUST_VIDEOS } from './data/trustVideos';
import { IMPLANT_VIDEOS } from './data/implantVideos';

const BackgroundShader = dynamic(
  () => import('./components/BackgroundShader').then((mod) => mod.BackgroundShader),
  { ssr: false }
);

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState<boolean>(false);
  const [isKalyanOpen, setIsKalyanOpen] = useState<boolean>(false);

  // Guarantee that on initial page load / refresh, viewport starts at the top (Hero)
  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'manual';
      }
      window.scrollTo(0, 0);
    }
  }, []);

  return (
    <IntroProvider>
      <AudioProvider initialVideoId="clear-aligners">
        {/* Shutter Intro Overlay (plays once per session above existing DOM) */}
        <ShutterIntro />

        <div className="relative min-h-screen overflow-x-clip bg-[#0B2A4A] text-[#D9EFEF] font-sans selection:bg-[#1AA3A5]/30 selection:text-white">
          {/* GLOBAL SHADER (fixed full-viewport background layer with solid #0B2A4A backing) */}
          <div
            aria-hidden="true"
            className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#0B2A4A]"
          >
            <BackgroundShader />
          </div>

          {/* PAGE CONTENT */}
          <div className="relative z-10 flex flex-col min-h-screen pb-[calc(64px+env(safe-area-inset-bottom,0px))] md:pb-0">
            {/* Sticky Header with centered/scrolled brand and adjusted link tags */}
            <Navbar onBookClick={() => setIsBookingOpen(true)} />

            <main id="main-content" className="flex-1">
              {/* Section 1: Hero */}
              <Hero
                onBookClick={() => setIsBookingOpen(true)}
                onKalyanModalClick={() => setIsKalyanOpen(true)}
              />

              {/* Section 1.5: Meet the Doctors */}
              <FadeInSection threshold={0.08} rootMargin="0px 0px -70px 0px">
                <MeetTheDoctors onBookClick={() => setIsBookingOpen(true)} />
              </FadeInSection>

              {/* Section 2: Braces Video Section (Navy) */}
              <FadeInSection threshold={0.08} rootMargin="0px 0px -70px 0px">
                <VideoShowcase
                  sectionId="trust-showcase"
                  heading="Orthodontic treatment, explained by your specialists"
                  intro="Dr. Tanvi Patil and Dr. Piyush Patil walk you through each option, so you know what to expect before you begin."
                  videos={TRUST_VIDEOS}
                />
              </FadeInSection>

              {/* Section 3: Implant Video Section (Navy) */}
              <FadeInSection threshold={0.08} rootMargin="0px 0px -70px 0px">
                <VideoShowcase
                  sectionId="implant-videos"
                  heading="Dental implants, explained by your specialists"
                  intro="Dr. Piyush Patil and Dr. Tanvi Patil  walk you through each option, so you know what to expect."
                  videos={IMPLANT_VIDEOS}
                />
              </FadeInSection>

              {/* Section 4: Advance Treatments (id="advance-treatments", Mist #EEF5F6 background) */}
              <FadeInSection threshold={0.08} rootMargin="0px 0px -70px 0px">
                <AdvanceTreatments onBookClick={() => setIsBookingOpen(true)} />
              </FadeInSection>

              {/* Section 5: Smile Gallery */}
              <FadeInSection threshold={0.08} rootMargin="0px 0px -70px 0px">
                <SmileGallery onBookClick={() => setIsBookingOpen(true)} />
              </FadeInSection>

              {/* Section 6: Patient Testimonials Carousel & Grid */}
              <FadeInSection threshold={0.08} rootMargin="0px 0px -70px 0px">
                <PatientTestimonials />
              </FadeInSection>

              {/* Section 7: FAQ Accordion */}
              <FadeInSection threshold={0.08} rootMargin="0px 0px -70px 0px">
                <FAQAccordion onBookClick={() => setIsBookingOpen(true)} />
              </FadeInSection>
            </main>

            {/* Section 8: Comprehensive Footer & Physical Branches */}
            <FadeInSection threshold={0.05} rootMargin="0px 0px -30px 0px">
              <Footer
                onBookClick={() => setIsBookingOpen(true)}
                onKalyanModalClick={() => setIsKalyanOpen(true)}
              />
            </FadeInSection>
          </div>

          {/* Global Floating Audio Controller */}
          <AudioController />

          {/* Subtle Mobile Quick-Action Bar (Call · WhatsApp · Book) */}
          <MobileActionBar onBookClick={() => setIsBookingOpen(true)} />

          {/* Interactive Modals */}
          <BookingModal
            isOpen={isBookingOpen}
            onClose={() => setIsBookingOpen(false)}
          />
          <KalyanModal
            isOpen={isKalyanOpen}
            onClose={() => setIsKalyanOpen(false)}
            onBookClick={() => setIsBookingOpen(true)}
          />
        </div>
      </AudioProvider>
    </IntroProvider>
  );
}
