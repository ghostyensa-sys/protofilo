import { BrandMark } from "@/components/icons/ai/BrandMark";
import type { ToolId } from "@/content/ai-tools";

type Props = {
  id: ToolId;
  size?: number;
  className?: string;
  /** Kept for call-site compatibility; unused with asset-based marks. */
  paintId?: string;
  /** Kept for call-site compatibility; color state is CSS-driven. */
  mode?: "mono" | "brand";
};

/** @deprecated Prefer `BrandMark` — thin wrapper for existing imports. */
export function ToolIcon({ id, size = 28, className }: Props) {
  return <BrandMark id={id} size={size} className={className} />;
}
