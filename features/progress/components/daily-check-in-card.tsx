"use client";

import { motion, useReducedMotion } from "motion/react";
import { Moon, Sunrise } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { CHECK_IN_PROMPTS } from "@/features/progress/types/check-in";
import { useProgressStore } from "@/features/progress/stores/progress-store";
import { todayIso } from "@/features/progress/engine/achievement-engine";

export function DailyCheckInCard() {
  const reduce = useReducedMotion();
  const hour = new Date().getHours();
  const defaultPeriod = hour < 16 ? "morning" : "evening";
  const [period, setPeriod] = useState<"morning" | "evening">(defaultPeriod);
  const [text, setText] = useState("");
  const submitCheckIn = useProgressStore((state) => state.submitCheckIn);
  const checkIns = useProgressStore((state) => state.checkIns);
  const today = todayIso();
  const entry = checkIns[today];
  const prompt = CHECK_IN_PROMPTS[period];
  const alreadyDone =
    period === "morning" ? Boolean(entry?.morningXpAwarded) : Boolean(entry?.eveningXpAwarded);

  function handleSubmit() {
    if (!text.trim() || alreadyDone) return;
    submitCheckIn(period, text);
    setText("");
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          {period === "morning" ? (
            <Sunrise className="size-4 text-primary" aria-hidden="true" />
          ) : (
            <Moon className="size-4 text-primary" aria-hidden="true" />
          )}
          Daily check-in
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2" role="tablist" aria-label="Check-in period">
          {(["morning", "evening"] as const).map((item) => (
            <Button
              key={item}
              type="button"
              size="sm"
              variant={period === item ? "default" : "outline"}
              onClick={() => setPeriod(item)}
              aria-selected={period === item}
            >
              {item === "morning" ? "Morning" : "Evening"}
            </Button>
          ))}
        </div>

        <motion.div
          key={period}
          initial={reduce ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="space-y-3"
        >
          <p className="text-sm font-medium text-foreground">{prompt.title}</p>
          {alreadyDone ? (
            <p className="rounded-lg bg-muted/40 px-3 py-2 text-sm text-muted-foreground">
              {period === "morning"
                ? `Focus: ${entry?.morningFocus}`
                : `Learned: ${entry?.eveningReflection}`}
            </p>
          ) : (
            <>
              <Textarea
                value={text}
                onChange={(event) => setText(event.target.value)}
                placeholder={prompt.placeholder}
                rows={3}
                aria-label={prompt.title}
              />
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-muted-foreground">+{prompt.xpReward} XP for process</span>
                <Button type="button" onClick={handleSubmit} disabled={!text.trim()}>
                  Save check-in
                </Button>
              </div>
            </>
          )}
        </motion.div>
      </CardContent>
    </Card>
  );
}
