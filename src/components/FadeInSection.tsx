'use client';

import React, { useRef, useState, useEffect } from 'react';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';

interface FadeInSectionProps {
  children: React.ReactNode;
  className?: string;
  threshold?: number;
  rootMargin?: string;
  delayMs?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
}

export const FadeInSection: React.FC<FadeInSectionProps> = ({
  children,
  className = '',
  threshold = 0.1,
  rootMargin = '0px 0px -60px 0px',
  delayMs = 0,
  direction = 'up',
}) => {
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [hasSettled, setHasSettled] = useState<boolean>(false);
  const domRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      setIsVisible(true);
      setHasSettled(true);
      return;
    }

    const currentRef = domRef.current;
    if (!currentRef) return;

    if (!('IntersectionObserver' in window)) {
      setIsVisible(true);
      setHasSettled(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            if (domRef.current) {
              observer.unobserve(domRef.current);
            }
          }
        });
      },
      { threshold, rootMargin }
    );

    observer.observe(currentRef);

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [threshold, rootMargin, prefersReducedMotion]);

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const getTransform = () => {
    if (hasSettled) return 'none';
    if (isVisible) return 'translate3d(0, 0, 0)';
    switch (direction) {
      case 'up':
        return 'translate3d(0, 36px, 0)';
      case 'down':
        return 'translate3d(0, -36px, 0)';
      case 'left':
        return 'translate3d(36px, 0, 0)';
      case 'right':
        return 'translate3d(-36px, 0, 0)';
      default:
        return 'none';
    }
  };

  return (
    <div
      ref={domRef}
      className={className}
      onTransitionEnd={(e) => {
        if (e.target === domRef.current && isVisible) {
          setHasSettled(true);
        }
      }}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: getTransform(),
        transition: hasSettled
          ? undefined
          : `opacity 0.85s cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms, transform 0.85s cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`,
        willChange: isVisible ? 'auto' : 'opacity, transform',
      }}
    >
      {children}
    </div>
  );
};
