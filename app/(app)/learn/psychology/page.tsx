import type { Metadata } from "next";

import { PsychologyPageClient } from "@/features/psychology";

export const metadata: Metadata = {
  title: "Trading Psychology · Academy",
  description:
    "Interactive trading psychology academy — emotion wheel, decision scenarios, FOMO and revenge simulations, rules, journal, and mindset training.",
};

export default function PsychologyAcademyPage() {
  return <PsychologyPageClient />;
}
