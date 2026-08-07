export { DataPortability } from "@/features/settings/components/data-portability";
export { SettingsShell } from "@/features/settings/components/settings-shell";
/** @deprecated Prefer SettingsShell — kept for any lingering imports. */
export { SettingsShell as SettingsPanel } from "@/features/settings/components/settings-shell";
export { SettingsEffects } from "@/features/settings/components/settings-effects";
export { useSettings, useSettingValue } from "@/features/settings/hooks/use-settings";
export { useSettingsStore } from "@/features/settings/stores/settings-store";
export { DEFAULT_SETTINGS, ABOUT_INFO, SETTINGS_STORAGE_KEY } from "@/features/settings/data/defaults";
export { SETTINGS_CATEGORIES, SETTINGS_FIELDS } from "@/features/settings/data/catalog";
export { appSettingsSchema, parseAppSettings } from "@/features/settings/schemas/settings-schema";
export {
  JOURNAL_STORAGE_KEY,
  PROGRESS_STORAGE_KEY,
  exportUserData,
  importUserData,
  serializeUserDataExport,
} from "@/features/settings/utils/export-import";
export type { ImportUserDataResult, UserDataExport } from "@/features/settings/utils/export-import";
export type {
  AppSettings,
  SettingsCategoryId,
  SettingsPath,
  SaveStatus,
} from "@/features/settings/types/settings";
