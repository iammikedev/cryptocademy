import { z } from "zod";

import type { AppSettings } from "@/features/settings/types/settings";

export const SETTINGS_SCHEMA_VERSION = 1;

const themePreferenceSchema = z.enum(["system", "light", "dark"]);
const accentColorSchema = z.enum(["green", "blue", "purple", "orange"]);
const fontScaleSchema = z.enum(["small", "medium", "large"]);
const animationSpeedSchema = z.enum(["slow", "normal", "fast"]);
const learningDifficultySchema = z.enum(["beginner", "intermediate", "advanced"]);
const preferredCurrencySchema = z.enum(["USD", "EUR", "PHP"]);
const chartTimeframeSchema = z.enum(["1m", "5m", "15m", "1h", "4h", "1d"]);
const simulatorMarketSchema = z.enum(["BTC", "ETH", "SOL"]);
const dateFormatSchema = z.enum(["mdy", "dmy", "ymd"]);
const numberFormatSchema = z.enum(["en-US", "de-DE", "en-PH"]);
const dataStorageLocationSchema = z.enum(["local", "synced"]);
const colorBlindModeSchema = z.enum(["none", "protanopia", "deuteranopia", "tritanopia"]);

export const generalSettingsSchema = z.object({
  username: z.string().max(64),
  language: z.string().min(2).max(16),
  timezone: z.string().min(1).max(64),
  dateFormat: dateFormatSchema,
  numberFormat: numberFormatSchema,
  autosave: z.boolean(),
  rememberLastLesson: z.boolean(),
  onboardingTips: z.boolean(),
});

export const appearanceSettingsSchema = z.object({
  theme: themePreferenceSchema,
  accentColor: accentColorSchema,
  fontScale: fontScaleSchema,
  animationSpeed: animationSpeedSchema,
  reducedMotion: z.boolean(),
  roundedUi: z.boolean(),
  compactMode: z.boolean(),
  glassEffect: z.boolean(),
});

export const learningSettingsSchema = z.object({
  autoPlayAnimations: z.boolean(),
  replaySpeed: z.number().min(0.25).max(4),
  showHints: z.boolean(),
  showExplanationsAutomatically: z.boolean(),
  showGlossaryTooltips: z.boolean(),
  highlightKeyConcepts: z.boolean(),
  enableInteractiveQuizzes: z.boolean(),
  autoExpandSummaries: z.boolean(),
  progressReminders: z.boolean(),
  difficulty: learningDifficultySchema,
});

export const tradingSettingsSchema = z.object({
  preferredCurrency: preferredCurrencySchema,
  defaultLeverage: z.number().min(1).max(125),
  defaultRiskPerTrade: z.number().min(0.1).max(10),
  defaultRrTarget: z.number().min(0.5).max(10),
  preferredTimeframe: chartTimeframeSchema,
  showEma20: z.boolean(),
  showEma50: z.boolean(),
  showEma200: z.boolean(),
  showVwap: z.boolean(),
  showVolume: z.boolean(),
  showLiquidityZones: z.boolean(),
  showFairValueGaps: z.boolean(),
  showOrderBlocks: z.boolean(),
  enableSmartMoneyOverlays: z.boolean(),
});

export const simulatorSettingsSchema = z.object({
  defaultMarket: simulatorMarketSchema,
  simulationSpeed: z.number().min(0.25).max(8),
  randomSeed: z.string().max(64),
  showTradeHistory: z.boolean(),
  enableReplayControls: z.boolean(),
  pauseAfterSetup: z.boolean(),
  autoGrade: z.boolean(),
  enableHints: z.boolean(),
  autoResetAfterCompletion: z.boolean(),
});

export const accessibilitySettingsSchema = z.object({
  highContrast: z.boolean(),
  reducedMotion: z.boolean(),
  screenReaderLabels: z.boolean(),
  keyboardNavigation: z.boolean(),
  largeButtons: z.boolean(),
  largeText: z.boolean(),
  colorBlindMode: colorBlindModeSchema,
  focusRing: z.boolean(),
  tabNavigation: z.boolean(),
});

export const notificationSettingsSchema = z.object({
  lessonComplete: z.boolean(),
  achievementUnlocked: z.boolean(),
  dailyReminder: z.boolean(),
  weeklyReview: z.boolean(),
  tradingChallenge: z.boolean(),
  simulatorReady: z.boolean(),
  newLessons: z.boolean(),
  browserNotifications: z.boolean(),
});

export const privacySettingsSchema = z.object({
  analytics: z.boolean(),
  crashReports: z.boolean(),
  anonymousUsage: z.boolean(),
  cookiePreferences: z.boolean(),
  dataStorageLocation: dataStorageLocationSchema,
});

export const experimentalSettingsSchema = z.object({
  featureFlags: z.boolean(),
  betaAnimations: z.boolean(),
  newChartEngine: z.boolean(),
  advancedSimulator: z.boolean(),
  developerMode: z.boolean(),
  verboseLogging: z.boolean(),
});

export const appSettingsSchema = z.object({
  version: z.literal(SETTINGS_SCHEMA_VERSION),
  general: generalSettingsSchema,
  appearance: appearanceSettingsSchema,
  learning: learningSettingsSchema,
  trading: tradingSettingsSchema,
  simulator: simulatorSettingsSchema,
  accessibility: accessibilitySettingsSchema,
  notifications: notificationSettingsSchema,
  privacy: privacySettingsSchema,
  experimental: experimentalSettingsSchema,
});

export type AppSettingsParsed = z.infer<typeof appSettingsSchema>;

/** Merge unknown persisted payloads onto defaults via Zod strip + partial recovery. */
export function parseAppSettings(raw: unknown, fallback: AppSettings): AppSettings {
  const result = appSettingsSchema.safeParse(raw);
  if (result.success) return result.data;

  if (!raw || typeof raw !== "object") return fallback;

  const candidate = raw as Record<string, unknown>;
  const migrated: AppSettings = {
    ...fallback,
    version: SETTINGS_SCHEMA_VERSION,
  };

  for (const key of Object.keys(fallback) as Array<keyof AppSettings>) {
    if (key === "version") continue;
    const sectionSchema = appSettingsSchema.shape[key];
    const sectionResult = sectionSchema.safeParse({
      ...fallback[key],
      ...(typeof candidate[key] === "object" && candidate[key] !== null
        ? (candidate[key] as object)
        : {}),
    });
    if (sectionResult.success) {
      (migrated as unknown as Record<string, unknown>)[key] = sectionResult.data;
    }
  }

  return migrated;
}
