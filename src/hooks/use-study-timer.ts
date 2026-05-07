'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useProgressStore } from '@/lib/store/progress-store';

export function useStudyTimer() {
  const [isRunning, setIsRunning] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const addStudyTime = useProgressStore((state) => state.addStudyTime);
  const lastSaveRef = useRef<number>(0);

  // Auto-save study time every 60 seconds while running
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setElapsedSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isRunning]);

  // Periodic auto-save every 60 seconds
  useEffect(() => {
    if (!isRunning) return;

    const saveInterval = setInterval(() => {
      const now = Date.now();
      const elapsed = Math.floor((now - lastSaveRef.current) / 1000);
      if (elapsed >= 60 && lastSaveRef.current > 0) {
        addStudyTime(60);
        lastSaveRef.current = now;
      }
    }, 60000);

    return () => clearInterval(saveInterval);
  }, [isRunning, addStudyTime]);

  const start = useCallback(() => {
    setIsRunning(true);
    if (lastSaveRef.current === 0) {
      lastSaveRef.current = Date.now();
    }
  }, []);

  const stop = useCallback(() => {
    setIsRunning(false);
    // Save accumulated time when stopping
    if (lastSaveRef.current > 0) {
      const now = Date.now();
      const elapsed = Math.floor((now - lastSaveRef.current) / 1000);
      if (elapsed > 0) {
        addStudyTime(elapsed);
      }
      lastSaveRef.current = 0;
    }
  }, [addStudyTime]);

  const reset = useCallback(() => {
    // Save any accumulated time before resetting
    if (isRunning && lastSaveRef.current > 0) {
      const now = Date.now();
      const elapsed = Math.floor((now - lastSaveRef.current) / 1000);
      if (elapsed > 0) {
        addStudyTime(elapsed);
      }
    }
    setIsRunning(false);
    setElapsedSeconds(0);
    lastSaveRef.current = 0;
  }, [isRunning, addStudyTime]);

  const minutes = Math.floor(elapsedSeconds / 60);
  const seconds = elapsedSeconds % 60;
  const formattedTime = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  return {
    isRunning,
    elapsedSeconds,
    start,
    stop,
    reset,
    formattedTime,
  };
}
