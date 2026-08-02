"use client";

import { COMPARISON_ROWS } from "../../constants/sections";
import { TipCard } from "../academy/lesson-cards";
import { SectionShell } from "../academy/section-shell";
import { cn } from "@/lib/utils";

const TONE: Record<string, string> = {
  bullish: "bg-emerald-500/15 text-emerald-200 border-emerald-400/25",
  breakout: "bg-sky-500/15 text-sky-200 border-sky-400/25",
  reversal: "bg-violet-500/15 text-violet-200 border-violet-400/25",
};

export function ComparisonSection() {
  return (
    <SectionShell
      id="comparison"
      eyebrow="Compare"
      title="Model Comparison"
      subtitle="Choose the model that matches market condition — not the one that feels exciting."
    >
      <div className="overflow-x-auto rounded-2xl border border-white/8">
        <table className="min-w-[720px] w-full border-collapse text-left text-sm">
          <caption className="sr-only">Entry model comparison</caption>
          <thead>
            <tr className="border-b border-white/10 bg-white/[0.03] text-xs tracking-wide text-white/45 uppercase">
              <th scope="col" className="px-4 py-3 font-medium">
                Model
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                Difficulty
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                Win Rate
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                Frequency
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                Best Market
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                Risk
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                Recommended
              </th>
            </tr>
          </thead>
          <tbody>
            {COMPARISON_ROWS.map((row) => (
              <tr key={row.model} className="border-b border-white/5 last:border-0">
                <th scope="row" className="px-4 py-3.5 font-semibold text-white">
                  <span
                    className={cn(
                      "inline-flex rounded-full border px-2.5 py-0.5 text-xs",
                      TONE[row.tone],
                    )}
                  >
                    {row.model}
                  </span>
                </th>
                <td className="px-4 py-3.5 text-white/65">{row.difficulty}</td>
                <td className="px-4 py-3.5 text-white/65">{row.winRate}</td>
                <td className="px-4 py-3.5 text-white/65">{row.frequency}</td>
                <td className="px-4 py-3.5 text-white/65">{row.bestMarket}</td>
                <td className="px-4 py-3.5 text-white/65">{row.risk}</td>
                <td className="px-4 py-3.5">
                  {row.recommended ? (
                    <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-xs font-medium text-emerald-300">
                      Yes
                    </span>
                  ) : (
                    <span className="rounded-full bg-white/5 px-2 py-0.5 text-xs text-white/45">
                      Advanced only
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <TipCard title="Default stack">
        Master trend continuation first, then breakout retests. Treat reversals as a specialty.
      </TipCard>
    </SectionShell>
  );
}
