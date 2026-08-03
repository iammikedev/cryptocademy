import type { LevelDefinition } from "@/features/progress/types/level";

/**
 * Cumulative XP thresholds. Level 1 starts at 0 XP.
 * Curve is gentle early, steeper later — Duolingo-style pacing.
 */
export const LEVEL_DEFINITIONS: readonly LevelDefinition[] = [
  {
    level: 1,
    title: "Rookie",
    requiredXP: 0,
    reward: "Starter theme + Rookie border",
    unlocks: {
      themes: ["default-dark"],
      simulations: ["intro-range"],
      lessons: ["level-1"],
      profileBorder: "border-rookie",
      achievements: ["first-steps"],
    },
  },
  {
    level: 2,
    title: "Novice",
    requiredXP: 200,
    reward: "Novice theme + basic simulations",
    unlocks: {
      themes: ["slate-ember"],
      simulations: ["trend-continuation"],
      lessons: ["level-2"],
      profileBorder: "border-novice",
      achievements: ["first-trade"],
    },
  },
  {
    level: 3,
    title: "Student",
    requiredXP: 500,
    reward: "Student lessons pack",
    unlocks: {
      themes: ["ocean-depth"],
      simulations: ["liquidity-sweep-basic"],
      lessons: ["level-3"],
      profileBorder: "border-student",
      achievements: ["trend-hunter"],
    },
  },
  {
    level: 4,
    title: "Trader",
    requiredXP: 1_000,
    reward: "Trader profile border",
    unlocks: {
      themes: ["terminal-green"],
      simulations: ["risk-discipline"],
      lessons: ["level-4"],
      profileBorder: "border-trader",
      achievements: ["risk-manager"],
    },
  },
  {
    level: 5,
    title: "Advanced Trader",
    requiredXP: 1_800,
    reward: "Advanced simulation suite",
    unlocks: {
      themes: ["violet-void"],
      simulations: ["multi-tf-structure"],
      lessons: ["level-5"],
      profileBorder: "border-advanced",
      achievements: ["patient-trader"],
    },
  },
  {
    level: 6,
    title: "Professional",
    requiredXP: 3_000,
    reward: "Professional theme + journal insights",
    unlocks: {
      themes: ["carbon-gold"],
      simulations: ["session-open"],
      lessons: ["level-6"],
      profileBorder: "border-professional",
      achievements: ["liquidity-hunter"],
    },
  },
  {
    level: 7,
    title: "Market Technician",
    requiredXP: 4_500,
    reward: "Technician chart overlays",
    unlocks: {
      themes: ["blueprint"],
      simulations: ["bos-choch-lab"],
      lessons: ["level-7"],
      profileBorder: "border-technician",
      achievements: ["perfect-week"],
    },
  },
  {
    level: 8,
    title: "Risk Manager",
    requiredXP: 6_500,
    reward: "Risk Manager border + checklist presets",
    unlocks: {
      themes: ["amber-risk"],
      simulations: ["drawdown-control"],
      lessons: ["level-8"],
      profileBorder: "border-risk-manager",
      achievements: ["cold-blooded", "discipline-master"],
    },
  },
  {
    level: 9,
    title: "Market Wizard",
    requiredXP: 9_000,
    reward: "Wizard theme + secret mission track",
    unlocks: {
      themes: ["aurora"],
      simulations: ["wizard-replay"],
      lessons: ["level-9"],
      profileBorder: "border-wizard",
      achievements: ["diamond-hands"],
    },
  },
  {
    level: 10,
    title: "Elite Trader",
    requiredXP: 12_000,
    reward: "Elite border + Academy completion path",
    unlocks: {
      themes: ["elite-obsidian"],
      simulations: ["elite-gauntlet"],
      lessons: ["level-10"],
      profileBorder: "border-elite",
      achievements: ["professional"],
    },
  },
] as const;

export function getLevelDefinition(level: number): LevelDefinition | undefined {
  return LEVEL_DEFINITIONS.find((entry) => entry.level === level);
}
