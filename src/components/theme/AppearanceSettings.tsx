"use client";

import { useTranslations } from "next-intl";
import { ThemeToggle } from "./ThemeToggle";

/** Settings → Appearance. The host page supplies its own card styling. */
export function AppearanceSettings({ className, headingClassName }: { className: string; headingClassName: string }) {
  const t = useTranslations("theme");

  return (
    <section className={className} data-appearance-settings>
      <h2 className={headingClassName}>{t("appearance")}</h2>
      <p className="mt-2 text-sm text-text-secondary">{t("appearanceDescription")}</p>
      <ThemeToggle showLabels className="mt-4" />
    </section>
  );
}
