import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { buildBreadcrumbListJsonLd, buildLocalizedAlternates } from "@/lib/seo/public";

const ApplicationForm = dynamic(
  () => import("@/features/careers/components").then((mod) => mod.ApplicationForm),
  {
    loading: () => <div className="mx-auto mt-6 h-[700px] w-full max-w-5xl animate-pulse rounded-3xl bg-[rgb(var(--pg-surface-rgb,15_26_45))]" />,
  }
);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "careers.apply.meta" });

  return {
    title: t("title"),
    description: t("description"),
    alternates: buildLocalizedAlternates(locale, "/careers/apply"),
  };
}

export default async function CareersApplyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "careers.apply.meta" });
  const breadcrumbJsonLd = buildBreadcrumbListJsonLd([
    { name: locale === "ar" ? "الرئيسية" : "Home", path: `/${locale}` },
    { name: locale === "ar" ? "الوظائف" : "Careers", path: `/${locale}/careers` },
    { name: t("title"), path: `/${locale}/careers/apply` },
  ]);

  return (
    <main className="mx-auto w-full max-w-[1260px] px-4 pb-16 pt-[112px] sm:px-6 sm:pb-20 md:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ApplicationForm />
    </main>
  );
}