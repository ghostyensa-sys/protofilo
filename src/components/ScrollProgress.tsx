"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

export function ScrollProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.35,
  });

  if (reduce) {
    return (
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-px bg-[linear-gradient(90deg,var(--crimson),var(--cobalt))] opacity-40"
      />
    );
  }

  return (
    <motion.div
      aria-hidden
      className="scroll-progress pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px]"
      style={{ scaleX }}
    />
  );
}
