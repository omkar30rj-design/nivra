"use client";
import { useState, useEffect, useCallback, useRef } from "react";

export function useTimer(initialSeconds: number, onDone?: () => void) {
  const [seconds, setSeconds] = useState(initialSeconds);
  const [running, setRunning] = useState(true);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    if (!running) return;
    if (seconds <= 0) {
      setRunning(false);
      onDoneRef.current?.();
      return;
    }
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds, running]);

  const reset = useCallback((s?: number) => {
    setSeconds(s ?? initialSeconds);
    setRunning(true);
  }, [initialSeconds]);

  return { seconds, running, reset };
}
