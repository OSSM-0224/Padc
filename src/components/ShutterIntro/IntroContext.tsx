'use client';

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

export const SHUTTER_SESSION_KEY = 'pdac_shutter_intro_played_v1';

interface IntroContextValue {
  introDone: boolean;
  setIntroDone: (done: boolean) => void;
  replayTrigger: number;
  triggerReplay: () => void;
}

function hasIntroPlayedInSession(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.sessionStorage.getItem(SHUTTER_SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

const IntroContext = createContext<IntroContextValue>({
  introDone: true,
  setIntroDone: () => {},
  replayTrigger: 0,
  triggerReplay: () => {},
});

export const IntroProvider: React.FC<{
  children: React.ReactNode;
  forcePlay?: boolean;
}> = ({ children, forcePlay = false }) => {
  const [introDone, setIntroDoneState] = useState<boolean>(false);
  const [replayTrigger, setReplayTrigger] = useState<number>(0);

  useEffect(() => {
    if (!forcePlay && hasIntroPlayedInSession()) {
      setIntroDoneState(true);
    }
  }, [forcePlay]);

  const setIntroDone = useCallback((done: boolean) => {
    setIntroDoneState(done);
    if (done && typeof window !== 'undefined') {
      try {
        window.sessionStorage.setItem(SHUTTER_SESSION_KEY, '1');
      } catch {
        // Ignore storage errors in restricted environments
      }
    }
  }, []);

  const triggerReplay = useCallback(() => {
    if (typeof window !== 'undefined') {
      try {
        window.sessionStorage.removeItem(SHUTTER_SESSION_KEY);
      } catch {
        // Ignore storage errors
      }
    }
    setIntroDoneState(false);
    setReplayTrigger((prev) => prev + 1);
  }, []);

  return (
    <IntroContext.Provider
      value={{
        introDone,
        setIntroDone,
        replayTrigger,
        triggerReplay,
      }}
    >
      {children}
    </IntroContext.Provider>
  );
};

export function useIntro(): IntroContextValue {
  return useContext(IntroContext);
}
