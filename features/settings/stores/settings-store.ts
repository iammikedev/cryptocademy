import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { DEFAULT_SETTINGS, SETTINGS_STORAGE_KEY } from "@/features/settings/data/defaults";
import {
  parseAppSettings,
  SETTINGS_SCHEMA_VERSION,
} from "@/features/settings/schemas/settings-schema";
import type {
  AppSettings,
  SaveStatus,
  SettingsPath,
  SettingsSectionKey,
} from "@/features/settings/types/settings";

type PathValue<P extends SettingsPath> = P extends `${infer S}.${infer K}`
  ? S extends SettingsSectionKey
    ? K extends keyof AppSettings[S]
      ? AppSettings[S][K]
      : never
    : never
  : never;

interface SettingsStoreState {
  settings: AppSettings;
  saveStatus: SaveStatus;
  hasHydrated: boolean;
  activeCategory: string;
  searchQuery: string;
}

interface SettingsStoreActions {
  setHasHydrated: (value: boolean) => void;
  setSaveStatus: (status: SaveStatus) => void;
  setActiveCategory: (category: string) => void;
  setSearchQuery: (query: string) => void;
  setSetting: <P extends SettingsPath>(path: P, value: PathValue<P>) => void;
  patchSection: <S extends SettingsSectionKey>(
    section: S,
    patch: Partial<AppSettings[S]>,
  ) => void;
  replaceSettings: (settings: AppSettings) => void;
  resetSettings: () => void;
  resetSection: (section: SettingsSectionKey) => void;
}

export type SettingsStore = SettingsStoreState & SettingsStoreActions;

function setPathValue(settings: AppSettings, path: SettingsPath, value: unknown): AppSettings {
  const [section, key] = path.split(".") as [SettingsSectionKey, string];
  return {
    ...settings,
    [section]: {
      ...settings[section],
      [key]: value,
    },
  };
}

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      settings: DEFAULT_SETTINGS,
      saveStatus: "idle",
      hasHydrated: false,
      activeCategory: "general",
      searchQuery: "",

      setHasHydrated: (value) => set({ hasHydrated: value }),
      setSaveStatus: (status) => set({ saveStatus: status }),
      setActiveCategory: (category) => set({ activeCategory: category }),
      setSearchQuery: (query) => set({ searchQuery: query }),

      setSetting: (path, value) =>
        set((state) => ({
          settings: setPathValue(state.settings, path, value),
          saveStatus: "saving",
        })),

      patchSection: (section, patch) =>
        set((state) => ({
          settings: {
            ...state.settings,
            [section]: {
              ...state.settings[section],
              ...patch,
            },
          },
          saveStatus: "saving",
        })),

      replaceSettings: (settings) =>
        set({
          settings: parseAppSettings(settings, DEFAULT_SETTINGS),
          saveStatus: "saving",
        }),

      resetSettings: () =>
        set({
          settings: { ...DEFAULT_SETTINGS, version: SETTINGS_SCHEMA_VERSION },
          saveStatus: "saving",
        }),

      resetSection: (section) =>
        set((state) => ({
          settings: {
            ...state.settings,
            [section]: { ...DEFAULT_SETTINGS[section] },
          },
          saveStatus: "saving",
        })),
    }),
    {
      name: SETTINGS_STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      version: SETTINGS_SCHEMA_VERSION,
      partialize: (state) => ({ settings: state.settings }),
      merge: (persisted, current) => {
        const persistedState = persisted as Partial<SettingsStore> | undefined;
        return {
          ...current,
          ...persistedState,
          settings: parseAppSettings(persistedState?.settings, DEFAULT_SETTINGS),
        };
      },
      migrate: (persisted) => {
        const raw = persisted as { settings?: unknown } | unknown;
        const settings =
          raw && typeof raw === "object" && "settings" in raw
            ? (raw as { settings: unknown }).settings
            : raw;
        return {
          settings: parseAppSettings(settings, DEFAULT_SETTINGS),
        } as SettingsStore;
      },
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);
