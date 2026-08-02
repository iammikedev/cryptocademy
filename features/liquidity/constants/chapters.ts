import type { ChapterDef, ChapterId } from "../types";

export const LIQUIDITY_CHAPTERS: readonly ChapterDef[] = [
  {
    id: "overview",
    number: 0,
    title: "Overview",
    shortTitle: "Overview",
    subtitle: "What you will see, not just read.",
    kind: "overview",
    minutes: 2,
  },
  {
    id: "what-is-liquidity",
    number: 1,
    title: "What is Liquidity",
    shortTitle: "Liquidity",
    subtitle: "Orders waiting — fuel for price.",
    kind: "visual",
    minutes: 4,
  },
  {
    id: "buy-side",
    number: 2,
    title: "Buy-side Liquidity",
    shortTitle: "Buy-side",
    subtitle: "Stops and buy-stops above highs.",
    kind: "timeline",
    minutes: 5,
  },
  {
    id: "sell-side",
    number: 3,
    title: "Sell-side Liquidity",
    shortTitle: "Sell-side",
    subtitle: "Stops and sell-stops below lows.",
    kind: "timeline",
    minutes: 5,
  },
  {
    id: "equal-highs",
    number: 4,
    title: "Equal Highs",
    shortTitle: "Equal Highs",
    subtitle: "Click where liquidity pools.",
    kind: "click",
    minutes: 4,
  },
  {
    id: "equal-lows",
    number: 5,
    title: "Equal Lows",
    shortTitle: "Equal Lows",
    subtitle: "Find the sell-side magnet.",
    kind: "click",
    minutes: 4,
  },
  {
    id: "stop-hunts",
    number: 6,
    title: "Stop Hunts",
    shortTitle: "Stop Hunts",
    subtitle: "Five phases from bait to reverse.",
    kind: "phases",
    minutes: 6,
  },
  {
    id: "liquidity-sweeps",
    number: 7,
    title: "Liquidity Sweeps",
    shortTitle: "Sweeps",
    subtitle: "Trigger a sweep and watch price react.",
    kind: "simulator",
    minutes: 5,
  },
  {
    id: "grab-vs-breakout",
    number: 8,
    title: "Liquidity Grab vs Breakout",
    shortTitle: "Grab vs Break",
    subtitle: "Same look — different close.",
    kind: "split",
    minutes: 5,
  },
  {
    id: "real-examples",
    number: 9,
    title: "Real Trade Examples",
    shortTitle: "Examples",
    subtitle: "Before · During · After on popular pairs.",
    kind: "scenarios",
    minutes: 6,
  },
  {
    id: "quiz",
    number: 10,
    title: "Quiz",
    shortTitle: "Quiz",
    subtitle: "Prove you can spot liquidity.",
    kind: "quiz",
    minutes: 5,
  },
  {
    id: "summary",
    number: 11,
    title: "Summary",
    shortTitle: "Summary",
    subtitle: "Rules, cheat sheet, next steps.",
    kind: "summary",
    minutes: 3,
  },
] as const;

export const CHAPTER_ORDER: readonly ChapterId[] = LIQUIDITY_CHAPTERS.map((c) => c.id);

export function getChapterById(id: ChapterId): ChapterDef | undefined {
  return LIQUIDITY_CHAPTERS.find((c) => c.id === id);
}

export function getNextChapter(id: ChapterId): ChapterDef | undefined {
  const index = LIQUIDITY_CHAPTERS.findIndex((c) => c.id === id);
  if (index < 0) return undefined;
  return LIQUIDITY_CHAPTERS[index + 1];
}

export function getPrevChapter(id: ChapterId): ChapterDef | undefined {
  const index = LIQUIDITY_CHAPTERS.findIndex((c) => c.id === id);
  if (index <= 0) return undefined;
  return LIQUIDITY_CHAPTERS[index - 1];
}

export const QUIZ_PASS_THRESHOLD = 0.7;
export const MODULE_XP_BONUS = 150;
