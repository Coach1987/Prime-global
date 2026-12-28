export function HeroBackground() {
  return (
    <div data-hero-background aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_34%,rgb(var(--pg-hero-well-rgb,30_62_98)/0.34)_0%,rgb(var(--pg-surface-rgb,9_20_38)/calc(0.1*var(--pg-surface-gain,1)))_34%,rgba(2,6,18,0)_70%)]" />

      <div data-hero-map className="absolute inset-0 bg-[url('/hero-world-map-bg.png')] bg-cover bg-center bg-no-repeat opacity-[0.72] contrast-[1.22] brightness-[1.04] saturate-[0.78] will-change-transform" />

      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(102,142,186,0.16)_0%,rgba(126,164,202,0.05)_34%,rgba(94,132,176,0.14)_100%)]" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(164,198,232,0.12)_0%,rgba(164,198,232,0.06)_26%,rgba(164,198,232,0)_56%)]" />

      <div data-hero-light className="absolute left-1/2 top-[43%] h-[42vh] w-[60vw] min-w-[250px] max-w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_50%_44%,rgba(108,172,244,0.24)_0%,rgba(59,117,191,0.15)_30%,rgb(var(--pg-scrim-rgb,7_24_48)/calc(0.05*var(--pg-scrim-gain,1)))_58%,rgba(7,24,48,0)_76%)] blur-2xl lg:left-[68%] rtl:lg:left-[32%]" />

      <div className="absolute left-1/2 top-[32%] h-[25vh] w-[31vw] min-w-[190px] max-w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(150,205,255,0.22)_0%,rgba(63,120,192,0.11)_46%,rgba(6,18,36,0)_78%)] lg:left-[61%] rtl:lg:left-[39%]" />

      <div data-hero-light className="absolute left-[18%] top-[49%] h-[25vh] w-[36vw] min-w-[190px] max-w-[430px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_54%_48%,rgba(205,169,92,0.18)_0%,rgba(155,118,50,0.1)_34%,rgba(24,16,6,0)_72%)] blur-2xl lg:left-[20%] rtl:left-auto rtl:right-[18%] rtl:lg:right-[20%]" />

      <div className="absolute left-[28%] top-[20%] h-20 w-20 rounded-full bg-[radial-gradient(circle,rgba(224,196,128,0.24)_0%,rgba(224,196,128,0.08)_40%,rgba(224,196,128,0)_72%)]" />
      <div className="absolute left-[72%] top-[24%] h-16 w-16 rounded-full bg-[radial-gradient(circle,rgba(152,201,255,0.2)_0%,rgba(152,201,255,0.06)_44%,rgba(152,201,255,0)_74%)]" />
      <div className="absolute left-[64%] top-[58%] h-12 w-12 rounded-full bg-[radial-gradient(circle,rgba(214,230,250,0.2)_0%,rgba(214,230,250,0.06)_42%,rgba(214,230,250,0)_76%)]" />
      <div className="absolute left-[44%] top-[18%] h-10 w-10 rounded-full bg-[radial-gradient(circle,rgba(222,238,255,0.18)_0%,rgba(222,238,255,0.05)_46%,rgba(222,238,255,0)_74%)]" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_36%,rgba(5,13,25,0)_0%,rgb(var(--pg-scrim-rgb,5_13_25)/calc(0.12*var(--pg-scrim-gain,1)))_42%,rgb(var(--pg-scrim-rgb,2_7_18)/calc(0.32*var(--pg-scrim-gain,1)))_72%,rgb(var(--pg-scrim-rgb,1_4_12)/calc(0.68*var(--pg-scrim-gain,1)))_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(var(--pg-scrim-rgb,1_6_18)/calc(0.14*var(--pg-scrim-gain,1)))_0%,rgb(var(--pg-scrim-rgb,1_7_20)/calc(0.34*var(--pg-scrim-gain,1)))_44%,rgb(var(--pg-scrim-rgb,1_8_21)/calc(0.5*var(--pg-scrim-gain,1)))_100%)]" />
      <div className="absolute inset-0 z-10 bg-[linear-gradient(90deg,rgb(var(--pg-scrim-rgb,1_4_12)/calc(0.48*var(--pg-scrim-gain,1)))_0%,rgb(var(--pg-scrim-rgb,1_4_12)/calc(0.06*var(--pg-scrim-gain,1)))_22%,rgb(var(--pg-scrim-rgb,1_4_12)/calc(0.06*var(--pg-scrim-gain,1)))_78%,rgb(var(--pg-scrim-rgb,1_4_12)/calc(0.5*var(--pg-scrim-gain,1)))_100%)]" />
    </div>
  );
}
