import type { LessonManifest } from "@/shared/content/lesson-schema";

export const tradeChecklistLesson: LessonManifest = {
  id: "l9-trade-checklist",
  slug: "trade-checklist",
  level: 9,
  title: "The Trade Checklist",
  summary:
    "Use a short pre-trade checklist as a gate, not a suggestion — the same four questions, every single trade, before risk goes on.",
  objectives: [
    "Explain why a checklist works even when every point on it feels 'obvious' in the moment",
    "List the four checks a pre-trade checklist should always cover",
    "Practice treating an incomplete checklist as a hard 'no trade', not a soft reminder",
  ],
  termIds: ["position-size"],
  estimatedMinutes: 7,
  steps: [
    {
      id: "concept-checklist-intro",
      type: "concept",
      title: "Checklists exist for exactly the trades that skip them",
      body: "A checklist feels unnecessary on a clean, obvious setup — and that's precisely when it's skipped, and precisely when a missing stop or oversized risk sneaks through. Pilots run a pre-flight checklist on routine flights, not just emergencies, because skipping it 'this one time' is how mistakes compound.",
    },
    {
      id: "concept-checklist-four",
      type: "concept",
      title: "The four non-negotiables",
      body: "At minimum: (1) bias is defined, (2) invalidation — the stop level — is set, (3) risk % is at or below the scenario/account max, and (4) there's an explicit intent to place the stop immediately. If any of the four is missing, the trade doesn't go on — no exceptions for 'obvious' setups.",
    },
    {
      id: "interactive-checklist-run",
      type: "interactive",
      title: "Run the checklist",
      instructions: "Before this setup, confirm each checklist item mentally: bias, invalidation, risk, and stop intent.",
      chartScenarioId: "l9-trade-checklist-run",
    },
    {
      id: "quiz-checklist-check",
      type: "quiz",
      title: "Quick check",
      prompt: "A setup looks textbook-perfect, so a trader skips confirming the risk % is within the scenario max. What's wrong with that reasoning?",
      choices: [
        { id: "a", label: "Nothing — a great setup justifies skipping the checklist", correct: false },
        { id: "b", label: "The checklist protects against exactly this kind of overconfidence", correct: true },
        { id: "c", label: "The checklist only matters for bad setups", correct: false },
      ],
      explanation:
        "Overconfidence on a 'perfect' setup is one of the most common reasons risk checks get skipped — which is exactly why the checklist should apply to every trade, not just the shaky ones.",
    },
    {
      id: "reflect-checklist",
      type: "reflect",
      title: "Reflect",
      prompt: "Think of a trade where you skipped a checklist item because the setup felt obvious. What happened, and would running the full checklist have changed your entry?",
    },
    {
      id: "bridge-checklist-practice",
      type: "practice-bridge",
      title: "Try it in the simulator",
      description: "The order ticket now gates on the pre-trade checklist — complete every item before you can open a trade.",
      scenarioId: "breakout-follow-through",
    },
  ],
};
