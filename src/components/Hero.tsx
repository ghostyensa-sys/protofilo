"use client";

import { HeroCanvas } from "@/components/HeroCanvas";
import {
  HeroItem,
  HeroSequence,
  easeOutExpo,
} from "@/components/motion/Reveal";
import type { Dictionary } from "@/i18n/dictionaries";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export function Hero({ dictionary }: { dictionary: Dictionary }) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const meshY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 32]);

  return (
    <section
      ref={sectionRef}
      className="hero-mirage relative min-h-[min(100svh,56rem)] overflow-hidden"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[var(--paper)]" />
        <motion.div
          className="hero-mesh absolute inset-0 opacity-90"
          style={reduce ? undefined : { y: meshY }}
        />
        <motion.div
          className="hero-drift absolute -inset-[20%] opacity-80"
          style={reduce ? undefined : { y: glowY }}
          animate={
            reduce
              ? undefined
              : {
                  backgroundPosition: ["0% 40%", "100% 60%", "0% 40%"],
                }
          }
          transition={
            reduce
              ? undefined
              : { duration: 22, repeat: Infinity, ease: "linear" }
          }
        />
      </div>

      <HeroSequence className="frame relative z-10 grid-12 items-end gap-y-10 pt-28 pb-16 sm:pt-32 lg:items-center lg:gap-y-0 lg:pt-36 lg:pb-24">
        <div className="col-span-12 flex flex-col justify-center lg:col-span-5">
          <HeroItem delay={0} y={18}>
            <p className="hero-wordmark font-display display-tight max-w-[12ch] text-[clamp(2.75rem,8vw,5.25rem)] leading-[1.05] text-[var(--ink)]">
              {dictionary.hero.name}
            </p>
          </HeroItem>

          <HeroItem delay={0.18} y={22}>
            <h1 className="mt-5 max-w-[22ch] text-[clamp(1.15rem,2.4vw,1.55rem)] font-medium leading-snug text-[var(--ink-soft)]">
              {dictionary.hero.headline}
            </h1>
          </HeroItem>

          <HeroItem delay={0.32}>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[var(--muted)] sm:text-lg">
              {dictionary.hero.lead}
            </p>
          </HeroItem>

          <HeroItem delay={0.44}>
            <div className="mt-9 flex flex-wrap gap-3">
              <motion.a
                href="#services"
                className="btn btn-primary"
                whileHover={reduce ? undefined : { y: -2 }}
                whileTap={reduce ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.2, ease: easeOutExpo }}
              >
                {dictionary.hero.ctaServices}
              </motion.a>
              <motion.a
                href="#work"
                className="btn btn-secondary"
                whileHover={reduce ? undefined : { y: -2 }}
                whileTap={reduce ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.2, ease: easeOutExpo }}
              >
                {dictionary.hero.ctaWork}
              </motion.a>
            </div>
          </HeroItem>

          <HeroItem delay={0.58} y={12}>
            <p className="mt-8 max-w-sm border-t border-[var(--ink)]/10 pt-4 text-sm leading-relaxed text-[var(--muted)]">
              {dictionary.hero.eyebrow}
            </p>
          </HeroItem>
        </div>

        <div className="hero-visual-bleed col-span-12 lg:col-span-6 lg:col-start-7">
          <HeroCanvas labels={dictionary.hero.visual} />
        </div>
      </HeroSequence>
    </section>
  );
}
