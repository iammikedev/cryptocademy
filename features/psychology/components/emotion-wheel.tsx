"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { EMOTIONS } from "@/lib/academy/psychology/constants";
import { cn } from "@/lib/utils";
import type { EmotionId } from "@/types/psychology";

import { usePsychologyStore } from "../stores/psychology-store";
import { EmotionCard } from "./emotion-card";

const RADIUS = 42;

export function EmotionWheel() {
  const reduced = useReducedMotion();
  const labelId = useId();
  const [hovered, setHovered] = useState<EmotionId | null>(null);
  const selectedEmotionId = usePsychologyStore((s) => s.selectedEmotionId);
  const setSelectedEmotion = usePsychologyStore((s) => s.setSelectedEmotion);
  const completeSection = usePsychologyStore((s) => s.completeSection);

  const selected = EMOTIONS.find((e) => e.id === selectedEmotionId) ?? null;

  return (
    <div className="space-y-8">
      <div className="relative mx-auto aspect-square w-full max-w-[440px]">
        <motion.div
          aria-hidden
          className="absolute inset-[12%] rounded-full border border-white/8 bg-gradient-to-br from-[#A78BFA]/15 via-transparent to-[#22D3EE]/10"
          animate={reduced ? undefined : { rotate: 360 }}
          transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
        />

        <div
          role="listbox"
          aria-labelledby={labelId}
          aria-activedescendant={selectedEmotionId ? `emotion-${selectedEmotionId}` : undefined}
          className="absolute inset-0"
        >
          <p id={labelId} className="sr-only">
            Emotion wheel — select an emotion to open its lesson
          </p>
          {EMOTIONS.map((emotion, index) => {
            const angle = (index / EMOTIONS.length) * Math.PI * 2 - Math.PI / 2;
            const left = 50 + Math.cos(angle) * RADIUS;
            const top = 50 + Math.sin(angle) * RADIUS;
            const isHot = hovered === emotion.id || selectedEmotionId === emotion.id;
            const color = `hsl(${emotion.hue} 70% 58%)`;

            return (
              <motion.button
                key={emotion.id}
                id={`emotion-${emotion.id}`}
                role="option"
                type="button"
                aria-selected={selectedEmotionId === emotion.id}
                aria-label={emotion.label}
                className={cn(
                  "absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-full border px-3 py-2 text-xs font-medium backdrop-blur-md transition",
                  "focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:outline-none",
                  isHot
                    ? "border-white/30 bg-white/15 text-white"
                    : "border-white/10 bg-[#10151C]/85 text-white/70",
                )}
                style={{
                  left: `${left}%`,
                  top: `${top}%`,
                  color: isHot ? color : undefined,
                  boxShadow: isHot ? `0 0 24px hsla(${emotion.hue},70%,50%,0.35)` : undefined,
                }}
                animate={reduced ? undefined : { scale: isHot ? 1.12 : 1 }}
                whileHover={reduced ? undefined : { scale: 1.18 }}
                onHoverStart={() => setHovered(emotion.id)}
                onHoverEnd={() => setHovered(null)}
                onFocus={() => setHovered(emotion.id)}
                onBlur={() => setHovered(null)}
                onClick={() => {
                  setSelectedEmotion(emotion.id);
                  completeSection("emotion-wheel");
                  document.getElementById("emotion-detail")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                {emotion.label}
              </motion.button>
            );
          })}
        </div>

        <div className="absolute top-1/2 left-1/2 z-0 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-white/15 bg-[#0B0F14]/95 shadow-[0_0_40px_rgba(167,139,250,0.2)]">
          <p className="text-[10px] tracking-[0.16em] text-white/40 uppercase">Center</p>
          <p className="text-lg font-semibold text-white">Trader</p>
        </div>
      </div>

      <div id="emotion-detail" className="scroll-mt-28">
        <AnimatePresence mode="wait">
          {selected ? (
            <motion.div
              key={selected.id}
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -8 }}
            >
              <EmotionCard emotion={selected} expanded />
              <p className="mt-3 text-sm text-white/50">{selected.lessonSummary}</p>
            </motion.div>
          ) : (
            <p className="text-center text-sm text-white/45">
              Hover to expand. Click an emotion to open its lesson.
            </p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
