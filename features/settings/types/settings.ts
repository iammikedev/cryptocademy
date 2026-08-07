/**
 * Settings domain types.
 * Nested by category so new prefs can land without flattening the whole tree.
 */

export type SettingsCategoryId =
  | "general"
  | "appearance"
  | "learning"
  | "trading"
  | "simulator"
  | "accessibility"
  | "notifications"
  | "data"
  | "privacy"
  | "experimental"
  | "about";

export type ThemePreference = "system" | "light" | "dark";
export type AccentColor = "green" | "blue" | "purple" | "orange";
export type FontScale = "small" | "medium" | "large";
export type AnimationSpeed = "slow" | "normal" | "fast";
export type LearningDifficulty = "beginner" | "intermediate" | "advanced";
export type PreferredCurrency = "USD" | "EUR" | "PHP";
export type ChartTimeframe = "1m" | "5m" | "15m" | "1h" | "4h" | "1d";
export type SimulatorMarket = "BTC" | "ETH" | "SOL";
export type DateFormat = "mdy" | "dmy" | "ymd";
export type NumberFormat = "en-US" | "de-DE" | "en-PH";
export type DataStorageLocation = "local" | "synced";
export type ColorBlindMode = "none" | "protanopia" | "deuteranopia" | "tritanopia";
export type ReleaseChannel = "stable" | "beta" | "canary";

export interface GeneralSettings {
  username: string;
  language: string;
  timezone: string;
  dateFormat: DateFormat;
  numberFormat: NumberFormat;
  autosave: boolean;
  rememberLastLesson: boolean;
  onboardingTips: boolean;
}

export interface AppearanceSettings {
  theme: ThemePreference;
  accentColor: AccentColor;
  fontScale: FontScale;
  animationSpeed: AnimationSpeed;
  reducedMotion: boolean;
  roundedUi: boolean;
  compactMode: boolean;
  glassEffect: boolean;
}

export interface LearningSettings {
  autoPlayAnimations: boolean;
  replaySpeed: number;
  showHints: boolean;
  showExplanationsAutomatically: boolean;
  showGlossaryTooltips: boolean;
  highlightKeyConcepts: boolean;
  enableInteractiveQuizzes: boolean;
  autoExpandSummaries: boolean;
  progressReminders: boolean;
  difficulty: LearningDifficulty;
}

export interface TradingSettings {
  preferredCurrency: PreferredCurrency;
  defaultLeverage: number;
  defaultRiskPerTrade: number;
  defaultRrTarget: number;
  preferredTimeframe: ChartTimeframe;
  showEma20: boolean;
  showEma50: boolean;
  showEma200: boolean;
  showVwap: boolean;
  showVolume: boolean;
  showLiquidityZones: boolean;
  showFairValueGaps: boolean;
  showOrderBlocks: boolean;
  enableSmartMoneyOverlays: boolean;
}

export interface SimulatorSettings {
  defaultMarket: SimulatorMarket;
  simulationSpeed: number;
  randomSeed: string;
  showTradeHistory: boolean;
  enableReplayControls: boolean;
  pauseAfterSetup: boolean;
  autoGrade: boolean;
  enableHints: boolean;
  autoResetAfterCompletion: boolean;
}

export interface AccessibilitySettings {
  highContrast: boolean;
  reducedMotion: boolean;
  screenReaderLabels: boolean;
  keyboardNavigation: boolean;
  largeButtons: boolean;
  largeText: boolean;
  colorBlindMode: ColorBlindMode;
  focusRing: boolean;
  tabNavigation: boolean;
}

export interface NotificationSettings {
  lessonComplete: boolean;
  achievementUnlocked: boolean;
  dailyReminder: boolean;
  weeklyReview: boolean;
  tradingChallenge: boolean;
  simulatorReady: boolean;
  newLessons: boolean;
  browserNotifications: boolean;
}

export interface PrivacySettings {
  analytics: boolean;
  crashReports: boolean;
  anonymousUsage: boolean;
  cookiePreferences: boolean;
  dataStorageLocation: DataStorageLocation;
}

export interface ExperimentalSettings {
  featureFlags: boolean;
  betaAnimations: boolean;
  newChartEngine: boolean;
  advancedSimulator: boolean;
  developerMode: boolean;
  verboseLogging: boolean;
}

export interface AboutInfo {
  version: string;
  buildNumber: string;
  releaseChannel: ReleaseChannel;
  license: string;
}

/** Persisted user preferences (excludes derived about metadata). */
export interface AppSettings {
  version: number;
  general: GeneralSettings;
  appearance: AppearanceSettings;
  learning: LearningSettings;
  trading: TradingSettings;
  simulator: SimulatorSettings;
  accessibility: AccessibilitySettings;
  notifications: NotificationSettings;
  privacy: PrivacySettings;
  experimental: ExperimentalSettings;
}

export type SettingsSectionKey = Exclude<keyof AppSettings, "version">;

export type SettingsPath =
  | `general.${keyof GeneralSettings}`
  | `appearance.${keyof AppearanceSettings}`
  | `learning.${keyof LearningSettings}`
  | `trading.${keyof TradingSettings}`
  | `simulator.${keyof SimulatorSettings}`
  | `accessibility.${keyof AccessibilitySettings}`
  | `notifications.${keyof NotificationSettings}`
  | `privacy.${keyof PrivacySettings}`
  | `experimental.${keyof ExperimentalSettings}`;

export interface SettingFieldMeta {
  id: string;
  path: SettingsPath;
  category: SettingsCategoryId;
  title: string;
  description: string;
  keywords?: string[];
}

export interface SettingsCategoryMeta {
  id: SettingsCategoryId;
  label: string;
  description: string;
  keywords?: string[];
}

export type SaveStatus = "idle" | "saving" | "saved";
