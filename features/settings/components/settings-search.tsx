"use client";

import { Search, X } from "lucide-react";
import {
  forwardRef,
  type KeyboardEvent,
  useImperativeHandle,
  useRef,
} from "react";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export interface SettingsSearchHandle {
  focus: () => void;
  clear: () => void;
}

interface SettingsSearchProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
  placeholder?: string;
}

export const SettingsSearch = forwardRef<SettingsSearchHandle, SettingsSearchProps>(
  function SettingsSearch(
    {
      value,
      onChange,
      className,
      placeholder = "Search settings…",
    },
    ref,
  ) {
    const inputRef = useRef<HTMLInputElement>(null);

    useImperativeHandle(ref, () => ({
      focus: () => inputRef.current?.focus(),
      clear: () => onChange(""),
    }));

    function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
      if (event.key === "Escape" && value) {
        event.preventDefault();
        event.stopPropagation();
        onChange("");
      }
    }

    return (
      <div className={cn("relative w-full max-w-md", className)}>
        <Search
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <Input
          ref={inputRef}
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          aria-label="Search settings"
          className="h-10 rounded-xl border-border/60 bg-card/40 pr-9 pl-9 backdrop-blur-md"
        />
        {value ? (
          <button
            type="button"
            onClick={() => onChange("")}
            className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            aria-label="Clear search"
          >
            <X className="size-3.5" aria-hidden="true" />
          </button>
        ) : null}
      </div>
    );
  },
);
