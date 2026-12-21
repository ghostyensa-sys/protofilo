"use client";

import { HeroConstellation } from "@/components/HeroConstellation";
import { MagneticButton } from "@/components/MagneticButton";
import { HeroItem, HeroSequence, easeOutExpo } from "@/components/motion/Reveal";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import Image from "next/image";
import { useRef } from "react";

export function Hero({
  locale,
  dictionary,
}: {
  locale: Locale;
  dictionary: Dictionary;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const isRtl = locale === "ar";

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 48]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 28]);
  const constellationY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, reduce ? 0 : 36],
  );

  const metaItems = [
    {
      label: dictionary.hero.meta.roleLabel,
      value: dictionary.hero.meta.roleValue,
    },
    {
      label: dictionary.hero.meta.focusLabel,
      value: dictionary.hero.meta.focusValue,
    },
    {
      label: dictionary.hero.meta.availabilityLabel,
      value: dictionary.hero.meta.availabilityValue,
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="hero-mirage relative min-h-[100svh] overflow-hidden"
    >
      {/* Background atmosphere — static stage glow only, no foggy mouse blob */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[var(--obsidian)]" />
        <div className="hero-stage-glow absolute inset-0 opacity-90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_120%,rgba(5,7,11,0.85),transparent_55%)]" />
      </div>

      {/* Studio portrait cutout on trailing side — under constellation for icon hit-targets */}
      <motion.div
        className="absolute bottom-0 end-[-10%] z-20 h-[70%] w-[min(96vw,34rem)] sm:end-[-4%] sm:h-[78%] sm:w-[min(72vw,38rem)] lg:end-[0%] lg:h-[88%] lg:w-[min(50vw,44rem)]"
        style={{ y: portraitY }}
      >
        <HeroItem delay={0.18} y={40} className="relative h-full w-full">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-[18%] rounded-full bg-[radial-gradient(circle,rgba(29,78,216,0.22),transparent_68%)] blur-2xl"
          />
          <Image
            src="/images/mirage-hero-cutout.png"
            alt=""
            fill
            priority
            sizes="(max-width: 640px) 96vw, (max-width: 1024px) 72vw, 44rem"
            className={`object-contain object-bottom drop-shadow-[0_20px_60px_rgba(0,0,0,0.55)] ${
              isRtl ? "" : "scale-x-[-1]"
            }`}
          />
          <div
            aria-hidden
            className="hero-visor-shimmer pointer-events-none absolute start-[12%] end-[18%] top-[38%] z-10 sm:top-[36%]"
          />
        </HeroItem>
      </motion.div>

      {/* Floating brand constellation — above portrait, below copy text */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-[25]"
        style={{ y: constellationY }}
      >
        <HeroConstellation isRtl={isRtl} />
      </motion.div>

      {/* Leading copy + CTAs — pointer-events none so constellation stays interactive */}
      <motion.div
        className="pointer-events-none relative z-30 flex min-h-[100svh] flex-col"
        style={{ y: copyY }}
      >
        <div className="frame relative z-30 flex flex-1 flex-col justify-start pb-28 pt-[12.5rem] sm:justify-center sm:pb-32 sm:pt-32 lg:pb-36 lg:pt-36">
          <div className="max-w-[min(100%,22rem)] rounded-sm bg-[color-mix(in_srgb,var(--obsidian)_55%,transparent)] p-1 backdrop-blur-[2px] sm:max-w-xl sm:bg-transparent sm:p-0 sm:backdrop-blur-none lg:max-w-[28rem]">
            <HeroSequence>
              <HeroItem delay={0.22} y={24}>
                <h1 className="hero-subline font-display drop-shadow-[0_2px_18px_rgba(5,7,11,0.85)]">
                  <span className="block">{dictionary.hero.subline[0]}</span>
                  <span className="block">{dictionary.hero.subline[1]}</span>
                </h1>
              </HeroItem>

              <HeroItem delay={0.32}>
                <p className="mt-5 max-w-[42ch] text-[0.95rem] leading-relaxed text-[var(--silver)] drop-shadow-[0_2px_12px_rgba(5,7,11,0.9)] sm:text-base">
                  {dictionary.hero.lead}
                </p>
              </HeroItem>

              <HeroItem delay={0.4}>
                <div className="pointer-events-auto mt-8 flex flex-wrap items-center gap-4">
                  <MagneticButton
                    href="#services"
                    className="btn btn-primary"
                    strength={0.32}
                  >
                    {dictionary.hero.ctaServices}
                  </MagneticButton>
                  <a href="#work" className="btn-ghost-link group">
                    <span>{dictionary.hero.ctaWork}</span>
                    <span aria-hidden className="arrow">
                      {isRtl ? "←" : "→"}
                    </span>
                  </a>
                </div>
              </HeroItem>
            </HeroSequence>
          </div>
        </div>

        {/* Bottom metadata strip */}
        <div className="pointer-events-auto absolute inset-x-0 bottom-0 z-30 border-t border-white/10 bg-[color-mix(in_srgb,var(--obsidian)_72%,transparent)] backdrop-blur-md">
          <div className="frame flex items-end justify-between gap-6 py-4 sm:py-5">
            <dl className="grid flex-1 grid-cols-3 gap-3 sm:gap-8">
              {metaItems.map((item) => (
                <div key={item.label} className="min-w-0">
                  <dt className="eyebrow text-[0.62rem] text-[var(--silver)]">
                    {item.label}
                  </dt>
                  <dd className="mt-1 truncate text-xs font-medium text-[#f8fafc] sm:text-sm">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
            <a
              href="#about"
              className="hidden shrink-0 items-center gap-2 text-[0.7rem] uppercase tracking-[0.18em] text-[var(--silver)] transition hover:text-[#f8fafc] sm:inline-flex"
              style={isRtl ? { letterSpacing: 0 } : undefined}
            >
              <span className={isRtl ? "normal-case tracking-normal" : ""}>
                {dictionary.hero.scroll}
              </span>
              <motion.span
                aria-hidden
                animate={reduce ? undefined : { y: [0, 4, 0] }}
                transition={
                  reduce
                    ? undefined
                    : { duration: 1.6, repeat: Infinity, ease: easeOutExpo }
                }
              >
                ↓
              </motion.span>
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
