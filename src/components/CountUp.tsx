"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

export function CountUp({
  value,
  duration = 1100,
  className,
}: {
  value: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const numeric = Number(String(value).replace(/[^\d.]/g, ""));
  const suffix = String(value).replace(/[\d.,\s]/g, "");
  const isNumeric = Number.isFinite(numeric) && /\d/.test(String(value));
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView || !isNumeric || reduce) return;

    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = Math.round(numeric * eased);
      setDisplay(`${current.toLocaleString()}${suffix}`);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, isNumeric, numeric, suffix, duration, reduce]);

  return (
    <span ref={ref} className={className}>
      {inView || !isNumeric || reduce ? display : "0"}
    </span>
  );
}
