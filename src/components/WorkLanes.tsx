"use client";

import { useState } from "react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { CaseDrawer } from "@/components/CaseDrawer";
import type { LocalizedProject } from "@/content/projects";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";

function ProjectCard({
  project,
  locale,
  dictionary,
  index,
  onOpen,
}: {
  project: LocalizedProject;
  locale: Locale;
  dictionary: Dictionary;
  index: number;
  onOpen: () => void;
}) {
  return (
    <StaggerItem className="h-full" y={24}>
      <button
        type="button"
        onClick={onOpen}
        className="spot-card group flex h-full w-full flex-col rounded-2xl border border-[var(--ink)]/10 bg-[var(--paper)] p-6 text-start transition duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/60"
      >
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs text-[var(--muted)]">{project.metrics.platform}</p>
          <span className="text-xs tabular-nums text-[var(--muted)]">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <h3 className="font-display display-tight mt-4 text-2xl text-[var(--ink)] transition duration-200 group-hover:text-[var(--accent-deep)]">
          {project.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--ink-soft)]">
          {project.hook}
        </p>
        <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-deep)] transition group-hover:gap-3">
          {dictionary.work.openStory} {locale === "ar" ? "←" : "→"}
        </span>
      </button>
    </StaggerItem>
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

        <Stagger className="grid gap-4 lg:grid-cols-3" stagger={0.12} delay={0.05}>
          {projects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              locale={locale}
              dictionary={dictionary}
              index={index}
              onOpen={() => setActiveSlug(project.slug)}
            />
          ))}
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
