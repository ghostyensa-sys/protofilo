"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import {
  useRef,
  type MouseEvent,
  type ReactNode,
} from "react";

type MagneticButtonProps = {
  children: ReactNode;
  className?: string;
  strength?: number;
  href: string;
  target?: string;
  rel?: string;
};

export function MagneticButton({
  children,
  className = "",
  strength = 0.28,
  href,
  target,
  rel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 240, damping: 18, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 240, damping: 18, mass: 0.35 });

  function onMove(event: MouseEvent<HTMLAnchorElement>) {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  }

  function onLeave() {
    x.set(0);
    y.set(0);
  }

  if (reduce) {
    return (
      <a ref={ref} href={href} target={target} rel={rel} className={className}>
        {children}
      </a>
    );
  }

  return (
    <motion.a
      ref={ref}
      href={href}
      target={target}
      rel={rel}
      className={className}
      style={{ x: springX, y: springY }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </motion.a>
  );
}
