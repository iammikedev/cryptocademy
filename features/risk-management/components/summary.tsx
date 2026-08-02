"use client";

import { motion } from "motion/react";
import { Download, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import {
  RECOMMENDED_DAILY_RISK,
  RECOMMENDED_MAX_TRADES,
  RISK_SECTIONS,
} from "@/lib/academy/risk/constants";
import { formatPercent } from "@/lib/academy/risk/calculations";

import { useRiskProgressStore } from "../stores/progress-store";
import { AnimatedCard } from "./animated-card";
import { AnimatedNumber } from "./animated-number";
import { AnimatedSection } from "./animated-section";

function buildNotes(params: {
  lessonsCompleted: number;
  totalLessons: number;
  quizScore: number | null;
  riskScore: number;
  checklistCount: number;
}): string {
  return [
    "Risk Management Academy — Notes",
    "================================",
    "",
    "Core principles",
    "- Protect capital first; profits are a byproduct of survival + edge.",
    "- Size from dollar risk and stop distance — never from confidence.",
    "- Leverage shrinks the distance to liquidation.",
    "- Expectancy and process beat revenge, FOMO, and tilt.",
    "",
    `Lessons explored: ${params.lessonsCompleted}/${params.totalLessons}`,
    `Quiz score: ${params.quizScore === null ? "—" : `${Math.round(params.quizScore * 100)}%`}`,
    `Risk discipline score: ${params.riskScore}/100`,
    `Daily rules checked: ${params.checklistCount}`,
    "",
    `Recommended daily risk: ${RECOMMENDED_DAILY_RISK}%`,
    `Recommended max trades / day: ${RECOMMENDED_MAX_TRADES}`,
    "",
    "Educational content only — not financial advice.",
  ].join("\n");
}

export function Summary() {
  const reduced = useReducedMotion();
  const completed = useRiskProgressStore((s) => s.completedSectionIds);
  const quizScore = useRiskProgressStore((s) => s.quizScore);
  const quizPassed = useRiskProgressStore((s) => s.quizPassed);
  const checklist = useRiskProgressStore((s) => s.checklistCompleted);

  const totalLessons = RISK_SECTIONS.length;
  const lessonsCompleted = completed.length;
  const quizPts = quizScore === null ? 0 : Math.round(quizScore * 40);
  const lessonPts = Math.round((lessonsCompleted / totalLessons) * 40);
  const checklistPts = Math.round((checklist.length / 6) * 20);
  const riskScore = Math.min(100, lessonPts + quizPts + checklistPts);

  const downloadNotes = () => {
    const body = buildNotes({
      lessonsCompleted,
      totalLessons,
      quizScore,
      riskScore,
      checklistCount: checklist.length,
    });
    const blob = new Blob([body], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "risk-management-academy-notes.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  const tiles = [
    { label: "Risk score", value: riskScore, suffix: "/100", color: "text-[#4ADE80]" },
    {
      label: "Lessons completed",
      value: lessonsCompleted,
      suffix: `/${totalLessons}`,
      color: "text-[#3B82F6]",
    },
    {
      label: "Quiz score",
      value: quizScore === null ? 0 : Math.round(quizScore * 100),
      suffix: quizScore === null ? " —" : "%",
      color: quizPassed ? "text-[#4ADE80]" : "text-[#FACC15]",
    },
    {
      label: "Recommended daily risk",
      value: RECOMMENDED_DAILY_RISK,
      suffix: "%",
      color: "text-white",
    },
    {
      label: "Recommended max trades",
      value: RECOMMENDED_MAX_TRADES,
      suffix: " / day",
      color: "text-white",
    },
  ];

  return (
    <AnimatedSection
      id="summary"
      eyebrow="Graduation"
      title="Final Summary"
      subtitle="Your personal risk dashboard. Preserve capital. Enforce rules. Let probability work."
    >
      <AnimatedCard
        glow="green"
        className="relative overflow-hidden"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(ellipse 50% 40% at 20% 0%, rgba(74,222,128,0.2), transparent), radial-gradient(ellipse 40% 40% at 90% 80%, rgba(59,130,246,0.15), transparent)",
          }}
          aria-hidden
        />
        <div className="relative space-y-6">
          <div className="flex items-center gap-3">
            <motion.div
              animate={reduced ? undefined : { scale: [1, 1.08, 1] }}
              transition={{ duration: 2.4, repeat: Infinity }}
              className="flex size-12 items-center justify-center rounded-2xl bg-[#4ADE80]/15"
            >
              <ShieldCheck className="size-6 text-[#4ADE80]" aria-hidden />
            </motion.div>
            <div>
              <p className="text-sm text-white/50">Discipline readout</p>
              <p className="text-xl font-semibold text-white">
                Risk score {riskScore}
                <span className="text-white/40">/100</span>
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {tiles.map((tile, i) => (
              <motion.div
                key={tile.label}
                initial={reduced ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="rounded-2xl border border-white/8 bg-[#07090D]/60 p-4"
              >
                <p className="text-xs text-white/45">{tile.label}</p>
                <p className={`mt-1 text-2xl font-semibold tabular-nums ${tile.color}`}>
                  {tile.label === "Recommended daily risk" ? (
                    formatPercent(tile.value, 0)
                  ) : (
                    <>
                      <AnimatedNumber value={tile.value} />
                      <span className="text-base font-normal text-white/40">{tile.suffix}</span>
                    </>
                  )}
                </p>
              </motion.div>
            ))}
          </div>

          <Button
            type="button"
            onClick={downloadNotes}
            className="bg-[#4ADE80] text-[#07090D] hover:bg-[#4ADE80]/90"
          >
            <Download className="size-4" aria-hidden />
            Download Notes
          </Button>
        </div>
      </AnimatedCard>
    </AnimatedSection>
  );
}
