import { AlertTriangle } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { RevengePatternResult } from "@/features/analytics/utils/revenge-pattern";

interface RevengePatternCardProps {
  result: RevengePatternResult;
}

/** Renders nothing unless a revenge-trading pattern is actually detected. */
export function RevengePatternCard({ result }: RevengePatternCardProps) {
  if (!result.detected) {
    return null;
  }

  return (
    <Card className="border-destructive/40">
      <CardHeader className="flex flex-row items-center gap-2">
        <AlertTriangle className="size-5 text-destructive" aria-hidden="true" />
        <CardTitle className="text-base">Revenge-trading pattern detected</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-2 text-sm text-muted-foreground">
        {result.revengeReentryCount >= 2 ? (
          <p>
            <span className="font-medium text-foreground">{result.revengeReentryCount}</span> journal entries are
            tagged &ldquo;Revenge re-entry&rdquo; — re-entering right after a loss without a fresh setup.
          </p>
        ) : null}
        {result.consecutiveLossStreak >= 2 ? (
          <p>
            <span className="font-medium text-foreground">{result.consecutiveLossStreak}</span> entries in a row
            scored as a loss-like outcome. Consider a mandatory cooldown after two losses in a session.
          </p>
        ) : null}
        <p className="text-xs">
          Revisit the Revenge Trading lesson in Level 8 and run the pre-trade checklist before your next session.
        </p>
      </CardContent>
    </Card>
  );
}
