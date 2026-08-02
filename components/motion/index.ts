/**
 * Reusable Motion components — import from `@/components/motion`.
 */

export {
  AnimationProvider,
  useAnimationConfig,
  useAnimationConfigOptional,
  type AnimationConfig,
  type AnimationProviderProps,
} from "./animation-provider";

export { PageTransition, type PageTransitionProps } from "./page-transition";

export {
  FadeIn,
  Reveal,
  SectionReveal,
  type FadeInProps,
  type RevealProps,
  type SectionRevealProps,
} from "./reveal";

export {
  StaggerGroup,
  StaggerItem,
  StaggerItemBound,
  type StaggerGroupProps,
  type StaggerItemProps,
} from "./stagger-group";

export { MotionButton, type MotionButtonProps, type MotionButtonState } from "./motion-button";

export { MotionCard, type MotionCardProps } from "./motion-card";

export { Magnetic, type MagneticProps } from "./magnetic";

export {
  CursorGlow,
  Spotlight,
  type CursorGlowProps,
  type SpotlightProps,
} from "./cursor-effects";

export { Floating, Parallax, type FloatingProps, type ParallaxProps } from "./parallax";

export {
  AnimatedCounter,
  GradientWipe,
  TextReveal,
  TypingText,
  type AnimatedCounterProps,
  type GradientWipeProps,
  type TextRevealProps,
  type TypingTextProps,
} from "./text/text-reveal";

export {
  AnimatedGrid,
  AnimatedLines,
  Aurora,
  FloatingBlobs,
  GlassReflection,
  MovingGradient,
  NoiseOverlay,
  Particles,
  Stars,
  TradingGrid,
  type AnimatedGridProps,
  type AnimatedLinesProps,
  type AuroraProps,
  type FloatingBlobsProps,
  type GlassReflectionProps,
  type MovingGradientProps,
  type NoiseOverlayProps,
  type ParticlesProps,
  type StarsProps,
  type TradingGridProps,
} from "./backgrounds";

export {
  LoadingDots,
  LogoLoader,
  MotionSkeleton,
  ProgressLoader,
  ShimmerBar,
  Spinner,
  WaveLoader,
  type LoadingDotsProps,
  type LogoLoaderProps,
  type MotionSkeletonProps,
  type ProgressLoaderProps,
  type ShimmerBarProps,
  type SpinnerProps,
  type WaveLoaderProps,
} from "./loading";

export {
  AnimatedProgress,
  CircularProgress,
  CourseProgress,
  LessonProgress,
  ScrollProgress,
  TradeProgress,
  type AnimatedProgressProps,
  type CircularProgressProps,
  type LessonProgressProps,
  type ScrollProgressProps,
} from "./progress";

export { KpiCard, MetricSet, type KpiCardProps, type MetricSetProps } from "./metrics/kpi-card";

export {
  MotionTimeline,
  type MotionTimelineProps,
  type TimelineStep,
} from "./timeline/motion-timeline";

export {
  FlowDiagram,
  type FlowDiagramProps,
  type FlowEdge,
  type FlowNode,
} from "./flow/flow-diagram";
