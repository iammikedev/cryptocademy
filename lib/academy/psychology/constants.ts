import type {
  EmotionDefinition,
  MindsetPair,
  PsychologySectionMeta,
  TradingRule,
} from "@/types/psychology";

export const PSYCHOLOGY_THEME = {
  background: "#07090D",
  card: "#10151C",
  accent: "#4ADE80",
  danger: "#EF4444",
  warning: "#FACC15",
  blue: "#3B82F6",
  violet: "#A78BFA",
  cyan: "#22D3EE",
} as const;

export const PSYCHOLOGY_SECTIONS: readonly PsychologySectionMeta[] = [
  { id: "hero", title: "Trading Psychology", shortTitle: "Hero" },
  { id: "emotion-wheel", title: "Emotion Wheel", shortTitle: "Wheel" },
  { id: "timeline", title: "Trading Timeline", shortTitle: "Timeline" },
  { id: "emotion-simulator", title: "Emotion Simulator", shortTitle: "Emotions" },
  { id: "decision-simulator", title: "Decision Simulator", shortTitle: "Decisions" },
  { id: "fomo-animation", title: "FOMO Animation", shortTitle: "FOMO" },
  { id: "revenge-trading", title: "Revenge Trading", shortTitle: "Revenge" },
  { id: "professional-mindset", title: "Professional Mindset", shortTitle: "Mindset" },
  { id: "rules-builder", title: "Rules Builder", shortTitle: "Rules" },
  { id: "journal", title: "Psychology Journal", shortTitle: "Journal" },
  { id: "reflection", title: "Reflection Dashboard", shortTitle: "Reflect" },
  { id: "breathing", title: "Breathing Reset", shortTitle: "Breathe" },
  { id: "final-challenge", title: "Final Challenge", shortTitle: "Challenge" },
] as const;

