"use client";

import {
  ChevronLeft,
  ChevronRight,
  Gauge,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { PLAYBACK_SPEEDS } from "../engine/constants";
import { usePlayback } from "../hooks/use-trading-engine";
import { usePlaybackKeyboard } from "../hooks/use-playback-keyboard";

interface PlaybackToolbarProps {
  className?: string;
  enableKeyboard?: boolean;
}

export function PlaybackToolbar({ className, enableKeyboard = true }: PlaybackToolbarProps) {
  const { status, speed, currentIndex, togglePlay, replay, next, previous, setSpeed } =
    usePlayback();
  usePlaybackKeyboard(enableKeyboard);

  const playing = status === "playing";

  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-2 rounded-xl border border-border/50 bg-[var(--glass-bg)] px-3 py-2 shadow-[var(--elevation-glass)] backdrop-blur-[var(--glass-blur)]",
        className,
      )}
      role="toolbar"
      aria-label="Chart playback controls"
    >
      <Button
        type="button"
        size="icon"
        variant="ghost"
        aria-label="Previous candle"
        onClick={previous}
      >
        <ChevronLeft />
      </Button>

      <Button
        type="button"
        size="icon"
        variant="secondary"
        aria-label={playing ? "Pause" : "Play"}
        onClick={togglePlay}
      >
        {playing ? <Pause /> : <Play />}
      </Button>

      <Button type="button" size="icon" variant="ghost" aria-label="Next candle" onClick={next}>
        <ChevronRight />
      </Button>

      <Button type="button" size="icon" variant="ghost" aria-label="Replay scenario" onClick={replay}>
        <RotateCcw />
      </Button>

      <div className="mx-1 h-5 w-px bg-border" aria-hidden />

      <div className="flex items-center gap-1" role="group" aria-label="Playback speed">
        <Gauge className="size-3.5 text-muted-foreground" aria-hidden />
        {PLAYBACK_SPEEDS.map((value) => (
          <Button
            key={value}
            type="button"
            size="sm"
            variant={speed === value ? "default" : "ghost"}
            aria-label={`${value}x speed`}
            aria-pressed={speed === value}
            className="min-w-10 px-2"
            onClick={() => setSpeed(value)}
          >
            {value}x
          </Button>
        ))}
      </div>

      <div className="ml-auto font-mono text-xs text-muted-foreground" aria-live="polite">
        Bar {currentIndex + 1}
      </div>
    </div>
  );
}
