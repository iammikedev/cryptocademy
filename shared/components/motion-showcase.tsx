"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

import {
  AnimatedCounter,
  AnimatedGrid,
  AnimatedLines,
  AnimatedProgress,
  Aurora,
  CircularProgress,
  CursorGlow,
  FadeIn,
  Floating,
  FloatingBlobs,
  FlowDiagram,
  GlassReflection,
  GradientWipe,
  LoadingDots,
  LogoLoader,
  Magnetic,
  MetricSet,
  MotionButton,
  MotionCard,
  MotionSkeleton,
  MotionTimeline,
  MovingGradient,
  NoiseOverlay,
  PageTransition,
  Parallax,
  Particles,
  ProgressLoader,
  Reveal,
  ScrollProgress,
  SectionReveal,
  ShimmerBar,
  Spinner,
  Spotlight,
  Stars,
  StaggerGroup,
  StaggerItem,
  TextReveal,
  TradingGrid,
  TypingText,
  WaveLoader,
} from "@/components/motion";
import { Separator } from "@/components/ui/separator";
import { DURATION, SPRING, STAGGER, entranceVariants } from "@/lib/motion";
import { cn } from "@/lib/utils";

function DemoSection({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <SectionReveal id={id} className="scroll-mt-20 space-y-4">
      <div className="space-y-1">
        <h2 className="type-h3">{title}</h2>
        <p className="type-body-sm text-muted-foreground">{description}</p>
      </div>
      {children}
    </SectionReveal>
  );
}

function DemoFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "relative min-h-36 overflow-hidden rounded-xl border border-border bg-background-secondary p-6",
        className,
      )}
    >
      {children}
    </div>
  );
}

const TIMELINE_STEPS = [
  { id: "1", title: "Structure", description: "Map swing highs/lows", status: "complete" as const },
  { id: "2", title: "Liquidity", description: "Mark equal highs", status: "complete" as const },
  { id: "3", title: "Entry", description: "Wait for displacement", status: "active" as const },
  { id: "4", title: "Manage", description: "Trail to structure", status: "pending" as const },
];

const FLOW_NODES = [
  { id: "a", label: "Setup", x: 80, y: 80, status: "complete" as const },
  { id: "b", label: "Confirm", x: 240, y: 80, status: "active" as const },
  { id: "c", label: "Enter", x: 400, y: 80, status: "idle" as const },
  { id: "d", label: "Invalid", x: 240, y: 200, status: "error" as const },
];

const FLOW_EDGES = [
  { id: "e1", from: "a", to: "b" },
  { id: "e2", from: "b", to: "c" },
  { id: "e3", from: "b", to: "d" },
];

/**
 * Live catalog of every exported motion primitive.
 * Route: /motion — for developers to preview and reuse.
 */
