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

import type { ReplaySpeed } from "../../types";

const SPEEDS: readonly ReplaySpeed[] = [0.5, 1, 1.5, 2];

interface ReplayControlsProps {
  playing: boolean;
  speed: ReplaySpeed;
  onToggle: () => void;
  onStepForward: () => void;
  onStepBack: () => void;
  onReset: () => void;
  onSpeedChange: (speed: ReplaySpeed) => void;
  className?: string;
}

export function ReplayControls({
  playing,
  speed,
  onToggle,
  onStepForward,
  onStepBack,
  onReset,
  onSpeedChange,
  className,
}: ReplayControlsProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-2 rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2",
        className,
      )}
      role="toolbar"
      aria-label="Chart replay controls"
    >
      <Button
        type="button"
        size="icon"
        variant="ghost"
        aria-label="Previous candle"
        onClick={onStepBack}
        className="text-white/80 hover:bg-white/10 hover:text-white"
      >
        <ChevronLeft />
      </Button>
      <Button
        type="button"
        size="icon"
        variant="secondary"
        aria-label={playing ? "Pause" : "Play"}
        onClick={onToggle}
        className="bg-white/10 text-white hover:bg-white/15"
      >
        {playing ? <Pause /> : <Play />}
      </Button>
      <Button
        type="button"
        size="icon"
        variant="ghost"
        aria-label="Next candle"
        onClick={onStepForward}
        className="text-white/80 hover:bg-white/10 hover:text-white"
      >
        <ChevronRight />
      </Button>
      <Button
        type="button"
        size="icon"
        variant="ghost"
        aria-label="Reset replay"
        onClick={onReset}
        className="text-white/80 hover:bg-white/10 hover:text-white"
      >
        <RotateCcw />
      </Button>

      <div className="mx-1 hidden h-5 w-px bg-white/10 sm:block" aria-hidden />

      <div className="flex items-center gap-1" role="group" aria-label="Playback speed">
        <Gauge className="size-3.5 text-white/40" aria-hidden />
        {SPEEDS.map((value) => (
          <Button
            key={value}
            type="button"
            size="sm"
            variant={speed === value ? "default" : "ghost"}
            aria-label={`${value}x speed`}
            aria-pressed={speed === value}
            className={cn(
              "min-w-10 px-2",
              speed === value
                ? "bg-sky-500 text-white hover:bg-sky-400"
                : "text-white/70 hover:bg-white/10 hover:text-white",
            )}
            onClick={() => onSpeedChange(value)}
          >
            {value}x
          </Button>
        ))}
      </div>
    </div>
  );
}
