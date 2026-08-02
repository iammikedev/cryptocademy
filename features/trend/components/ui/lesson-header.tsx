"use client";

import { Clock3 } from "lucide-react";

import { cn } from "@/lib/utils";

import { ProgressTracker } from "./progress-tracker";

interface LessonHeaderProps {
  title: string;
  shortTitle: string;
  minutes: number;
  completionPercent: number;
  className?: string;
}

export function LessonHeader({
  title,
  shortTitle,
  minutes,
  completionPercent,
  className,
}: LessonHeaderProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-white/5 bg-[#141A22]/80 p-3 sm:p-4",
        className,
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[11px] tracking-wide text-white/40 uppercase">Current lesson</p>
          <p className="mt-1 text-sm font-medium text-white">
            {shortTitle}
            <span className="text-white/40"> · </span>
            <span className="text-white/70">{title}</span>
          </p>
        </div>
        <div className="flex items-center gap-1.5 rounded-xl bg-white/5 px-2.5 py-1.5 text-xs text-white/60">
          <Clock3 className="size-3.5" aria-hidden />
          <span className="tabular-nums">{minutes} min</span>
        </div>
      </div>
      <ProgressTracker percent={completionPercent} className="mt-3" />
    </div>
  );
}
