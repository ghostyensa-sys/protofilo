"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { useEffect, useSyncExternalStore } from "react";

const SPRING = { stiffness: 120, damping: 28, mass: 0.6 };

function subscribeFinePointer(onChange: () => void) {
  const media = window.matchMedia("(pointer: fine)");
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function getFinePointer() {
  return window.matchMedia("(pointer: fine)").matches;
}

/**
 * Dual-layer volumetric cursor spotlight:
 * soft cobalt→crimson atmosphere + masked micro-mesh that only lights inside the radius.
 * Disabled for coarse pointers and reduced motion.
 */
export function VolumetricSpotlight() {
  const reduce = useReducedMotion();
  const finePointer = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointer,
    () => false,
  );
  const enabled = Boolean(finePointer && !reduce);

  const rawX = useMotionValue(-9999);
  const rawY = useMotionValue(-9999);
  const x = useSpring(rawX, SPRING);
  const y = useSpring(rawY, SPRING);
  const glowBackground = useMotionTemplate`
    radial-gradient(
      520px circle at ${x}px ${y}px,
      color-mix(in srgb, var(--spot-cobalt) 22%, transparent) 0%,
      color-mix(in srgb, var(--spot-crimson) 14%, transparent) 28%,
      transparent 58%
    )
  `;
  const meshMask = useMotionTemplate`
    radial-gradient(
      280px circle at ${x}px ${y}px,
      rgba(0, 0, 0, 0.55) 0%,
      rgba(0, 0, 0, 0.2) 42%,
      transparent 72%
    )
  `;

  useEffect(() => {
    if (!enabled) return;

    function onMove(event: PointerEvent) {
      rawX.set(event.clientX);
      rawY.set(event.clientY);
      document.documentElement.style.setProperty(
        "--spot-x",
        `${event.clientX}px`,
      );
      document.documentElement.style.setProperty(
        "--spot-y",
        `${event.clientY}px`,
      );
    }

    function onLeave() {
      rawX.set(-9999);
      rawY.set(-9999);
      document.documentElement.style.setProperty("--spot-x", "-9999px");
      document.documentElement.style.setProperty("--spot-y", "-9999px");
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      document.documentElement.style.removeProperty("--spot-x");
      document.documentElement.style.removeProperty("--spot-y");
    };
  }, [enabled, rawX, rawY]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[40] overflow-hidden"
    >
      <motion.div
        className="absolute inset-0 opacity-90 mix-blend-soft-light dark:mix-blend-screen"
        style={{ background: glowBackground }}
      />
      <motion.div
        className="spot-mesh absolute inset-0 opacity-70"
        style={{
          WebkitMaskImage: meshMask,
          maskImage: meshMask,
        }}
      />
    </div>
  );
}
