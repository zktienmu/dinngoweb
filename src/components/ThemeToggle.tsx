"use client";

import { useEffect, useSyncExternalStore } from "react";
import { useLang } from "@/lib/i18n";

const STORAGE_KEY = "theme";

const listeners = new Set<() => void>();
function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function readDark(): boolean {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "dark") return true;
    if (stored === "light") return false;
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  } catch {
    return false;
  }
}

export default function ThemeToggle() {
  const { t } = useLang();
  // SSR snapshot is `false`; client snapshot reads localStorage / system preference.
  // Matches the inline bootstrap script in src/app/layout.tsx so first paint
  // matches the eventual hydrated state without a flash.
  const dark = useSyncExternalStore(subscribe, readDark, () => false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const toggle = () => {
    const next = !dark;
    try {
      localStorage.setItem(STORAGE_KEY, next ? "dark" : "light");
    } catch {
      // localStorage unavailable; theme will revert on next visit.
    }
    listeners.forEach((fn) => fn());
  };

  return (
    <button
      onClick={toggle}
      className="w-8 h-8 inline-flex items-center justify-center rounded-full text-ink-secondary hover:text-primary hover:bg-primary-bg-subdued transition-colors"
      aria-label={dark ? t.themeToggle.toLight : t.themeToggle.toDark}
    >
      {dark ? (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ) : (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      )}
    </button>
  );
}
