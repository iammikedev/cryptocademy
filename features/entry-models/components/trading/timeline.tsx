"use client";

import { cn } from "@/lib/utils";

interface TimelineProps {
  length: number;
  index: number;
  onScrub: (index: number) => void;
  className?: string;
  label?: string;
}

export function Timeline({
  length,
  index,
  onScrub,
  className,
  label = "Candle timeline",
}: TimelineProps) {
  const max = Math.max(length - 1, 0);
  const value = Math.min(index, max);

  return (
    <div className={cn("space-y-1.5", className)}>
      <div className="flex items-center justify-between text-[11px] text-white/40">
        <span>{label}</span>
        <span>
          Candle {value + 1} / {Math.max(length, 1)}
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={max}
        step={1}
        value={value}
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={value}
        onChange={(e) => onScrub(Number(e.target.value))}
        className="h-2 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-sky-400"
      />
    </div>
  );
}
