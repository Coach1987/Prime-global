"use client";

import { useTranslations } from "next-intl";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

const STAT_KEYS = ["experience", "clients", "industries", "satisfaction"] as const;

function parseStat(raw: string) {
  const match = raw.match(/\d+/);
  if (!match) return { prefix: "", value: null as number | null, suffix: raw };
  const digits = match[0];
  const start = raw.indexOf(digits);
  return {
    prefix: raw.slice(0, start),
    value: Number.parseInt(digits, 10),
    suffix: raw.slice(start + digits.length),
  };
}

export function StatsSection() {
  const t = useTranslations("statsSection");
  const heroStats = useTranslations("hero.stats");

  return (
    <section id="stats" className="relative z-10 overflow-hidden bg-transparent py-24 md:py-36">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(86,163,255,0.12),transparent_40%)]" />

      <div className="mx-auto max-w-[1380px] px-5 md:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={t("title")}
            description={t("description")}
          />
        </div>

        <div data-home-stagger className="mt-14 grid gap-5 md:mt-16 md:grid-cols-2 xl:grid-cols-4">
          {STAT_KEYS.map((key) => {
            const { prefix, value, suffix } = parseStat(heroStats(`${key}.value`));
            return (
              <div
                key={key}
                className="rounded-[24px] border border-white/10 bg-[linear-gradient(180deg,rgb(var(--pg-surface-rgb,8_18_35)/calc(0.72*var(--pg-surface-gain,1))),rgb(var(--pg-surface-rgb,8_18_35)/calc(0.44*var(--pg-surface-gain,1))))] p-7 shadow-[0_18px_45px_rgb(var(--pg-shadow-rgb,0_0_0)/calc(0.2*var(--pg-shadow-gain,1)))] backdrop-blur-[6px]"
              >
                <div className="font-heading text-4xl text-blue-300 sm:text-5xl">
                  {value === null ? (
                    suffix
                  ) : (
                    <AnimatedCounter value={value} prefix={prefix} suffix={suffix} />
                  )}
                </div>
                <p className="mt-3 text-[15px] leading-7 text-text-secondary">
                  {heroStats(`${key}.label`)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
