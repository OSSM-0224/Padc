'use client';

import React, { useEffect, useRef, useState } from 'react';
import { TrustVideo } from '../data/trustVideos';
import { useAudio } from '../context/AudioContext';

interface PresenterVideoProps {
  video: TrustVideo;
  isActive: boolean;
  isInView: boolean;
}

export const PresenterVideo: React.FC<PresenterVideoProps> = ({
  video,
  isActive,
  isInView,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const { registerPresenterRef, isMuted } = useAudio();
  const [hasActivated, setHasActivated] = useState<boolean>(false);
  const [videoSrc, setVideoSrc] = useState<string | null>(null);

  useEffect(() => {
    if (isActive) {
      setHasActivated(true);
    }
  }, [isActive]);

  useEffect(() => {
    if (!hasActivated) return;
    if (typeof window === 'undefined') return;

    const testVideo = document.createElement('video');
    const canPlayHevc =
      testVideo.canPlayType('video/mp4; codecs="hvc1"') ||
      testVideo.canPlayType('video/quicktime; codecs="hvc1"');
    const isSafari =
      /^((?!chrome|android).)*safari/i.test(navigator.userAgent) ||
      /iPad|iPhone|iPod/.test(navigator.userAgent);

    if ((canPlayHevc || isSafari) && video.presenterHevc) {
      setVideoSrc(video.presenterHevc);
    } else if (video.presenterWebm) {
      setVideoSrc(video.presenterWebm);
    } else {
      setVideoSrc(null);
    }
  }, [hasActivated, video.presenterHevc, video.presenterWebm]);

  useEffect(() => {
    if (videoRef.current) {
      registerPresenterRef(video.id, videoRef.current);
    }
    return () => {
      registerPresenterRef(video.id, null);
    };
  }, [video.id, registerPresenterRef]);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (isActive && isInView) {
      videoEl.muted = isMuted;
      videoEl.play().catch(() => {});
    } else {
      videoEl.pause();
    }
  }, [isActive, isInView, isMuted]);

  const hasRealVideo = Boolean(videoSrc);

  return (
    <div
      className="absolute inset-0 pointer-events-none z-10 flex items-end justify-center overflow-visible"
      aria-hidden="true"
    >
      {hasRealVideo ? (
        <video
          ref={videoRef}
          src={videoSrc || undefined}
          poster={video.presenterPoster}
          playsInline
          muted={isMuted}
          loop
          preload="none"
          className="w-auto h-[92%] sm:h-[96%] max-w-none object-contain object-bottom transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            maskImage:
              'linear-gradient(to top, transparent 0%, black 14%, black 90%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to top, transparent 0%, black 14%, black 90%, transparent 100%)',
          }}
        />
      ) : (
        <div className="relative w-full h-[94%] sm:h-[96%] flex items-end justify-center">
          <img
            src={video.presenterPoster}
            alt=""
            referrerPolicy="no-referrer"
            loading="lazy"
            className="w-auto h-full max-w-none object-contain object-bottom transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{
              maskImage:
                'linear-gradient(to top, transparent 0%, rgba(0,0,0,0.85) 12%, black 30%, black 88%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(to top, transparent 0%, rgba(0,0,0,0.85) 12%, black 30%, black 88%, transparent 100%)',
            }}
          />
        </div>
      )}

      <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-[#0B2A4A] via-[#0B2A4A]/70 to-transparent pointer-events-none" />
    </div>
  );
};
