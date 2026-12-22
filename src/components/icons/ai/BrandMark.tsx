import { brandIconsById, type BrandIconId } from "@/data/brand-icons";
import Image from "next/image";

type Props = {
  id: BrandIconId;
  size?: number;
  className?: string;
  priority?: boolean;
};

/**
 * Renders a real HD brand asset from `/public/assets/icons/`.
 * Rest/hover color treatment is applied by the constellation CSS filters.
 */
export function BrandMark({ id, size = 28, className, priority }: Props) {
  const icon = brandIconsById[id];
  if (!icon) return null;

  return (
    <Image
      src={icon.src}
      alt=""
      width={size}
      height={size}
      priority={priority}
      className={className}
      style={{ width: size, height: size, objectFit: "contain" }}
      aria-hidden
    />
  );
}
