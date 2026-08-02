"use client";

import { useEffect } from "react";

import { RISK_SECTIONS } from "@/lib/academy/risk/constants";
import { cn } from "@/lib/utils";

import { useRiskProgressStore } from "../stores/progress-store";
import { CapitalPreservation } from "./capital-preservation";
import { DailyLossRules } from "./daily-loss-rules";
import { DrawdownSimulator } from "./drawdown-simulator";
import { Hero } from "./hero";
import { KellyComparison } from "./kelly-comparison";
import { LiquidationVisualizer } from "./liquidation-visualizer";
import { LosingStreakSimulator } from "./losing-streak-simulator";
import { PositionSizeCalculator } from "./position-size-calculator";
import { ProbabilitySimulator } from "./probability-simulator";
import { Psychology } from "./psychology";
import { Quiz } from "./quiz";
import { RiskCalculator } from "./risk-calculator";
import { RRCalculator } from "./rr-calculator";
import { Summary } from "./summary";
import { TradeExpectation } from "./trade-expectation";

/**
 * Risk Management Academy — interactive Module 10 shell.
 */
export function RiskManagementAcademy() {
  const touchVisit = useRiskProgressStore((s) => s.touchVisit);
  const completed = useRiskProgressStore((s) => s.completedSectionIds);
  const quizScore = useRiskProgressStore((s) => s.quizScore);

  useEffect(() => {
    touchVisit();
  }, [touchVisit]);

  const progressPct = Math.round((completed.length / RISK_SECTIONS.length) * 100);

  return (
    <div className="min-h-[calc(100vh-4rem)] rounded-2xl bg-[#07090D] text-white">
      <div className="sticky top-0 z-30 border-b border-white/5 bg-[#07090D]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div>
            <p className="text-[11px] tracking-[0.14em] text-white/40 uppercase">Academy module</p>
            <p className="text-sm font-medium text-white/80">
              Risk Management · {progressPct}% explored
            </p>
          </div>
          <nav
            className="flex max-w-full gap-1 overflow-x-auto pb-1"
            aria-label="Section jump links"
          >
            {RISK_SECTIONS.filter((s) => s.id !== "hero").map((section) => {
              const done = completed.includes(section.id);
              return (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className={cn(
                    "shrink-0 rounded-full px-2.5 py-1 text-[11px] transition focus-visible:ring-2 focus-visible:ring-[#4ADE80] focus-visible:outline-none",
                    done
                      ? "bg-[#4ADE80]/15 text-[#4ADE80]"
                      : "bg-white/5 text-white/50 hover:bg-white/10 hover:text-white/80",
                  )}
                >
                  {section.shortTitle}
                </a>
              );
            })}
          </nav>
          <div className="text-[11px] text-white/45">
            Quiz {quizScore === null ? "—" : `${Math.round(quizScore * 100)}%`}
          </div>
        </div>
        <div className="h-0.5 w-full bg-white/5">
          <div
            className="h-full bg-gradient-to-r from-[#3B82F6] to-[#4ADE80] transition-[width] duration-500"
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
        <Hero />
        <CapitalPreservation />
        <PositionSizeCalculator />
        <RiskCalculator />
        <RRCalculator />
        <ProbabilitySimulator />
        <LosingStreakSimulator />
        <DrawdownSimulator />
        <LiquidationVisualizer />
        <Psychology />
        <DailyLossRules />
        <TradeExpectation />
        <KellyComparison />
        <Quiz />
        <Summary />

        <footer className="border-t border-white/5 py-10 text-center text-xs text-white/35">
          Educational content only. Simulations are not live markets and do not constitute financial
          advice. Protecting capital is the foundation of long-term success.
        </footer>
      </div>
    </div>
  );
}
