"use client";

import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";
import type { DecisionAction, DecisionScenario } from "@/types/psychology";

interface DecisionCardProps {
  scenario: DecisionScenario;
  selected: DecisionAction | null;
  onSelect: (action: DecisionAction) => void;
  className?: string;
}

const ACTIONS: { id: DecisionAction; label: string }[] = [
  { id: "long", label: "Long" },
  { id: "short", label: "Short" },
  { id: "wait", label: "Wait" },
];

export function DecisionCard({ scenario, selected, onSelect, className }: DecisionCardProps) {
  const reduced = useReducedMotion();

  return (
    <div className={cn("space-y-4 rounded-2xl border border-white/8 bg-[#10151C]/95 p-5", className)}>
      <div>
        <p className="text-[11px] tracking-[0.14em] text-white/40 uppercase">Scenario</p>
        <h3 className="text-lg font-semibold text-white">{scenario.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-white/60">{scenario.context}</p>
      </div>

      <ul className="flex flex-wrap gap-2" aria-label="Market signals">
        {scenario.signals.map((signal) => (
          <li
            key={signal}
            className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-white/55"
          >
            {signal}
          </li>
        ))}
      </ul>

      <p className="text-sm font-medium text-white/85">{scenario.prompt}</p>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Decision choices">
        {ACTIONS.map((action) => (
          <button
            key={action.id}
            type="button"
            onClick={() => onSelect(action.id)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm transition focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:outline-none",
              selected === action.id
                ? "border-[#22D3EE] bg-[#22D3EE]/15 text-white"
                : "border-white/10 bg-white/5 text-white/70 hover:bg-white/10",
            )}
          >
            {action.label}
          </button>
        ))}
      </div>

      {selected ? (
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-2 rounded-xl border border-white/8 bg-black/25 p-4"
        >
          <p className="text-[11px] tracking-wide text-[#22D3EE]/90 uppercase">
            Reasoning — probabilities, not certainty
          </p>
          <p className="text-sm leading-relaxed text-white/70">{scenario.explanations[selected]}</p>
          <p className="text-xs text-white/40">
            Soft lean in this scenario: {scenario.favored}. Your context may differ.
          </p>
        </motion.div>
      ) : null}
    </div>
  );
}
