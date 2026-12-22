import Image from "next/image";
import type { ReactNode } from "react";
import { AnimShell } from "./Shell";
import type { AnimIconProps } from "./types";
import type { BrandIconId } from "@/data/brand-icons";

/** PNG brand marks — spring bob / tilt + specular sheen (no path-level morph). */
export function RasterCharm({
  id,
  src,
  size,
  playing,
  playKey,
  priority,
  overlays,
}: AnimIconProps & {
  id: BrandIconId;
  src: string;
  priority?: boolean;
  overlays?: ReactNode;
}) {
  return (
    <AnimShell id={id} size={size} playing={playing} playKey={playKey}>
      <span className="brand-anim__safe">
        <span className="raster-charm" style={{ display: "grid", placeItems: "center" }}>
          <Image
            src={src}
            alt=""
            width={size}
            height={size}
            priority={priority}
            className="brand-anim__img"
            style={{ width: size, height: size, objectFit: "contain" }}
            aria-hidden
          />
        </span>
        <span className="brand-anim__sheen" />
        {overlays}
      </span>
    </AnimShell>
  );
}
