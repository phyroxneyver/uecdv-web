"use client";

import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSiteTheme } from "./ThemeProvider";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, mounted, toggleTheme } = useSiteTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      aria-label={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      aria-pressed={mounted ? isDark : undefined}
      onClick={toggleTheme}
      className={cn(
        "focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white/[0.95] text-brand-blue shadow-sm shadow-brand-blue/10 transition hover:-translate-y-0.5 hover:border-brand-yellow hover:text-brand-red dark:border-white/10 dark:bg-white/10 dark:text-brand-yellow",
        className
      )}
    >
      {!mounted ? (
        <span className="h-5 w-5 rounded-full bg-slate-200 dark:bg-white/20" aria-hidden="true" />
      ) : isDark ? (
        <Sun className="h-5 w-5" aria-hidden="true" />
      ) : (
        <Moon className="h-5 w-5" aria-hidden="true" />
      )}
    </button>
  );
}
