'use client';

import { useState, useEffect } from 'react';
import { ClinicId } from '../data/clinics.config';

export interface OpenStatusResult {
  isOpen: boolean;
  statusType: 'open' | 'closed' | 'appointment';
  label: string;
  isSunday: boolean;
}

function computeClinicStatus(clinicId: ClinicId): OpenStatusResult {
  try {
    const now = new Date();
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      weekday: 'short',
      hour: 'numeric',
      minute: 'numeric',
      hour12: false,
    });

    const parts = formatter.formatToParts(now);
    const weekday = parts.find((p) => p.type === 'weekday')?.value || 'Mon';
    const hour = parseInt(parts.find((p) => p.type === 'hour')?.value || '12', 10);
    const minute = parseInt(parts.find((p) => p.type === 'minute')?.value || '0', 10);

    const totalMinutes = (hour === 24 ? 0 : hour) * 60 + minute;
    const isSunday = weekday === 'Sun';
    const isSaturday = weekday === 'Sat';

    if (clinicId === 'kharghar') {
      // Kharghar: Mon-Sat 10:00 am (600) – 2:00 pm (840) & 5:30 pm (1050) – 9:30 pm (1290)
      if (isSunday) {
        return {
          isOpen: false,
          statusType: 'closed',
          label: 'Closed · opens Mon 10:00 am',
          isSunday: true,
        };
      }

      // Morning session: 10:00 am – 2:00 pm
      if (totalMinutes >= 600 && totalMinutes < 840) {
        return {
          isOpen: true,
          statusType: 'open',
          label: 'Open now · closes 2:00 pm',
          isSunday: false,
        };
      }

      // Afternoon break: 2:00 pm – 5:30 pm
      if (totalMinutes >= 840 && totalMinutes < 1050) {
        return {
          isOpen: false,
          statusType: 'closed',
          label: 'Closed · opens 5:30 pm',
          isSunday: false,
        };
      }

      // Evening session: 5:30 pm – 9:30 pm
      if (totalMinutes >= 1050 && totalMinutes < 1290) {
        return {
          isOpen: true,
          statusType: 'open',
          label: 'Open now · closes 9:30 pm',
          isSunday: false,
        };
      }

      if (totalMinutes < 600) {
        return {
          isOpen: false,
          statusType: 'closed',
          label: 'Closed · opens 10:00 am',
          isSunday: false,
        };
      }

      return {
        isOpen: false,
        statusType: 'closed',
        label: isSaturday
          ? 'Closed · opens Mon 10:00 am'
          : 'Closed · opens 10:00 am',
        isSunday: false,
      };
    } else {
      // Kalyan East: Mon–Sat 10:00 am (600) – 2:00 pm (840) & 5:30 pm (1050) – 10:00 pm (1320), Sun: Closed
      if (isSunday) {
        return {
          isOpen: false,
          statusType: 'closed',
          label: 'Closed · opens Mon 10:00 am',
          isSunday: true,
        };
      }

      if (totalMinutes >= 600 && totalMinutes < 840) {
        return {
          isOpen: true,
          statusType: 'open',
          label: 'Open now · closes 2:00 pm',
          isSunday: false,
        };
      }

      if (totalMinutes >= 840 && totalMinutes < 1050) {
        return {
          isOpen: false,
          statusType: 'closed',
          label: 'Closed · opens 5:30 pm',
          isSunday: false,
        };
      }

      if (totalMinutes >= 1050 && totalMinutes < 1320) {
        return {
          isOpen: true,
          statusType: 'open',
          label: 'Open now · closes 10:00 pm',
          isSunday: false,
        };
      }

      if (totalMinutes < 600) {
        return {
          isOpen: false,
          statusType: 'closed',
          label: 'Closed · opens 10:00 am',
          isSunday: false,
        };
      }

      return {
        isOpen: false,
        statusType: 'closed',
        label: isSaturday
          ? 'Closed · opens Mon 10:00 am'
          : 'Closed · opens 10:00 am',
        isSunday: false,
      };
    }
  } catch {
    return {
      isOpen: true,
      statusType: 'open',
      label:
        clinicId === 'kharghar'
          ? 'Open · 10 am - 2 pm / 5:30 pm - 9:30 pm'
          : 'Open · 10:00 am – 2:00 pm, 5:30 – 10:00 pm',
      isSunday: false,
    };
  }
}

export function useOpenStatus(clinicId: ClinicId): OpenStatusResult {
  const [status, setStatus] = useState<OpenStatusResult>({
    isOpen: true,
    statusType: 'open',
    label:
      clinicId === 'kharghar'
        ? 'Mon-Sat · 10 am - 9:30 pm'
        : 'Mon-Sat · 10 am - 10:00 pm',
    isSunday: false,
  });

  useEffect(() => {
    setStatus(computeClinicStatus(clinicId));
    const interval = setInterval(() => {
      setStatus(computeClinicStatus(clinicId));
    }, 60_000);

    return () => clearInterval(interval);
  }, [clinicId]);

  return status;
}
