"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

interface XpBarProps {
  progress: number;
  xpIntoLevel: number;
  xpForNextLevel: number;
  level: number;
  title: string;
  glow?: boolean;
  className?: string;
}

export function XpBar({
  progress,
  xpIntoLevel,
  xpForNextLevel,
  level,
  title,
  glow = true,
  className,
}: XpBarProps) {
  const reduce = useReducedMotion();
  const [displayProgress, setDisplayProgress] = useState(0);
  const percent = Math.round(Math.min(1, Math.max(0, progress)) * 100);

  useEffect(() => {
    if (reduce) {
      setDisplayProgress(percent);
      return;
    }
    const frame = requestAnimationFrame(() => setDisplayProgress(percent));
    return () => cancelAnimationFrame(frame);
  }, [percent, reduce]);

  return (
    <div className={cn("flex flex-col gap-2", className)} aria-label={`Level ${level} ${title}`}>
      <div className="flex items-baseline justify-between gap-3 text-sm">
        <span className="font-semibold text-foreground">
          Lv {level} · {title}
        </span>
        <span className="tabular-nums text-muted-foreground">
          {xpForNextLevel > 0 ? (
            <>
              {xpIntoLevel} / {xpForNextLevel} XP
            </>
          ) : (
            <>Max level</>
          )}
        </span>
      </div>
      <div
        className={cn(
          "relative h-3 overflow-hidden rounded-full bg-muted",
          glow && "shadow-[0_0_20px_oklch(0.55_0.12_165_/_0.25)]",
        )}
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[var(--accent)] via-[var(--primary)] to-[var(--info)]"
          initial={false}
          animate={{ width: `${displayProgress}%` }}
          transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 120, damping: 20 }}
        />
        {!reduce && glow ? (
          <motion.div
            className="pointer-events-none absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            animate={{ left: ["-20%", "120%"] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "linear", repeatDelay: 1.2 }}
            style={{ left: "-20%" }}
            aria-hidden="true"
          />
        ) : null}
      </div>
    </div>
  );
}
