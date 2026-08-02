"use client";

import { motion } from "motion/react";
import { Check } from "lucide-react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { DAILY_RISK_RULES } from "@/lib/academy/risk/constants";
import { cn } from "@/lib/utils";

import { useRiskProgressStore } from "../stores/progress-store";
import { AnimatedCard } from "./animated-card";
import { AnimatedSection } from "./animated-section";

/** Interactive daily risk checklist (also exported as RiskChecklist). */
export function DailyLossRules() {
  const reduced = useReducedMotion();
  const completed = useRiskProgressStore((s) => s.checklistCompleted);
  const toggle = useRiskProgressStore((s) => s.toggleChecklistItem);
  const progress = Math.round((completed.length / DAILY_RISK_RULES.length) * 100);

  return (
    <AnimatedSection
      id="daily-rules"
      eyebrow="Lesson 10"
      title="Daily Risk Rules"
      subtitle="Commit before the session. Check each rule — progress updates as your protocol locks in."
    >
      <AnimatedCard className="space-y-5">
        <div>
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="text-white/50">Protocol readiness</span>
            <span className="tabular-nums text-[#4ADE80]">{progress}%</span>
          </div>
          <div
            className="h-2 overflow-hidden rounded-full bg-white/5"
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Daily rules completion"
          >
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#3B82F6] to-[#4ADE80]"
              animate={{ width: `${progress}%` }}
              transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 120, damping: 20 }}
            />
          </div>
        </div>

        <ul className="space-y-2" aria-label="Daily risk checklist">
          {DAILY_RISK_RULES.map((rule) => {
            const checked = completed.includes(rule.id);
            return (
              <li key={rule.id}>
                <button
                  type="button"
                  onClick={() => toggle(rule.id)}
                  aria-pressed={checked}
                  className={cn(
                    "flex w-full items-start gap-3 rounded-xl border px-3 py-3 text-left transition focus-visible:ring-2 focus-visible:ring-[#4ADE80] focus-visible:outline-none",
                    checked
                      ? "border-[#4ADE80]/30 bg-[#4ADE80]/10"
                      : "border-white/8 bg-white/[0.03] hover:bg-white/[0.06]",
                  )}
                >
                  <span
                    className={cn(
                      "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border",
                      checked
                        ? "border-[#4ADE80] bg-[#4ADE80] text-[#07090D]"
                        : "border-white/20 text-transparent",
                    )}
                    aria-hidden
                  >
                    <Check className="size-3.5" />
                  </span>
                  <span>
                    <span className="block font-medium text-white">{rule.label}</span>
                    <span className="mt-0.5 block text-sm text-white/50">{rule.description}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </AnimatedCard>
    </AnimatedSection>
  );
}

export const RiskChecklist = DailyLossRules;
