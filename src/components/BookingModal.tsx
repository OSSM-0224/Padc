'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, ChevronDown } from 'lucide-react';
import { ADVANCE_TREATMENTS } from '../data/advanceTreatments';
import { CLINICS_CONFIG, CLINIC_LIST, ClinicId } from '../data/clinics.config';
import { CLINIC_INFO } from '../data/clinic';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';
import { trackEvent } from '../lib/analytics';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTreatmentId?: string;
}

type SessionKey = 'morning' | 'evening';

function getTodayIso(): string {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  return new Date(now.getTime() - offset * 60_000).toISOString().split('T')[0];
}

function getNextOpenDayIso(): string {
  const now = new Date();
  now.setDate(now.getDate() + 1);
  if (now.getDay() === 0) {
    now.setDate(now.getDate() + 1);
  }
  const offset = now.getTimezoneOffset();
  return new Date(now.getTime() - offset * 60_000).toISOString().split('T')[0];
}

function formatReadableDate(iso: string): string {
  if (!iso) return 'Earliest available';
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  return new Date(y, m - 1, d).toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
}

const inputBaseClass =
  'w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#071A2F] border border-white/15 text-white text-base sm:text-sm placeholder:text-white/40 transition-colors focus:border-[#0bbcce] focus:outline-none focus:ring-1 focus:ring-[#0bbcce]';

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  initialTreatmentId,
}) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const todayIso = useMemo(() => getTodayIso(), []);
  const defaultDateIso = useMemo(() => getNextOpenDayIso(), []);

  const [patientName, setPatientName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [selectedTreatment, setSelectedTreatment] = useState(
    initialTreatmentId || 'general-checkup'
  );
  const [otherTreatment, setOtherTreatment] = useState('');
  const [selectedBranch, setSelectedBranch] = useState<ClinicId>('kharghar');
  const [preferredSession, setPreferredSession] = useState<SessionKey>('morning');
  const [showExtras, setShowExtras] = useState(false);
  const [preferredDate, setPreferredDate] = useState(defaultDateIso);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const activeClinic = CLINICS_CONFIG[selectedBranch];
  const sessionHours =
    preferredSession === 'morning'
      ? '10 am – 2 pm'
      : selectedBranch === 'kalyan'
      ? '5:30 pm – 10 pm'
      : '5:30 pm – 9:30 pm';

  const treatmentTitle = useMemo(() => {
    if (selectedTreatment === 'general-checkup') {
      return 'General checkup or tooth pain';
    }
    if (selectedTreatment === 'other') {
      return otherTreatment.trim() || 'Other dental concern';
    }
    return (
      ADVANCE_TREATMENTS.find((t) => t.id === selectedTreatment)?.title ||
      'Dental consultation'
    );
  }, [selectedTreatment, otherTreatment]);

  const isSundayDate = useMemo(() => {
    if (!showExtras || !preferredDate) return false;
    const [y, m, d] = preferredDate.split('-').map(Number);
    if (!y || !m || !d) return false;
    return new Date(y, m - 1, d).getDay() === 0;
  }, [showExtras, preferredDate]);

  const getWhatsAppHref = () => {
    const lines = [
      `Hello Dr. Tanvi & Dr. Piyush Patil,`,
      `I would like to book an appointment at ${activeClinic.name}.`,
      `Name: ${patientName.trim() || '-'}`,
      `Phone: ${phoneNumber.trim() || '-'}`,
      `For: ${treatmentTitle}`,
      `Time: ${preferredSession === 'morning' ? 'Morning' : 'Evening'} (${sessionHours})`,
    ];
    if (showExtras && preferredDate) {
      lines.push(`Date: ${formatReadableDate(preferredDate)}`);
    }
    if (notes.trim()) {
      lines.push(`Note: ${notes.trim()}`);
    }
    return `https://wa.me/919820820316?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  const handleClose = () => {
    setError(null);
    setIsSubmitted(false);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (patientName.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }

    const digits = phoneNumber.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    if (isSundayDate) {
      setError('We are closed on Sundays. Please pick Monday to Saturday.');
      return;
    }

    trackEvent('appointment_request_submitted', {
      treatment_id: selectedTreatment,
      treatment_name: treatmentTitle,
      branch: selectedBranch,
      source: initialTreatmentId ? 'treatment_page' : 'site',
    });
    setIsSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="booking-backdrop"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={handleClose}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#051424]/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
        >
          <motion.div
            key="booking-panel"
            initial={
              prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion ? undefined : { opacity: 0, y: 12, scale: 0.99 }
            }
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full sm:max-w-[460px] bg-[#0B2A4A] text-white rounded-t-2xl sm:rounded-2xl border border-white/15 shadow-[0_24px_64px_rgba(5,20,36,0.7)] max-h-[92dvh] overflow-y-auto p-6 sm:p-7 text-left"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close"
              className="absolute top-5 right-5 w-9 h-9 rounded-full text-white/65 hover:text-white hover:bg-white/10 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0bbcce] cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            {isSubmitted ? (
              <div className="pt-2 space-y-5">
                <CheckCircle2
                  className="w-10 h-10 text-[#0bbcce]"
                  aria-hidden="true"
                />
                <div>
                  <h3
                    id="booking-modal-title"
                    className="font-display text-2xl font-medium text-white"
                  >
                    We&apos;ve got your request
                  </h3>
                  <p className="mt-2 text-sm text-white/80 font-sans leading-relaxed">
                    Thank you, {patientName.trim()}. Our team will call{' '}
                    <span className="text-white font-medium tabular-nums">
                      {phoneNumber.trim()}
                    </span>{' '}
                    shortly to confirm your visit.
                  </p>
                </div>

                <div className="py-4 border-t border-b border-white/10 space-y-1.5 text-sm font-sans text-white/80">
                  <p className="text-white font-medium">{activeClinic.name}</p>
                  <p>
                    {treatmentTitle} ·{' '}
                    {preferredSession === 'morning' ? 'Morning' : 'Evening'} (
                    {sessionHours})
                    {showExtras && preferredDate
                      ? ` · ${formatReadableDate(preferredDate)}`
                      : ''}
                  </p>
                </div>

                <a
                  href={getWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[48px] px-6 py-3 rounded-full bg-[#0bbcce] text-[#071A2F] text-sm font-sans font-semibold hover:bg-white transition-colors inline-flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Confirm faster on WhatsApp
                </a>

                <div className="flex items-center justify-center gap-6 text-sm font-sans">
                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="text-white/65 hover:text-white transition-colors cursor-pointer"
                  >
                    Edit details
                  </button>
                  <span className="text-white/25" aria-hidden="true">
                    ·
                  </span>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="text-white/85 hover:text-[#0bbcce] transition-colors cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* Minimal header */}
                <div className="pr-10">
                  <h3
                    id="booking-modal-title"
                    className="font-display text-2xl font-medium text-white tracking-tight"
                  >
                    Book your visit
                  </h3>
                  <p className="mt-1 text-sm text-white/70 font-sans">
                    Fill in a few quick details and we&apos;ll call to confirm.
                  </p>
                </div>

                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-6 space-y-4 font-sans"
                >
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-sm font-medium text-white/90 mb-1.5"
                    >
                      Your name
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={patientName}
                      onChange={(e) => {
                        setPatientName(e.target.value);
                        setError(null);
                      }}
                      placeholder="Full name"
                      className={inputBaseClass}
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-sm font-medium text-white/90 mb-1.5"
                    >
                      Mobile number
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      inputMode="tel"
                      value={phoneNumber}
                      onChange={(e) => {
                        setPhoneNumber(e.target.value);
                        setError(null);
                      }}
                      placeholder="+91 98XXX XXXXX"
                      className={`${inputBaseClass} tabular-nums`}
                    />
                  </div>

                  {/* Treatment dropdown */}
                  <div>
                    <label
                      htmlFor="booking-treatment"
                      className="block text-sm font-medium text-white/90 mb-1.5"
                    >
                      What do you need help with?
                    </label>
                    <div className="relative">
                      <select
                        id="booking-treatment"
                        value={selectedTreatment}
                        onChange={(e) => setSelectedTreatment(e.target.value)}
                        className={`${inputBaseClass} appearance-none pr-10 cursor-pointer`}
                      >
                        <option value="general-checkup" className="bg-[#0B2A4A]">
                          General checkup / tooth pain
                        </option>
                        {ADVANCE_TREATMENTS.map((t) => (
                          <option key={t.id} value={t.id} className="bg-[#0B2A4A]">
                            {t.title}
                          </option>
                        ))}
                        <option value="other" className="bg-[#0B2A4A]">
                          Other
                        </option>
                      </select>
                      <ChevronDown
                        className="w-4 h-4 text-white/60 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                    </div>

                    {selectedTreatment === 'other' && (
                      <input
                        type="text"
                        aria-label="Describe your concern"
                        value={otherTreatment}
                        onChange={(e) => setOtherTreatment(e.target.value)}
                        placeholder="Tell us briefly (optional)"
                        className={`${inputBaseClass} mt-2.5`}
                      />
                    )}
                  </div>

                  {/* Clinic & Time side by side */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label
                        htmlFor="booking-branch"
                        className="block text-sm font-medium text-white/90 mb-1.5"
                      >
                        Clinic
                      </label>
                      <div className="relative">
                        <select
                          id="booking-branch"
                          value={selectedBranch}
                          onChange={(e) =>
                            setSelectedBranch(e.target.value as ClinicId)
                          }
                          className={`${inputBaseClass} appearance-none pr-9 cursor-pointer`}
                        >
                          {CLINIC_LIST.map((clinic) => (
                            <option
                              key={clinic.id}
                              value={clinic.id}
                              className="bg-[#0B2A4A]"
                            >
                              {clinic.shortLabel}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          className="w-4 h-4 text-white/60 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                          aria-hidden="true"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-session"
                        className="block text-sm font-medium text-white/90 mb-1.5"
                      >
                        Preferred time
                      </label>
                      <div className="relative">
                        <select
                          id="booking-session"
                          value={preferredSession}
                          onChange={(e) =>
                            setPreferredSession(e.target.value as SessionKey)
                          }
                          className={`${inputBaseClass} appearance-none pr-9 cursor-pointer`}
                        >
                          <option value="morning" className="bg-[#0B2A4A]">
                            Morning (10–2)
                          </option>
                          <option value="evening" className="bg-[#0B2A4A]">
                            Evening ({selectedBranch === 'kalyan' ? '5:30–10' : '5:30–9:30'})
                          </option>
                        </select>
                        <ChevronDown
                          className="w-4 h-4 text-white/60 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Optional date / note toggle */}
                  {!showExtras ? (
                    <button
                      type="button"
                      onClick={() => setShowExtras(true)}
                      className="text-xs text-[#7FD6D8] hover:text-white transition-colors cursor-pointer"
                    >
                      + Add a preferred date or note
                    </button>
                  ) : (
                    <div className="space-y-3 pt-1">
                      <div>
                        <label
                          htmlFor="booking-date"
                          className="block text-sm font-medium text-white/90 mb-1.5"
                        >
                          Preferred date{' '}
                          <span className="text-white/45 font-normal">(Mon–Sat)</span>
                        </label>
                        <input
                          id="booking-date"
                          type="date"
                          min={todayIso}
                          value={preferredDate}
                          onChange={(e) => {
                            setPreferredDate(e.target.value);
                            setError(null);
                          }}
                          className={`${inputBaseClass} tabular-nums [color-scheme:dark]`}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="booking-notes"
                          className="block text-sm font-medium text-white/90 mb-1.5"
                        >
                          Note{' '}
                          <span className="text-white/45 font-normal">(optional)</span>
                        </label>
                        <input
                          id="booking-notes"
                          type="text"
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="Any question for the doctor"
                          className={inputBaseClass}
                        />
                      </div>
                    </div>
                  )}

                  {error && (
                    <p
                      role="alert"
                      className="text-xs sm:text-sm text-amber-300 font-sans"
                    >
                      {error}
                    </p>
                  )}

                  {/* Single primary button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full min-h-[48px] px-6 py-3 rounded-full bg-[#0bbcce] text-[#071A2F] text-sm sm:text-base font-semibold hover:bg-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B2A4A]"
                    >
                      Book Appointment
                    </button>
                  </div>

                  {/* Quiet inline alternative */}
                  <p className="text-center text-xs text-white/60 pt-1">
                    Prefer to talk?{' '}
                    <a
                      href={getWhatsAppHref()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/85 underline underline-offset-4 hover:text-[#0bbcce] transition-colors"
                    >
                      WhatsApp us
                    </a>{' '}
                    or call{' '}
                    <a
                      href={`tel:${CLINIC_INFO.phoneRaw}`}
                      className="text-white/85 underline underline-offset-4 hover:text-[#0bbcce] transition-colors tabular-nums"
                    >
                      {CLINIC_INFO.phone}
                    </a>
                  </p>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
