"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useSyncExternalStore } from "react";

function subscribeFinePointer(onChange: () => void) {
  const media = window.matchMedia("(pointer: fine)");
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function getFinePointer() {
  return window.matchMedia("(pointer: fine)").matches;
}

/**
 * Linear / Raycast-grade precision cursor spotlight.
 * Tracks exact pointer coords with zero spring lag — tight 160px falloff,
 * micro-dot grid only, NO foggy full-screen blob.
 */
export function VolumetricSpotlight() {
  const reduce = useReducedMotion();
  const finePointer = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointer,
    () => false,
  );
  const enabled = Boolean(finePointer && !reduce);

  useEffect(() => {
    if (!enabled) return;

    function onMove(event: PointerEvent) {
      const root = document.documentElement;
      // Direct 60fps write — no spring smoothing lag
      root.style.setProperty("--px", `${event.clientX}px`);
      root.style.setProperty("--py", `${event.clientY}px`);
      root.style.setProperty("--spot-x", `${event.clientX}px`);
      root.style.setProperty("--spot-y", `${event.clientY}px`);
    }

    function onLeave() {
      const root = document.documentElement;
      root.style.setProperty("--px", "-9999px");
      root.style.setProperty("--py", "-9999px");
      root.style.setProperty("--spot-x", "-9999px");
      root.style.setProperty("--spot-y", "-9999px");
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      const root = document.documentElement;
      root.style.removeProperty("--px");
      root.style.removeProperty("--py");
      root.style.removeProperty("--spot-x");
      root.style.removeProperty("--spot-y");
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[40] overflow-hidden"
    >
      {/* Crisp micro-dot grid — masked to a tight 160px spotlight */}
      <div className="cursor-spotlight-mesh absolute inset-0" />
    </div>
  );
}
