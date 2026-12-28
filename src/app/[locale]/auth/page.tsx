import { setRequestLocale } from "next-intl/server";
import { Suspense } from "react";
import { UnifiedAuthExperience } from "@/components/auth/UnifiedAuthExperience";

export default async function AuthGatewayPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <Suspense
      fallback={
        <main className="mx-auto w-full max-w-[1120px] px-4 pb-20 pt-[124px] sm:px-6 md:px-8">
          <section className="rounded-[32px] border border-blue-200/20 bg-[linear-gradient(160deg,rgb(var(--pg-surface-rgb,9_20_38)/calc(0.88*var(--pg-surface-gain,1))),rgb(var(--pg-surface-rgb,4_12_24)/calc(0.84*var(--pg-surface-gain,1))))] p-7 shadow-[0_28px_72px_rgb(var(--pg-shadow-rgb,3_9_24)/calc(0.42*var(--pg-shadow-gain,1))),0_0_0_1px_rgb(var(--pg-glow-rgb,103_161_228)/calc(0.12*var(--pg-glow-gain,1))),0_0_34px_rgb(var(--pg-glow-rgb,57_124_209)/calc(0.16*var(--pg-glow-gain,1)))] backdrop-blur-[18px] md:p-10">
            <p className="text-sm text-text-secondary">Loading authentication...</p>
          </section>
        </main>
      }
    >
      <UnifiedAuthExperience />
    </Suspense>
  );
}