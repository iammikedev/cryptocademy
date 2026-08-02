"use client";

import { useEffect } from "react";

import { PSYCHOLOGY_SECTIONS } from "@/lib/academy/psychology/constants";
import { cn } from "@/lib/utils";

import { usePsychologyStore } from "../stores/psychology-store";
import { AnimatedSection } from "./animated-section";
import { BreathingCircle } from "./breathing-circle";
import { EmotionSimulator } from "./emotion-simulator";
import { EmotionWheel } from "./emotion-wheel";
import { FinalChallenge } from "./final-challenge";
import { FomoChart } from "./fomo-chart";
import { Hero } from "./hero";
import { JournalEntryForm, JournalEntryList } from "./journal-entry";
import { MindsetComparison } from "./mindset-comparison";
import { ReflectionChart } from "./reflection-chart";
import { RevengeTrading } from "./revenge-trading";
import { RuleBuilder } from "./rule-builder";
import { ScenarioPlayer } from "./scenario-player";
import { Timeline } from "./timeline";

/**
 * Trading Psychology Academy — interactive Module 11 shell.
 */
export function PsychologyAcademy() {
  const touchVisit = usePsychologyStore((s) => s.touchVisit);
  const completed = usePsychologyStore((s) => s.completedSectionIds);
  const challengeScores = usePsychologyStore((s) => s.challengeScores);

  useEffect(() => {
    touchVisit();
  }, [touchVisit]);

  const progressPct = Math.round((completed.length / PSYCHOLOGY_SECTIONS.length) * 100);

  return (
    <div className="min-h-[calc(100vh-4rem)] rounded-2xl bg-[#07090D] text-white">
      <div className="sticky top-0 z-30 border-b border-white/5 bg-[#07090D]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div>
            <p className="text-[11px] tracking-[0.14em] text-white/40 uppercase">Academy module</p>
            <p className="text-sm font-medium text-white/80">
              Trading Psychology · {progressPct}% explored
            </p>
          </div>
          <nav
            className="flex max-w-full gap-1 overflow-x-auto pb-1"
            aria-label="Section jump links"
          >
            {PSYCHOLOGY_SECTIONS.filter((s) => s.id !== "hero").map((section) => {
              const done = completed.includes(section.id);
              return (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className={cn(
                    "shrink-0 rounded-full px-2.5 py-1 text-[11px] transition focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:outline-none",
                    done
                      ? "bg-[#A78BFA]/20 text-[#C4B5FD]"
                      : "bg-white/5 text-white/50 hover:bg-white/10 hover:text-white/80",
                  )}
                >
                  {section.shortTitle}
                </a>
              );
            })}
          </nav>
          <div className="text-[11px] text-white/45">
            Challenge {challengeScores === null ? "—" : `${challengeScores.overall}`}
          </div>
        </div>
        <div className="h-0.5 w-full bg-white/5">
          <div
            className="h-full bg-gradient-to-r from-[#A78BFA] to-[#22D3EE] transition-[width] duration-500"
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

        <AnimatedSection
          id="emotion-wheel"
          eyebrow="Section 01"
          title="Emotion Wheel"
          subtitle="Recognize the state you are trading from. Click an emotion to open its lesson."
        >
          <EmotionWheel />
        </AnimatedSection>

        <AnimatedSection
          id="timeline"
          eyebrow="Section 02"
          title="Interactive Trading Timeline"
          subtitle="Pause at each beat. Choose an action. Study trade-offs — not guaranteed answers."
        >
          <Timeline />
        </AnimatedSection>

        <AnimatedSection
          id="emotion-simulator"
          eyebrow="Section 03"
          title="Emotion Simulator"
          subtitle="Fear, greed, FOMO, revenge, and hope — symptoms, thoughts, and professional counter-habits."
        >
          <EmotionSimulator />
        </AnimatedSection>

        <AnimatedSection
          id="decision-simulator"
          eyebrow="Section 04"
          title="Decision Simulator"
          subtitle="Thirty-plus scenarios emphasizing uncertainty and probabilities over certainty."
        >
          <ScenarioPlayer batchSize={5} />
        </AnimatedSection>

        <AnimatedSection
          id="fomo-animation"
          eyebrow="Section 05"
          title="FOMO Animation"
          subtitle="Watch the pump, the late entry, the dump, the hunt, and the recovery."
        >
          <FomoChart />
        </AnimatedSection>

        <AnimatedSection
          id="revenge-trading"
          eyebrow="Section 06"
          title="Revenge Trading"
          subtitle="Feel how tilt compounds. Then reset the interface — and the mindset."
          markCompleteOnView={false}
        >
          <RevengeTrading />
        </AnimatedSection>

        <AnimatedSection
          id="professional-mindset"
          eyebrow="Section 07"
          title="Professional Mindset"
          subtitle="Amateur scripts versus professional reframes — same market, different operating system."
        >
          <MindsetComparison />
        </AnimatedSection>

        <AnimatedSection
          id="rules-builder"
          eyebrow="Section 08"
          title="Trading Rules Builder"
          subtitle="Customize process constraints. They persist locally in your browser."
        >
          <RuleBuilder />
        </AnimatedSection>

        <AnimatedSection
          id="journal"
          eyebrow="Section 09"
          title="Psychology Journal"
          subtitle="Log emotions, confidence, stress, sleep, mistakes, and lessons."
        >
          <div className="space-y-6">
            <JournalEntryForm />
            <JournalEntryList />
          </div>
        </AnimatedSection>

        <AnimatedSection
          id="reflection"
          eyebrow="Section 10"
          title="Reflection Dashboard"
          subtitle="Patterns from your journal — or sample data until you log entries."
        >
          <ReflectionChart />
        </AnimatedSection>

        <AnimatedSection
          id="breathing"
          eyebrow="Section 11"
          title="Breathing Reset"
          subtitle="A one-minute optional focus exercise. Skip anytime."
        >
          <BreathingCircle />
        </AnimatedSection>

        <AnimatedSection
          id="final-challenge"
          eyebrow="Section 12"
          title="Final Challenge"
          subtitle="Twenty randomized situations. Score process traits — not predicted P&L."
          markCompleteOnView={false}
        >
          <FinalChallenge />
        </AnimatedSection>

        <footer className="border-t border-white/5 py-10 text-center text-xs text-white/35">
          Educational content only. Simulations are not live markets and do not constitute financial
          advice. Build discipline, recognize bias, and follow a process — outcomes remain
          uncertain.
        </footer>
      </div>
    </div>
  );
}
