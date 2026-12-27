import { ElementType, ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils/cn";

type PrimeCardProps<T extends ElementType = "article"> = {
  as?: T;
  className?: string;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className">;

export function PrimeCard<T extends ElementType = "article">({
  as,
  className,
  ...props
}: PrimeCardProps<T>) {
  const Component = as ?? "article";

  return (
    <Component
      className={cn(
        "rounded-[28px] border border-white/10 bg-[linear-gradient(135deg,rgb(var(--pg-sheen-rgb,255_255_255)/calc(0.08*var(--pg-sheen-gain,1))),rgb(var(--pg-sheen-rgb,255_255_255)/calc(0.03*var(--pg-sheen-gain,1))))] shadow-[0_24px_70px_rgb(var(--pg-shadow-rgb,3_8_20)/calc(0.35*var(--pg-shadow-gain,1))),0_0_0_1px_rgb(var(--pg-glow-rgb,98_161_232)/calc(0.14*var(--pg-glow-gain,1))),0_0_26px_rgb(var(--pg-glow-rgb,58_126_212)/calc(0.18*var(--pg-glow-gain,1)))] backdrop-blur-[18px]",
        className
      )}
      {...props}
    />
  );
}
