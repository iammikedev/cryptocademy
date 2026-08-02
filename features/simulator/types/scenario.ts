/**
 * Coarse skill grouping used by the scenario library filter — maps loosely
 * to curriculum levels 2 (structure), 6 (entries), 7 (risk), and 8 (psychology).
 */
export type ScenarioSkillCategory = "structure" | "entries" | "risk" | "psychology";

export interface Scenario {
  id: string;
  title: string;
  description: string;
  skillFocus: string;
  skillCategory: ScenarioSkillCategory;
  seed: number;
  startingEquity: number;
  maxDailyLossPercent: number;
  maxRiskPercent: number;
}
