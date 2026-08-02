"use client";

import {
  BookOpen,
  CandlestickChart,
  CheckCircle2,
  Lock,
  Search,
  Shield,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DURATION, EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section className="space-y-4">
      <div className="space-y-1">
        <h2 className="type-h3">{title}</h2>
        <p className="type-body-sm text-muted-foreground">{description}</p>
      </div>
      {children}
    </section>
  );
}

function Swatch({ name, className }: { name: string; className: string }) {
  return (
    <div className="flex flex-col gap-2">
      <div className={cn("h-14 rounded-lg border border-border", className)} />
      <span className="type-caption font-mono">{name}</span>
    </div>
  );
}

function CandleSkeleton() {
  const heights = [40, 64, 48, 72, 56, 80, 44, 68, 52, 60];
  return (
    <div className="chart-shell flex h-40 items-end gap-2 p-4" aria-hidden>
      {heights.map((h, i) => (
        <div
          key={i}
          className="skeleton w-full max-w-3"
          style={{ height: h, animationDelay: `${i * 80}ms` }}
        />
      ))}
    </div>
  );
}

export function DesignSystemGallery() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="mx-auto flex w-full max-w-[var(--container-2xl)] flex-col gap-16 px-4 py-12 md:px-8">
      <header className="space-y-4 border-b border-border pb-10">
        <p className="type-overline">Design system</p>
        <h1 className="type-display-xl">Crypto Futures Academy</h1>
        <p className="type-body-lg max-w-[var(--content-max)] text-muted-foreground">
          Trade With Probability. Protect Capital. Master Yourself.
        </p>
        <p className="type-body-sm max-w-[var(--content-max)] text-muted-foreground">
          Live gallery of tokens and primitives. Specs live in{" "}
          <code className="type-code rounded-sm bg-muted px-1.5 py-0.5">design-system/</code>. Tokens
          in <code className="type-code rounded-sm bg-muted px-1.5 py-0.5">app/globals.css</code>.
        </p>
      </header>

      <Section title="Color surfaces" description="Semantic surfaces for chrome and content.">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          <Swatch name="background" className="bg-background" />
          <Swatch name="secondary" className="bg-background-secondary" />
          <Swatch name="card" className="bg-card" />
          <Swatch name="muted" className="bg-muted" />
          <Swatch name="primary" className="bg-primary" />
          <Swatch name="accent" className="bg-accent" />
          <Swatch name="success" className="bg-success" />
          <Swatch name="warning" className="bg-warning" />
          <Swatch name="destructive" className="bg-destructive" />
          <Swatch name="chart-up" className="bg-chart-up" />
          <Swatch name="chart-down" className="bg-chart-down" />
          <Swatch name="sidebar" className="bg-sidebar" />
        </div>
      </Section>

      <Section title="Typography" description="Geist Sans + Geist Mono type roles.">
        <div className="space-y-3 rounded-xl border border-border bg-card p-6">
          <p className="type-display-xl">Display XL</p>
          <p className="type-h1">Heading 1</p>
          <p className="type-h2">Heading 2</p>
          <p className="type-h3">Heading 3</p>
          <p className="type-h4">Heading 4</p>
          <p className="type-body-lg">Body large — lead paragraphs for lessons.</p>
          <p className="type-body">Body — default educational prose at 16px.</p>
          <p className="type-body-sm text-muted-foreground">Body small — secondary copy.</p>
          <p className="type-caption">Caption — metadata and timestamps</p>
          <p className="type-overline">Overline section</p>
          <p className="type-data text-chart-up">42,350.50</p>
        </div>
      </Section>

      <Section title="Buttons" description="Primary, secondary, ghost, danger, loading, icon.">
        <div className="flex flex-wrap items-center gap-3">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Danger</Button>
          <Button loading>Saving</Button>
          <Button size="icon" aria-label="Search">
            <Search />
          </Button>
          <Button className="shadow-floating" size="lg">
            <Shield className="size-4" aria-hidden />
            Protect capital
          </Button>
        </div>
      </Section>

      <Section title="Badges" description="Learning progress and market semantics.">
        <div className="flex flex-wrap gap-2">
          <Badge variant="beginner">Beginner</Badge>
          <Badge variant="intermediate">Intermediate</Badge>
          <Badge variant="advanced">Advanced</Badge>
          <Badge variant="completed">Completed</Badge>
          <Badge variant="locked">Locked</Badge>
          <Badge variant="progress">In Progress</Badge>
          <Badge variant="bullish">Bullish</Badge>
          <Badge variant="bearish">Bearish</Badge>
          <Badge variant="long">Long</Badge>
          <Badge variant="short">Short</Badge>
          <Badge variant="profit">Profit</Badge>
          <Badge variant="loss">Loss</Badge>
        </div>
      </Section>

      <Section title="Inputs" description="Text, search, toggle, checkbox.">
        <div className="grid max-w-md gap-4">
          <div className="space-y-2">
            <Label htmlFor="symbol">Symbol</Label>
            <Input id="symbol" placeholder="BTCUSDT" className="font-mono" />
          </div>
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <Input className="pl-9" placeholder="Search lessons" aria-label="Search lessons" />
          </div>
          <div className="flex items-center gap-3">
            <Switch id="risk" />
            <Label htmlFor="risk">Enforce daily loss limit</Label>
          </div>
          <div className="flex items-center gap-3">
            <Checkbox id="plan" />
            <Label htmlFor="plan">Trade plan completed</Label>
          </div>
        </div>
      </Section>

      <Section title="Cards" description="Domain card compositions on the base Card primitive.">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <Card className="surface-interactive gap-4 py-5">
            <CardHeader className="px-5">
              <div className="flex items-center justify-between gap-2">
                <p className="type-overline">Lesson</p>
                <Badge variant="beginner">Beginner</Badge>
              </div>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="size-4 text-muted-foreground" aria-hidden />
                Fair value gaps
              </CardTitle>
              <CardDescription>Recognize imbalance and partial fills.</CardDescription>
            </CardHeader>
            <CardContent className="px-5">
              <Progress value={62} className="h-1.5" />
              <p className="type-caption mt-2">62% complete</p>
            </CardContent>
            <CardFooter className="px-5">
              <Button size="sm">Continue</Button>
            </CardFooter>
          </Card>

          <Card className="gap-4 py-5">
            <CardHeader className="px-5">
              <p className="type-overline">Statistic</p>
              <CardTitle>Process score</CardTitle>
              <CardDescription>Risk adherence · last 20 sims</CardDescription>
            </CardHeader>
            <CardContent className="px-5">
              <p className="type-data text-3xl font-semibold">86</p>
              <p className="type-caption mt-1 text-chart-up">+4 vs prior week</p>
            </CardContent>
          </Card>

          <Card className="gap-4 py-5">
            <CardHeader className="px-5">
              <div className="flex items-center justify-between">
                <p className="type-overline">Trade</p>
                <Badge variant="long">Long</Badge>
              </div>
              <CardTitle className="font-mono text-base">ETHUSDT · 15m</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 px-5">
              <div className="flex justify-between type-body-sm">
                <span className="text-muted-foreground">Entry</span>
                <span className="type-data">3,245.50</span>
              </div>
              <div className="flex justify-between type-body-sm">
                <span className="text-muted-foreground">R</span>
                <span className="type-data text-chart-up">+1.8R</span>
              </div>
            </CardContent>
          </Card>

          <Card className="gap-4 py-5">
            <CardHeader className="px-5">
              <div className="flex items-center justify-between">
                <p className="type-overline">Market</p>
                <Badge variant="bullish">Bullish</Badge>
              </div>
              <CardTitle className="flex items-center gap-2 font-mono text-base">
                <CandlestickChart className="size-4" aria-hidden />
                BTCUSDT
              </CardTitle>
            </CardHeader>
            <CardContent className="px-5">
              <p className="type-data text-2xl">97,420.00</p>
              <p className="type-caption mt-1 flex items-center gap-1 text-chart-up">
                <TrendingUp className="size-3" aria-hidden />
                +1.24%
              </p>
            </CardContent>
          </Card>

          <Card className="gap-4 border-dashed py-5 opacity-80">
            <CardHeader className="px-5">
              <div className="flex items-center justify-between">
                <p className="type-overline">Lesson</p>
                <Badge variant="locked">Locked</Badge>
              </div>
              <CardTitle className="flex items-center gap-2">
                <Lock className="size-4 text-muted-foreground" aria-hidden />
                Order blocks
              </CardTitle>
              <CardDescription>Complete FVG fundamentals to unlock.</CardDescription>
            </CardHeader>
          </Card>

          <Card className="gap-4 py-5">
            <CardHeader className="px-5">
              <p className="type-overline">Simulation</p>
              <CardTitle>Session open liquidity</CardTitle>
              <CardDescription>Practice sweep + displacement with process scoring.</CardDescription>
            </CardHeader>
            <CardFooter className="px-5">
              <Button variant="secondary" size="sm">
                Start simulation
              </Button>
            </CardFooter>
          </Card>
        </div>
      </Section>

      <Section title="Glass & elevation" description="Navigation glass and floating depth.">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="glass rounded-xl p-6">
            <p className="type-h4">Glass panel</p>
            <p className="type-body-sm mt-2 text-muted-foreground">
              Floating chrome over chart canvases — keep long prose on solid cards.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-6 shadow-floating">
            <p className="type-h4">Floating elevation</p>
            <p className="type-body-sm mt-2 text-muted-foreground">
              Modals, FABs, and command surfaces use elevation-floating.
            </p>
          </div>
        </div>
      </Section>

      <Section title="Chart language" description="Shared tokens for candles and overlays.">
        <CandleSkeleton />
        <div className="mt-4 flex flex-wrap gap-3 type-caption">
          <span className="flex items-center gap-2">
            <span className="size-3 rounded-sm bg-chart-up" /> Up
          </span>
          <span className="flex items-center gap-2">
            <span className="size-3 rounded-sm bg-chart-down" /> Down
          </span>
          <span className="flex items-center gap-2">
            <span className="size-3 rounded-sm bg-chart-vwap" /> VWAP
          </span>
          <span className="flex items-center gap-2">
            <span className="size-3 rounded-sm bg-chart-fvg" /> FVG
          </span>
          <span className="flex items-center gap-2">
            <span className="size-3 rounded-sm bg-chart-ob" /> Order block
          </span>
          <span className="flex items-center gap-2">
            <TrendingDown className="size-3 text-chart-down" aria-hidden /> Stop
          </span>
          <span className="flex items-center gap-2">
            <CheckCircle2 className="size-3 text-chart-target" aria-hidden /> Target
          </span>
        </div>
      </Section>

      <Section title="States" description="Loading, empty, and calm error.">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="space-y-3 rounded-xl border border-border p-4">
            <p className="type-label">Skeleton</p>
            <div className="skeleton h-24 w-full" />
            <div className="skeleton h-3 w-2/3" />
          </div>
          <div className="flex flex-col items-start gap-3 rounded-xl border border-border p-6">
            <BookOpen className="size-8 text-muted-foreground" aria-hidden />
            <p className="type-h4">No journal entries</p>
            <p className="type-body-sm text-muted-foreground">
              Log your first simulated trade to start building process history.
            </p>
            <Button size="sm">New entry</Button>
          </div>
          <div className="flex flex-col items-start gap-3 rounded-xl border border-border p-6">
            <p className="type-h4">Couldn’t load chart</p>
            <p className="type-body-sm text-muted-foreground">
              Check your connection, then retry. Your lesson progress is safe.
            </p>
            <Button variant="outline" size="sm">
              Retry
            </Button>
          </div>
        </div>
      </Section>

      <Section title="Motion" description="Token-driven enter using lib/motion.ts.">
        <motion.div
          className="rounded-xl border border-border bg-card p-6"
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduceMotion ? 0 : DURATION.normal,
            ease: EASE.out,
          }}
        >
          <p className="type-h4">Fade + slide</p>
          <p className="type-body-sm mt-2 text-muted-foreground">
            Duration normal (300ms) · ease out. Honors prefers-reduced-motion.
          </p>
        </motion.div>
      </Section>

      <Section title="Tabs sample" description="Segmented educational content.">
        <Tabs defaultValue="structure">
          <TabsList>
            <TabsTrigger value="structure">Structure</TabsTrigger>
            <TabsTrigger value="risk">Risk</TabsTrigger>
            <TabsTrigger value="psychology">Psychology</TabsTrigger>
          </TabsList>
          <TabsContent value="structure" className="type-body-sm text-muted-foreground">
            Market structure lessons emphasize BOS, CHOCH, and liquidity.
          </TabsContent>
          <TabsContent value="risk" className="type-body-sm text-muted-foreground">
            Position sizing and daily loss limits protect capital before edge.
          </TabsContent>
          <TabsContent value="psychology" className="type-body-sm text-muted-foreground">
            Process score rewards plan adherence over raw P&amp;L.
          </TabsContent>
        </Tabs>
      </Section>

      <Separator />

      <footer className="type-caption pb-8">
        Source of truth: app/globals.css · Specs: design-system/ · Primitives: components/ui/
      </footer>
    </div>
  );
}
