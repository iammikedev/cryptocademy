/**
 * Canned, curriculum-bound answers for the tutor chat. This is intentionally NOT a live model —
 * matching against `keywords` and returning a fixed answer guarantees the tutor never produces
 * trade entries, price predictions, or anything outside the taught concepts.
 */
export interface CurriculumAnswer {
  id: string;
  topic: string;
  keywords: string[];
  exampleQuestion: string;
  answer: string;
}

export const CURRICULUM_ANSWERS: CurriculumAnswer[] = [
  {
    id: "risk",
    topic: "Risk & position sizing",
    keywords: ["risk", "position size", "position-size", "sizing", "how much should i", "risk per trade"],
    exampleQuestion: "How do I think about risk per trade?",
    answer:
      "Risk is sized before entry, not after. A common approach taught here: decide the percentage " +
      "of the account you're willing to risk on one idea (often 1-2%), find your stop distance from " +
      "the setup's invalidation point, then size the position so a stop-out equals that risk amount — " +
      "not the other way around. Try the position-size calculator under Tools to see this in numbers.",
  },
  {
    id: "process",
    topic: "Trading process & discipline",
    keywords: ["process", "discipline", "routine", "checklist", "plan", "journal"],
    exampleQuestion: "What does a good trading process look like?",
    answer:
      "A repeatable process beats a good prediction. The curriculum frames it as: pre-market analysis " +
      "→ a written checklist before entry → sizing risk before entry → logging the trade in the journal " +
      "afterward, regardless of outcome. The Journal and Analytics sections exist to help you see your " +
      "own process patterns over time, not just your P&L.",
  },
  {
    id: "liquidation",
    topic: "Liquidation",
    keywords: ["liquidation", "liquidated", "margin call", "get liquidated"],
    exampleQuestion: "What causes liquidation?",
    answer:
      "Liquidation is a forced close of a leveraged position when losses erode its margin below the " +
      "exchange's maintenance requirement. Higher leverage shortens the price distance needed to reach " +
      "that point — it doesn't increase your profit potential per dollar risked, it reduces your room " +
      "for the market to move against you. See the Liquidation lesson in Level 1 for the full walkthrough.",
  },
  {
    id: "bos",
    topic: "Break of Structure (BOS)",
    keywords: ["bos", "break of structure", "market structure"],
    exampleQuestion: "What is a break of structure?",
    answer:
      "A break of structure (BOS) is a close beyond the most recent significant swing high (in an " +
      "uptrend) or swing low (in a downtrend), confirming the prevailing trend is continuing. It's " +
      "taught as a stronger continuation signal than a change of character (CHoCH), which instead " +
      "flags an early, counter-trend warning. See the market structure lessons for chart examples.",
  },
  {
    id: "choch",
    topic: "Change of Character (CHoCH)",
    keywords: ["choch", "change of character"],
    exampleQuestion: "How is CHoCH different from BOS?",
    answer:
      "A change of character (CHoCH) is an early structure break against the prevailing trend — in an " +
      "uptrend, a close below a recent higher low. It's a caution flag that structure may be shifting, " +
      "not a guaranteed reversal, and is considered a weaker, earlier signal than a BOS.",
  },
  {
    id: "daily-loss",
    topic: "Max daily loss",
    keywords: ["daily loss", "daily limit", "stop trading", "revenge trading", "tilt"],
    exampleQuestion: "Why set a max daily loss?",
    answer:
      "A per-trade stop protects one position; a daily loss limit protects the account from a string " +
      "of losses compounding on a bad day. Setting the cap before the session starts removes that " +
      "decision from a moment when judgment may already be impaired — the curriculum treats hitting " +
      "the cap as a signal to stop and review, not a failure.",
  },
  {
    id: "leverage",
    topic: "Leverage",
    keywords: ["leverage", "leveraged"],
    exampleQuestion: "What does leverage actually change?",
    answer:
      "Leverage changes how much margin backs a position relative to its notional size — it amplifies " +
      "both gains and losses, and shortens the distance to liquidation. It doesn't change the " +
      "underlying market move; it changes how much of that move your margin can absorb.",
  },
];

/** Finds the first curriculum answer whose keywords appear in the user's message. */
export function findCurriculumAnswer(message: string): CurriculumAnswer | null {
  const normalized = message.toLowerCase();
  return (
    CURRICULUM_ANSWERS.find((entry) => entry.keywords.some((keyword) => normalized.includes(keyword))) ?? null
  );
}
