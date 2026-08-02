"use client";

import { useEffect } from "react";

import { usePlayback } from "./use-trading-engine";
import { PLAYBACK_SPEEDS } from "../engine/constants";

/**
 * Keyboard shortcuts for playback:
 * Space — play/pause · ← → — step · R — replay · 1–5 — speed
 */
export function usePlaybackKeyboard(enabled = true): void {
  const { togglePlay, next, previous, replay, setSpeed } = usePlayback();

  useEffect(() => {
    if (!enabled) return;

    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) {
        return;
      }

      if (event.code === "Space") {
        event.preventDefault();
        togglePlay();
        return;
      }
      if (event.code === "ArrowRight") {
        event.preventDefault();
        next();
        return;
      }
      if (event.code === "ArrowLeft") {
        event.preventDefault();
        previous();
        return;
      }
      if (event.key === "r" || event.key === "R") {
        event.preventDefault();
        replay();
        return;
      }

      const speedIndex = Number(event.key) - 1;
      if (speedIndex >= 0 && speedIndex < PLAYBACK_SPEEDS.length) {
        const speed = PLAYBACK_SPEEDS[speedIndex];
        if (speed !== undefined) setSpeed(speed);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [enabled, togglePlay, next, previous, replay, setSpeed]);
}
