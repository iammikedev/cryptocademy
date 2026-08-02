"use client";

import { Check, HelpCircle, X } from "lucide-react";
import { useState } from "react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { QuizStep } from "@/shared/content/lesson-schema";

interface QuizPanelProps {
  step: QuizStep;
  answeredCorrectly: boolean | undefined;
  onAnswer: (choiceId: string, correct: boolean) => void;
}

export function QuizPanel({ step, answeredCorrectly, onAnswer }: QuizPanelProps) {
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const hasAnswered = answeredCorrectly !== undefined;

  function handleSelect(choiceId: string, correct: boolean) {
    if (hasAnswered) {
      return;
    }
    setSelectedChoiceId(choiceId);
    onAnswer(choiceId, correct);
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center gap-2">
        <HelpCircle className="size-5 text-primary" aria-hidden="true" />
        <CardTitle className="text-base">{step.title}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <p className="text-sm text-foreground">{step.prompt}</p>
        <div className="flex flex-col gap-2">
          {step.choices.map((choice) => {
            const isSelected = selectedChoiceId === choice.id;
            const showState = hasAnswered && isSelected;

            return (
              <button
                key={choice.id}
                type="button"
                disabled={hasAnswered}
                onClick={() => handleSelect(choice.id, choice.correct)}
                className={cn(
                  "flex items-center justify-between gap-2 rounded-md border border-input px-3 py-2 text-left text-sm transition-colors",
                  !hasAnswered && "hover:border-primary/60",
                  showState && choice.correct && "border-[var(--chart-up)] bg-[var(--chart-up)]/10",
                  showState && !choice.correct && "border-destructive bg-destructive/10",
                  hasAnswered && !isSelected && "opacity-60",
                )}
              >
                <span>{choice.label}</span>
                {showState ? (
                  choice.correct ? (
                    <Check className="size-4 text-[var(--chart-up)]" aria-hidden="true" />
                  ) : (
                    <X className="size-4 text-destructive" aria-hidden="true" />
                  )
                ) : null}
              </button>
            );
          })}
        </div>
        {hasAnswered ? (
          <p className={cn("text-sm", answeredCorrectly ? "text-[var(--chart-up)]" : "text-muted-foreground")}>
            {answeredCorrectly ? "Correct — " : "Not quite — "}
            {step.explanation}
          </p>
        ) : null}
      </CardContent>
    </Card>
  );
}
