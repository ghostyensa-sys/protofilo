"use client";

import { easeOutExpo, HeroItem } from "@/components/motion/Reveal";
import { motion, useReducedMotion } from "motion/react";

const lanes = [
  { label: "Intake", width: "72%", tone: "accent" as const },
  { label: "Route", width: "54%", tone: "ink" as const },
  { label: "Resolve", width: "88%", tone: "accent" as const },
  { label: "Follow-up", width: "41%", tone: "ink" as const },
];

const bars = [42, 68, 55, 82, 47, 74, 61];

/**
 * Full-bleed editorial hero artwork — no boxed cards, no status pills.
 * Ambient glow is tied to the teal accent pulled from this visual.
 */
export function HeroCanvas() {
  const reduce = useReducedMotion();

  return (
    <HeroItem delay={0.32} y={36} className="relative h-full w-full">
      <div className="hero-canvas relative h-full min-h-[22rem] w-full sm:min-h-[26rem] lg:min-h-[32rem]">
        {/* Ambient lighting tied to the artwork */}
        <div
          aria-hidden
          className="hero-art-glow pointer-events-none absolute -inset-[18%] -z-10"
        />

        {/* Edge-to-edge graphic plane */}
        <div
          className="relative flex h-full flex-col justify-end gap-8 pe-0 ps-0 pt-6 sm:gap-10 lg:justify-center lg:gap-12 lg:pt-0"
          aria-hidden
        >
          {/* Ops lanes as editorial stripes */}
          <ul className="grid gap-5 sm:gap-6">
            {lanes.map((lane, index) => (
              <li key={lane.label} className="grid gap-2">
                <div className="flex items-baseline justify-between gap-4 text-[var(--ink-soft)]">
                  <span className="eyebrow text-[0.7rem] sm:text-xs">
                    {lane.label}
                  </span>
                  <span className="tabular-nums text-[var(--muted)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="h-[3px] overflow-hidden bg-[var(--ink)]/10 sm:h-1">
                  <motion.div
                    className={`h-full origin-left rtl:origin-right ${
                      lane.tone === "accent"
                        ? "bg-[var(--accent)]"
                        : "bg-[var(--ink)]/40"
                    }`}
                    initial={reduce ? false : { scaleX: 0 }}
                    animate={{ scaleX: Number.parseFloat(lane.width) / 100 }}
                    style={{ width: "100%" }}
                    transition={{
                      delay: reduce ? 0 : 0.5 + index * 0.09,
                      duration: 0.9,
                      ease: easeOutExpo,
                    }}
                  />
                </div>
              </li>
            ))}
          </ul>

          {/* Throughput bars — flush, no card chrome */}
          <div className="grid grid-cols-[1fr_auto] items-end gap-6 sm:gap-8">
            <div className="flex h-28 items-end gap-1.5 sm:h-32 sm:gap-2">
              {bars.map((height, index) => (
                <motion.div
                  key={index}
                  className="flex-1 bg-[var(--accent)]"
                  initial={reduce ? false : { scaleY: 0.12 }}
                  animate={{ scaleY: 1 }}
                  style={{
                    height: `${height}%`,
                    originY: 1,
                    opacity: 0.45 + (height / 100) * 0.5,
                  }}
                  transition={{
                    delay: reduce ? 0 : 0.72 + index * 0.05,
                    duration: 0.55,
                    ease: easeOutExpo,
                  }}
                />
              ))}
            </div>

            <div className="pb-1 text-end">
              <p className="eyebrow text-[0.65rem] text-[var(--muted)]">SLA</p>
              <motion.p
                className="font-display display-tight mt-1 text-3xl text-[var(--accent-deep)] sm:text-4xl"
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: reduce ? 0 : 1.05,
                  duration: 0.55,
                  ease: easeOutExpo,
                }}
              >
                96%
              </motion.p>
            </div>
          </div>
        </div>
      </div>
    </HeroItem>
  );
}
