"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";

export function HeroContent() {
  const t = useTranslations("hero");

  return (
    <div data-hero-content className="mx-auto flex w-full max-w-[760px] flex-col items-center text-center will-change-transform">
      <div
        className="mb-4 inline-flex h-[51px] animate-fade-up items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-2 opacity-0 shadow-[0_8px_30px_rgb(var(--pg-shadow-rgb,3_8_20)/calc(0.2*var(--pg-shadow-gain,1)))] backdrop-blur-xl sm:mb-5 lg:h-[54px]"
        style={{ animationDelay: "0.1s" }}
      >
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-blue-300 shadow-[0_0_8px_rgb(var(--pg-glow-rgb,87_164_255)/calc(0.75*var(--pg-glow-gain,1)))]" />
        <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-blue-200/90 sm:text-[12px]">
          {t("eyebrow")}
        </span>
      </div>

      <h1
        className="min-h-[73px] animate-fade-up font-heading text-[34px] leading-[1.02] tracking-[-0.025em] text-white opacity-0 sm:text-[44px] md:text-[56px] lg:min-h-[200px] lg:text-[64px]"
        style={{ animationDelay: "0.2s" }}
      >
        <span className="block">
          {t("headlineLine1")} {t("headlineLine2")}
        </span>
        <span className="mt-1 block bg-gradient-to-r from-[rgb(var(--pg-title-from-rgb,255_255_255))] via-[rgb(var(--pg-title-via-rgb,226_232_240))] to-[rgb(var(--pg-title-to-rgb,147_197_253))] bg-clip-text text-transparent">
          {t("headlineLine3")}
        </span>
      </h1>

      <div className="mx-auto mt-5 h-px w-16 animate-fade-up bg-gradient-to-r from-transparent via-blue-400/80 to-transparent opacity-0 sm:mt-6 sm:w-20" style={{ animationDelay: "0.26s" }} />

      <p
        className="mx-auto mt-5 min-h-[84px] max-w-[620px] animate-fade-up px-2 text-[15px] leading-7 text-slate-300/85 opacity-0 sm:mt-6 sm:text-base sm:leading-8 lg:min-h-[96px]"
        style={{ animationDelay: "0.32s" }}
      >
        {t("subtext")}
      </p>

      <div className="mt-8 flex animate-fade-up flex-col items-center gap-3 opacity-0 sm:mt-9 sm:flex-row" style={{ animationDelay: "0.42s" }}>
        <Link
          href="/services"
          className="group relative inline-flex min-h-[52px] w-full items-center justify-center gap-3 overflow-hidden rounded-full border border-blue-100/45 bg-gradient-to-r from-[rgb(var(--pg-btn-wide-from-rgb,42_133_235))] via-[rgb(var(--pg-btn-wide-via-rgb,79_168_255))] to-[rgb(var(--pg-btn-wide-to-rgb,29_102_200))] px-7 py-3.5 text-[15px] font-semibold text-[#fff] shadow-[0_16px_42px_rgb(var(--pg-glow-rgb,57_138_239)/calc(0.28*var(--pg-glow-gain,1)))] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_48px_rgb(var(--pg-glow-rgb,70_152_255)/calc(0.36*var(--pg-glow-gain,1)))] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/75 focus-visible:ring-offset-2 focus-visible:ring-offset-[rgb(var(--pg-surface-rgb,3_8_20))] sm:w-auto"
        >
          <span aria-hidden="true" className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          <span className="relative z-10">{t("ctaPrimary")}</span>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="relative z-10 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" aria-hidden="true">
            <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
