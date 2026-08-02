export interface GlossaryTerm {
  id: string;
  term: string;
  definition: string;
  relatedLessonIds: string[];
  relatedTermIds: string[];
}

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: "leverage",
    term: "Leverage",
    definition:
      "Borrowed exposure that lets a trader control a larger position than their margin alone would allow. Leverage magnifies both gains and losses by the same factor — it does not change win rate.",
    relatedLessonIds: ["l1-leverage"],
    relatedTermIds: ["liquidation"],
  },
  {
    id: "liquidation",
    term: "Liquidation",
    definition:
      "The forced closure of a leveraged position when losses erode margin below the exchange's maintenance requirement. Higher leverage means a smaller adverse move triggers it.",
    relatedLessonIds: ["l1-liquidation"],
    relatedTermIds: ["leverage"],
  },
  {
    id: "funding",
    term: "Funding Rate",
    definition:
      "A periodic payment exchanged between long and short perpetual futures holders that anchors the perpetual's price to spot. Positive funding means longs pay shorts; negative means shorts pay longs.",
    relatedLessonIds: ["l1-funding", "l1-how-futures-work"],
    relatedTermIds: [],
  },
  {
    id: "open-interest",
    term: "Open Interest",
    definition:
      "The total number of outstanding futures contracts not yet closed — a measure of exposure (a stock), distinct from volume, which measures trading activity (a flow).",
    relatedLessonIds: ["l1-open-interest"],
    relatedTermIds: [],
  },
  {
    id: "bos",
    term: "Break of Structure (BOS)",
    definition:
      "A close beyond a significant swing point in the direction of the prevailing trend — taught as confirmation that the trend is likely to continue.",
    relatedLessonIds: ["l2-break-of-structure"],
    relatedTermIds: ["choch", "hh", "ll"],
  },
  {
    id: "choch",
    term: "Change of Character (CHoCH)",
    definition:
      "An early structure break against the prevailing trend — often the first sign that a trend may be weakening. Taught as a caution flag, not confirmation of reversal on its own.",
    relatedLessonIds: ["l2-change-of-character"],
    relatedTermIds: ["bos"],
  },
  {
    id: "liquidity",
    term: "Liquidity",
    definition:
      "The availability of resting orders and stops near a price level. Price often gravitates toward liquidity pools above swing highs or below swing lows before reversing or continuing.",
    relatedLessonIds: ["l2-range"],
    relatedTermIds: ["hh", "ll"],
  },
  {
    id: "hh",
    term: "Higher High (HH)",
    definition: "A swing high that closes above the prior swing high — one half of the uptrend structure pattern.",
    relatedLessonIds: ["l2-higher-high-higher-low"],
    relatedTermIds: ["hl", "lh", "ll"],
  },
  {
    id: "hl",
    term: "Higher Low (HL)",
    definition: "A swing low that holds above the prior swing low — the other half of the uptrend structure pattern.",
    relatedLessonIds: ["l2-higher-high-higher-low"],
    relatedTermIds: ["hh", "lh", "ll"],
  },
  {
    id: "lh",
    term: "Lower High (LH)",
    definition: "A swing high that fails below the prior swing high — one half of the downtrend structure pattern.",
    relatedLessonIds: ["l2-lower-high-lower-low"],
    relatedTermIds: ["ll", "hh", "hl"],
  },
  {
    id: "ll",
    term: "Lower Low (LL)",
    definition: "A swing low that breaks beneath the prior swing low — the other half of the downtrend structure pattern.",
    relatedLessonIds: ["l2-lower-high-lower-low"],
    relatedTermIds: ["lh", "hh", "hl"],
  },
  {
    id: "risk-reward",
    term: "Risk-Reward Ratio (RR)",
    definition:
      "The ratio of potential profit to potential loss on a trade — reward divided by risk. Risking $100 to make $300 is a 3:1, or '3R', setup.",
    relatedLessonIds: [],
    relatedTermIds: ["position-size"],
  },
  {
    id: "position-size",
    term: "Position Size",
    definition:
      "The amount of an asset allocated to a trade, calculated so that a stop-loss hit equals the planned risk amount: risk amount divided by stop distance.",
    relatedLessonIds: [],
    relatedTermIds: ["risk-reward", "liquidation"],
  },
];

export function getAllGlossaryTerms(): GlossaryTerm[] {
  return GLOSSARY_TERMS;
}

export function getGlossaryTerm(id: string): GlossaryTerm | undefined {
  return GLOSSARY_TERMS.find((term) => term.id === id);
}
