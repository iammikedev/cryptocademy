"use client";

import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";
import type { EmotionDefinition } from "@/types/psychology";

import { fadeScale } from "../animations/variants";

interface EmotionCardProps {
  emotion: EmotionDefinition;
  expanded?: boolean;
  onSelect?: () => void;
  className?: string;
}

export function EmotionCard({ emotion, expanded = false, onSelect, className }: EmotionCardProps) {
  const reduced = useReducedMotion();
  const color = `hsl(${emotion.hue} 70% 58%)`;

  return (
    <motion.article
      layout
      variants={fadeScale}
      whileHover={reduced ? undefined : { y: -4, scale: 1.01 }}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-white/10 bg-[#10151C]/95 p-5",
        "focus-within:ring-2 focus-within:ring-[#A78BFA]",
        className,
      )}
      style={{
        boxShadow: expanded ? `0 0 48px hsla(${emotion.hue}, 70%, 50%, 0.22)` : undefined,
      }}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        animate={
          reduced
            ? undefined
            : {
                background: [
                  `radial-gradient(circle at 20% 20%, hsla(${emotion.hue},70%,50%,0.35), transparent 55%)`,
                  `radial-gradient(circle at 80% 60%, hsla(${emotion.hue},70%,50%,0.28), transparent 55%)`,
                  `radial-gradient(circle at 20% 20%, hsla(${emotion.hue},70%,50%,0.35), transparent 55%)`,
                ],
              }
        }
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] tracking-[0.14em] text-white/40 uppercase">Emotion</p>
            <h3 className="text-xl font-semibold text-white" style={{ color }}>
              {emotion.label}
            </h3>
          </div>
          {onSelect ? (
            <button
              type="button"
              onClick={onSelect}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70 transition hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:outline-none"
            >
              Open lesson
            </button>
          ) : null}
        </div>

        <p className="text-sm leading-relaxed text-white/60">{emotion.definition}</p>

        {expanded ? (
          <div className="grid gap-4 pt-2 sm:grid-cols-2">
            <ListBlock title="Symptoms" items={emotion.symptoms} />
            <ListBlock title="Typical thoughts" items={emotion.typicalThoughts} />
            <ListBlock title="Common bad decisions" items={emotion.badDecisions} />
            <ListBlock title="Professional habits" items={emotion.professionalHabits} />
          </div>
        ) : null}
      </div>
    </motion.article>
  );
}

function ListBlock({ title, items }: { title: string; items: readonly string[] }) {
  return (
    <div className="space-y-2 rounded-xl border border-white/6 bg-black/20 p-3">
      <p className="text-[11px] font-medium tracking-wide text-white/45 uppercase">{title}</p>
      <ul className="space-y-1.5 text-sm text-white/70">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-white/35" aria-hidden />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
