"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";

export function CareersHero() {
  const t = useTranslations("careers.hero");

  return (
    <section className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[linear-gradient(145deg,rgb(var(--pg-scrim-rgb,12_24_41)/calc(0.94*var(--pg-scrim-gain,1))),rgb(var(--pg-scrim-rgb,8_16_29)/calc(0.96*var(--pg-scrim-gain,1))))] px-6 py-12 shadow-[0_30px_90px_rgb(var(--pg-shadow-rgb,0_0_0)/calc(0.45*var(--pg-shadow-gain,1)))] sm:px-10 sm:py-16">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_18%_22%,rgba(130,192,255,0.16),transparent_42%),radial-gradient(circle_at_86%_16%,rgba(96,166,255,0.14),transparent_35%)]"
      />

      <div className="relative mx-auto max-w-4xl text-center">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-blue-200/90">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-blue-300" />
          {t("eyebrow")}
        </p>

        <h1 className="font-heading text-[34px] leading-[1.08] tracking-[-0.02em] text-white sm:text-[46px] md:text-[58px]">
          {t("title")}
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-7 text-slate-300 sm:text-[17px] sm:leading-8">
          {t("subtitle")}
        </p>

        <div className="mt-8">
          <Link
            href="/careers/apply"
            className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-blue-100/45 bg-gradient-to-r from-[rgb(var(--pg-btn-wide-from-rgb,42_133_235))] via-[rgb(var(--pg-btn-wide-via-rgb,79_168_255))] to-[rgb(var(--pg-btn-wide-to-rgb,29_102_200))] px-8 py-3 text-[15px] font-semibold text-[#fff] shadow-[0_18px_48px_rgb(var(--pg-glow-rgb,67_149_246)/calc(0.3*var(--pg-glow-gain,1)))] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_56px_rgb(var(--pg-glow-rgb,76_159_255)/calc(0.36*var(--pg-glow-gain,1)))]"
          >
            {t("cta")}
          </Link>
        </div>
      </div>
    </section>
  );
}