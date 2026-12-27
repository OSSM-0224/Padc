'use client';

import { useState, useEffect } from 'react';

export interface SlatLayoutMetrics {
  count: number;
  viewportWidth: number;
  viewportHeight: number;
  visibleStripWidth: number;
  boxWidth: number;
  step: number;
}

function calculateMetrics(
  customStripWidth?: number,
  useWindow: boolean = true
): SlatLayoutMetrics {
  const vw =
    useWindow && typeof window !== 'undefined'
      ? Math.max(320, window.innerWidth)
      : 1440;
  const vh =
    useWindow && typeof window !== 'undefined'
      ? Math.max(480, window.innerHeight)
      : 900;

  // Default visible strip width = clamp(64px, viewportWidth / 8, 150px)
  const defaultStripWidth = Math.min(150, Math.max(64, vw / 8));
  const visibleStripWidth =
    customStripWidth && customStripWidth > 0
      ? customStripWidth
      : defaultStripWidth;

  // Each slat box is wide (box = visibleStripWidth / 0.30)
  const boxWidth = visibleStripWidth / 0.3;

  // Step between consecutive slats = box * 0.29 so bottoms touch and tops overlap by 1%
  const step = boxWidth * 0.29;

  // Count = ceil(viewportWidth / step)
  const count = Math.max(1, Math.ceil(vw / step));

  return {
    count,
    viewportWidth: vw,
    viewportHeight: vh,
    visibleStripWidth,
    boxWidth,
    step,
  };
}

export function useSlatCount(customStripWidth?: number): SlatLayoutMetrics {
  const [metrics, setMetrics] = useState<SlatLayoutMetrics>(() =>
    calculateMetrics(customStripWidth, false)
  );

  useEffect(() => {
    setMetrics(calculateMetrics(customStripWidth, true));
  }, [customStripWidth]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    const handleResize = () => {
      if (timeoutId) clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setMetrics(calculateMetrics(customStripWidth));
      }, 150);
    };

    const observer =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(handleResize)
        : null;

    if (observer && document.documentElement) {
      observer.observe(document.documentElement);
    } else {
      window.addEventListener('resize', handleResize, { passive: true });
    }

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      if (observer) {
        observer.disconnect();
      } else {
        window.removeEventListener('resize', handleResize);
      }
    };
  }, [customStripWidth]);

  return metrics;
}
