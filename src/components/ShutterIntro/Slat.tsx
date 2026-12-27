'use client';

import React, { useMemo } from 'react';
import { slatPolygon } from './slatPolygon';

export interface SlatProps {
  index: number;
  boxWidth: number;
  height: number;
  step: number;
  radius: number;
  stagger: number;
  duration: number;
  isOpen: boolean;
  reducedMotion?: boolean;
}

export const Slat: React.FC<SlatProps> = React.memo(
  ({
    index,
    boxWidth,
    height,
    step,
    radius,
    stagger,
    duration,
    isOpen,
    reducedMotion = false,
  }) => {
    const clipPathValue = useMemo(
      () => slatPolygon(boxWidth, height, radius),
      [boxWidth, height, radius]
    );

    const isEven = index % 2 === 0;
    const leftOffset = index * step;

    return (
      <div
        className={`shutter-slat ${
          isEven ? 'shutter-slat--even' : 'shutter-slat--odd'
        } ${isOpen && !reducedMotion ? 'shutter-slat--open' : ''}`}
        style={{
          width: `${boxWidth.toFixed(2)}px`,
          height: `${height}px`,
          left: `${leftOffset.toFixed(2)}px`,
          zIndex: index + 1,
          clipPath: clipPathValue,
          WebkitClipPath: clipPathValue,
          transitionDuration: reducedMotion ? '0ms' : `${duration}ms`,
          transitionDelay: reducedMotion ? '0ms' : `${index * stagger}ms`,
        }}
      />
    );
  }
);

Slat.displayName = 'Slat';
