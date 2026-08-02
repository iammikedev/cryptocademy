"use client";

import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

import { ReplayControls } from "./replay-controls";

interface TimelinePlayerProps {
  progress: number;
  playing: boolean;
  onPlay: () => void;
  onPause: () => void;
  onRestart: () => void;
  phaseLabel?: string;
  className?: string;
}

export function TimelinePlayer({
  progress,
  playing,
  onPlay,
  onPause,
  onRestart,
  phaseLabel,
  className,
}: TimelinePlayerProps) {
  const reduced = useReducedMotion();
  const pct = Math.round(Math.min(Math.max(progress, 0), 1) * 100);

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div className="flex items-center justify-between gap-3">
        <ReplayControls playing={playing} onPlay={onPlay} onPause={onPause} onRestart={onRestart} />
        {phaseLabel ? (
          <p className="text-xs font-medium text-[#FACC15]/90">{phaseLabel}</p>
        ) : null}
      </div>
      <div
        className="h-1.5 overflow-hidden rounded-full bg-white/5"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
        aria-label="Animation progress"
      >
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-[#60A5FA] to-[#FACC15]"
          initial={false}
          animate={{ width: `${pct}%` }}
          transition={reduced ? { duration: 0 } : { duration: 0.25 }}
        />
      </div>
    </div>
  );
}
