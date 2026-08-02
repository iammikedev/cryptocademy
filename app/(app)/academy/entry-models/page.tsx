import type { Metadata } from "next";

import { EntryModelsPageClient } from "@/features/entry-models";

export const metadata: Metadata = {
  title: "Entry Models · Academy",
  description:
    "Learn how to enter trades with interactive trend continuation, breakout retest, reversal, and liquidity sweep models.",
};

export default function EntryModelsAcademyPage() {
  return <EntryModelsPageClient />;
}
