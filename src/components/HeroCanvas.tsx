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

export function HeroCanvas() {
  const reduce = useReducedMotion();

  return (
    <HeroItem delay={0.38} y={28} className="relative w-full">
      <div
        className="hero-canvas relative overflow-hidden rounded-[1.25rem] border border-[var(--ink)]/10 bg-[var(--paper)]/70 shadow-[0_24px_60px_-28px_var(--hero-shade)] backdrop-blur-sm"
        aria-hidden
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_90%_0%,var(--hero-glow),transparent_60%)]" />

        <div className="relative grid gap-4 p-4 sm:p-5 lg:grid-cols-[1.15fr_0.85fr] lg:gap-5 lg:p-6">
          <div className="rounded-xl border border-[var(--ink)]/8 bg-[var(--paper-2)]/80 p-4">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-[0.65rem] uppercase tracking-[0.14em] text-[var(--muted)]">
                Ops lanes
              </span>
              <span className="flex items-center gap-1.5 text-[0.65rem] text-[var(--accent-deep)]">
                <span className="relative flex h-1.5 w-1.5">
                  {!reduce ? (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-40" />
                  ) : null}
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                </span>
                Live
              </span>
            </div>

            <ul className="grid gap-3">
              {lanes.map((lane, index) => (
                <li key={lane.label}>
                  <div className="mb-1.5 flex items-center justify-between text-xs text-[var(--ink-soft)]">
                    <span>{lane.label}</span>
                    <span className="text-[var(--muted)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[var(--ink)]/8">
                    <motion.div
                      className={`h-full rounded-full ${
                        lane.tone === "accent"
                          ? "bg-[var(--accent)]"
                          : "bg-[var(--ink)]/35"
                      }`}
                      initial={reduce ? false : { width: "0%" }}
                      animate={{ width: lane.width }}
                      transition={{
                        delay: reduce ? 0 : 0.55 + index * 0.1,
                        duration: 0.85,
                        ease: easeOutExpo,
                      }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-4">
            <div className="rounded-xl border border-[var(--ink)]/8 bg-[var(--paper-2)]/80 p-4">
              <div className="mb-3 flex items-center justify-between text-[0.65rem] text-[var(--muted)]">
                <span className="uppercase tracking-[0.14em]">Throughput</span>
                <span className="text-[var(--accent-deep)]">+18%</span>
              </div>
              <div className="flex h-24 items-end gap-1.5">
                {bars.map((height, index) => (
                  <motion.div
                    key={index}
                    className="flex-1 rounded-t-sm bg-[var(--accent)]/65"
                    initial={reduce ? false : { scaleY: 0.15 }}
                    animate={{ scaleY: 1 }}
                    style={{ height: `${height}%`, originY: 1 }}
                    transition={{
                      delay: reduce ? 0 : 0.7 + index * 0.06,
                      duration: 0.55,
                      ease: easeOutExpo,
                    }}
                  />
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "SLA", value: "96%" },
                { label: "Auto", value: "64%" },
              ].map((metric, index) => (
                <motion.div
                  key={metric.label}
                  className="rounded-xl border border-[var(--ink)]/8 bg-[var(--paper-2)]/80 px-3 py-3"
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: reduce ? 0 : 0.9 + index * 0.08,
                    duration: 0.5,
                    ease: easeOutExpo,
                  }}
                >
                  <p className="text-[0.65rem] uppercase tracking-[0.12em] text-[var(--muted)]">
                    {metric.label}
                  </p>
                  <p className="mt-1 font-display text-2xl text-[var(--ink)]">
                    {metric.value}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </HeroItem>
  );
}
