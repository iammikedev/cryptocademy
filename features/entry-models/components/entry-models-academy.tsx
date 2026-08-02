"use client";

import { useEffect } from "react";

import { ENTRY_SECTIONS } from "../constants/sections";
import { useEntryModelsProgressStore } from "../stores/progress-store";
import { ComparisonSection } from "./sections/comparison-section";
import { ConfirmationSection } from "./sections/confirmation-section";
import { DecisionEngineSection } from "./sections/decision-engine-section";
import { BreakoutRetestSection } from "./sections/breakout-retest-section";
import { HeroSection } from "./sections/hero-section";
import { LiquiditySweepSection } from "./sections/liquidity-sweep-section";
import { OverviewSection } from "./sections/overview-section";
import { QuizSection } from "./sections/quiz-section";
import { ReversalSection } from "./sections/reversal-section";
import { SimulatorSection } from "./sections/simulator-section";
import { TrendContinuationSection } from "./sections/trend-continuation-section";
import { cn } from "@/lib/utils";

/**
 * Entry Models Academy — scrollable interactive course shell.
 */
export function EntryModelsAcademy() {
  const touchVisit = useEntryModelsProgressStore((s) => s.touchVisit);
  const completed = useEntryModelsProgressStore((s) => s.completedSectionIds);
  const quizScore = useEntryModelsProgressStore((s) => s.quizScore);
  const simulatorCompleted = useEntryModelsProgressStore((s) => s.simulatorCompleted);

  useEffect(() => {
    touchVisit();
  }, [touchVisit]);

  const progressPct = Math.round((completed.length / ENTRY_SECTIONS.length) * 100);

  return (
    <div className="min-h-[calc(100vh-4rem)] rounded-2xl bg-[#05070B] text-white">
      <div className="sticky top-0 z-30 border-b border-white/5 bg-[#05070B]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div>
            <p className="text-[11px] tracking-[0.14em] text-white/40 uppercase">Academy module</p>
            <p className="text-sm font-medium text-white/80">Entry Models · {progressPct}% explored</p>
          </div>
          <nav
            className="flex max-w-full gap-1 overflow-x-auto pb-1"
            aria-label="Section jump links"
          >
            {ENTRY_SECTIONS.filter((s) => s.id !== "hero").map((section) => {
              const done = completed.includes(section.id);
              return (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className={cn(
                    "shrink-0 rounded-full px-2.5 py-1 text-[11px] transition focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:outline-none",
                    done
                      ? "bg-emerald-500/15 text-emerald-200"
                      : "bg-white/5 text-white/50 hover:bg-white/10 hover:text-white/80",
                  )}
                >
                  {section.shortTitle}
                </a>
              );
            })}
          </nav>
          <div className="flex gap-2 text-[11px] text-white/45">
            <span>Quiz {quizScore === null ? "—" : `${Math.round(quizScore * 100)}%`}</span>
            <span aria-hidden>·</span>
            <span>Sim {simulatorCompleted ? "done" : "open"}</span>
          </div>
        </div>
        <div className="h-0.5 w-full bg-white/5">
          <div
            className="h-full bg-gradient-to-r from-sky-400 to-emerald-400 transition-[width] duration-500"
            style={{ width: `${progressPct}%` }}
            role="progressbar"
            aria-valuenow={progressPct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Module exploration progress"
          />
        </div>
      </div>

      <div className="mx-auto max-w-6xl space-y-2 px-4 py-6 sm:px-6">
        <HeroSection />
        <OverviewSection />
        <TrendContinuationSection />
        <BreakoutRetestSection />
        <ReversalSection />
        <LiquiditySweepSection />
        <ConfirmationSection />
        <DecisionEngineSection />
        <ComparisonSection />
        <SimulatorSection />
        <QuizSection />

        <footer className="border-t border-white/5 py-10 text-center text-xs text-white/35">
          Educational content only. Simulated charts are not live markets and do not constitute financial advice.
        </footer>
      </div>
    </div>
  );
}
