"use client";

import { Pause, Play, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ReplayControlsProps {
  playing: boolean;
  onPlay: () => void;
  onPause: () => void;
  onRestart: () => void;
  className?: string;
  label?: string;
}

export function ReplayControls({
  playing,
  onPlay,
  onPause,
  onRestart,
  className,
  label = "Timeline",
}: ReplayControlsProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-2 rounded-2xl border border-white/5 bg-[#141A22]/80 px-3 py-2",
        className,
      )}
      role="group"
      aria-label={label}
    >
      <Button
        type="button"
        size="sm"
        variant="secondary"
        className="rounded-xl bg-white/5 text-white hover:bg-white/10"
        onClick={playing ? onPause : onPlay}
        aria-label={playing ? "Pause animation" : "Play animation"}
      >
        {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
        {playing ? "Pause" : "Play"}
      </Button>
      <Button
        type="button"
        size="sm"
        variant="ghost"
        className="rounded-xl text-white/70 hover:bg-white/5 hover:text-white"
        onClick={onRestart}
        aria-label="Restart animation"
      >
        <RotateCcw className="size-3.5" />
        Restart
      </Button>
    </div>
  );
}
