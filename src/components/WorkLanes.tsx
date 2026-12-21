"use client";

import { useState } from "react";
import { CountUp } from "@/components/CountUp";
import { CaseDrawer } from "@/components/CaseDrawer";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SpotlightCard } from "@/components/SpotlightCard";
import type { LocalizedProject } from "@/content/projects";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";

function ProjectCard({
  project,
  locale,
  dictionary,
  index,
  featured,
  onOpen,
}: {
  project: LocalizedProject;
  locale: Locale;
  dictionary: Dictionary;
  index: number;
  featured?: boolean;
  onOpen: () => void;
}) {
  const badge =
    project.level === "pro"
      ? dictionary.work.badgePro
      : dictionary.work.badgePersonal;

  return (
    <SpotlightCard
      as="article"
      className={`group h-full border border-[var(--surface-border)] bg-[var(--paper)] transition duration-300 hover:border-[var(--crimson)]/55 ${
        featured ? "lg:min-h-[22rem]" : ""
      }`}
    >
      <button
        type="button"
        onClick={onOpen}
        className={`flex h-full w-full flex-col p-6 text-start sm:p-7 ${featured ? "lg:p-9" : ""}`}
      >
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center border border-[var(--crimson)]/40 px-2 py-0.5 text-[0.65rem] font-medium text-[var(--accent-deep)]">
            {badge}
          </span>
          <span className="text-xs tabular-nums text-[var(--muted)]">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <h3
          className={`font-display display-tight mt-5 text-[var(--ink)] transition duration-200 group-hover:text-[var(--accent-deep)] ${
            featured ? "text-3xl sm:text-4xl" : "text-2xl"
          }`}
        >
          {project.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--ink-soft)] sm:text-[0.95rem]">
          {project.hook}
        </p>

        <div className="mt-6 grid grid-cols-3 gap-3 border-t border-[var(--surface-border)] pt-4">
          <div>
            <p className="text-[0.65rem] text-[var(--muted)]">
              {dictionary.caseStudy.linesOfCode}
            </p>
            <p className="mt-1 font-display text-lg text-[var(--ink)]">
              <CountUp value={project.metrics.linesOfCode} />
            </p>
          </div>
          <div>
            <p className="text-[0.65rem] text-[var(--muted)]">
              {dictionary.caseStudy.modules}
            </p>
            <p className="mt-1 font-display text-lg text-[var(--ink)]">
              <CountUp value={project.metrics.modules} />
            </p>
          </div>
          <div>
            <p className="text-[0.65rem] text-[var(--muted)]">
              {dictionary.caseStudy.platform}
            </p>
            <p className="mt-1 truncate text-sm font-medium text-[var(--ink)]">
              {project.metrics.platform}
            </p>
          </div>
        </div>

        <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-deep)] transition group-hover:gap-3">
          {dictionary.work.openStory} {locale === "ar" ? "←" : "→"}
        </span>
      </button>
    </SpotlightCard>
  );
}

export function WorkLanes({
  locale,
  dictionary,
  projects,
}: {
  locale: Locale;
  dictionary: Dictionary;
  projects: LocalizedProject[];
}) {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const active = projects.find((project) => project.slug === activeSlug) ?? null;
  const [featured, ...rest] = projects;

  return (
    <section id="work" className="scroll-mt-24 py-16 sm:py-20">
      <div className="frame">
        <Reveal className="mb-10 max-w-2xl">
          <p className="eyebrow mb-3 text-xs text-[var(--muted)]">
            {dictionary.work.eyebrow}
          </p>
          <h2 className="font-display display-tight text-3xl text-[var(--ink)] sm:text-4xl">
            {dictionary.work.title}
          </h2>
          <p className="mt-3 text-lg text-[var(--ink-soft)]">{dictionary.work.lead}</p>
        </Reveal>

        <Stagger
          className="grid gap-4 lg:grid-cols-12 lg:gap-5"
          stagger={0.12}
          delay={0.05}
        >
          {featured ? (
            <StaggerItem className="h-full lg:col-span-7" y={24}>
              <ProjectCard
                project={featured}
                locale={locale}
                dictionary={dictionary}
                index={0}
                featured
                onOpen={() => setActiveSlug(featured.slug)}
              />
            </StaggerItem>
          ) : null}
          <StaggerItem className="grid gap-4 lg:col-span-5" y={24}>
            {rest.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                locale={locale}
                dictionary={dictionary}
                index={index + 1}
                onOpen={() => setActiveSlug(project.slug)}
              />
            ))}
          </StaggerItem>
        </Stagger>
      </div>

      <CaseDrawer
        project={active}
        locale={locale}
        dictionary={dictionary}
        open={activeSlug !== null}
        onClose={() => setActiveSlug(null)}
      />
    </section>
  );
}
