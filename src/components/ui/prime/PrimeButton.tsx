import { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

type PrimeButtonVariant = "primary" | "secondary";
type PrimeButtonSize = "md" | "sm";

type PrimeButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: PrimeButtonVariant;
  size?: PrimeButtonSize;
};

export function primeButtonClasses(variant: PrimeButtonVariant = "primary", size: PrimeButtonSize = "md") {
  const base =
    "relative inline-flex items-center justify-center overflow-hidden rounded-full font-semibold leading-none transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[rgb(var(--pg-surface-rgb,6_15_31))]";

  const sizeClass = size === "sm" ? "min-h-9 px-4 py-2 text-xs" : "min-h-12 px-6 py-3 text-sm";

  if (variant === "secondary") {
    return cn(
      base,
      sizeClass,
      "border border-blue-200/35 bg-[rgb(var(--pg-surface-rgb,8_22_42))] text-slate-200 shadow-[0_8px_20px_rgb(var(--pg-glow-rgb,19_74_145)/calc(0.24*var(--pg-glow-gain,1)))]",
      "hover:-translate-y-0.5 hover:border-blue-200/55 hover:shadow-[0_0_0_1px_rgb(var(--pg-glow-rgb,173_215_255)/calc(0.2*var(--pg-glow-gain,1))),0_14px_26px_rgb(var(--pg-glow-rgb,22_93_181)/calc(0.34*var(--pg-glow-gain,1))),0_0_24px_rgb(var(--pg-glow-rgb,82_159_255)/calc(0.3*var(--pg-glow-gain,1)))]",
      "disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
    );
  }

  return cn(
    base,
    sizeClass,
    "border border-blue-100/55 text-[#ecf6ff]",
    "pg-btn-gloss bg-gradient-to-b from-[rgb(var(--pg-btn-from-rgb,110_200_255))] via-[rgb(var(--pg-btn-via-rgb,46_143_255))] to-[rgb(var(--pg-btn-to-rgb,11_95_199))]",
    "shadow-[inset_0_1px_0_rgba(255,255,255,0.6),inset_0_-1px_2px_rgb(var(--pg-shadow-rgb,5_27_66)/calc(0.6*var(--pg-shadow-gain,1))),0_0_0_1px_rgb(var(--pg-glow-rgb,168_214_255)/calc(0.22*var(--pg-glow-gain,1))),0_12px_28px_rgb(var(--pg-glow-rgb,13_86_183)/calc(0.38*var(--pg-glow-gain,1))),0_0_24px_rgb(var(--pg-glow-rgb,79_163_255)/calc(0.32*var(--pg-glow-gain,1)))]",
    "before:pointer-events-none before:absolute before:inset-0 before:rounded-full before:bg-gradient-to-r before:from-transparent before:via-white/40 before:to-transparent before:-translate-x-[140%]",
    "hover:-translate-y-0.5 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.72),inset_0_-1px_2px_rgb(var(--pg-shadow-rgb,5_27_66)/calc(0.7*var(--pg-shadow-gain,1))),0_0_0_1px_rgb(var(--pg-glow-rgb,190_226_255)/calc(0.42*var(--pg-glow-gain,1))),0_18px_30px_rgb(var(--pg-glow-rgb,14_94_198)/calc(0.44*var(--pg-glow-gain,1))),0_0_30px_rgb(var(--pg-glow-rgb,100_182_255)/calc(0.56*var(--pg-glow-gain,1)))] hover:before:translate-x-[140%] hover:before:transition-transform hover:before:duration-700",
    "disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
  );
}

export function PrimeButton({
  className,
  variant = "primary",
  size = "md",
  ...props
}: PrimeButtonProps) {
  return <button className={cn(primeButtonClasses(variant, size), className)} {...props} />;
}
