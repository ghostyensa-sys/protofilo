"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useMemo, useState } from "react";
import { contact } from "@/content/contact";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import { easeOutExpo } from "@/components/motion/Reveal";

type ScopeId = "automation" | "opsTool" | "fullSystem";
type TimelineId = "asap" | "month" | "flexible";

const SCOPES: ScopeId[] = ["automation", "opsTool", "fullSystem"];
const TIMELINES: TimelineId[] = ["asap", "month", "flexible"];

export function ScopePicker({
  locale,
  dictionary,
}: {
  locale: Locale;
  dictionary: Dictionary;
}) {
  const reduce = useReducedMotion();
  const copy = dictionary.contact.scope;
  const [scope, setScope] = useState<ScopeId>("automation");
  const [timeline, setTimeline] = useState<TimelineId | null>("month");
  const [copied, setCopied] = useState(false);

  const brief = useMemo(() => {
    const scopeLine = copy.scopes[scope];
    const timelineLine = timeline
      ? copy.timelineLine.replace("{timeline}", copy.timelines[timeline])
      : "";
    return [copy.briefIntro, scopeLine, timelineLine, copy.briefOutro]
      .filter(Boolean)
      .join(locale === "ar" ? "\n" : "\n");
  }, [copy, locale, scope, timeline]);

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(copy.mailSubject);
    const body = encodeURIComponent(brief);
    return `mailto:${contact.emailDisplay}?subject=${subject}&body=${body}`;
  }, [brief, copy.mailSubject]);

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="spot-card w-full max-w-xl rounded-2xl border border-[var(--ink)]/10 bg-[var(--paper)] p-5 sm:p-6">
      <p className="eyebrow text-xs text-[var(--muted)]">{copy.eyebrow}</p>
      <h3 className="font-display display-tight mt-2 text-xl text-[var(--ink)] sm:text-2xl">
        {copy.title}
      </h3>
      <p className="mt-2 text-sm text-[var(--ink-soft)]">{copy.lead}</p>

      <fieldset className="mt-5">
        <legend className="sr-only">{copy.scopeLegend}</legend>
        <div className="flex flex-wrap gap-2">
          {SCOPES.map((id) => {
            const active = scope === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={active}
                onClick={() => setScope(id)}
                className={`rounded-lg border px-3 py-2 text-sm transition ${
                  active
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-deep)]"
                    : "border-[var(--ink)]/12 text-[var(--ink-soft)] hover:border-[var(--accent)]/50"
                }`}
              >
                {copy.scopesShort[id]}
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="mt-4">
        <legend className="mb-2 text-xs text-[var(--muted)]">
          {copy.timelineLegend}
        </legend>
        <div className="flex flex-wrap gap-2">
          {TIMELINES.map((id) => {
            const active = timeline === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={active}
                onClick={() => setTimeline(active ? null : id)}
                className={`rounded-full border px-3 py-1.5 text-xs transition ${
                  active
                    ? "border-[var(--accent)] text-[var(--accent-deep)]"
                    : "border-[var(--ink)]/12 text-[var(--muted)] hover:border-[var(--accent)]/40"
                }`}
              >
                {copy.timelines[id]}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-5 rounded-xl border border-[var(--ink)]/10 bg-[var(--paper-2)] p-4">
        <p className="eyebrow mb-2 text-[0.65rem] text-[var(--muted)]">
          {copy.briefLabel}
        </p>
        <pre className="whitespace-pre-wrap font-[inherit] text-sm leading-relaxed text-[var(--ink)]">
          {brief}
        </pre>
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        <motion.button
          type="button"
          className="btn btn-secondary"
          onClick={copyBrief}
          whileTap={reduce ? undefined : { scale: 0.98 }}
          transition={{ duration: 0.2, ease: easeOutExpo }}
        >
          <AnimatePresence mode="wait" initial={false}>
            {copied ? (
              <motion.span
                key="copied"
                initial={reduce ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -4 }}
                className="inline-flex items-center gap-2"
              >
                <CheckIcon />
                {copy.copied}
              </motion.span>
            ) : (
              <motion.span
                key="copy"
                initial={reduce ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -4 }}
              >
                {copy.copyBrief}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
        <a href={mailtoHref} className="btn btn-primary">
          {copy.sendBrief}
        </a>
      </div>
    </div>
  );
}

function CheckIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden
      className="text-[var(--accent-deep)]"
    >
      <motion.path
        d="M3.5 8.5 L6.5 11.5 L12.5 4.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.35, ease: easeOutExpo }}
      />
    </svg>
  );
}
