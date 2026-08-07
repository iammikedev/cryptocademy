"use client";

import { motion, useReducedMotion } from "motion/react";
import { Award, Flame, Sparkles, Target, Trophy } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { useProgressStore } from "@/features/progress/stores/progress-store";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    icon: Sparkles,
    title: "XP for process",
    body: "Earn XP from lessons, quizzes, structure reads, journaling, and risk work — never from profit or high leverage.",
  },
  {
    icon: Trophy,
    title: "Levels unlock depth",
    body: "Advance from Beginner to Mentor. Each level opens lessons, simulations, quizzes, replay, and psychology modules.",
  },
  {
    icon: Award,
    title: "Achievements & challenges",
    body: "Collect 100+ badges for discipline milestones. Daily, weekly, and monthly challenges keep you consistent.",
  },
  {
    icon: Flame,
    title: "Streaks that teach",
    body: "Learning, practice, journal, and replay streaks reset independently if you miss a day — grace without guilt.",
  },
  {
    icon: Target,
    title: "Discipline score",
    body: "Your score rewards checklists, stop-losses, R:R, sizing, and reflection. Gambling behavior is never rewarded.",
  },
] as const;

export function GamificationOnboarding() {
  const reduce = useReducedMotion();
  const complete = useProgressStore((state) => state.gamificationOnboardingComplete);
  const finish = useProgressStore((state) => state.completeGamificationOnboarding);
  const hasHydrated = useProgressStore((state) => state.hasHydrated);
  const [step, setStep] = useState(0);

  if (!hasHydrated || complete) return null;

  const current = STEPS[step]!;
  const Icon = current.icon;
  const isLast = step === STEPS.length - 1;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gamification-onboarding-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
        aria-label="Skip introduction"
        onClick={finish}
      />
      <motion.div
        className={cn(
          "relative z-10 w-full max-w-md overflow-hidden rounded-2xl border border-white/10",
          "bg-[oklch(0.16_0.02_250)] p-6 shadow-2xl",
        )}
        initial={reduce ? false : { opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
      >
        <div className="mb-4 flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
            <Icon className="size-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">
              Step {step + 1} of {STEPS.length}
            </p>
            <h2 id="gamification-onboarding-title" className="text-lg font-semibold text-foreground">
              {current.title}
            </h2>
          </div>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">{current.body}</p>
        <div className="mt-6 flex items-center justify-between gap-3">
          <Button type="button" variant="ghost" onClick={finish}>
            Skip
          </Button>
          <div className="flex gap-2">
            {step > 0 ? (
              <Button type="button" variant="outline" onClick={() => setStep((s) => s - 1)}>
                Back
              </Button>
            ) : null}
            <Button
              type="button"
              onClick={() => {
                if (isLast) finish();
                else setStep((s) => s + 1);
              }}
            >
              {isLast ? "Start learning" : "Next"}
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
