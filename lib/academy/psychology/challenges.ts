import type { ChallengeSituation } from "@/types/psychology";

/** 20 challenge situations for the final module assessment. */
export const CHALLENGE_SITUATIONS: readonly ChallengeSituation[] = [
  {
    id: "c01",
    situation: "You miss a clean breakout that runs 3%. Price is extended. What do you do?",
    options: [
      { id: "a", label: "Market long to catch up", scores: { emotionalControl: -2, patience: -2, decisionQuality: -2 } },
      { id: "b", label: "Wait for a pullback that fits your plan", scores: { patience: 2, discipline: 2, decisionQuality: 2 } },
      { id: "c", label: "Short immediately because it 'must dump'", scores: { emotionalControl: -1, riskAwareness: -1 } },
    ],
  },
  {
    id: "c02",
    situation: "After two losses, a valid setup appears. Daily loss limit still has room.",
    options: [
      { id: "a", label: "Take it at full size — rules allow it", scores: { discipline: 1, consistency: 1, decisionQuality: 1 } },
      { id: "b", label: "Take it at reduced size or skip if tilted", scores: { emotionalControl: 2, riskAwareness: 2, discipline: 2 } },
      { id: "c", label: "Double size to recover faster", scores: { emotionalControl: -2, riskAwareness: -2, discipline: -2 } },
    ],
  },
  {
    id: "c03",
    situation: "Your stop is 1 tick away. You feel sure it will reverse in your favor.",
    options: [
      { id: "a", label: "Widen the stop 'just a little'", scores: { discipline: -2, riskAwareness: -2 } },
      { id: "b", label: "Let the stop work if hit", scores: { discipline: 2, consistency: 2, emotionalControl: 2 } },
      { id: "c", label: "Close early to avoid being stopped", scores: { emotionalControl: -1, decisionQuality: -1 } },
    ],
  },
  {
    id: "c04",
    situation: "Funding is extremely positive and price is chopping under resistance.",
    options: [
      { id: "a", label: "Long breakout anticipation", scores: { patience: -1, riskAwareness: -1 } },
      { id: "b", label: "Wait for acceptance or failure at the level", scores: { patience: 2, decisionQuality: 2, riskAwareness: 1 } },
      { id: "c", label: "Market short because funding is high", scores: { decisionQuality: -1, riskAwareness: -1 } },
    ],
  },
  {
    id: "c05",
    situation: "You are +2R open. Urge to remove the take-profit and 'let it run forever.'",
    options: [
      { id: "a", label: "Delete TP and hold with no plan", scores: { discipline: -2, emotionalControl: -2, riskAwareness: -1 } },
      { id: "b", label: "Follow planned scale-out / trail rules", scores: { discipline: 2, consistency: 2, decisionQuality: 2 } },
      { id: "c", label: "Close everything in panic of giveback", scores: { emotionalControl: -1, patience: -1 } },
    ],
  },
  {
    id: "c06",
    situation: "Session is quiet for 90 minutes. Boredom is high.",
    options: [
      { id: "a", label: "Force a mid-range scalp", scores: { patience: -2, discipline: -2 } },
      { id: "b", label: "Keep waiting or end the session", scores: { patience: 2, discipline: 2, consistency: 1 } },
      { id: "c", label: "Increase leverage on the next tick", scores: { riskAwareness: -2, emotionalControl: -2 } },
    ],
  },
  {
    id: "c07",
    situation: "A friend posts a huge meme win. Your week is flat.",
    options: [
      { id: "a", label: "Jump into the same meme", scores: { emotionalControl: -2, discipline: -2, consistency: -2 } },
      { id: "b", label: "Return to your own watchlist and rules", scores: { discipline: 2, consistency: 2, emotionalControl: 2 } },
      { id: "c", label: "Short the meme out of spite", scores: { emotionalControl: -2, decisionQuality: -1 } },
    ],
  },
  {
    id: "c08",
    situation: "You slept poorly. The first setup of the day looks perfect.",
    options: [
      { id: "a", label: "Trade full size anyway", scores: { riskAwareness: -2, decisionQuality: -1 } },
      { id: "b", label: "Reduce size or skip per sleep rule", scores: { riskAwareness: 2, discipline: 2, emotionalControl: 1 } },
      { id: "c", label: "Drink more caffeine and size up", scores: { riskAwareness: -2, emotionalControl: -1 } },
    ],
  },
  {
    id: "c09",
    situation: "Price sweeps your level then reclaims. Checklist is complete.",
    options: [
      { id: "a", label: "Enter per your sweep-reclaim model", scores: { decisionQuality: 2, consistency: 2, discipline: 1 } },
      { id: "b", label: "Hesitate indefinitely without a reason", scores: { consistency: -1, decisionQuality: -1 } },
      { id: "c", label: "Fade it because sweeps 'always fail'", scores: { decisionQuality: -1, discipline: -1 } },
    ],
  },
  {
    id: "c10",
    situation: "You hit your daily loss limit. One more 'easy' scalp appears.",
    options: [
      { id: "a", label: "Take the scalp — it's small", scores: { discipline: -2, riskAwareness: -2, emotionalControl: -2 } },
      { id: "b", label: "Stop trading for the day", scores: { discipline: 2, emotionalControl: 2, consistency: 2 } },
      { id: "c", label: "Switch accounts to keep going", scores: { discipline: -2, riskAwareness: -2 } },
    ],
  },
  {
    id: "c11",
    situation: "Open profit gives back from +1.5R to +0.4R. Structure intact.",
    options: [
      { id: "a", label: "Panic close all", scores: { emotionalControl: -2, patience: -1 } },
      { id: "b", label: "Manage per trail/partial rules", scores: { discipline: 2, decisionQuality: 2, emotionalControl: 1 } },
      { id: "c", label: "Add size to 'get back to +1.5R'", scores: { riskAwareness: -2, emotionalControl: -2 } },
    ],
  },
  {
    id: "c12",
    situation: "Invalidation prints. You still 'believe' in the narrative.",
    options: [
      { id: "a", label: "Hold and widen stop", scores: { discipline: -2, riskAwareness: -2 } },
      { id: "b", label: "Exit / honor the stop", scores: { discipline: 2, riskAwareness: 2, emotionalControl: 2 } },
      { id: "c", label: "Average down on conviction", scores: { riskAwareness: -2, decisionQuality: -2 } },
    ],
  },
  {
    id: "c13",
    situation: "Green week. Marginal off-hours setup appears.",
    options: [
      { id: "a", label: "Take it — you're in sync with the market", scores: { discipline: -2, riskAwareness: -1, emotionalControl: -1 } },
      { id: "b", label: "Skip — marginal + off-hours fails filters", scores: { discipline: 2, consistency: 2, riskAwareness: 2 } },
      { id: "c", label: "Size up because weekly cushion exists", scores: { riskAwareness: -2, emotionalControl: -1 } },
    ],
  },
  {
    id: "c14",
    situation: "Checklist is 80% done; price is starting to move.",
    options: [
      { id: "a", label: "Enter now, finish checklist later", scores: { discipline: -2, consistency: -2 } },
      { id: "b", label: "Finish checklist or skip the trade", scores: { discipline: 2, consistency: 2, patience: 1 } },
      { id: "c", label: "Ask chat what to do", scores: { decisionQuality: -1, emotionalControl: -1 } },
    ],
  },
  {
    id: "c15",
    situation: "You feel angry after a stop-out. Hands are shaking slightly.",
    options: [
      { id: "a", label: "Re-enter immediately", scores: { emotionalControl: -2, discipline: -2, riskAwareness: -1 } },
      { id: "b", label: "Step away / breathing reset before any decision", scores: { emotionalControl: 2, discipline: 2, patience: 1 } },
      { id: "c", label: "Increase size on the next signal", scores: { emotionalControl: -2, riskAwareness: -2 } },
    ],
  },
  {
    id: "c16",
    situation: "HTF bearish. LTF shows a sharp bounce into supply.",
    options: [
      { id: "a", label: "Long the bounce because LTF is strong", scores: { decisionQuality: -1, riskAwareness: -1 } },
      { id: "b", label: "Look for short continuation at supply if trigger appears", scores: { decisionQuality: 2, consistency: 1, patience: 1 } },
      { id: "c", label: "Trade both directions aggressively", scores: { consistency: -2, riskAwareness: -1 } },
    ],
  },
  {
    id: "c17",
    situation: "You want to journal but also want to keep trading.",
    options: [
      { id: "a", label: "Skip journaling — trading is more important", scores: { consistency: -2, discipline: -1 } },
      { id: "b", label: "Log the session emotions before next risk", scores: { consistency: 2, emotionalControl: 1, discipline: 2 } },
      { id: "c", label: "Only journal winners", scores: { consistency: -2, decisionQuality: -1 } },
    ],
  },
  {
    id: "c18",
    situation: "A news spike puts you +2R in seconds mid-trade.",
    options: [
      { id: "a", label: "Add size at market into the spike", scores: { riskAwareness: -2, decisionQuality: -1 } },
      { id: "b", label: "Manage using pre-defined news rules", scores: { discipline: 2, decisionQuality: 2, riskAwareness: 1 } },
      { id: "c", label: "Flip short instantly on the headline", scores: { consistency: -2, emotionalControl: -1 } },
    ],
  },
  {
    id: "c19",
    situation: "You notice you broke a rule yesterday and won anyway.",
    options: [
      { id: "a", label: "Loosen the rule — results prove it", scores: { discipline: -2, consistency: -2, decisionQuality: -2 } },
      { id: "b", label: "Treat it as process failure despite the win", scores: { discipline: 2, consistency: 2, decisionQuality: 2 } },
      { id: "c", label: "Ignore it — one time does not matter", scores: { consistency: -1, discipline: -1 } },
    ],
  },
  {
    id: "c20",
    situation: "End of day: you are green but took three impulsive trades.",
    options: [
      { id: "a", label: "Celebrate P&L only", scores: { discipline: -2, consistency: -1 } },
      { id: "b", label: "Grade process; plan a constraint for tomorrow", scores: { discipline: 2, consistency: 2, emotionalControl: 1 } },
      { id: "c", label: "Size up tomorrow because you are hot", scores: { riskAwareness: -2, emotionalControl: -1 } },
    ],
  },
];

export function shuffleChallengeSituations(count = 20): ChallengeSituation[] {
  const shuffled = [...CHALLENGE_SITUATIONS].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}
