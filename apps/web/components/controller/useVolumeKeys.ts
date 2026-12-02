"use client";

import { useEffect, useRef } from "react";

/** Key values browsers use for the volume buttons ("Volume*" are the pre-standard names). */
const STEPS: Record<string, 1 | -1> = {
  AudioVolumeUp: 1,
  VolumeUp: 1,
  AudioVolumeDown: -1,
  VolumeDown: -1,
};

/** The step for a volume key, or null for any other key. */
export const volumeKeyStep = (key: string): 1 | -1 | null => STEPS[key] ?? null;

/**
 * Calls onStep(+1) for volume up and onStep(-1) for volume down while enabled.
 *
 * Only works where the browser passes the hardware keys to the page: many mobile browsers
 * (iOS Safari in particular) keep them for the system volume, so the page must also offer
 * on-screen buttons.
 */
export function useVolumeKeys(enabled: boolean, onStep: (step: 1 | -1) => void) {
  const handler = useRef(onStep);
  useEffect(() => {
    handler.current = onStep;
  }, [onStep]);

  useEffect(() => {
    if (!enabled) return;
    const onKey = (e: KeyboardEvent) => {
      const step = volumeKeyStep(e.key);
      if (step === null) return;
      e.preventDefault(); // keep the system volume as it is where the browser allows it
      handler.current(step);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [enabled]);
}
