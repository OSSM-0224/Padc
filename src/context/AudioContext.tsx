'use client';

import React, { createContext, useContext, useRef, useState, useCallback, useMemo } from 'react';
import { TRUST_VIDEOS } from '../data/trustVideos';
import { IMPLANT_VIDEOS } from '../data/implantVideos';

interface AudioContextType {
  isMuted: boolean;
  activeVideoId: string;
  activeVideoTitle: string;
  activeSpecialistName: string;
  activeTreatmentId: string;
  registerPresenterRef: (id: string, el: HTMLVideoElement | null) => void;
  setActiveVideoId: (id: string, title?: string, specialistName?: string) => void;
  setActiveTreatmentId: (id: string) => void;
  toggleAudio: () => void;
  setMusic: (audioEl: HTMLAudioElement | null) => void;
}

const AudioContext = createContext<AudioContextType | null>(null);

export function AudioProvider({
  children,
  initialVideoId = 'clear-aligners',
}: {
  children: React.ReactNode;
  initialVideoId?: string;
  initialTreatmentId?: string;
}) {
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [activeVideoId, setActiveVideoIdState] = useState<string>(initialVideoId);

  const allVideosMap = useMemo(() => {
    const map = new Map<string, { title: string; specialistName: string }>();
    [...TRUST_VIDEOS, ...IMPLANT_VIDEOS].forEach((v) => {
      map.set(v.id, { title: v.title, specialistName: v.specialistName });
    });
    return map;
  }, []);

  const [activeVideoTitle, setActiveVideoTitle] = useState<string>(
    () => allVideosMap.get(initialVideoId)?.title || 'Clear aligners'
  );
  const [activeSpecialistName, setActiveSpecialistName] = useState<string>(
    () => allVideosMap.get(initialVideoId)?.specialistName || 'Dr. Tanvi Patil'
  );

  const videoRegistryRef = useRef<Map<string, HTMLVideoElement>>(new Map());
  const musicRef = useRef<HTMLAudioElement | null>(null);

  const registerPresenterRef = useCallback((id: string, el: HTMLVideoElement | null) => {
    if (el) {
      videoRegistryRef.current.set(id, el);
      el.muted = true;
    } else {
      videoRegistryRef.current.delete(id);
    }
  }, []);

  const setMusic = useCallback((audioEl: HTMLAudioElement | null) => {
    musicRef.current = audioEl;
    if (audioEl) {
      audioEl.volume = isMuted ? 0.35 : 0.08;
    }
  }, [isMuted]);

  const toggleAudio = useCallback(() => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);

    videoRegistryRef.current.forEach((video, id) => {
      if (nextMuted) {
        video.muted = true;
      } else {
        if (id === activeVideoId) {
          video.muted = false;
          video.volume = 1.0;
          video.play().catch(() => {});
        } else {
          video.muted = true;
        }
      }
    });

    if (musicRef.current) {
      musicRef.current.volume = nextMuted ? 0.35 : 0.08;
    }
  }, [isMuted, activeVideoId]);

  const setActiveVideoId = useCallback(
    (newId: string, customTitle?: string, customSpecialist?: string) => {
      setActiveVideoIdState(newId);

      const found = allVideosMap.get(newId);
      if (customTitle) {
        setActiveVideoTitle(customTitle);
      } else if (found?.title) {
        setActiveVideoTitle(found.title);
      }

      if (customSpecialist) {
        setActiveSpecialistName(customSpecialist);
      } else if (found?.specialistName) {
        setActiveSpecialistName(found.specialistName);
      }

      // Enforce single active presenter: pause and rewind all other presenters across all sections
      videoRegistryRef.current.forEach((video, id) => {
        if (id === newId) {
          if (!isMuted) {
            video.muted = false;
            video.volume = 1.0;
            video.play().catch(() => {});
          } else {
            video.muted = true;
          }
        } else {
          video.muted = true;
          try {
            video.pause();
            video.currentTime = 0;
          } catch {}
        }
      });
    },
    [isMuted, allVideosMap]
  );

  return (
    <AudioContext.Provider
      value={{
        isMuted,
        activeVideoId,
        activeVideoTitle,
        activeSpecialistName,
        activeTreatmentId: activeVideoId,
        registerPresenterRef,
        setActiveVideoId,
        setActiveTreatmentId: setActiveVideoId,
        toggleAudio,
        setMusic,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
}
