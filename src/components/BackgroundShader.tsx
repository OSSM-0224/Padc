'use client';

import React, { Component, ErrorInfo, ReactNode, useState, useEffect, useRef } from 'react';
import { ShaderGradientCanvas, ShaderGradient } from 'shadergradient';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ShaderErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.warn('[ShaderGradient] WebGL initialization fallback:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full bg-[#0B2A4A]" />
      );
    }
    return this.props.children;
  }
}

export const BackgroundShader: React.FC = () => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isHeroVisible, setIsHeroVisible] = useState<boolean>(true);

  // Pause shader animation when hero is scrolled off-screen to preserve GPU cycles
  useEffect(() => {
    const heroEl = document.getElementById('hero-section');
    if (!heroEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsHeroVisible(entry.isIntersecting);
      },
      {
        root: null,
        rootMargin: '100px 0px 100px 0px',
        threshold: 0,
      }
    );

    observer.observe(heroEl);
    return () => observer.disconnect();
  }, []);

  return (
    <ShaderErrorBoundary>
      <div
        ref={containerRef}
        className="shadergradient-canvas-container w-full h-full relative bg-[#0B2A4A]"
        aria-hidden="true"
      >
        <ShaderGradientCanvas
          pixelDensity={0.5}
          fov={45}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
          }}
        >
          {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
          <ShaderGradient
            {...({
              control: 'props',
              animate: !prefersReducedMotion && isHeroVisible ? 'on' : 'off',
              brightness: 1.05,
              cAzimuthAngle: 180,
              cDistance: 3.6,
              cPolarAngle: 90,
              cameraZoom: 1,
              color1: '#0B2A4A', // navy 900
              color2: '#0E6B7C', // mid teal-blue
              color3: '#1AA3A5', // teal 500
              destination: 'onCanvas',
              embedMode: 'off',
              envPreset: 'city',
              format: 'gif',
              fov: 45,
              frameRate: 10,
              gizmoHelper: 'hide',
              grain: 'off',
              lightType: 'env',
              pixelDensity: 0.5,
              positionX: -1.2,
              positionY: 0,
              positionZ: 0,
              range: 'enabled',
              rangeEnd: 40,
              rangeStart: 0,
              reflection: 0.12,
              rotationX: 0,
              rotationY: 10,
              rotationZ: 50,
              shader: 'defaults',
              type: 'plane',
              uAmplitude: 1,
              uDensity: 2.2,
              uFrequency: 4.5,
              uSpeed: prefersReducedMotion ? 0 : 0.12,
              uStrength: 1.5,
              uTime: 0,
              wireframe: false,
            } as any)}
          />
        </ShaderGradientCanvas>
      </div>
    </ShaderErrorBoundary>
  );
};
