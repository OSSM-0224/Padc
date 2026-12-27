'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Slat } from './Slat';
import { useSlatCount } from './useSlatCount';
import { useIntro, SHUTTER_SESSION_KEY } from './IntroContext';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import './shutter.scss';

export interface ShutterIntroProps {
  stripWidth?: number;
  radius?: number;
  stagger?: number;
  duration?: number;
  forcePlay?: boolean;
  onComplete?: () => void;
}

type IntroPhase = 'counting' | 'fading-counter' | 'opening' | 'done';

export const ShutterIntro: React.FC<ShutterIntroProps> = ({
  stripWidth,
  radius = 22,
  stagger = 80,
  duration = 900,
  forcePlay = false,
  onComplete,
}) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { setIntroDone, replayTrigger, triggerReplay } = useIntro();

  // Live tunable parameters (used by DEV control bar)
  const [devStripWidth, setDevStripWidth] = useState<number | undefined>(
    stripWidth
  );
  const [devRadius, setDevRadius] = useState<number>(radius);
  const [devStagger, setDevStagger] = useState<number>(stagger);

  useEffect(() => {
    setDevStripWidth(stripWidth);
  }, [stripWidth]);

  useEffect(() => {
    setDevRadius(radius);
  }, [radius]);

  useEffect(() => {
    setDevStagger(stagger);
  }, [stagger]);

  const { count, viewportHeight, boxWidth, step, visibleStripWidth } =
    useSlatCount(devStripWidth);

  // Determine on client mount whether the intro should play (keeps SSR & hydration identical)
  const [phase, setPhase] = useState<IntroPhase>('counting');
  const [isDevControlVisible, setIsDevControlVisible] = useState<boolean>(false);

  useEffect(() => {
    if (!forcePlay && typeof window !== 'undefined') {
      try {
        if (window.sessionStorage.getItem(SHUTTER_SESSION_KEY) === '1') {
          setPhase('done');
        }
      } catch {
        // Ignore storage errors
      }
    }
    if (
      process.env.NODE_ENV === 'development' &&
      typeof window !== 'undefined' &&
      new URLSearchParams(window.location.search).get('dev') === '1'
    ) {
      setIsDevControlVisible(true);
    }
  }, [forcePlay]);

  const [counter, setCounter] = useState<number>(0);
  const previousOverflowRef = useRef<string | null>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const finishIntro = useCallback(() => {
    setPhase('done');
    setIntroDone(true);
    onCompleteRef.current?.();
  }, [setIntroDone]);

  // Handle replay trigger from DEV control bar
  useEffect(() => {
    if (replayTrigger > 0) {
      setCounter(prefersReducedMotion ? 100 : 0);
      setPhase('counting');
    }
  }, [replayTrigger, prefersReducedMotion]);

  // Lock body scroll while intro overlay is mounted, restoring the previous value on finish/unmount
  useEffect(() => {
    if (phase === 'done') return;
    if (typeof document === 'undefined') return;

    previousOverflowRef.current = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      if (previousOverflowRef.current !== null) {
        document.body.style.overflow = previousOverflowRef.current;
        previousOverflowRef.current = null;
      }
    };
  }, [phase === 'done']);

  // Phase 1: Counter 0 -> 100% over ~1.1s (or instant if prefers-reduced-motion)
  useEffect(() => {
    if (phase !== 'counting') return;

    if (prefersReducedMotion) {
      setCounter(100);
      const timer = setTimeout(() => {
        setPhase('opening');
      }, 180);
      return () => clearTimeout(timer);
    }

    let rafId = 0;
    const totalCounterDuration = 1100; // 1.1s
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / totalCounterDuration);
      // Smooth ease-out cubic curve for counter progression
      const eased = 1 - Math.pow(1 - progress, 3);
      const nextVal = Math.round(eased * 100);
      setCounter(nextVal);

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setCounter(100);
        setPhase('fading-counter');
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [phase, prefersReducedMotion]);

  // Phase 2: Fade counter up & out, wait 250ms, then open the shutter
  useEffect(() => {
    if (phase !== 'fading-counter') return;

    const timer = setTimeout(() => {
      setPhase('opening');
    }, 250);

    return () => clearTimeout(timer);
  }, [phase]);

  // Phase 3: Open shutter slats (900ms + (count - 1) * stagger), then unmount & call onComplete()
  useEffect(() => {
    if (phase !== 'opening') return;

    const totalOpenTime = prefersReducedMotion
      ? 280
      : duration + Math.max(0, count - 1) * devStagger;

    const timer = setTimeout(() => {
      finishIntro();
    }, totalOpenTime);

    return () => clearTimeout(timer);
  }, [phase, prefersReducedMotion, duration, count, devStagger, finishIntro]);

  const isOverlayVisible = phase !== 'done';
  const isOpening = phase === 'opening';
  const isCounterHidden = phase === 'fading-counter' || phase === 'opening';

  return (
    <>
      {isOverlayVisible && (
        <div
          role="presentation"
          aria-hidden="true"
          className={`shutter-intro-overlay ${
            isOpening ? 'shutter-intro-overlay--opening' : ''
          } ${
            isOpening && prefersReducedMotion
              ? 'shutter-intro-overlay--reduced-fade'
              : ''
          }`}
        >
          {/* Row of Slanted Vertical Slats */}
          {Array.from({ length: count }).map((_, idx) => (
            <Slat
              key={idx}
              index={idx}
              boxWidth={boxWidth}
              height={viewportHeight}
              step={step}
              radius={devRadius}
              stagger={devStagger}
              duration={duration}
              isOpen={isOpening}
              reducedMotion={prefersReducedMotion}
            />
          ))}

          {/* Centered Loading Counter & Specialist Subline */}
          <div
            className={`shutter-counter-stage ${
              isCounterHidden ? 'shutter-counter-stage--hidden' : ''
            }`}
          >
            <div className="shutter-counter-value">{counter}%</div>
            <div className="shutter-counter-caption">Loading</div>
            <div className="shutter-counter-subline">
              Dr. Tanvi Patil &amp; Dr. Piyush Patil · Orthodontics
            </div>
          </div>
        </div>
      )}

      {/* Dev-Only Control Bar (strictly gated by NODE_ENV === 'development' AND ?dev=1 query param) */}
      {isDevControlVisible && (
        <div
          className="shutter-dev-panel"
          role="region"
          aria-label="Shutter intro developer controls"
        >
          <div className="shutter-dev-header">
            <span className="shutter-dev-title">Shutter Dev</span>
            <button
              type="button"
              onClick={triggerReplay}
              className="shutter-dev-btn"
            >
              Replay
            </button>
          </div>

          <div className="shutter-dev-row">
            <label htmlFor="shutter-strip-slider">
              Strip ({Math.round(devStripWidth ?? visibleStripWidth)}px)
            </label>
            <input
              id="shutter-strip-slider"
              type="range"
              min={64}
              max={180}
              step={2}
              value={Math.round(devStripWidth ?? visibleStripWidth)}
              onChange={(e) => setDevStripWidth(Number(e.target.value))}
            />
          </div>

          <div className="shutter-dev-row">
            <label htmlFor="shutter-radius-slider">
              Radius ({devRadius}px)
            </label>
            <input
              id="shutter-radius-slider"
              type="range"
              min={0}
              max={48}
              step={1}
              value={devRadius}
              onChange={(e) => setDevRadius(Number(e.target.value))}
            />
          </div>

          <div className="shutter-dev-row">
            <label htmlFor="shutter-stagger-slider">
              Stagger ({devStagger}ms)
            </label>
            <input
              id="shutter-stagger-slider"
              type="range"
              min={20}
              max={150}
              step={5}
              value={devStagger}
              onChange={(e) => setDevStagger(Number(e.target.value))}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default ShutterIntro;
