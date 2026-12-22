import type { BrandIconId } from "@/data/brand-icons";

export type AnimIconProps = {
  size: number;
  /** True while hover or idle director is playing a cycle. */
  playing: boolean;
  /** Increments each play so CSS one-shots re-trigger. */
  playKey: number;
  className?: string;
};

export type AnimatedBrandMarkProps = AnimIconProps & {
  id: BrandIconId;
  priority?: boolean;
};
