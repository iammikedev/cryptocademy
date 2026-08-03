export type LevelTitle =
  | "Rookie"
  | "Novice"
  | "Student"
  | "Trader"
  | "Advanced Trader"
  | "Professional"
  | "Market Technician"
  | "Risk Manager"
  | "Market Wizard"
  | "Elite Trader";

export interface LevelUnlocks {
  themes: string[];
  simulations: string[];
  lessons: string[];
  profileBorder: string;
  achievements: string[];
}

export interface LevelDefinition {
  level: number;
  title: LevelTitle;
  /** Cumulative XP required to reach this level (from 0). */
  requiredXP: number;
  reward: string;
  unlocks: LevelUnlocks;
}

export interface LevelProgress {
  level: number;
  title: LevelTitle;
  xp: number;
  /** XP into the current level band. */
  xpIntoLevel: number;
  /** XP needed to reach the next level from current band start. */
  xpForNextLevel: number;
  /** 0–1 progress within the current level. */
  progress: number;
  nextLevel: LevelDefinition | null;
  unlocks: LevelUnlocks;
}
