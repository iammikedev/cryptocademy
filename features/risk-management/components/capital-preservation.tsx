"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

import {
  formatPercent,
  formatUsd,
  remainingAfterLoss,
  requiredRecoveryGain,
} from "@/lib/academy/risk/calculations";
import {
  LOSS_SCENARIOS,
  RECOVERY_TABLE,
  STARTING_BALANCE,
} from "@/lib/academy/risk/constants";
import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

import { staggerChild, staggerParent } from "../animations/variants";
import { AnimatedCard } from "./animated-card";
import { AnimatedNumber } from "./animated-number";
import { AnimatedSection } from "./animated-section";

export function CapitalPreservation() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState<(typeof LOSS_SCENARIOS)[number]["id"]>("a");
  const scenario = LOSS_SCENARIOS.find((s) => s.id === active) ?? LOSS_SCENARIOS[0];
  const remaining = remainingAfterLoss(STARTING_BALANCE, scenario.lossPercent);
  const needed = requiredRecoveryGain(scenario.lossPercent);
  const fill = Math.max(8, 100 - scenario.lossPercent);

  return (
    <AnimatedSection
      id="capital-preservation"
      eyebrow="Lesson 01"
      title="Capital Preservation"
      subtitle="Losing money is asymmetric. Interact with the scenarios — watch how hard recovery becomes."
    >
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <AnimatedCard glow="red" className="space-y-5">
          <p className="text-sm text-white/50">
            Starting balance{" "}
            <span className="font-medium text-white">{formatUsd(STARTING_BALANCE)}</span>
          </p>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Loss scenarios">
            {LOSS_SCENARIOS.map((s) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={active === s.id}
                onClick={() => setActive(s.id)}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-sm transition focus-visible:ring-2 focus-visible:ring-[#4ADE80] focus-visible:outline-none",
                  active === s.id
                    ? "bg-[#EF4444]/20 text-[#EF4444]"
                    : "bg-white/5 text-white/55 hover:bg-white/10",
                )}
              >
                {s.label} · −{s.lossPercent}%
              </button>
            ))}
          </div>

          <div className="relative mx-auto flex h-56 w-56 items-end justify-center">
            <div className="absolute inset-0 rounded-full border border-white/8" aria-hidden />
            <motion.div
              className="w-40 origin-bottom rounded-t-2xl bg-gradient-to-t from-[#EF4444]/80 to-[#4ADE80]/70"
              animate={{ height: `${fill}%` }}
              transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 120, damping: 18 }}
              aria-hidden
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <AnimatedNumber
                value={remaining}
                format={(n) => formatUsd(n)}
                className="text-2xl font-semibold text-white"
              />
              <p className="mt-1 text-xs text-white/45">remaining</p>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.p
              key={active}
              initial={reduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="text-center text-sm text-white/70"
            >
              After −{scenario.lossPercent}%, you need{" "}
              <span className="font-semibold text-[#FACC15]">{formatPercent(needed, 0)}</span>{" "}
              just to get back to {formatUsd(STARTING_BALANCE)}.
            </motion.p>
          </AnimatePresence>
        </AnimatedCard>

        <AnimatedCard glow="amber" className="space-y-3">
          <div className="flex items-center justify-between text-xs tracking-wide text-white/40 uppercase">
            <span>Loss</span>
            <span>Needed gain</span>
          </div>
          <motion.ul
            variants={staggerParent}
            initial={reduced ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-1.5"
          >
            {RECOVERY_TABLE.map((row) => (
              <motion.li
                key={row.lossPercent}
                variants={staggerChild}
                className={cn(
                  "flex items-center justify-between rounded-xl px-3 py-2 text-sm",
                  row.lossPercent === scenario.lossPercent
                    ? "bg-[#EF4444]/15 text-white"
                    : "bg-white/[0.03] text-white/70",
                )}
              >
                <span className="tabular-nums text-[#EF4444]">
                  {formatPercent(row.lossPercent, 0)}
                </span>
                <motion.div
                  className="mx-3 h-1 flex-1 overflow-hidden rounded-full bg-white/5"
                  aria-hidden
                >
                  <motion.div
                    className="h-full rounded-full bg-[#FACC15]/80"
                    initial={reduced ? { width: "100%" } : { width: 0 }}
                    whileInView={{
                      width: `${Math.min(100, row.neededGainPercent / 9)}%`,
                    }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: row.lossPercent / 200 }}
                  />
                </motion.div>
                <span className="tabular-nums text-[#FACC15]">
                  {formatPercent(row.neededGainPercent, 0)}
                </span>
              </motion.li>
            ))}
          </motion.ul>
        </AnimatedCard>
      </div>
    </AnimatedSection>
  );
}
