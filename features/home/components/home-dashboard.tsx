import { ArrowRight, GraduationCap, LineChart, NotebookPen, Wrench } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartCanvas, generateCandles } from "@/features/chart";
import { DailyTip } from "@/features/home/components/daily-tip";
import { NextLessonCard } from "@/features/home/components/next-lesson-card";
import { OnboardingPrompt } from "@/features/home/components/onboarding-prompt";
import {
  DailyGoalCard,
  DailyMissionsCard,
  OverallProgressCard,
  StreakWidget,
  WeeklyGoalCard,
  WeeklyMissionsCard,
  XpCard,
} from "@/features/progress";
import { DisclaimerBanner } from "@/shared/components/disclaimer-banner";
import { SimulatedBadge } from "@/shared/components/simulated-badge";

const QUICK_LINKS = [
  {
    href: "/practice/simulator",
    icon: LineChart,
    title: "Open the simulator",
    description: "Practice reading structure on a simulated market feed.",
  },
  {
    href: "/journal",
    icon: NotebookPen,
    title: "Review your journal",
    description: "Reflect on recent simulated trades and lessons.",
  },
  {
    href: "/tools/position-size",
    icon: Wrench,
    title: "Size a position",
    description: "Calculate contract size from account risk and stop distance.",
  },
  {
    href: "/glossary",
    icon: GraduationCap,
    title: "Browse the glossary",
    description: "Look up market-structure and derivatives terminology.",
  },
];

export function HomeDashboard() {
  const previewCandles = generateCandles({ count: 60, seed: 7 });

  return (
    <div className="flex flex-col gap-6">
      <OnboardingPrompt />

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <NextLessonCard />
        </div>
        <StreakWidget />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <XpCard />
        <OverallProgressCard />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <DailyGoalCard />
        <WeeklyGoalCard />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <DailyMissionsCard />
        <WeeklyMissionsCard />
      </div>

      <Card>
        <CardHeader className="flex flex-row items-start justify-between gap-4">
          <div>
            <CardTitle className="text-lg">Market preview</CardTitle>
            <CardDescription>A simulated feed — not a live market connection.</CardDescription>
          </div>
          <SimulatedBadge />
        </CardHeader>
        <CardContent>
          <ChartCanvas candles={previewCandles} height={260} />
        </CardContent>
      </Card>

      <DailyTip />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {QUICK_LINKS.map(({ href, icon: Icon, title, description }) => (
          <Card key={href}>
            <CardHeader>
              <Icon className="size-5 text-primary" aria-hidden="true" />
              <CardTitle className="text-base">{title}</CardTitle>
              <CardDescription>{description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="ghost" size="sm" className="px-0">
                <Link href={href}>
                  Go
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <DisclaimerBanner />
    </div>
  );
}
