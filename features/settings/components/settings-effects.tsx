"use client";

import { useTheme } from "next-themes";
import { useEffect } from "react";

import { useProgressStore } from "@/features/progress";
import { useSettingsStore } from "@/features/settings/stores/settings-store";
import type { AccentColor, FontScale } from "@/features/settings/types/settings";

const ACCENT_OKLCH: Record<AccentColor, { accent: string; foreground: string }> = {
  green: {
    accent: "oklch(0.72 0.12 165)",
    foreground: "oklch(0.16 0.04 165)",
  },
  blue: {
    accent: "oklch(0.68 0.14 250)",
    foreground: "oklch(0.98 0.01 250)",
  },
  purple: {
    accent: "oklch(0.68 0.14 300)",
    foreground: "oklch(0.98 0.01 300)",
  },
  orange: {
    accent: "oklch(0.72 0.16 55)",
    foreground: "oklch(0.18 0.04 55)",
  },
};

const FONT_SCALE: Record<FontScale, string> = {
  small: "15px",
  medium: "16px",
  large: "18px",
};

const ANIMATION_SPEED: Record<"slow" | "normal" | "fast", string> = {
  slow: "1.35",
  normal: "1",
  fast: "0.7",
};

/**
 * Applies appearance + accessibility preferences to the document root.
 * Mount once near the settings shell (and optionally at app root later).
 */
export function SettingsEffects() {
  const appearance = useSettingsStore((s) => s.settings.appearance);
  const accessibility = useSettingsStore((s) => s.settings.accessibility);
  const hasHydrated = useSettingsStore((s) => s.hasHydrated);
  const setReducedMotion = useProgressStore((s) => s.setReducedMotion);
  const { setTheme } = useTheme();

  useEffect(() => {
    if (!hasHydrated) return;
    setTheme(appearance.theme);
  }, [appearance.theme, hasHydrated, setTheme]);

  useEffect(() => {
    if (!hasHydrated) return;
    const reduced = appearance.reducedMotion || accessibility.reducedMotion;
    setReducedMotion(reduced);
  }, [
    appearance.reducedMotion,
    accessibility.reducedMotion,
    hasHydrated,
    setReducedMotion,
  ]);

  useEffect(() => {
    if (!hasHydrated) return;
    const root = document.documentElement;
    const accent = ACCENT_OKLCH[appearance.accentColor];

    root.style.setProperty("--accent", accent.accent);
    root.style.setProperty("--accent-foreground", accent.foreground);
    root.style.setProperty("--primary", accent.accent);
    root.style.setProperty("--primary-foreground", accent.foreground);
    root.style.setProperty("--font-size-root", FONT_SCALE[appearance.fontScale]);
    root.style.fontSize =
      accessibility.largeText || appearance.fontScale === "large"
        ? FONT_SCALE.large
        : FONT_SCALE[appearance.fontScale];
    root.style.setProperty(
      "--motion-speed",
      ANIMATION_SPEED[appearance.animationSpeed],
    );
    root.dataset.roundedUi = appearance.roundedUi ? "true" : "false";
    root.dataset.compactMode = appearance.compactMode ? "true" : "false";
    root.dataset.glassEffect = appearance.glassEffect ? "true" : "false";
    root.dataset.highContrast = accessibility.highContrast ? "true" : "false";
    root.dataset.focusRing = accessibility.focusRing ? "true" : "false";
    root.dataset.colorBlind = accessibility.colorBlindMode;
    root.dataset.largeButtons = accessibility.largeButtons ? "true" : "false";

    const reduce =
      appearance.reducedMotion || accessibility.reducedMotion ? "true" : "false";
    root.dataset.reducedMotion = reduce;
  }, [appearance, accessibility, hasHydrated]);

  return null;
}
