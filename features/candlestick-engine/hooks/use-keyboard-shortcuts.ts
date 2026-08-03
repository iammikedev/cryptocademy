"use client";

import { useEffect } from "react";

import { useDrawingStore } from "../stores/drawing-store";
import { useCandlestickEngine } from "./use-candlestick-engine";
import { useReplay } from "./use-replay";

interface UseKeyboardShortcutsOptions {
  enabled?: boolean;
}

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || target.isContentEditable;
}

/**
 * Keyboard shortcuts: Space play/pause, arrows step, Shift+arrows fast, Delete, Escape.
 */
export function useKeyboardShortcuts(options: UseKeyboardShortcutsOptions = {}): void {
  const { enabled = true } = options;
  const { togglePlay, next, previous } = useReplay();
  const { engine } = useCandlestickEngine();

  useEffect(() => {
    if (!enabled) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (isTypingTarget(event.target)) return;

      if (event.code === "Space") {
        event.preventDefault();
        togglePlay();
        return;
      }

      const fast = event.shiftKey ? 5 : 1;

      if (event.code === "ArrowRight") {
        event.preventDefault();
        for (let i = 0; i < fast; i += 1) next();
        return;
      }

      if (event.code === "ArrowLeft") {
        event.preventDefault();
        for (let i = 0; i < fast; i += 1) previous();
        return;
      }

      if (event.code === "Delete" || event.code === "Backspace") {
        const selectedId = useDrawingStore.getState().selectedId;
        if (selectedId) {
          event.preventDefault();
          engine.drawings.remove(selectedId);
          useDrawingStore.getState().select(null);
          useDrawingStore.getState().setDrawings(engine.drawings.getAll());
        }
        return;
      }

      if (event.code === "Escape") {
        event.preventDefault();
        engine.drawings.cancelDraft();
        useDrawingStore.getState().setDraft(null);
        useDrawingStore.getState().setTool("select");
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [enabled, togglePlay, next, previous, engine]);
}
