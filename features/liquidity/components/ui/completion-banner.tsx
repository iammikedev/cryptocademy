"use client";

import { Trophy } from "lucide-react";
import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

interface CompletionBannerProps {
  title?: string;
  message: string;
  xp?: number;
  className?: string;
}

export function CompletionBanner({
  title = "Chapter complete",
  message,
  xp,
  className,
}: CompletionBannerProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "flex items-start gap-3 rounded-2xl border border-[#4ADE80]/25 bg-[#4ADE80]/10 p-4",
        className,
      )}
      role="status"
    >
      <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#4ADE80]/15 text-[#4ADE80]">
        <Trophy className="size-4" aria-hidden />
      </div>
      <div>
        <p className="text-sm font-semibold text-[#4ADE80]">{title}</p>
        <p className="mt-0.5 text-sm text-white/70">{message}</p>
        {typeof xp === "number" ? (
          <p className="mt-1 text-xs font-medium text-[#FACC15]">+{xp} XP</p>
        ) : null}
      </div>
    </motion.div>
  );
}