export const EMOTIONS: readonly EmotionDefinition[] = [
  {
    id: "fear",
    label: "Fear",
    hue: 0,
    definition:
      "Anticipatory pain that shrinks your process — exits too early, skips valid setups, or freezes when the plan says act.",
    symptoms: [
      "Cutting winners before plan targets",
      "Skipping A+ setups after a loss",
      "Tightening stops mid-trade without a rule",
    ],
    typicalThoughts: [
      "What if it reverses right now?",
      "I cannot take another loss today.",
      "Maybe I should just sit this one out.",
    ],
    badDecisions: [
      "Closing a valid trade for micro-profits",
      "Moving stop closer out of anxiety",
      "Avoiding size that fits your risk plan",
    ],
    professionalHabits: [
      "Pre-define stop and target before entry",
      "Risk a fixed percent so one loss is survivable",
      "Journal process quality, not just P&L",
    ],
    lessonSummary:
      "Fear is information about uncertainty — not a signal to abandon a tested edge. Size so fear stays manageable.",
  },
  {
    id: "greed",
    label: "Greed",
    hue: 45,
    definition:
      "The urge to extract more than the setup offers — oversized risk, chased entries, and targets that ignore structure.",
    symptoms: [
      "Adding size after a win streak",
      "Removing take-profits mid-move",
      "Entering late because 'it will keep going'",
    ],
    typicalThoughts: [
      "I am on fire — time to press.",
      "If I hold a bit longer I can double it.",
      "This is the big one.",
    ],
    badDecisions: [
      "Doubling risk after consecutive wins",
      "Chasing breakouts without confirmation",
      "Ignoring planned scale-outs",
    ],
    professionalHabits: [
      "Hard cap risk per trade and per day",
      "Bank a portion of profits on a schedule",
      "Treat hot streaks as variance, not genius",
    ],
    lessonSummary:
      "Greed confuses short-term luck with durable skill. Pros protect the process that generated the win.",
  },
  {
    id: "fomo",
    label: "FOMO",
    hue: 280,
    definition:
      "Fear of missing a move — entering late, chasing candles, and treating every pump as a personal opportunity cost.",
    symptoms: [
      "Market orders into extended candles",
      "Skipping checklist when price is moving",
      "Refreshing charts compulsively after missing a move",
    ],
    typicalThoughts: [
      "Everyone else is making money.",
      "If I wait I will miss it forever.",
      "Just this once without confirmation.",
    ],
    badDecisions: [
      "Buying the top of a stop-hunt wick",
      "Entering against your timeframe bias",
      "Using higher leverage to 'catch up'",
    ],
    professionalHabits: [
      "Write 'missed trades' as process wins when rules blocked them",
      "Wait for pullbacks or retests on your plan",
      "Limit screen time outside session windows",
    ],
    lessonSummary:
      "Markets produce infinite setups. Missing one is cheaper than buying someone else's exit liquidity.",
  },
  {
    id: "revenge",
    label: "Revenge",
    hue: 10,
    definition:
      "Trying to force the market to repay a loss — often with larger size, looser criteria, and compressed decision time.",
    symptoms: [
      "Clicking buy/sell within seconds of a loss",
      "Increasing size to 'get flat faster'",
      "Ignoring daily loss limits",
    ],
    typicalThoughts: [
      "I will make it back on the next one.",
      "The market owes me.",
      "I cannot end the day red.",
    ],
    badDecisions: [
      "Immediate re-entry without a new setup",
      "Averaging into a broken thesis",
      "Trading through tilt with elevated leverage",
    ],
    professionalHabits: [
      "Hard stop after N losses or X% daily drawdown",
      "Mandatory cool-down timer after a stop-out",
      "Separate 'review' from 'trade' modes",
    ],
    lessonSummary:
      "Revenge trading compounds variance by abandoning the process that keeps losses bounded.",
  },
  {
    id: "hope",
    label: "Hope",
    hue: 200,
    definition:
      "Substituting wishful thinking for invalidation — holding losers past the stop because 'it might come back.'",
    symptoms: [
      "Disabling or widening stops",
      "Averaging down without a plan",
      "Refreshing news for a bailout narrative",
    ],
    typicalThoughts: [
      "It always comes back eventually.",
      "Just a little more room.",
      "I am not wrong — the market is early.",
    ],
    badDecisions: [
      "Moving stop farther from entry",
      "Turning a day trade into a multi-day baghold",
      "Ignoring structure breaks that invalidate the thesis",
    ],
    professionalHabits: [
      "Define invalidation before entry and obey it",
      "Size so a full stop is emotionally acceptable",
      "Review hope trades as process failures regardless of recovery",
    ],
    lessonSummary:
      "Hope is not a risk-management tool. Invalidation exists so capital survives wrong ideas.",
  },
  {
    id: "overconfidence",
    label: "Overconfidence",
    hue: 160,
    definition:
      "Inflating skill from a short sample of wins — looser filters, bigger size, and dismissing risk as optional.",
    symptoms: [
      "Skipping checklist after a green week",
      "Trading unfamiliar setups because 'I have feel'",
      "Mocking risk rules as 'for beginners'",
    ],
    typicalThoughts: [
      "I have this market figured out.",
      "My read is better than the plan.",
      "Risk rules would only slow me down.",
    ],
    badDecisions: [
      "Oversizing because conviction feels high",
      "Trading news without a prepared scenario",
      "Ignoring conflicting higher-timeframe structure",
    ],
    professionalHabits: [
      "Keep size constant regardless of recent P&L",
      "Require the same checklist every session",
      "Review losers with the same rigor as winners",
    ],
    lessonSummary:
      "Confidence without process is leverage on luck. Pros keep rules when they feel most 'right.'",
  },
  {
    id: "impatience",
    label: "Impatience",
    hue: 30,
    definition:
      "Forcing action when the setup is incomplete — boredom entries, early triggers, and session overtrading.",
    symptoms: [
      "Entering before confirmation candle closes",
      "Taking B-setups to stay busy",
      "Increasing trade count as the day goes quiet",
    ],
    typicalThoughts: [
      "Nothing is happening — I need a trade.",
      "Close enough to my level.",
      "I will tweak the plan just this once.",
    ],
    badDecisions: [
      "Front-running your own levels",
      "Trading low-liquidity chop",
      "Abandoning higher-timeframe bias for noise",
    ],
    professionalHabits: [
      "Define maximum trades per day in advance",
      "Use alerts instead of staring at every tick",
      "Treat waiting as active professional work",
    ],
    lessonSummary:
      "Impatience taxes edge with noise trades. Sitting on hands is a position.",
  },
  {
    id: "discipline",
    label: "Discipline",
    hue: 140,
    definition:
      "Executing the plan when emotions argue otherwise — sizing, timing, and exits aligned with pre-committed rules.",
    symptoms: [
      "Following checklist even after a loss",
      "Skipping trades that fail filters",
      "Stopping when daily risk is spent",
    ],
    typicalThoughts: [
      "Does this match my plan?",
      "My job is process, not prediction.",
      "I can miss this and still win the month.",
    ],
    badDecisions: [
      "Rarely — but rigidity without review can miss regime change",
      "Following a broken plan without periodic audit",
    ],
    professionalHabits: [
      "Written rules reviewed weekly",
      "Session debrief focused on rule adherence",
      "Environment design that reduces impulsive clicks",
    ],
    lessonSummary:
      "Discipline is the operating system. Emotions still appear — they no longer drive order flow.",
  },
  {
    id: "acceptance",
    label: "Acceptance",
    hue: 190,
    definition:
      "Allowing uncertainty and loss as inherent to the game — freeing attention for the next high-quality decision.",
    symptoms: [
      "Logging a loss without spiral",
      "Updating thesis when structure changes",
      "Ending the session when the edge is gone",
    ],
    typicalThoughts: [
      "Losses are tuition when process was followed.",
      "I do not need to be right this trade.",
      "The distribution includes drawdowns.",
    ],
    badDecisions: [
      "Passive acceptance of a broken strategy without review",
      "Confusing acceptance with apathy about risk leaks",
    ],
    professionalHabits: [
      "Separate outcome from execution quality",
      "Scheduled strategy reviews, not mid-trade reinvention",
      "Recovery rituals after drawdowns",
    ],
    lessonSummary:
      "Acceptance is not giving up — it is refusing to fight probability with ego.",
  },
  {
    id: "calm",
    label: "Calm",
    hue: 175,
    definition:
      "A regulated nervous system state where attention stays on levels, risk, and process rather than P&L flicker.",
    symptoms: [
      "Steady breathing during open risk",
      "Clear recall of plan mid-trade",
      "Ability to wait without agitation",
    ],
    typicalThoughts: [
      "I am watching the plan unfold.",
      "Volatility is expected.",
      "Next action is already defined.",
    ],
    badDecisions: [
      "Mistaking numbness for calm and missing real invalidation",
      "Over-calming into indecision on valid signals",
    ],
    professionalHabits: [
      "Pre-session routine (sleep, hydrate, reset)",
      "Breathing or brief reset after stop-outs",
      "Reduce caffeine/stimuli when already elevated",
    ],
    lessonSummary:
      "Calm is a performance state you can train — not the absence of emotion, but the presence of control.",
  },
] as const;

