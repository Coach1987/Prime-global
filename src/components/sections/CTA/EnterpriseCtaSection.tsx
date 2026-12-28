"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { smoothScrollTo } from "@/lib/utils/smoothScroll";

export function EnterpriseCtaSection() {
  const t = useTranslations("enterpriseCta");

  return (
    <section className="relative overflow-hidden bg-[var(--pg-section-bg,#040b13)] py-24 md:py-32">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(90,166,255,0.16),transparent_48%)]" />
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <div className="rounded-[32px] border border-blue-300/20 bg-[linear-gradient(135deg,rgb(var(--pg-sheen-rgb,255_255_255)/calc(0.07*var(--pg-sheen-gain,1))),rgb(var(--pg-sheen-rgb,255_255_255)/calc(0.02*var(--pg-sheen-gain,1))))] p-8 shadow-[0_30px_80px_rgb(var(--pg-shadow-rgb,0_0_0)/calc(0.24*var(--pg-shadow-gain,1)))] backdrop-blur-2xl sm:p-10 lg:p-12">
          <div className="max-w-3xl">
            <p data-home-reveal="eyebrow" className="text-[12px] font-semibold uppercase tracking-[0.24em] text-blue-300">{t("eyebrow")}</p>
            <h2 data-home-reveal="heading" className="mt-4 font-heading text-[30px] leading-tight text-text-primary sm:text-[38px]">
              {t("title")}
            </h2>
            <p data-home-reveal="body" className="mt-4 max-w-2xl text-[15px] leading-8 text-text-secondary sm:text-base">
              {t("description")}
            </p>
          </div>

          <div data-home-reveal="supporting" className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-[10px] border border-blue-100/45 bg-gradient-to-br from-[rgb(var(--pg-btn-wide-from-rgb,42_133_235))] via-[rgb(var(--pg-btn-wide-via-rgb,79_168_255))] to-[rgb(var(--pg-btn-wide-to-rgb,29_102_200))] px-7 py-[14px] text-[14px] font-semibold text-[#fff] shadow-[0_14px_34px_rgb(var(--pg-glow-rgb,67_149_246)/calc(0.3*var(--pg-glow-gain,1)))] transition-all duration-300 hover:-translate-y-[2px]"
            >
              {t("primaryCta")}
            </Link>
            <button
              type="button"
              onClick={() => smoothScrollTo("services")}
              className="inline-flex items-center justify-center rounded-[10px] border border-white/15 bg-white/[0.03] px-7 py-[14px] text-[14px] font-semibold text-text-primary transition-all duration-300 hover:border-blue-300/40 hover:bg-blue-500/[0.08]"
            >
              {t("secondaryCta")}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
