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
import { REPLAY_SPEEDS } from "../types/chart";
import { useReplay } from "../hooks/use-replay";
import { useKeyboardShortcuts } from "../hooks/use-keyboard-shortcuts";

interface ReplayControlsProps {
  className?: string;
  enableKeyboard?: boolean;
}

export function ReplayControls({ className, enableKeyboard = true }: ReplayControlsProps) {
  const { status, speed, index, progress, loop, togglePlay, replay, next, previous, setSpeed, setLoop } =
    useReplay();
  useKeyboardShortcuts({ enabled: enableKeyboard });

  const playing = status === "playing";

  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-2 rounded-xl border border-border/50 bg-[var(--glass-bg)] px-3 py-2 shadow-[var(--elevation-glass)] backdrop-blur-[var(--glass-blur)]",
        className,
      )}
      role="toolbar"
      aria-label="Chart replay controls"
    >
      <Button type="button" size="icon" variant="ghost" aria-label="Previous candle" onClick={previous}>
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

      <Button type="button" size="icon" variant="ghost" aria-label="Replay from start" onClick={replay}>
        <RotateCcw />
      </Button>

      <div className="mx-1 h-5 w-px bg-border" aria-hidden />

      <div className="flex items-center gap-1" role="group" aria-label="Replay speed">
        <Gauge className="size-3.5 text-muted-foreground" aria-hidden />
        {REPLAY_SPEEDS.map((value) => (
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

      <Button
        type="button"
        size="sm"
        variant={loop ? "default" : "ghost"}
        aria-pressed={loop}
        onClick={() => setLoop(!loop)}
      >
        Loop
      </Button>

      <div className="ml-auto font-mono text-xs text-muted-foreground" aria-live="polite">
        Bar {index + 1} · {Math.round(progress * 100)}%
      </div>
    </div>
  );
}
