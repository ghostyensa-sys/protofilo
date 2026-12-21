"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import { useEffect, useId, useRef } from "react";
import type { LocalizedProject } from "@/content/projects";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import Link from "next/link";

function stackPills(project: LocalizedProject): string[] {
  const pills = [
    project.metrics.platform,
    project.metrics.integration,
  ].flatMap((value) =>
    value
      .split(/[،,+|/–—-]+/)
      .map((part) => part.trim())
      .filter(Boolean),
  );
  return [...new Set(pills)].slice(0, 6);
}

export function CaseDrawer({
  project,
  locale,
  dictionary,
  open,
  onClose,
}: {
  project: LocalizedProject | null;
  locale: Locale;
  dictionary: Dictionary;
  open: boolean;
  onClose: () => void;
}) {
  const reduce = useReducedMotion();
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  // Physical edge: right in LTR, left in RTL (inline styles beat logical left/right remap).
  const rtl = locale === "ar";
  const enterX = rtl ? "-100%" : "100%";
  const sideStyle = rtl
    ? ({ left: 0, right: "auto" } as const)
    : ({ right: 0, left: "auto" } as const);
  const sideBorder = rtl ? "border-r" : "border-l";

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open || !panelRef.current) return;
    const panel = panelRef.current;
    const focusable = panel.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    );
    if (focusable.length === 0) return;

    function onTab(event: KeyboardEvent) {
      if (event.key !== "Tab") return;
      const nodes = [...focusable];
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    panel.addEventListener("keydown", onTab);
    return () => panel.removeEventListener("keydown", onTab);
  }, [open, project]);

  return (
    <AnimatePresence>
      {open && project ? (
        <div className="fixed inset-0 z-[60]" role="presentation">
          <motion.button
            type="button"
            aria-label={dictionary.work.closeDrawer}
            className="absolute inset-0 bg-[var(--ink)]/35 backdrop-blur-md"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={onClose}
          />
          <motion.aside
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className={`spot-card absolute inset-y-0 flex w-full max-w-lg flex-col border-[var(--ink)]/10 bg-[var(--paper)] shadow-2xl ${sideBorder}`}
            style={sideStyle}
            initial={
              reduce
                ? false
                : { x: enterX, opacity: 0.85 }
            }
            animate={{ x: 0, opacity: 1 }}
            exit={
              reduce
                ? undefined
                : { x: enterX, opacity: 0.85 }
            }
            transition={
              reduce
                ? { duration: 0 }
                : { type: "spring", stiffness: 320, damping: 34, mass: 0.85 }
            }
          >
            <header className="flex items-start justify-between gap-4 border-b border-[var(--ink)]/10 px-6 py-5">
              <div className="min-w-0">
                <p className="eyebrow text-xs text-[var(--muted)]">
                  {project.metrics.platform}
                </p>
                <h2
                  id={titleId}
                  className="font-display display-tight mt-2 text-2xl text-[var(--ink)]"
                >
                  {project.title}
                </h2>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="btn btn-icon shrink-0 rounded-full"
                aria-label={dictionary.work.closeDrawer}
              >
                <span aria-hidden>×</span>
              </button>
            </header>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              <DrawerBlock
                label={dictionary.work.drawerBottleneck}
                body={project.story.issue.lead}
              />
              <DrawerBlock
                label={dictionary.work.drawerApproach}
                body={project.story.idea.lead}
                className="mt-7"
              />

              <div className="mt-7">
                <p className="eyebrow mb-3 text-xs text-[var(--muted)]">
                  {dictionary.work.drawerStack}
                </p>
                <ul className="flex flex-wrap gap-2">
                  {stackPills(project).map((pill) => (
                    <li
                      key={pill}
                      className="rounded-md border border-[var(--ink)]/12 bg-[var(--paper-2)] px-3 py-1.5 text-xs font-medium text-[var(--ink)]"
                    >
                      {pill}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 rounded-xl border border-[var(--accent)]/25 bg-[var(--accent-soft)] px-4 py-4">
                <p className="eyebrow text-xs text-[var(--accent-deep)]">
                  {dictionary.work.drawerOutcome}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink)]">
                  {project.outcome}
                </p>
                <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <Metric
                    label={dictionary.caseStudy.linesOfCode}
                    value={project.metrics.linesOfCode}
                  />
                  <Metric
                    label={dictionary.caseStudy.functions}
                    value={project.metrics.functions}
                  />
                  <Metric
                    label={dictionary.caseStudy.modules}
                    value={project.metrics.modules}
                  />
                  {project.metrics.issuesSolved ? (
                    <Metric
                      label={dictionary.caseStudy.issuesSolved}
                      value={project.metrics.issuesSolved}
                    />
                  ) : null}
                </dl>
              </div>
            </div>

            <footer className="border-t border-[var(--ink)]/10 px-6 py-4">
              <Link
                href={`/${locale}/work/${project.slug}`}
                className="btn btn-primary w-full"
                onClick={onClose}
              >
                {dictionary.work.openFullStory}
              </Link>
            </footer>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}

function DrawerBlock({
  label,
  body,
  className = "",
}: {
  label: string;
  body: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <p className="eyebrow mb-2 text-xs text-[var(--muted)]">{label}</p>
      <p className="text-sm leading-relaxed text-[var(--ink-soft)]">{body}</p>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs text-[var(--muted)]">{label}</dt>
      <dd className="mt-0.5 font-medium tabular-nums text-[var(--ink)]">
        {value}
      </dd>
    </div>
  );
}
