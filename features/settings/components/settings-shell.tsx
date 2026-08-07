"use client";

import { useCallback, useEffect, useMemo, useRef } from "react";

import { getCategoryMeta } from "@/features/settings/data/catalog";
import { AboutSettingsSection } from "@/features/settings/components/sections/about-section";
import { AccessibilitySettingsSection } from "@/features/settings/components/sections/accessibility-section";
import { AppearanceSettingsSection } from "@/features/settings/components/sections/appearance-section";
import { DataSettingsSection } from "@/features/settings/components/sections/data-section";
import { ExperimentalSettingsSection } from "@/features/settings/components/sections/experimental-section";
import { GeneralSettingsSection } from "@/features/settings/components/sections/general-section";
import { LearningSettingsSection } from "@/features/settings/components/sections/learning-section";
import { NotificationsSettingsSection } from "@/features/settings/components/sections/notifications-section";
import { PrivacySettingsSection } from "@/features/settings/components/sections/privacy-section";
import { SimulatorSettingsSection } from "@/features/settings/components/sections/simulator-section";
import { TradingSettingsSection } from "@/features/settings/components/sections/trading-section";
import { SettingsBreadcrumb } from "@/features/settings/components/settings-breadcrumb";
import { SettingsSaveIndicator } from "@/features/settings/components/settings-save-indicator";
import {
  SettingsSearch,
  type SettingsSearchHandle,
} from "@/features/settings/components/settings-search";
import { SettingsSidebar } from "@/features/settings/components/settings-sidebar";
import { useSettings } from "@/features/settings/hooks/use-settings";
import type { SettingsCategoryId } from "@/features/settings/types/settings";

export function SettingsShell() {
  const {
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
    visibleCategories,
    saveStatus,
    hasHydrated,
  } = useSettings();
  const searchRef = useRef<SettingsSearchHandle>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const activeMeta = useMemo(
    () => getCategoryMeta(activeCategory as SettingsCategoryId),
    [activeCategory],
  );

  const visibleIds = useMemo(
    () => new Set(visibleCategories.map((category) => category.id)),
    [visibleCategories],
  );

  const selectCategory = useCallback(
    (id: SettingsCategoryId) => {
      setActiveCategory(id);
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    },
    [setActiveCategory],
  );

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const isSearchCombo =
        (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
      if (isSearchCombo) {
        event.preventDefault();
        event.stopPropagation();
        searchRef.current?.focus();
        return;
      }

      if (event.key === "/" && !isEditableTarget(event.target)) {
        event.preventDefault();
        searchRef.current?.focus();
      }
    }

    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, []);

  useEffect(() => {
    const root = contentRef.current;
    if (!root) return;

    const sections = Array.from(root.querySelectorAll<HTMLElement>("section[id]"));
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const top = visible[0]?.target.id;
        if (top && top !== activeCategory) {
          setActiveCategory(top);
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.15, 0.4, 0.7] },
    );

    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, [activeCategory, setActiveCategory, visibleIds, hasHydrated]);

  if (!hasHydrated) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-sm text-muted-foreground">
        Loading settings…
      </div>
    );
  }

  return (
    <div className="relative">
      <header className="mb-6 flex flex-col gap-4 border-b border-border/50 pb-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1">
            <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
            <p className="max-w-xl text-sm text-muted-foreground text-pretty">
              Customize your learning and trading experience.
            </p>
          </div>
          <SettingsSaveIndicator status={saveStatus} />
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <SettingsSearch
            ref={searchRef}
            value={searchQuery}
            onChange={setSearchQuery}
          />
          <p className="hidden text-xs text-muted-foreground sm:block">
            <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px]">
              ⌘K
            </kbd>{" "}
            search · arrows navigate categories
          </p>
        </div>
        <SettingsBreadcrumb section={activeMeta.label} />
      </header>

      <div className="grid gap-8 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="lg:sticky lg:top-6 lg:self-start">
          <div className="rounded-2xl border border-border/50 bg-card/40 p-2 backdrop-blur-xl">
            <SettingsSidebar
              categories={visibleCategories}
              activeCategory={activeCategory}
              onSelect={selectCategory}
            />
          </div>
        </aside>

        <div ref={contentRef} className="flex min-w-0 flex-col gap-10 pb-16">
          {visibleIds.size === 0 ? (
            <p className="rounded-2xl border border-dashed border-border/60 px-6 py-10 text-center text-sm text-muted-foreground">
              No settings match “{searchQuery}”.
            </p>
          ) : (
            <>
              <GeneralSettingsSection hidden={!visibleIds.has("general")} />
              <AppearanceSettingsSection hidden={!visibleIds.has("appearance")} />
              <LearningSettingsSection hidden={!visibleIds.has("learning")} />
              <TradingSettingsSection hidden={!visibleIds.has("trading")} />
              <SimulatorSettingsSection hidden={!visibleIds.has("simulator")} />
              <AccessibilitySettingsSection hidden={!visibleIds.has("accessibility")} />
              <NotificationsSettingsSection hidden={!visibleIds.has("notifications")} />
              <DataSettingsSection hidden={!visibleIds.has("data")} />
              <PrivacySettingsSection hidden={!visibleIds.has("privacy")} />
              <ExperimentalSettingsSection hidden={!visibleIds.has("experimental")} />
              <AboutSettingsSection hidden={!visibleIds.has("about")} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    target.isContentEditable
  );
}
