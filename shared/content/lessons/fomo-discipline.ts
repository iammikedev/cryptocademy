import type { LessonManifest } from "@/shared/content/lesson-schema";

export const fomoDisciplineLesson: LessonManifest = {
  id: "l8-fomo-discipline",
  slug: "fomo-discipline",
  level: 8,
  title: "FOMO and Discipline",
  summary:
    "Build the discipline to let a move go when it's already extended, instead of chasing an entry with no defined risk left.",
  objectives: [
    "Explain why a FOMO entry usually has the worst risk-reward of any entry type",
    "Recognize the internal narrative that precedes a FOMO chase",
    "Practice substituting a 'wait for the next setup' rule for a chase impulse",
  ],
  termIds: ["risk-reward"],
  estimatedMinutes: 7,
  steps: [
    {
      id: "concept-fomo-intro",
      type: "concept",
      title: "Why FOMO entries are structurally bad",
      body: "FOMO — fear of missing out — pushes a trader to enter a move that's already extended, often far from any recent structure. That means the stop has to be either uncomfortably wide or dangerously tight relative to the entry, and the reward left on the table is usually smaller than the risk taken to chase it.",
    },
    {
      id: "concept-fomo-narrative",
      type: "concept",
      title: "The narrative that drives it",
      body: "FOMO usually sounds like 'this is going to keep going without me' or 'I already missed the good entry, I have to get in now.' Noticing that specific narrative — not just the general anxiety — makes it easier to catch before it turns into a click.",
    },
    {
      id: "interactive-fomo-spot",
      type: "interactive",
      title: "Spot the extended move",
      instructions: "Identify the point in the move where entering would be chasing rather than participating in a fresh setup.",
      chartScenarioId: "l8-fomo-discipline-spot",
    },
    {
      id: "quiz-fomo-check",
      type: "quiz",
      title: "Quick check",
      prompt: "What is the most reliable fix for a FOMO impulse in the moment?",
      choices: [
        { id: "a", label: "Enter with a smaller size so it 'doesn't matter as much'", correct: false },
        { id: "b", label: "Wait for the next fresh setup with a defined entry, stop, and target", correct: true },
        { id: "c", label: "Enter now and set the stop after, once things calm down", correct: false },
      ],
      explanation:
        "Smaller size doesn't fix an undefined-risk entry, and setting a stop after entry defeats the purpose of planning. Waiting for the next real setup is the only fix that preserves process.",
    },
    {
      id: "reflect-fomo",
      type: "reflect",
      title: "Reflect",
      prompt: "Recall your last FOMO entry. What was the internal narrative right before you clicked, and what setup did you skip waiting for?",
    },
    {
      id: "bridge-fomo-practice",
      type: "practice-bridge",
      title: "Try it in the simulator",
      description: "Watch an extended move tempt an entry and practice waiting for your own setup instead.",
      scenarioId: "fomo-chase",
    },
  ],
};
