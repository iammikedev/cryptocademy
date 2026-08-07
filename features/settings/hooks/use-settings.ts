"use client";

import { useCallback, useEffect, useMemo, useRef } from "react";

import {
  SETTINGS_CATEGORIES,
  SETTINGS_FIELDS,
} from "@/features/settings/data/catalog";
import { useSettingsStore } from "@/features/settings/stores/settings-store";
import type {
  AppSettings,
  SaveStatus,
  SettingsCategoryId,
  SettingsPath,
  SettingsSectionKey,
} from "@/features/settings/types/settings";

const SAVE_DEBOUNCE_MS = 400;
const SAVED_FLASH_MS = 1400;

type PathValue<P extends SettingsPath> = P extends `${infer S}.${infer K}`
  ? S extends SettingsSectionKey
    ? K extends keyof AppSettings[S]
      ? AppSettings[S][K]
      : never
    : never
  : never;

function matchesQuery(
  query: string,
  parts: Array<string | undefined>,
): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return parts.some((part) => part?.toLowerCase().includes(q));
}

export function useSettings() {
  const settings = useSettingsStore((s) => s.settings);
  const saveStatus = useSettingsStore((s) => s.saveStatus);
  const hasHydrated = useSettingsStore((s) => s.hasHydrated);
  const activeCategory = useSettingsStore((s) => s.activeCategory);
  const searchQuery = useSettingsStore((s) => s.searchQuery);
  const setSetting = useSettingsStore((s) => s.setSetting);
  const patchSection = useSettingsStore((s) => s.patchSection);
  const replaceSettings = useSettingsStore((s) => s.replaceSettings);
  const resetSettings = useSettingsStore((s) => s.resetSettings);
  const resetSection = useSettingsStore((s) => s.resetSection);
  const setSaveStatus = useSettingsStore((s) => s.setSaveStatus);
  const setActiveCategory = useSettingsStore((s) => s.setActiveCategory);
  const setSearchQuery = useSettingsStore((s) => s.setSearchQuery);

  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const flashTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (saveStatus !== "saving") return;

    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      setSaveStatus("saved");
      if (flashTimer.current) clearTimeout(flashTimer.current);
      flashTimer.current = setTimeout(() => setSaveStatus("idle"), SAVED_FLASH_MS);
    }, SAVE_DEBOUNCE_MS);

    return () => {
      if (saveTimer.current) clearTimeout(saveTimer.current);
    };
  }, [settings, saveStatus, setSaveStatus]);

  const update = useCallback(
    <P extends SettingsPath>(path: P, value: PathValue<P>) => {
      setSetting(path, value);
    },
    [setSetting],
  );

  const visibleCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return SETTINGS_CATEGORIES;

    return SETTINGS_CATEGORIES.filter((category) => {
      const categoryMatch = matchesQuery(q, [
        category.label,
        category.description,
        ...(category.keywords ?? []),
      ]);
      if (categoryMatch) return true;
      return SETTINGS_FIELDS.some(
        (field) =>
          field.category === category.id &&
          matchesQuery(q, [
            field.title,
            field.description,
            ...(field.keywords ?? []),
          ]),
      );
    });
  }, [searchQuery]);

  const matchingFieldIds = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return null;
    return new Set(
      SETTINGS_FIELDS.filter((field) =>
        matchesQuery(q, [
          field.title,
          field.description,
          ...(field.keywords ?? []),
          getCategoryLabel(field.category),
        ]),
      ).map((field) => field.id),
    );
  }, [searchQuery]);

  const isFieldVisible = useCallback(
    (fieldId: string, category: SettingsCategoryId) => {
      if (!matchingFieldIds) return true;
      if (matchingFieldIds.has(fieldId)) return true;
      // Keep whole category visible when the category label itself matched
      const categoryMeta = SETTINGS_CATEGORIES.find((c) => c.id === category);
      if (
        categoryMeta &&
        matchesQuery(searchQuery, [
          categoryMeta.label,
          categoryMeta.description,
          ...(categoryMeta.keywords ?? []),
        ])
      ) {
        return true;
      }
      return false;
    },
    [matchingFieldIds, searchQuery],
  );

  return {
    settings,
    saveStatus: saveStatus as SaveStatus,
    hasHydrated,
    activeCategory,
    searchQuery,
    visibleCategories,
    matchingFieldIds,
    isFieldVisible,
    update,
    patchSection,
    replaceSettings,
    resetSettings,
    resetSection,
    setActiveCategory,
    setSearchQuery,
  };
}

function getCategoryLabel(id: SettingsCategoryId): string {
  return SETTINGS_CATEGORIES.find((c) => c.id === id)?.label ?? id;
}

export function useSettingValue<P extends SettingsPath>(path: P): PathValue<P> {
  return useSettingsStore((state) => {
    const [section, key] = path.split(".") as [SettingsSectionKey, string];
    return state.settings[section][key as keyof AppSettings[typeof section]] as PathValue<P>;
  });
}
