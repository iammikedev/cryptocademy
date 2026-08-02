import type { Metadata } from "next";

import { RiskManagementPageClient } from "@/features/risk-management";

export const metadata: Metadata = {
  title: "Risk Management · Academy",
  description:
    "Interactive risk management academy — capital preservation, position sizing, leverage, drawdowns, expectancy, and Kelly criterion.",
};

export default function RiskManagementAcademyPage() {
  return <RiskManagementPageClient />;
}
