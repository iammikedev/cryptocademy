"use client";

import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ConceptCallout } from "@/features/lessons/components/concept-callout";
import { InteractivePrompt } from "@/features/lessons/components/interactive-prompt";
import { PracticeBridge } from "@/features/lessons/components/practice-bridge";
import { QuizPanel } from "@/features/lessons/components/quiz-panel";
import { ProgressRing, useProgressStore } from "@/features/progress";
import type { LessonManifest, Level, ReflectStep } from "@/shared/content/lesson-schema";

interface KeyTerm {
  id: string;
  label: string;
}

interface LessonPlayerProps {
  lesson: LessonManifest;
  level: Level;
  keyTerms?: KeyTerm[];
}

function ReflectPanel({ step }: { step: ReflectStep }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{step.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{step.prompt}</p>
      </CardContent>
    </Card>
  );
}

export function LessonPlayer({ lesson, level, keyTerms = [] }: LessonPlayerProps) {
  const router = useRouter();
  const [stepIndex, setStepIndex] = useState(0);
  const [quizResults, setQuizResults] = useState<Record<string, boolean>>({});

  const completeLesson = useProgressStore((state) => state.completeLesson);
  const bumpStreak = useProgressStore((state) => state.bumpStreak);
  const recordQuizCorrect = useProgressStore((state) => state.recordQuizCorrect);
  const dispatch = useProgressStore((state) => state.dispatch);
  const [quizFailCount, setQuizFailCount] = useState(0);

  const steps = lesson.steps;
  const step = steps[stepIndex];
  const isLastStep = stepIndex === steps.length - 1;
  const progress = ((stepIndex + 1) / steps.length) * 100;

  const canContinue = useMemo(() => {
    if (!step) {
      return false;
    }
    if (step.type === "quiz") {
      return quizResults[step.id] !== undefined;
    }
    return true;
  }, [step, quizResults]);

  function goNext() {
    if (isLastStep) {
      const quizSteps = steps.filter((entry) => entry.type === "quiz");
      if (quizSteps.length > 0) {
        const answered = quizSteps.every((entry) => quizResults[entry.id] !== undefined);
        if (answered) {
          const correctCount = quizSteps.filter((entry) => quizResults[entry.id] === true).length;
          const perfect = correctCount === quizSteps.length;
          const passed = correctCount / quizSteps.length >= 0.7;
          if (passed) {
            dispatch("QUIZ_PASSED", {
              quizId: lesson.id,
              scorePercent: Math.round((correctCount / quizSteps.length) * 100),
              perfect,
              failCountBeforePass: quizFailCount,
            });
          }
        }
      }
      completeLesson(lesson.id);
      bumpStreak();
      router.push(`/learn/${level}`);
      return;
    }
    setStepIndex((index) => Math.min(index + 1, steps.length - 1));
  }

  function goBack() {
    setStepIndex((index) => Math.max(index - 1, 0));
  }

  function handleQuizAnswer(stepId: string, correct: boolean) {
    setQuizResults((previous) => {
      if (previous[stepId] !== undefined) {
        return previous;
      }
      if (correct) {
        recordQuizCorrect();
      } else {
        setQuizFailCount((count) => count + 1);
        dispatch("QUIZ_FAILED", { quizId: `${lesson.id}:${stepId}` });
      }
      return { ...previous, [stepId]: correct };
    });
  }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const target = event.target;
      if (target instanceof HTMLElement && ["INPUT", "TEXTAREA"].includes(target.tagName)) {
        return;
      }
      if (event.key.toLowerCase() === "j" && canContinue) {
        goNext();
      } else if (event.key.toLowerCase() === "k" && stepIndex > 0) {
        goBack();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canContinue, stepIndex]);

  if (!step) {
    return null;
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <Link href={`/learn/${level}`} className="text-xs text-muted-foreground hover:text-foreground">
            &larr; Back to level
          </Link>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">{lesson.title}</h1>
          <p className="max-w-2xl text-sm text-muted-foreground">{lesson.summary}</p>
        </div>
        <ProgressRing progress={progress} label={`${stepIndex + 1}/${steps.length}`} />
      </div>

      {step.type === "concept" ? <ConceptCallout step={step} /> : null}
      {step.type === "interactive" ? <InteractivePrompt step={step} /> : null}
      {step.type === "quiz" ? (
        <QuizPanel
          step={step}
          answeredCorrectly={quizResults[step.id]}
          onAnswer={(_choiceId, correct) => handleQuizAnswer(step.id, correct)}
        />
      ) : null}
      {step.type === "reflect" ? <ReflectPanel step={step} /> : null}
      {step.type === "practice-bridge" ? <PracticeBridge step={step} /> : null}

      {keyTerms.length > 0 ? (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-muted-foreground">Key terms:</span>
          {keyTerms.map((term) => (
            <Link key={term.id} href={`/glossary/${term.id}`}>
              <Badge variant="outline" className="hover:border-primary/60">
                {term.label}
              </Badge>
            </Link>
          ))}
        </div>
      ) : null}

      <div className="flex items-center justify-between gap-2">
        <Button variant="ghost" onClick={goBack} disabled={stepIndex === 0}>
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back
          <span className="text-xs text-muted-foreground">(K)</span>
        </Button>
        <Button onClick={goNext} disabled={!canContinue}>
          {isLastStep ? (
            <>
              <CheckCircle2 className="size-4" aria-hidden="true" />
              Complete lesson
            </>
          ) : (
            <>
              Continue
              <ArrowRight className="size-4" aria-hidden="true" />
            </>
          )}
          <span className="text-xs text-primary-foreground/70">(J)</span>
        </Button>
      </div>
    </div>
  );
}
