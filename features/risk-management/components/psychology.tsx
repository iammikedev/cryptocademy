"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertTriangle,
  Flame,
  HeartCrack,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { PSYCHOLOGY_CARDS } from "@/lib/academy/risk/constants";
import { cn } from "@/lib/utils";

import { AnimatedCard } from "./animated-card";
import { AnimatedSection } from "./animated-section";

const ICONS = {
  fear: HeartCrack,
  greed: Sparkles,
  hope: Target,
  fomo: Zap,
  revenge: Flame,
  tilt: AlertTriangle,
} as const;

export function Psychology() {
  const reduced = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>("fear");

  return (
    <AnimatedSection
      id="psychology"
      eyebrow="Lesson 09"
      title="Trading Psychology"
      subtitle="Risk plans fail when emotions rewrite them. Expand each state — learn the pattern, then the recovery."
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {PSYCHOLOGY_CARDS.map((card) => {
          const Icon = ICONS[card.icon];
          const open = openId === card.id;
          return (
            <AnimatedCard
              key={card.id}
              glow={open ? "amber" : "none"}
              asButton
              aria-label={`${card.title}. ${open ? "Collapse" : "Expand"} details`}
              aria-expanded={open}
              onClick={() => setOpenId(open ? null : card.id)}
              className={cn("text-left transition", open && "ring-1 ring-[#FACC15]/30")}
            >
              <div className="flex items-center gap-3">
                <motion.div
                  animate={
                    reduced || !open
                      ? undefined
                      : { rotate: [0, -6, 6, 0], scale: [1, 1.06, 1] }
                  }
                  transition={{ duration: 1.6, repeat: Infinity }}
                  className="flex size-10 items-center justify-center rounded-xl bg-white/5"
                >
                  <Icon className="size-5 text-[#FACC15]" aria-hidden />
                </motion.div>
                <h3 className="text-lg font-semibold text-white">{card.title}</h3>
              </div>
              <AnimatePresence initial={false}>
                {open ? (
                  <motion.div
                    key="body"
                    initial={reduced ? false : { height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={reduced ? undefined : { height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 space-y-3 text-sm">
                      <div>
                        <p className="text-[11px] tracking-wide text-white/40 uppercase">
                          Symptoms
                        </p>
                        <ul className="mt-1 list-disc space-y-0.5 pl-4 text-white/70">
                          {card.symptoms.map((s) => (
                            <li key={s}>{s}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-[11px] tracking-wide text-white/40 uppercase">Cause</p>
                        <p className="mt-1 text-white/70">{card.cause}</p>
                      </div>
                      <div>
                        <p className="text-[11px] tracking-wide text-[#4ADE80]/80 uppercase">
                          Recovery
                        </p>
                        <p className="mt-1 text-[#4ADE80]/90">{card.recovery}</p>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <p className="mt-3 text-xs text-white/40">Tap to expand</p>
                )}
              </AnimatePresence>
            </AnimatedCard>
          );
        })}
      </div>
    </AnimatedSection>
  );
}
