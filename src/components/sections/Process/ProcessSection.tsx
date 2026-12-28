"use client";

import { useTranslations } from "next-intl";
import { SectionHeading } from "@/components/ui/SectionHeading";

const STEP_KEYS = ["discover", "plan", "execute", "deliver"] as const;

export function ProcessSection() {
  const t = useTranslations("process");
  return (
    <section id="process" className="relative z-10 overflow-hidden bg-transparent py-24 md:py-36">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_bottom_left,rgba(92,149,255,0.14),transparent_45%)]" />

      <div className="mx-auto max-w-[1380px] px-5 md:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={t("title")}
            description={t("description")}
          />
        </div>

        <div data-home-stagger className="mt-14 grid gap-5 md:mt-16 lg:grid-cols-4">
          {STEP_KEYS.map((key, index) => (
            <div
              key={key}
              className="rounded-[24px] border border-white/10 bg-[linear-gradient(180deg,rgb(var(--pg-surface-rgb,8_18_35)/calc(0.7*var(--pg-surface-gain,1))),rgb(var(--pg-surface-rgb,8_18_35)/calc(0.42*var(--pg-surface-gain,1))))] p-6 shadow-[0_18px_45px_rgb(var(--pg-shadow-rgb,0_0_0)/calc(0.24*var(--pg-shadow-gain,1)))] backdrop-blur-[6px]"
            >
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-semibold uppercase tracking-[0.24em] text-blue-300">
                  {t(`steps.${key}.phase`)}
                </span>
                <span className="text-[12px] uppercase tracking-[0.24em] text-text-tertiary">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mt-5 font-heading text-[22px] text-text-primary">
                {t(`steps.${key}.title`)}
              </h3>
              <p className="mt-3 text-[15px] leading-7 text-text-secondary">
                {t(`steps.${key}.description`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
