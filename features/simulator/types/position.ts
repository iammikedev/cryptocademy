import type { MistakeTag, ProcessScoreBreakdown } from "@/shared/scoring";

export type OrderSide = "long" | "short";

export interface Position {
  id: string;
  side: OrderSide;
  entry: number;
  stop: number | null;
  takeProfit: number | null;
  size: number;
  riskPercent: number;
  openedAt: number;
}

export interface PendingPlan {
  bias: OrderSide | null;
  invalidation: number | null;
  riskPercent: number | null;
}

export type SimulatorStatus = "idle" | "planning" | "trading" | "halted" | "debrief";

/**
 * Plain payload the simulator hands off when the trader saves a debrief to
 * the journal. Kept feature-agnostic so the simulator never imports the
 * journal feature directly — the app-level page adapts this into a
 * `JournalEntry`.
 */
export interface JournalDraft {
  title: string;
  body: string;
  mistakeTags: MistakeTag[];
  scenarioId: string;
  processScore: number;
}

export interface ClosedTrade {
  id: string;
  side: OrderSide;
  entry: number;
  exit: number;
  stop: number | null;
  takeProfit: number | null;
  size: number;
  pnl: number;
  riskPercent: number;
  hadStop: boolean;
  hadPlan: boolean;
  processScore: number;
  processScoreBreakdown: ProcessScoreBreakdown;
  mistakes: MistakeTag[];
  closedAt: number;
}
