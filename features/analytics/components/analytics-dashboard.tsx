"use client";

import { useMemo } from "react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { EquityCurve } from "@/features/analytics/components/equity-curve";
import { RevengePatternCard } from "@/features/analytics/components/revenge-pattern-card";
import { SkillRadar } from "@/features/analytics/components/skill-radar";
import { buildEquityCurve } from "@/features/analytics/utils/equity-curve";
import { detectRevengePattern } from "@/features/analytics/utils/revenge-pattern";
import { computeSkillRadar } from "@/features/analytics/utils/skill-radar";
import { useJournalStore } from "@/features/journal";
import { useProgressStore } from "@/features/progress";

/**
 * Composes the analytics widgets from live store state. Note: analytics
 * reads `progress` and `journal` store state directly (like `home` reads
 * `progress`) rather than duplicating that state — the pure derivation
 * logic itself lives in `features/analytics/utils` with no store coupling.
 */
export function AnalyticsDashboard() {
  const completedLessonIds = useProgressStore((state) => state.completedLessonIds);
  const entries = useJournalStore((state) => state.entries);

  const skillRadarPoints = useMemo(
    () => computeSkillRadar(completedLessonIds, entries),
    [completedLessonIds, entries],
  );

  const equityCurvePoints = useMemo(() => {
    const scoredEntries = entries
      .filter((entry) => typeof entry.processScore === "number")
      .map((entry) => ({ processScore: entry.processScore as number, createdAt: entry.createdAt }));
    return buildEquityCurve(scoredEntries);
  }, [entries]);

  const revengePattern = useMemo(() => detectRevengePattern(entries), [entries]);

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Skill radar</CardTitle>
            <CardDescription>
              Lesson completion blended with average journal process score for entries, risk, psychology, and
              workflow.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-center">
            <SkillRadar points={skillRadarPoints} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Process equity curve</CardTitle>
            <CardDescription>
              A synthetic index of disciplined execution over time, built from journal process scores — not real
              P&amp;L.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <EquityCurve points={equityCurvePoints} />
          </CardContent>
        </Card>
      </div>

      <RevengePatternCard result={revengePattern} />
    </div>
  );
}
