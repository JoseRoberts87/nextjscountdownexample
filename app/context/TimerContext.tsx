'use client';

import { createContext, useContext, useState, useEffect, useRef, ReactNode } from 'react';

interface TimerContextType {
  time: number;
  isRunning: boolean;
  startStop: () => void;
  reset: () => void;
}

const TimerContext = createContext<TimerContextType | undefined>(undefined);

const INITIAL_TIME = 45 * 60 * 1000; // 45 minutes in milliseconds
const STORAGE_KEY = 'countdown_timer_state';

interface TimerState {
  time: number;
  isRunning: boolean;
  lastUpdate: number;
}

export function TimerProvider({ children }: { children: ReactNode }) {
  const [time, setTime] = useState(INITIAL_TIME);
  const [isRunning, setIsRunning] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Load state from localStorage on mount
  useEffect(() => {
    const savedState = localStorage.getItem(STORAGE_KEY);
    if (savedState) {
      try {
        const state: TimerState = JSON.parse(savedState);
        let restoredTime = state.time;

        // If timer was running, calculate elapsed time during refresh
        if (state.isRunning) {
          const elapsed = Date.now() - state.lastUpdate;
          restoredTime = Math.max(0, state.time - elapsed);

          // If time ran out during refresh, stop the timer
          if (restoredTime === 0) {
            setIsRunning(false);
          } else {
            setIsRunning(true);
          }
        }

        setTime(restoredTime);
      } catch (error) {
        console.error('Failed to parse timer state:', error);
      }
    }
    setIsInitialized(true);
  }, []);

  // Save state to localStorage whenever it changes
  useEffect(() => {
    if (isInitialized) {
      const state: TimerState = {
        time,
        isRunning,
        lastUpdate: Date.now(),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  }, [time, isRunning, isInitialized]);

  useEffect(() => {
    if (isRunning && time > 0) {
      intervalRef.current = setInterval(() => {
        setTime((prevTime) => {
          const newTime = prevTime - 10;
          if (newTime <= 0) {
            setIsRunning(false);
            return 0;
          }
          return newTime;
        });
      }, 10);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, time]);

  const startStop = () => {
    if (time > 0) {
      setIsRunning(!isRunning);
    }
  };

  const reset = () => {
    setIsRunning(false);
    setTime(INITIAL_TIME);
  };

  return (
    <TimerContext.Provider value={{ time, isRunning, startStop, reset }}>
      {children}
    </TimerContext.Provider>
  );
}

export function useTimer() {
  const context = useContext(TimerContext);
  if (context === undefined) {
    throw new Error('useTimer must be used within a TimerProvider');
  }
  return context;
}
