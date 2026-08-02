/** Shared risk-management academy domain types. */

export type RiskSectionId =
  | "hero"
  | "capital-preservation"
  | "position-size"
  | "risk-calculator"
  | "risk-reward"
  | "probability"
  | "losing-streak"
  | "drawdown"
  | "leverage"
  | "psychology"
  | "daily-rules"
  | "expectancy"
  | "kelly"
  | "quiz"
  | "summary";

export interface RiskSectionMeta {
  id: RiskSectionId;
  title: string;
  shortTitle: string;
}

export interface RecoveryRow {
  lossPercent: number;
  neededGainPercent: number;
}

export interface PositionSizeInput {
  accountBalance: number;
  riskPercent: number;
  entryPrice: number;
  stopPrice: number;
  leverage: number;
  contractSize?: number;
}

export interface PositionSizeResult {
  dollarRisk: number;
  riskDistance: number;
  positionSize: number;
  contracts: number;
  liquidationEstimate: number;
  marginUsed: number;
  notional: number;
  isValid: boolean;
}

export interface RiskBudgetInput {
  balance: number;
  riskPercent: number;
  tradesPerDay: number;
  maxDailyLossPercent: number;
  winRate: number;
  expectedRr: number;
}

export interface RiskBudgetResult {
  maxDailyRisk: number;
  weeklyRisk: number;
  monthlyRisk: number;
  capitalAtRisk: number;
  maxTradesFromDailyCap: number;
  expectedDailyEdge: number;
}

export interface ExpectancyInput {
  winRate: number;
  averageWin: number;
  averageLoss: number;
  averageRr: number;
}

export interface ExpectancyResult {
  expectancy: number;
  expectancyR: number;
  breakEvenWinRate: number;
  isPositive: boolean;
}

export interface KellyInput {
  winRate: number;
  rewardRisk: number;
}

export interface KellyResult {
  fullKelly: number;
  halfKelly: number;
  quarterKelly: number;
  recommended: number;
  isValid: boolean;
}

export interface MonteCarloTrade {
  index: number;
  won: boolean;
  rMultiple: number;
  equity: number;
}

export interface MonteCarloResult {
  trades: MonteCarloTrade[];
  equityCurve: number[];
  wins: number;
  losses: number;
  finalEquity: number;
  maxDrawdownPercent: number;
  expectedGrowthPercent: number;
}

export interface LosingStreakStats {
  winRate: number;
  expectedStreak: number;
  pStreak5: number;
  pStreak7: number;
  pStreak10: number;
  sampleMaxStreak: number;
  sampleStreaks: number[];
}

export interface DrawdownPoint {
  trade: number;
  equity: number;
  drawdownPercent: number;
}

export interface LiquidationSnapshot {
  leverage: number;
  marginPercent: number;
  liquidationDistancePercent: number;
  riskLevel: "low" | "moderate" | "high" | "extreme";
}

export interface PsychologyCard {
  id: string;
  title: string;
  icon: "fear" | "greed" | "hope" | "fomo" | "revenge" | "tilt";
  symptoms: string[];
  cause: string;
  recovery: string;
}

export interface DailyRule {
  id: string;
  label: string;
  description: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: readonly [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explain: string;
}

export interface RiskProgressState {
  completedSectionIds: RiskSectionId[];
  quizScore: number | null;
  quizPassed: boolean;
  checklistCompleted: string[];
  lastVisitIso: string | null;
}
