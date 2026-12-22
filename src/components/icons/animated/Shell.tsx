import type { ReactNode } from "react";
import type { BrandIconId } from "@/data/brand-icons";
import type { AnimIconProps } from "./types";

export function AnimShell({
  id,
  size,
  playing,
  playKey,
  className,
  children,
}: AnimIconProps & { id: BrandIconId; children: ReactNode }) {
  return (
    <span
      key={playKey}
      className={`brand-anim brand-anim--${id}${className ? ` ${className}` : ""}`}
      data-playing={playing ? "true" : "false"}
      data-play-key={playKey}
      style={{ ["--brand-size" as string]: `${size}px` }}
      aria-hidden
    >
      <span className="brand-anim__bloom" />
      {children}
    </span>
  );
}
