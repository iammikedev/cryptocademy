"use client";

import { useEffect } from "react";

import { CommandPalette } from "@/features/command-palette/components/command-palette";
import { useCommandPaletteStore } from "@/features/command-palette/stores/command-palette-store";

/** Mounts the command palette once and listens globally for ⌘K / Ctrl+K. */
export function CommandPaletteProvider() {
  const toggle = useCommandPaletteStore((state) => state.toggle);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const isToggleCombo = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
      if (!isToggleCombo) return;
      event.preventDefault();
      toggle();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggle]);

  return <CommandPalette />;
}
