"use client";

import { Check, Compass, LineChart, ShieldAlert } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { ChartCanvas, generateCandles } from "@/features/chart";
import { type ExperiencePath, useProgressStore } from "@/features/progress";
import { cn } from "@/lib/utils";

interface ExperienceOption {
  id: ExperiencePath;
  title: string;
  description: string;
}

const EXPERIENCE_OPTIONS: ExperienceOption[] = [
  {
    id: "beginner",
    title: "New to trading",
    description: "I'm starting from the basics — markets, orders, and terminology.",
  },
  {
    id: "spot",
    title: "Spot trading experience",
    description: "I've traded spot markets, but futures and leverage are new to me.",
  },
  {
    id: "intermediate",
    title: "Some futures experience",
    description: "I understand leverage and want to sharpen structure and risk skills.",
  },
];

const TOTAL_STEPS = 4;

export function OnboardingFlow() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [selectedPath, setSelectedPath] = useState<ExperiencePath | null>(null);
  const [pledgeAccepted, setPledgeAccepted] = useState(false);
  const completeOnboarding = useProgressStore((state) => state.completeOnboarding);
  const setPath = useProgressStore((state) => state.setPath);
  const demoCandles = generateCandles({ count: 60, seed: 3 });

  function handleFinish() {
    if (selectedPath) {
      setPath(selectedPath);
    }
    completeOnboarding();
    router.push("/");
  }

  const canContinue =
    (step === 1 && !selectedPath) || (step === 2 && !pledgeAccepted) ? false : true;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between gap-4">
          <CardTitle className="text-lg">Welcome to Crypto Futures Academy</CardTitle>
          <span className="text-xs text-muted-foreground">
            Step {step + 1} of {TOTAL_STEPS}
          </span>
        </div>
        <CardDescription>
          Learn market structure, liquidity, and risk — through simulation, not live trading.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        {step === 0 ? (
          <div className="flex flex-col items-center gap-3 py-6 text-center">
            <Compass className="size-10 text-primary" aria-hidden="true" />
            <p className="max-w-md text-sm text-muted-foreground">
              Learn to read crypto futures markets: derivatives fundamentals, market structure,
              liquidity, risk, and trading psychology — all through interactive lessons and a fully
              simulated practice environment.
            </p>
          </div>
        ) : null}

        {step === 1 ? (
          <div className="flex flex-col gap-3">
            <p className="text-sm font-medium text-foreground">What&apos;s your experience level?</p>
            {EXPERIENCE_OPTIONS.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setSelectedPath(option.id)}
                className={cn(
                  "flex flex-col gap-1 rounded-md border border-input px-4 py-3 text-left transition-colors hover:border-primary/60",
                  selectedPath === option.id && "border-primary bg-primary/10",
                )}
              >
                <span className="text-sm font-medium text-foreground">{option.title}</span>
                <span className="text-xs text-muted-foreground">{option.description}</span>
              </button>
            ))}
          </div>
        ) : null}

        {step === 2 ? (
          <div className="flex flex-col gap-4">
            <div className="flex items-start gap-2 rounded-md border border-border bg-muted/60 p-4">
              <ShieldAlert className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
              <p className="text-sm text-muted-foreground">
                Everything here — charts, trades, and results — is simulated for learning. No real
                funds or live exchange connections are ever used, and nothing here is financial
                advice.
              </p>
            </div>
            <div className="flex items-start gap-2">
              <Checkbox
                id="risk-pledge"
                checked={pledgeAccepted}
                onCheckedChange={(checked) => setPledgeAccepted(checked === true)}
              />
              <Label htmlFor="risk-pledge" className="text-sm font-normal text-foreground">
                I understand this platform is for education only, and I will treat simulated results
                as practice — not investment advice.
              </Label>
            </div>
          </div>
        ) : null}

        {step === 3 ? (
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <LineChart className="size-5 text-primary" aria-hidden="true" />
              <p className="text-sm font-medium text-foreground">A peek at the chart you&apos;ll learn to read</p>
            </div>
            <ChartCanvas candles={demoCandles} height={200} />
            <p className="text-xs text-muted-foreground">
              You&apos;ll learn to spot structure like this — highs, lows, and breaks — starting in
              Level 1.
            </p>
          </div>
        ) : null}
      </CardContent>
      <CardFooter className="flex justify-between gap-2">
        <Button variant="ghost" onClick={() => setStep((current) => Math.max(current - 1, 0))} disabled={step === 0}>
          Back
        </Button>
        {step < TOTAL_STEPS - 1 ? (
          <Button onClick={() => setStep((current) => Math.min(current + 1, TOTAL_STEPS - 1))} disabled={!canContinue}>
            Continue
          </Button>
        ) : (
          <Button onClick={handleFinish} disabled={!pledgeAccepted}>
            <Check className="size-4" aria-hidden="true" />
            Get started
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
