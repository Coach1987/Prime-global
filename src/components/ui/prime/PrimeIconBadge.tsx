import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

export function PrimeIconBadge({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex h-10 w-10 items-center justify-center rounded-full border border-blue-200/34",
        "bg-gradient-to-br from-[rgb(var(--pg-badge-from-rgb,24_62_102))] via-[rgb(var(--pg-badge-via-rgb,16_42_73))] to-[rgb(var(--pg-badge-to-rgb,10_26_49))] text-blue-100",
        "shadow-[inset_0_1px_0_rgba(255,255,255,0.24),0_10px_24px_rgb(var(--pg-glow-rgb,23_94_186)/calc(0.34*var(--pg-glow-gain,1))),0_0_16px_rgb(var(--pg-glow-rgb,68_147_243)/calc(0.18*var(--pg-glow-gain,1)))]",
        className
      )}
      {...props}
    />
  );
}
