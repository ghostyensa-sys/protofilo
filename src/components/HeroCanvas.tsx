"use client";

import { easeOutExpo, HeroItem } from "@/components/motion/Reveal";
import type { Dictionary } from "@/i18n/dictionaries";
import { motion, useReducedMotion } from "motion/react";

type VisualLabels = Dictionary["hero"]["visual"];

const laneMeta = [
  { key: "intake" as const, progress: 0.72, active: true },
  { key: "route" as const, progress: 0.54, active: false },
  { key: "resolve" as const, progress: 0.88, active: true },
  { key: "followUp" as const, progress: 0.41, active: false },
];

/** Soft editorial signal profile — not chunky dashboard bars */
const signalProfile = [0.34, 0.58, 0.44, 0.76, 0.4, 0.68, 0.52, 0.82, 0.48, 0.62];

/**
 * Editorial live-ops visual — fine hairlines, soft fills, no watermark clutter.
 */
export function HeroCanvas({ labels }: { labels: VisualLabels }) {
  const reduce = useReducedMotion();

  return (
    <HeroItem delay={0.22} y={40} className="relative h-full w-full">
      <motion.div
        className="hero-canvas relative h-full min-h-[22rem] w-full sm:min-h-[26rem] lg:min-h-[30rem]"
        initial={reduce ? false : { opacity: 0.72, y: 28, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          delay: reduce ? 0 : 0.18,
          duration: 0.9,
          ease: easeOutExpo,
        }}
      >
        <div
          aria-hidden
          className="hero-art-glow pointer-events-none absolute -inset-[16%] -z-10"
        />
        <div aria-hidden className="hero-visor-shimmer pointer-events-none absolute inset-x-[8%] top-[12%] z-20 h-px sm:inset-x-[10%]" />

        <div
          className="hero-ops relative flex h-full max-w-xl flex-col justify-center gap-0 pe-1 ps-0 pt-2 sm:max-w-none sm:pe-2 lg:ms-auto"
          aria-hidden
        >
          <div className="flex items-end justify-between gap-4 border-b border-[var(--ink)]/10 pb-4">
            <div>
              <p className="eyebrow text-[0.65rem] text-[var(--muted)]">
                {labels.panelEyebrow}
              </p>
              <p className="font-display display-tight mt-1.5 text-lg text-[var(--ink)] sm:text-xl">
                {labels.panelTitle}
              </p>
            </div>
            <motion.div
              className="flex items-center gap-2 pb-0.5 text-[0.7rem] text-[var(--accent-deep)]"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: reduce ? 0 : 0.55, duration: 0.45 }}
            >
              <span className="relative flex h-1.5 w-1.5">
                {!reduce ? (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-50" />
                ) : null}
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              </span>
              {labels.live}
            </motion.div>
          </div>

          <ol className="mt-6 grid gap-4 sm:mt-7 sm:gap-5">
            {laneMeta.map((lane, index) => {
              const label = labels[lane.key];
              return (
                <li key={lane.key} className="grid gap-2">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-sm text-[var(--ink-soft)]">
                      {label}
                    </span>
                    <span className="tabular-nums text-[0.7rem] text-[var(--muted)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="relative h-px bg-[var(--ink)]/10">
                    <motion.div
                      className={`absolute inset-y-0 start-0 h-full origin-left rtl:origin-right ${
                        lane.active
                          ? "bg-[var(--accent)]"
                          : "bg-[var(--ink)]/30"
                      }`}
                      initial={reduce ? false : { scaleX: 0 }}
                      animate={{ scaleX: lane.progress }}
                      style={{ width: "100%" }}
                      transition={{
                        delay: reduce ? 0 : 0.45 + index * 0.09,
                        duration: 0.95,
                        ease: easeOutExpo,
                      }}
                    />
                    <motion.span
                      className={`absolute top-1/2 h-[0.4rem] w-[0.4rem] -translate-y-1/2 rounded-full border ${
                        lane.active
                          ? "border-[var(--accent)] bg-[var(--accent)] shadow-[0_0_0_3px_color-mix(in_srgb,var(--accent)_22%,transparent)]"
                          : "border-[var(--ink)]/25 bg-[var(--paper)]"
                      }`}
                      initial={reduce ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      style={{
                        insetInlineStart: `calc(${lane.progress * 100}% - 0.2rem)`,
                      }}
                      transition={{
                        delay: reduce ? 0 : 0.7 + index * 0.09,
                        duration: 0.35,
                      }}
                    />
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="mt-7 grid grid-cols-[1fr_auto] items-end gap-6 border-t border-[var(--ink)]/10 pt-5 sm:mt-8 sm:gap-8">
            <div>
              <p className="eyebrow mb-4 text-[0.65rem] text-[var(--muted)]">
                {labels.throughput}
              </p>
              <div className="relative h-24 sm:h-28">
                <svg
                  className="absolute inset-0 h-full w-full"
                  viewBox="0 0 100 40"
                  preserveAspectRatio="none"
                  aria-hidden
                >
                  <defs>
                    <linearGradient id="heroSignalFill" x1="0" y1="0" x2="0" y2="1">
                      <stop
                        offset="0%"
                        stopColor="var(--accent)"
                        stopOpacity="0.28"
                      />
                      <stop
                        offset="100%"
                        stopColor="var(--accent)"
                        stopOpacity="0.02"
                      />
                    </linearGradient>
                  </defs>
                  <motion.path
                    d={buildAreaPath(signalProfile)}
                    fill="url(#heroSignalFill)"
                    initial={reduce ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{
                      delay: reduce ? 0 : 0.85,
                      duration: 0.7,
                      ease: easeOutExpo,
                    }}
                  />
                  <motion.path
                    d={buildLinePath(signalProfile)}
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="0.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    vectorEffect="nonScalingStroke"
                    initial={reduce ? false : { pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.9 }}
                    transition={{
                      delay: reduce ? 0 : 0.78,
                      duration: 1.05,
                      ease: easeOutExpo,
                    }}
                  />
                </svg>
                <div className="absolute inset-x-0 bottom-0 flex h-full items-end justify-between gap-px">
                  {signalProfile.map((height, index) => (
                    <motion.span
                      key={index}
                      className="w-px bg-[var(--ink)]/8"
                      style={{ height: `${height * 100}%` }}
                      initial={reduce ? false : { scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{
                        delay: reduce ? 0 : 0.72 + index * 0.03,
                        duration: 0.45,
                        ease: easeOutExpo,
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="pb-0.5 text-end">
              <p className="eyebrow text-[0.65rem] text-[var(--muted)]">
                {labels.metric}
              </p>
              <motion.p
                className="font-display display-tight mt-1 text-3xl text-[var(--accent-deep)] sm:text-4xl"
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: reduce ? 0 : 1.05,
                  duration: 0.55,
                  ease: easeOutExpo,
                }}
              >
                {labels.metricValue}
              </motion.p>
            </div>
          </div>
        </div>
      </motion.div>
    </HeroItem>
  );
}

function buildLinePath(values: number[]) {
  const max = values.length - 1;
  return values
    .map((value, index) => {
      const x = (index / max) * 100;
      const y = 40 - value * 36;
      return `${index === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)}`;
    })
    .join(" ");
}

function buildAreaPath(values: number[]) {
  const line = buildLinePath(values);
  return `${line} L 100 40 L 0 40 Z`;
}