export const TIMELINE_CHOICES = [
  { id: "close", label: "Close" },
  { id: "hold", label: "Hold" },
  { id: "move-stop", label: "Move Stop" },
  { id: "average-down", label: "Average Down" },
  { id: "wait", label: "Wait" },
] as const;

export const MINDSET_PAIRS: readonly MindsetPair[] = [
  {
    id: "win",
    amateur: "I need to win.",
    professional: "I need to follow my plan.",
    theme: "Outcome vs process",
  },
  {
    id: "recover",
    amateur: "I'll make it back.",
    professional: "I'll wait for my edge.",
    theme: "Recovery impulse",
  },
  {
    id: "miss",
    amateur: "I can't miss this.",
    professional: "Another opportunity will come.",
    theme: "Scarcity vs abundance",
  },
  {
    id: "right",
    amateur: "I have to be right.",
    professional: "I have to manage risk.",
    theme: "Ego vs survival",
  },
  {
    id: "action",
    amateur: "I need to do something.",
    professional: "Doing nothing can be the trade.",
    theme: "Action bias",
  },
  {
    id: "streak",
    amateur: "I'm hot — size up.",
    professional: "Variance is loud — size stays.",
    theme: "Streak illusion",
  },
  {
    id: "news",
    amateur: "This headline changes everything.",
    professional: "Does this fit a prepared scenario?",
    theme: "Narrative risk",
  },
  {
    id: "stop",
    amateur: "Give it more room.",
    professional: "Invalidation is non-negotiable.",
    theme: "Stop integrity",
  },
] as const;

export const DEFAULT_TRADING_RULES: TradingRule[] = [
  {
    id: "rule-max-trades",
    ruleId: "max-trades",
    label: "Maximum trades / day",
    description: "Cap discretionary entries to protect decision quality.",
    enabled: true,
    value: "3",
  },
  {
    id: "rule-max-daily-loss",
    ruleId: "max-daily-loss",
    label: "Maximum daily loss",
    description: "Hard stop for the session when risk budget is spent.",
    enabled: true,
    value: "2%",
  },
  {
    id: "rule-max-leverage",
    ruleId: "max-leverage",
    label: "Maximum leverage",
    description: "Upper bound on leverage regardless of conviction.",
    enabled: true,
    value: "5x",
  },
  {
    id: "rule-min-rr",
    ruleId: "min-rr",
    label: "Minimum R:R",
    description: "Skip setups that do not clear your reward/risk floor.",
    enabled: true,
    value: "1.5",
  },
  {
    id: "rule-news-filter",
    ruleId: "news-filter",
    label: "News filter",
    description: "No new risk within a defined window of high-impact events.",
    enabled: true,
    value: "30m",
  },
  {
    id: "rule-sleep-check",
    ruleId: "sleep-check",
    label: "Sleep check",
    description: "Do not trade if sleep is below your personal minimum.",
    enabled: true,
    value: "6h",
  },
  {
    id: "rule-emotional-check",
    ruleId: "emotional-check",
    label: "Emotional check",
    description: "Rate stress before session; pause if above threshold.",
    enabled: true,
    value: "≤6/10",
  },
  {
    id: "rule-hydration",
    ruleId: "hydration",
    label: "Hydration",
    description: "Basic physiological readiness before screen time.",
    enabled: false,
    value: "",
  },
  {
    id: "rule-exercise",
    ruleId: "exercise",
    label: "Exercise",
    description: "Movement earlier in the day to regulate arousal.",
    enabled: false,
    value: "",
  },
  {
    id: "rule-meditation",
    ruleId: "meditation",
    label: "Meditation / reset",
    description: "Brief pre-session reset (breathing or quiet focus).",
    enabled: false,
    value: "2m",
  },
];

export const JOURNAL_EMOTIONS = [
  "fear",
  "greed",
  "fomo",
  "revenge",
  "hope",
  "calm",
  "discipline",
  "overconfidence",
  "impatience",
  "acceptance",
] as const;

export const BREATHING_CYCLE = {
  inhaleSeconds: 4,
  holdSeconds: 4,
  exhaleSeconds: 6,
  totalSeconds: 60,
} as const;
