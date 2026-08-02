"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { MistakeList } from "@/features/simulator/components/mistake-list";
import type { ClosedTrade, JournalDraft } from "@/features/simulator/types";
import type { ProcessScoreBreakdown } from "@/shared/scoring";

const BREAKDOWN_LABELS: Record<keyof ProcessScoreBreakdown, string> = {
  riskAdherence: "Risk adherence",
  planCompleteness: "Plan completeness",
  ruleCompliance: "Rule compliance",
  reviewDepth: "Review depth",
};

interface TradeScorecardProps {
  trade: ClosedTrade;
  scenarioId: string;
  onSaveToJournal?: (draft: JournalDraft) => void;
}

export function TradeScorecard({ trade, scenarioId, onSaveToJournal }: TradeScorecardProps) {
  function handleSaveToJournal() {
    onSaveToJournal?.({
      title: `${trade.side === "long" ? "Long" : "Short"} trade — score ${trade.processScore}`,
      body: `Entry ${trade.entry.toFixed(2)} → exit ${trade.exit.toFixed(2)}. P&L ${trade.pnl.toFixed(2)} (contextual only — process score is the primary grade).`,
      mistakeTags: trade.mistakes,
      scenarioId,
      processScore: trade.processScore,
    });
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-2">
        <CardTitle className="text-base">Trade scorecard</CardTitle>
        <Badge variant="outline">P&amp;L is contextual — process score is primary</Badge>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <div className="flex items-baseline gap-3">
          <span className="text-4xl font-semibold tabular-nums">{trade.processScore}</span>
          <span className="text-sm text-muted-foreground">/ 100 process score</span>
        </div>

        <div className="flex flex-col gap-3">
          {(Object.keys(BREAKDOWN_LABELS) as Array<keyof ProcessScoreBreakdown>).map((key) => (
            <div key={key} className="flex flex-col gap-1">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>{BREAKDOWN_LABELS[key]}</span>
                <span className="tabular-nums">{Math.round(trade.processScoreBreakdown[key])}</span>
              </div>
              <Progress value={trade.processScoreBreakdown[key]} />
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium text-foreground">Mistakes flagged</span>
          <MistakeList mistakes={trade.mistakes} />
        </div>

        <p className="text-xs text-muted-foreground">
          Simulated P&amp;L for reference: <span className="tabular-nums">{trade.pnl.toFixed(2)}</span>
        </p>

        {onSaveToJournal ? (
          <Button type="button" variant="outline" onClick={handleSaveToJournal}>
            Save to journal
          </Button>
        ) : null}
      </CardContent>
    </Card>
  );
}
