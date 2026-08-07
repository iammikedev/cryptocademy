"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";
import type { SaveStatus } from "@/features/settings/types/settings";

interface SettingsSaveIndicatorProps {
  status: SaveStatus;
  className?: string;
}

export function SettingsSaveIndicator({ status, className }: SettingsSaveIndicatorProps) {
  const reduced = useReducedMotion();

  return (
    <div
      className={cn("flex h-6 min-w-[4.5rem] items-center justify-end", className)}
      aria-live="polite"
      aria-atomic="true"
    >
      <AnimatePresence mode="wait">
        {status === "saving" ? (
          <motion.span
            key="saving"
            initial={reduced ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="text-xs text-muted-foreground"
          >
            Saving…
          </motion.span>
        ) : null}
        {status === "saved" ? (
          <motion.span
            key="saved"
            initial={reduced ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="inline-flex items-center gap-1 text-xs text-accent"
          >
            <Check className="size-3.5" aria-hidden="true" />
            Saved
          </motion.span>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
