import { getAllGlossaryTerms } from "@/features/glossary";
import { SIMULATOR_SCENARIOS } from "@/features/simulator";
import { getAllLessons } from "@/shared/content";
import type { CommandItem } from "@/features/command-palette/types";

const TOOL_ITEMS: CommandItem[] = [
  { id: "tool-home", kind: "tool", title: "Home", subtitle: "Dashboard", href: "/" },
  { id: "tool-learn", kind: "tool", title: "Learn", subtitle: "Curriculum overview", href: "/learn" },
  {
    id: "tool-liquidity-academy",
    kind: "tool",
    title: "Liquidity Academy",
    subtitle: "Interactive liquidity module",
    href: "/academy/liquidity",
  },
  {
    id: "tool-entry-models-academy",
    kind: "tool",
    title: "Entry Models Academy",
    subtitle: "How to enter with confirmation",
    href: "/academy/entry-models",
  },
  {
    id: "tool-market-structure-academy",
    kind: "tool",
    title: "Market Structure Academy",
    subtitle: "Interactive structure module",
    href: "/learn/market-structure",
  },
  {
    id: "tool-psychology-academy",
    kind: "tool",
    title: "Trading Psychology Academy",
    subtitle: "Emotions, discipline, and process",
    href: "/learn/psychology",
  },
  { id: "tool-simulator", kind: "tool", title: "Simulator", subtitle: "Practice scenarios", href: "/practice/simulator" },
  { id: "tool-journal", kind: "tool", title: "Journal", subtitle: "Trade reflections", href: "/journal" },
  { id: "tool-analytics", kind: "tool", title: "Analytics", subtitle: "Skill radar & trends", href: "/analytics" },
  {
    id: "tool-position-size",
    kind: "tool",
    title: "Position size calculator",
    subtitle: "Tool",
    href: "/tools/position-size",
  },
  { id: "tool-risk", kind: "tool", title: "Risk tools", subtitle: "Tool", href: "/tools/risk" },
  { id: "tool-glossary", kind: "tool", title: "Glossary", subtitle: "Term reference", href: "/glossary" },
  { id: "tool-achievements", kind: "tool", title: "Achievements", subtitle: "Badges & streak", href: "/achievements" },
  { id: "tool-leaderboard", kind: "tool", title: "Leaderboard", subtitle: "Process rankings", href: "/leaderboard" },
  { id: "tool-profile", kind: "tool", title: "Profile", subtitle: "Level, XP & missions", href: "/profile" },
];

/** Assembles the full searchable index once per palette session — lessons, glossary terms, scenarios, and static tool links. */
export function buildCommandIndex(): CommandItem[] {
  const lessons: CommandItem[] = getAllLessons().map((lesson) => ({
    id: `lesson-${lesson.id}`,
    kind: "lesson",
    title: lesson.title,
    subtitle: `Level ${lesson.level} lesson`,
    href: `/learn/${lesson.level}/${lesson.slug}`,
  }));

  const glossary: CommandItem[] = getAllGlossaryTerms().map((term) => ({
    id: `glossary-${term.id}`,
    kind: "glossary",
    title: term.term,
    subtitle: "Glossary term",
    href: `/glossary/${term.id}`,
  }));

  const scenarios: CommandItem[] = SIMULATOR_SCENARIOS.map((scenario) => ({
    id: `scenario-${scenario.id}`,
    kind: "scenario",
    title: scenario.title,
    subtitle: `Scenario · ${scenario.skillCategory}`,
    href: `/practice/simulator/${scenario.id}`,
  }));

  return [...lessons, ...glossary, ...scenarios, ...TOOL_ITEMS];
}

const MAX_EMPTY_QUERY_RESULTS = 8;
const MAX_RESULTS = 20;

export function filterCommandItems(items: readonly CommandItem[], query: string): CommandItem[] {
  const normalized = query.trim().toLowerCase();
  if (normalized === "") {
    return items.slice(0, MAX_EMPTY_QUERY_RESULTS);
  }
  return items
    .filter(
      (item) => item.title.toLowerCase().includes(normalized) || item.subtitle.toLowerCase().includes(normalized),
    )
    .slice(0, MAX_RESULTS);
}
