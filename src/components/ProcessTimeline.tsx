"use client";

import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import type { Dictionary } from "@/i18n/dictionaries";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";

export function ProcessTimeline({ dictionary }: { dictionary: Dictionary }) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 70%", "end 55%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.4,
  });
  const progress = useTransform(scaleY, (v) => v);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="scroll-mt-24 border-y border-[var(--surface-border)] bg-[var(--paper-2)] py-16 sm:py-20"
    >
      <div className="frame">
        <Reveal className="mb-12 max-w-2xl">
          <p className="eyebrow mb-3 text-xs text-[var(--muted)]">
            {dictionary.process.eyebrow}
          </p>
          <h2 className="font-display display-tight text-3xl text-[var(--ink)] sm:text-4xl">
            {dictionary.process.title}
          </h2>
          <p className="mt-3 text-lg text-[var(--ink-soft)]">
            {dictionary.process.lead}
          </p>
        </Reveal>

        <div className="relative ms-1 ps-8 sm:ms-2 sm:ps-12">
          <div
            aria-hidden
            className="absolute start-0 top-1 bottom-1 w-px bg-[var(--ink)]/12"
          />
          <motion.div
            aria-hidden
            className="process-spine absolute start-0 top-1 bottom-1 w-px"
            style={
              reduce
                ? { scaleY: 1 }
                : { scaleY: progress, transformOrigin: "top" }
            }
          />

          <Stagger className="grid gap-8 sm:gap-10" stagger={0.12}>
            {dictionary.process.steps.map((step, index) => (
              <StaggerItem key={step.title} y={22}>
                <div className="relative">
                  <span
                    aria-hidden
                    className="absolute -start-[2.15rem] top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[var(--crimson)] bg-[var(--paper-2)] sm:-start-[3.15rem]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--crimson)]" />
                  </span>
                  <p className="text-xs text-[var(--muted)]">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="font-display display-tight mt-1 text-2xl text-[var(--ink)]">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-[var(--ink-soft)] leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
