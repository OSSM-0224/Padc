'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinic';

const doctorsPortrait = '/images/doctors_portrait_1790871900532.jpg';
const tanviPortrait = '/images/presenter_tanvi_1790871974308.jpg';
const piyushPortrait = '/images/presenter_piyush_1790871990954.jpg';

interface MeetTheDoctorsProps {
  onBookClick?: () => void;
}

interface DoctorProfile {
  name: string;
  credentials: string;
  focus: string;
  summary: string;
  image: string;
  alt: string;
}

const DOCTORS: DoctorProfile[] = [
  {
    name: 'Dr. Tanvi Patil',
    credentials: 'MDS Orthodontics',
    focus: 'Clear Aligners · Braces · Kids Orthodontics',
    summary:
      'Plans every orthodontic smile digitally—from discreet adult aligners and ceramic braces to early interceptive guidance for growing children.',
    image: tanviPortrait,
    alt: 'Dr. Tanvi Patil, Specialist Orthodontist (MDS)',
  },
  {
    name: 'Dr. Piyush Patil',
    credentials: 'MDS, Gold Medalist · Implantologist',
    focus: 'Dental Implants · Oral Surgery · Pain-Free Restorations',
    summary:
      'Focuses on single, multiple, and full-mouth dental implants alongside gentle tooth-saving root canals and full bite rehabilitation.',
    image: piyushPortrait,
    alt: 'Dr. Piyush Patil, Implantologist and Dental Surgeon (MDS, Gold Medalist)',
  },
];

export const MeetTheDoctors: React.FC<MeetTheDoctorsProps> = ({
  onBookClick,
}) => {
  return (
    <section
      id="doctors"
      aria-labelledby="doctors-heading"
      className="scroll-mt-20 py-16 sm:py-20 lg:py-28 bg-[#071A2F]/85 backdrop-blur-md text-white relative overflow-hidden border-y border-white/10"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-stretch">
          {/* Left Column: Specialist Portrait */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[340px] sm:min-h-[420px] lg:min-h-full aspect-[4/5] lg:aspect-auto rounded-[6px] overflow-hidden bg-[#0B2A4A] border border-white/10">
              <img
                src={doctorsPortrait}
                alt="Dr. Tanvi Patil and Dr. Piyush Patil at Dr. Patil's Advanced Dental Care"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#071A2F]/90 via-[#071A2F]/15 to-transparent pointer-events-none"
              />
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-left">
                <p className="font-display text-lg sm:text-xl text-white font-medium">
                  {CLINIC_INFO.leadDoctors}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[#D9EFEF]/85 font-sans">
                  Kharghar &amp; Kalyan East
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Intro + Doctor Profiles */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            <p className="text-xs font-sans font-semibold tracking-[0.14em] uppercase text-[#0bbcce]">
              Your Specialists
            </p>

            <h2
              id="doctors-heading"
              className="mt-3 heading-h2 max-w-[20ch]"
            >
              Meet the doctors caring for your smile
            </h2>

            <p className="mt-4 body-copy">
              Every consultation, 3D scan, and treatment milestone is handled directly by Dr. Tanvi Patil and Dr. Piyush Patil—so you always know who is guiding your care.
            </p>

            {/* Hairline-divided profiles (zero pill clutter) */}
            <div className="mt-8 border-t border-white/10 divide-y divide-white/10">
              {DOCTORS.map((doc) => (
                <article
                  key={doc.name}
                  className="py-6 flex items-start gap-4 sm:gap-5"
                >
                  <img
                    src={doc.image}
                    alt={doc.alt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-[6px] object-cover object-top bg-[#0B2A4A] border border-white/12 shrink-0"
                  />

                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-xl sm:text-2xl text-white font-medium leading-snug">
                      {doc.name}
                    </h3>
                    <p className="mt-0.5 text-xs sm:text-sm font-sans text-[#7FD6D8]">
                      {doc.credentials}
                    </p>
                    <p className="mt-2.5 text-sm sm:text-[15px] text-white/80 font-sans leading-relaxed max-w-[54ch]">
                      {doc.summary}
                    </p>
                    <p className="mt-2 text-xs text-white/55 font-sans">
                      {doc.focus}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* Single clear action */}
            <div className="mt-8 flex flex-wrap items-center gap-5">
              {onBookClick && (
                <button
                  type="button"
                  onClick={onBookClick}
                  className="min-h-[48px] px-6 py-3 rounded-full bg-[#1AA3A5] text-[#0B2A4A] text-sm sm:text-base font-sans font-medium hover:bg-white transition-colors duration-150 inline-flex items-center gap-2 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#071A2F]"
                >
                  <span>Book Consultation</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              )}

              <a
                href="#location"
                className="text-sm font-sans text-white/80 underline underline-offset-4 decoration-white/30 hover:text-[#7FD6D8] hover:decoration-[#7FD6D8] transition-colors whitespace-nowrap"
              >
                View clinic timings
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
