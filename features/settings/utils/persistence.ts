import { DEFAULT_SETTINGS, SETTINGS_STORAGE_KEY } from "@/features/settings/data/defaults";
import { parseAppSettings } from "@/features/settings/schemas/settings-schema";
import type { AppSettings } from "@/features/settings/types/settings";

export { SETTINGS_STORAGE_KEY };

/** Read and validate settings from localStorage (SSR-safe). */
export function loadPersistedSettings(): AppSettings {
  if (typeof window === "undefined") return DEFAULT_SETTINGS;

  try {
    const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed: unknown = JSON.parse(raw);
    // Zustand persist wraps as `{ state, version }`
    const state =
      parsed && typeof parsed === "object" && "state" in parsed
        ? (parsed as { state: unknown }).state
        : parsed;
    return parseAppSettings(state, DEFAULT_SETTINGS);
  } catch {
    return DEFAULT_SETTINGS;
  }
}

/** Serialize settings for file export. */
export function serializeSettingsExport(settings: AppSettings): string {
  return JSON.stringify(
    {
      type: "cfa-settings",
      exportedAt: new Date().toISOString(),
      settings,
    },
    null,
    2,
  );
}

const settingsExportSchemaShape = {
  type: "cfa-settings",
} as const;

/** Parse a settings JSON export and return validated settings or an error. */
export function parseSettingsImport(rawJson: string):
  | { success: true; settings: AppSettings }
  | { success: false; error: string } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    return { success: false, error: "That file is not valid JSON." };
  }

  if (!parsed || typeof parsed !== "object") {
    return { success: false, error: "That file doesn't look like a settings export." };
  }

  const doc = parsed as Record<string, unknown>;
  if (doc.type !== settingsExportSchemaShape.type && !("general" in doc)) {
    return { success: false, error: "That file doesn't match the settings export format." };
  }

  const payload = "settings" in doc ? doc.settings : doc;
  return { success: true, settings: parseAppSettings(payload, DEFAULT_SETTINGS) };
}

/** Clear the settings persistence key (does not touch progress/journal). */
export function clearSettingsStorage(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(SETTINGS_STORAGE_KEY);
}
