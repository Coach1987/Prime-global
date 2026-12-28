import { getTranslations } from "next-intl/server";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactInfoCard } from "./ContactInfoCard";
import { ContactForm } from "./ContactForm";
import { ContactMap } from "./ContactMap";

export async function ContactSection() {
  const t = await getTranslations("contact");

  return (
    <section
      id="contact"
      className="relative z-10 isolate overflow-hidden bg-transparent py-20 md:py-32 lg:py-40"
    >
      {/* Cinematic Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(var(--pg-scrim-rgb,2_7_17)/calc(0.28*var(--pg-scrim-gain,1)))_0%,rgb(var(--pg-scrim-rgb,6_17_29)/calc(0.14*var(--pg-scrim-gain,1)))_45%,rgb(var(--pg-scrim-rgb,3_8_20)/calc(0.34*var(--pg-scrim-gain,1)))_100%)]" />

        <div className="absolute inset-0 opacity-[0.022] bg-[linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)] bg-[size:70px_70px]" />

        <div className="absolute left-[-240px] top-[10%] h-[520px] w-[520px] rounded-full bg-blue-600/12 blur-[170px]" />

        <div className="absolute right-[-240px] bottom-0 h-[520px] w-[520px] rounded-full bg-cyan-500/10 blur-[180px]" />
      </div>

      <div className="mx-auto max-w-[1380px] px-5 sm:px-6 md:px-8 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={t("title")}
            description={t("description")}
          />
        </div>

        <div
          aria-hidden="true"
          className="mx-auto mt-10 flex max-w-md items-center gap-4"
        >
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-blue-400/30" />
          <span className="h-2 w-2 rounded-full bg-blue-300 shadow-[0_0_14px_rgb(var(--pg-glow-rgb,120_190_255)/calc(0.9*var(--pg-glow-gain,1)))]" />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-blue-400/30" />
        </div>

        <div data-home-stagger className="mt-16 grid gap-8 lg:grid-cols-[430px_1fr]">
          <ContactInfoCard />
          <ContactForm />
        </div>

        <div data-home-reveal="supporting" className="mt-10 overflow-hidden rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgb(var(--pg-surface-rgb,8_18_35)/calc(0.74*var(--pg-surface-gain,1))),rgb(var(--pg-surface-rgb,8_18_35)/calc(0.48*var(--pg-surface-gain,1))))] shadow-[0_30px_80px_rgb(var(--pg-shadow-rgb,0_0_0)/calc(0.35*var(--pg-shadow-gain,1)))] backdrop-blur-[4px]">
          <ContactMap />
        </div>
      </div>
    </section>
  );
}