export function MotionShowcase() {
  return (
    <div className="relative mx-auto max-w-5xl space-y-16 px-6 py-12 pb-24">
      <ScrollProgress />

      <PageTransition style="fade-up">
        <header className="relative space-y-4 overflow-hidden rounded-2xl border border-border p-8">
          <MovingGradient />
          <NoiseOverlay opacity={0.035} />
          <div className="relative z-10 space-y-3">
            <p className="type-caption text-muted-foreground">System · Motion Engine</p>
            <TextReveal
              as="h1"
              className="type-h1"
              text="Animation Engine"
              mode="word"
              stagger={STAGGER.normal}
            />
            <p className="type-body max-w-xl text-muted-foreground">
              Reusable Motion primitives for Crypto Futures Academy — hierarchy, attention, and
              physical feel without distraction.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Magnetic>
                <MotionButton>Magnetic CTA</MotionButton>
              </Magnetic>
              <MotionButton state="loading">Loading</MotionButton>
              <MotionButton state="success">Success</MotionButton>
            </div>
          </div>
        </header>
      </PageTransition>

      <nav className="sticky top-2 z-40 -mx-2 flex gap-2 overflow-x-auto rounded-lg border border-border bg-card/90 px-3 py-2 backdrop-blur-md">
        {[
          "entrance",
          "scroll",
          "stagger",
          "buttons",
          "cards",
          "cursor",
          "text",
          "backgrounds",
          "loading",
          "progress",
          "metrics",
          "timeline",
          "flow",
          "parallax",
        ].map((id) => (
          <a
            key={id}
            href={`#${id}`}
            className="shrink-0 rounded-md px-2 py-1 type-caption text-muted-foreground hover:bg-secondary hover:text-foreground"
          >
            {id}
          </a>
        ))}
      </nav>

      <DemoSection
        id="entrance"
        title="Entrance variants"
        description="Fade, slide, scale, zoom, rotate, flip — factory functions in @/lib/motion."
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {(
            [
              ["fadeIn", entranceVariants.fadeIn],
              ["fadeUp", entranceVariants.fadeUp],
              ["fadeLeft", entranceVariants.fadeLeft],
              ["scaleIn", entranceVariants.scaleIn],
              ["zoom", entranceVariants.zoom],
              ["flip", entranceVariants.flip],
            ] as const
          ).map(([name, variants]) => (
            <motion.div
              key={name}
              className="rounded-lg border border-border bg-card p-4 type-body-sm"
              variants={variants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {name}
            </motion.div>
          ))}
        </div>
      </DemoSection>

      <DemoSection
        id="scroll"
        title="Scroll reveal"
        description="Each section animates once — fade, slide, scale, blur via Reveal."
      >
        <div className="space-y-3">
          <Reveal effect="slide">
            <DemoFrame>Slide reveal</DemoFrame>
          </Reveal>
          <Reveal effect="scale">
            <DemoFrame>Scale reveal</DemoFrame>
          </Reveal>
          <Reveal effect="blur">
            <DemoFrame>Blur reveal</DemoFrame>
          </Reveal>
        </div>
      </DemoSection>

      <DemoSection id="stagger" title="List & grid stagger" description="StaggerGroup + StaggerItem.">
        <StaggerGroup className="grid gap-3 sm:grid-cols-3" timing="normal">
          {["Liquidity", "Displacement", "Mitigation"].map((label) => (
            <StaggerItem key={label}>
              <div className="rounded-lg border border-border bg-card p-4">{label}</div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </DemoSection>

      <DemoSection
        id="buttons"
        title="Button system"
        description="Hover, press, focus, loading, success, error — no bounce on financial tone."
      >
        <div className="flex flex-wrap gap-3">
          <MotionButton>Hover / press</MotionButton>
          <MotionButton state="loading">Saving</MotionButton>
          <MotionButton state="success">Saved</MotionButton>
          <MotionButton state="error">Failed</MotionButton>
          <MotionButton disabled>Disabled</MotionButton>
        </div>
      </DemoSection>

      <DemoSection
        id="cards"
        title="Card system"
        description="Lift, glow, tilt, and pointer lighting — all configurable."
      >
        <div className="grid gap-4 sm:grid-cols-3">
          <MotionCard lift={3}>Lift only</MotionCard>
          <MotionCard glow lighting>
            Glow + lighting
          </MotionCard>
          <MotionCard tilt tiltMax={8} lighting>
            Tilt + lighting
          </MotionCard>
        </div>
      </DemoSection>

      <DemoSection
        id="cursor"
        title="Cursor effects"
        description="Magnetic (marketing CTAs), cursor glow, spotlight — never in dense trading panels."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <CursorGlow className="min-h-40 rounded-xl border border-border p-6">
            <p className="type-body-sm">Move pointer — cursor glow</p>
          </CursorGlow>
          <Spotlight className="min-h-40 border border-border bg-card p-6">
            <p className="type-body-sm">Hover — spotlight wash</p>
          </Spotlight>
        </div>
      </DemoSection>

      <DemoSection id="text" title="Text animations" description="Word / letter reveal, typing, counter, gradient wipe.">
        <div className="space-y-6">
          <TextReveal text="Character-level market structure" mode="letter" />
          <TypingText text="Waiting for displacement…" speed={28} />
          <p className="type-h2">
            <GradientWipe>Gradient wipe heading</GradientWipe>
          </p>
          <p className="type-h3 tabular-nums">
            Count: <AnimatedCounter to={1284} prefix="$" />
          </p>
        </div>
      </DemoSection>

      <DemoSection
        id="backgrounds"
        title="Background effects"
        description="Grid, gradient, noise, blobs, particles, stars, trading grid, lines, aurora, glass."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <DemoFrame className="min-h-44">
            <AnimatedGrid />
            <span className="relative z-10 type-caption">Animated grid</span>
          </DemoFrame>
          <DemoFrame className="min-h-44">
            <FloatingBlobs />
            <span className="relative z-10 type-caption">Floating blobs</span>
          </DemoFrame>
          <DemoFrame className="min-h-44">
            <Particles />
            <span className="relative z-10 type-caption">Particles</span>
          </DemoFrame>
          <DemoFrame className="min-h-44 bg-[#0a0c12]">
            <Stars />
            <span className="relative z-10 type-caption">Stars</span>
          </DemoFrame>
          <DemoFrame className="min-h-44">
            <TradingGrid />
            <AnimatedLines />
            <span className="relative z-10 type-caption">Trading grid + lines</span>
          </DemoFrame>
          <DemoFrame className="min-h-44">
            <Aurora className="opacity-40" />
            <GlassReflection />
            <span className="relative z-10 type-caption">Aurora + glass</span>
          </DemoFrame>
        </div>
      </DemoSection>

      <DemoSection id="loading" title="Loading system" description="Skeleton, spinner, logo, progress, shimmer, wave, dots.">
        <div className="flex flex-wrap items-end gap-8">
          <MotionSkeleton className="h-10 w-40" />
          <Spinner />
          <LogoLoader />
          <ProgressLoader value={64} className="w-40" label="Lesson" />
          <ShimmerBar className="w-32" />
          <WaveLoader />
          <LoadingDots />
        </div>
      </DemoSection>

      <DemoSection id="progress" title="Progress" description="Linear, circular, scroll (top bar), lesson/course aliases.">
        <div className="grid gap-6 sm:grid-cols-2">
          <AnimatedProgress value={72} label="Lesson progress" tone="neutral" />
          <div className="flex items-center gap-6">
            <CircularProgress value={48} label="Course" />
            <CircularProgress value={88} tone="profit" label="Win rate" />
          </div>
        </div>
      </DemoSection>

      <DemoSection
        id="metrics"
        title="Metrics"
        description="KPI count-up — decelerate only, never spring bounce on money."
      >
        <MetricSet />
      </DemoSection>

      <DemoSection id="timeline" title="Timeline" description="Vertical / horizontal step progress.">
        <DemoFrame>
          <MotionTimeline steps={TIMELINE_STEPS} />
        </DemoFrame>
        <DemoFrame className="mt-4">
          <MotionTimeline steps={TIMELINE_STEPS} orientation="horizontal" progress={0.55} />
        </DemoFrame>
      </DemoSection>

      <DemoSection
        id="flow"
        title="Flow diagram"
        description="SVG connections, arrow draw, node highlight — lesson / strategy trees."
      >
        <DemoFrame>
          <FlowDiagram nodes={FLOW_NODES} edges={FLOW_EDGES} />
        </DemoFrame>
      </DemoSection>

      <DemoSection id="parallax" title="Parallax & floating" description="Layered speeds with spring interpolation.">
        <DemoFrame className="min-h-56">
          <Parallax speed={0.15} className="absolute inset-0 opacity-40">
            <AnimatedGrid size={32} />
          </Parallax>
          <Floating amplitude={10} className="relative z-10 mx-auto mt-16 w-fit rounded-lg border border-border bg-card px-4 py-3">
            Floating layer
          </Floating>
        </DemoFrame>
      </DemoSection>

      <Separator />

      <FadeIn>
        <footer className="space-y-3 type-body-sm text-muted-foreground">
          <p>
            Import tokens from <code className="text-foreground">@/lib/motion</code>, components from{" "}
            <code className="text-foreground">@/components/motion</code>, hooks from{" "}
            <code className="text-foreground">@/hooks/motion</code>.
          </p>
          <p className="font-mono type-caption">
            DURATION.normal={DURATION.normal}s · EASE.out · SPRING.gentle · STAGGER.normal=
            {STAGGER.normal}s
          </p>
        </footer>
      </FadeIn>
    </div>
  );
}
