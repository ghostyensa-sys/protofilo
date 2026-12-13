"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import {
  createContext,
  useContext,
  useRef,
  type ReactNode,
  type RefObject,
} from "react";

export const easeOutExpo: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Reveal({
  children,
  className,
  delay = 0,
  y = 18,
  once = true,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
}) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.2 }}
      transition={{
        duration: 0.55,
        delay,
        ease: easeOutExpo,
      }}
    >
      {children}
    </motion.div>
  );
}

export function Stagger({
  children,
  className,
  delay = 0,
  stagger = 0.1,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: stagger,
            delayChildren: delay,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  y = 16,
}: {
  children: ReactNode;
  className?: string;
  y?: number;
}) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.45, ease: easeOutExpo },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

type HeroSequenceContextValue = {
  reduce: boolean;
};

const HeroSequenceContext = createContext<HeroSequenceContextValue>({
  reduce: false,
});

/** Orchestrates load-time choreography for the first viewport. */
export function HeroSequence({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion() ?? false;

  return (
    <HeroSequenceContext.Provider value={{ reduce }}>
      <div className={className}>{children}</div>
    </HeroSequenceContext.Provider>
  );
}

export function HeroItem({
  children,
  className,
  delay = 0,
  y = 22,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const { reduce } = useContext(HeroSequenceContext);

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.7,
        delay,
        ease: easeOutExpo,
      }}
    >
      {children}
    </motion.div>
  );
}

/** Light scroll-driven translate for hero atmosphere layers. */
export function ParallaxLayer({
  children,
  className,
  speed = 40,
  containerRef,
}: {
  children: ReactNode;
  className?: string;
  speed?: number;
  containerRef?: RefObject<HTMLElement | null>;
}) {
  const localRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef ?? localRef,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, speed]);

  if (reduce) {
    return (
      <div ref={localRef} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div ref={localRef} className={className} style={{ y }}>
      {children}
    </motion.div>
  );
}

export function useParallaxY(
  containerRef: RefObject<HTMLElement | null>,
  distance = 48,
): MotionValue<number> | number {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, distance]);
  return reduce ? 0 : y;
}
