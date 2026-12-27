"use client";

import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils/cn";
import type { Theme } from "@/lib/theme/theme";
import { useTheme } from "./ThemeProvider";

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 14.2A8.2 8.2 0 0 1 9.8 4a8.2 8.2 0 1 0 10.2 10.2Z" />
    </svg>
  );
}

const OPTIONS: Array<{ value: Theme; Icon: () => React.ReactElement }> = [
  { value: "light", Icon: SunIcon },
  { value: "dark", Icon: MoonIcon },
];

type ThemeToggleProps = {
  /** "segmented" shows both options; "compact" is one button for tight headers. */
  variant?: "segmented" | "compact";
  showLabels?: boolean;
  className?: string;
};

export function ThemeToggle({ variant = "segmented", showLabels = false, className }: ThemeToggleProps) {
  const t = useTranslations("theme");
  const { theme, setTheme } = useTheme();

  if (variant === "compact") {
    const next: Theme = theme === "dark" ? "light" : "dark";
    const label = t(next === "light" ? "switchToLight" : "switchToDark");
    return (
      <button
        type="button"
        onClick={() => setTheme(next)}
        aria-label={label}
        title={label}
        className={cn(
          "pg-panel-pill inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-text-secondary transition-colors duration-200 hover:text-text-primary",
          className
        )}
      >
        {next === "light" ? <SunIcon /> : <MoonIcon />}
      </button>
    );
  }

  return (
    <div
      role="group"
      aria-label={t("label")}
      className={cn("pg-panel-pill inline-flex items-center rounded-full border border-white/[0.08] bg-white/[0.03] p-0.5", className)}
    >
      {OPTIONS.map(({ value, Icon }) => (
        <button
          key={value}
          type="button"
          onClick={() => setTheme(value)}
          aria-pressed={theme === value}
          aria-label={t(value)}
          title={t(value)}
          className={cn(
            "inline-flex h-8 items-center justify-center gap-2 rounded-full transition-colors duration-200",
            showLabels ? "px-4 text-sm font-medium" : "w-8",
            theme === value ? "bg-accent-primary text-[#fff]" : "text-text-secondary hover:text-text-primary"
          )}
        >
          <Icon />
          {showLabels ? <span>{t(value)}</span> : null}
        </button>
      ))}
    </div>
  );
}
