import Image from "next/image";
import { cn } from "@/lib/utils/cn";

interface CinematicBackgroundProps {
  src: string;
  position?: string;
  priority?: boolean;
  overlayClassName?: string;
}

export function CinematicBackground({
  src,
  position = "object-center",
  priority = false,
  overlayClassName,
}: CinematicBackgroundProps) {
  return (
    <div
      data-cinematic-background
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[rgb(var(--pg-canvas-rgb,3_9_20))]"
    >
      <Image
        data-cinematic-image
        src={src}
        alt=""
        fill
        priority={priority}
        sizes="100vw"
        className={cn("object-cover will-change-transform", position)}
      />
      <div className={cn("absolute inset-0 bg-[linear-gradient(180deg,rgb(var(--pg-scrim-rgb,2_7_17)/calc(0.64*var(--pg-scrim-gain,1)))_0%,rgb(var(--pg-scrim-rgb,3_10_22)/calc(0.74*var(--pg-scrim-gain,1)))_48%,rgb(var(--pg-scrim-rgb,3_8_18)/calc(0.88*var(--pg-scrim-gain,1)))_100%)] md:bg-[linear-gradient(180deg,rgb(var(--pg-scrim-rgb,2_7_17)/calc(0.52*var(--pg-scrim-gain,1)))_0%,rgb(var(--pg-scrim-rgb,3_10_22)/calc(0.6*var(--pg-scrim-gain,1)))_44%,rgb(var(--pg-scrim-rgb,3_8_18)/calc(0.74*var(--pg-scrim-gain,1)))_100%)]", overlayClassName)} />
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[rgb(var(--pg-canvas-rgb,4_9_19))] via-[#040913]/58 to-transparent md:via-[#040913]/34" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[rgb(var(--pg-canvas-rgb,3_8_20))] via-[#030814]/64 to-transparent md:via-[#030814]/42" />
    </div>
  );
}

/**
 * Light Mode's daylight grade for the night photographs (see
 * `[data-cinematic-image]` in globals.css): shadows become sky blue while the
 * city lights keep their warm or coloured tint. Render once per page.
 */
export function DaylightPhotoFilter() {
  return (
    <svg data-daylight-filter aria-hidden="true" focusable="false" width="0" height="0" className="absolute">
      <filter id="pg-daylight" colorInterpolationFilters="sRGB">
        <feColorMatrix
          type="matrix"
          values="0.60 0 0 0 0.56  0.05 0.34 0 0 0.71  -0.24 0.05 0.30 0 0.92  0 0 0 1 0"
        />
      </filter>
    </svg>
  );
}
