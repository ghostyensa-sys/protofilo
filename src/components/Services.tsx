"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { MagneticButton } from "@/components/MagneticButton";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SpotlightCard } from "@/components/SpotlightCard";
import {
  engagementSteps,
  services,
  type EngagementStep,
  type Service,
} from "@/content/services";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";

export function Services({
  locale,
  dictionary,
}: {
  locale: Locale;
  dictionary: Dictionary;
}) {
  return (
    <section
      id="services"
      className="scroll-mt-24 border-y border-[var(--ink)]/10 bg-[var(--paper-2)] py-16 sm:py-20"
    >
      <div className="frame">
        <Reveal className="mb-12 max-w-2xl">
          <p className="eyebrow mb-3 text-xs text-[var(--muted)]">
            {dictionary.services.eyebrow}
          </p>
          <h2 className="font-display display-tight text-3xl text-[var(--ink)] sm:text-4xl">
            {dictionary.services.title}
          </h2>
          <p className="mt-3 text-lg text-[var(--ink-soft)]">
            {dictionary.services.lead}
          </p>
        </Reveal>

        <div className="grid gap-5">
          {services.map((service, index) => (
            <ServiceShowcase
              key={service.id}
              service={service}
              locale={locale}
              index={index}
              dictionary={dictionary}
            />
          ))}
        </div>

        <Reveal className="mt-14 max-w-3xl" delay={0.05}>
          <p className="eyebrow mb-3 text-xs text-[var(--muted)]">
            {dictionary.services.modelEyebrow}
          </p>
          <h3 className="font-display display-tight text-2xl text-[var(--ink)] sm:text-3xl">
            {dictionary.services.modelTitle}
          </h3>
          <p className="mt-3 text-[var(--ink-soft)]">
            {dictionary.services.modelLead}
          </p>
          <ol className="mt-6 grid gap-x-10 sm:grid-cols-2">
            {engagementSteps.map((step, index) => (
              <StepItem
                key={step.title.en}
                step={step}
                locale={locale}
                index={index}
              />
            ))}
          </ol>
          <MagneticButton href="#contact" className="btn btn-primary mt-8">
            {dictionary.services.cta}
          </MagneticButton>
        </Reveal>
      </div>
    </section>
  );
}

function ServiceShowcase({
  service,
  locale,
  index,
  dictionary,
}: {
  service: Service;
  locale: Locale;
  index: number;
  dictionary: Dictionary;
}) {
  const indexLabel = String(index + 1).padStart(2, "0");

  switch (service.id) {
    case "cx-workflow":
      return (
        <WorkflowService
          service={service}
          locale={locale}
          indexLabel={indexLabel}
          dictionary={dictionary}
        />
      );
    case "ai-automation":
      return (
        <AutomationService
          service={service}
          locale={locale}
          indexLabel={indexLabel}
          dictionary={dictionary}
        />
      );
    case "cx-dashboards":
      return (
        <DashboardsService
          service={service}
          locale={locale}
          indexLabel={indexLabel}
          dictionary={dictionary}
        />
      );
    case "sheet-systems":
      return (
        <SheetsService
          service={service}
          locale={locale}
          indexLabel={indexLabel}
          dictionary={dictionary}
        />
      );
    case "cx-consultation":
      return (
        <ConsultationService
          service={service}
          locale={locale}
          indexLabel={indexLabel}
          dictionary={dictionary}
        />
      );
    default:
      return null;
  }
}

function ServiceShell({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();

  return (
    <Reveal y={24}>
      <SpotlightCard
        as="article"
        className={`spot-card overflow-hidden border border-[var(--surface-border)] bg-[var(--paper)] transition-[border-color,transform] duration-300 hover:border-[var(--crimson)]/45 ${className}`}
      >
        <motion.div
          whileHover={reduce ? undefined : { y: -3 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.div>
      </SpotlightCard>
    </Reveal>
  );
}

function ServiceHeader({
  indexLabel,
  title,
  description,
  eyebrow,
}: {
  indexLabel: string;
  title: string;
  description: string;
  eyebrow?: string;
}) {
  return (
    <header className="max-w-2xl">
      <p className="text-xs text-[var(--muted)]">
        {indexLabel}
        {eyebrow ? (
          <>
            <span aria-hidden className="mx-2 text-[var(--ink)]/20">
              ·
            </span>
            <span className="eyebrow">{eyebrow}</span>
          </>
        ) : null}
      </p>
      <h3 className="font-display display-tight mt-2 text-2xl text-[var(--ink)] sm:text-3xl">
        {title}
      </h3>
      <p className="mt-3 text-[var(--ink-soft)] leading-relaxed">{description}</p>
    </header>
  );
}

function ExampleList({
  examples,
  locale,
  label,
}: {
  examples: Service["examples"];
  locale: Locale;
  label: string;
}) {
  if (examples.length === 0) return null;

  return (
    <div>
      <p className="eyebrow mb-3 text-xs text-[var(--muted)]">{label}</p>
      <ul className="grid gap-2">
        {examples.map((example) => (
          <li
            key={example.en}
            className="border-s-2 border-[var(--accent)]/50 ps-3 text-sm leading-relaxed text-[var(--ink)]"
          >
            {example[locale]}
          </li>
        ))}
      </ul>
    </div>
  );
}

function RelatedLink({
  slug,
  locale,
  label,
}: {
  slug?: string;
  locale: Locale;
  label: string;
}) {
  if (!slug) return null;
  return (
    <Link
      href={`/${locale}/work/${slug}`}
      className="mt-4 inline-block text-sm font-medium text-[var(--accent-deep)] underline-offset-4 hover:underline"
    >
      {label}
      {locale === "ar" ? " ←" : " →"}
    </Link>
  );
}

/** 1 — A→Z process rail */
function WorkflowService({
  service,
  locale,
  indexLabel,
  dictionary,
}: {
  service: Service;
  locale: Locale;
  indexLabel: string;
  dictionary: Dictionary;
}) {
  const stages =
    locale === "ar"
      ? ["اكتشاف", "تصميم", "تشغيل", "تحسين"]
      : ["Discover", "Design", "Operate", "Improve"];
  const reduce = useReducedMotion();

  return (
    <ServiceShell className="p-6 sm:p-8">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end">
        <div>
          <ServiceHeader
            indexLabel={indexLabel}
            title={service.title[locale]}
            description={service.description[locale]}
            eyebrow={dictionary.services.packageLabel}
          />
          <RelatedLink
            slug={service.relatedSlug}
            locale={locale}
            label={dictionary.services.seeSystem}
          />
        </div>
        <ExampleList
          examples={service.examples}
          locale={locale}
          label={dictionary.services.examples}
        />
      </div>

      <ol
        className="mt-8 grid gap-2 sm:grid-cols-4"
        aria-label={dictionary.services.processLabel}
      >
        {stages.map((stage, i) => (
          <li key={stage} className="relative">
            <motion.div
              className="rounded-xl border border-[var(--ink)]/10 bg-[var(--paper-2)] px-4 py-5 text-center"
              initial={reduce ? false : { opacity: 0, y: 14 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              whileHover={reduce ? undefined : { y: -4 }}
              transition={{
                duration: 0.45,
                delay: i * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <span className="block font-display text-2xl text-[var(--accent-deep)]">
                {locale === "ar"
                  ? ["أ", "ب", "ج", "د"][i]
                  : String.fromCharCode(65 + i)}
              </span>
              <span className="mt-2 block text-sm font-medium text-[var(--ink)]">
                {stage}
              </span>
            </motion.div>
            {i < stages.length - 1 ? (
              <span
                aria-hidden
                className="pointer-events-none absolute top-1/2 -end-1 z-10 hidden -translate-y-1/2 text-[var(--accent)] sm:block"
              >
                {locale === "ar" ? "←" : "→"}
              </span>
            ) : null}
          </li>
        ))}
      </ol>
    </ServiceShell>
  );
}

/** 2 — AI automation with pulsing node graph */
function AutomationService({
  service,
  locale,
  indexLabel,
  dictionary,
}: {
  service: Service;
  locale: Locale;
  indexLabel: string;
  dictionary: Dictionary;
}) {
  const reduce = useReducedMotion();
  const nodes =
    locale === "ar"
      ? ["إدخال", "ذكاء", "توجيه", "متابعة"]
      : ["Intake", "AI", "Route", "Follow-up"];

  return (
    <ServiceShell className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_80%_at_100%_0%,color-mix(in_srgb,var(--accent)_18%,transparent),transparent_55%)]"
      />
      <div className="relative grid gap-8 p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(14rem,0.7fr)] lg:items-center">
        <div>
          <ServiceHeader
            indexLabel={indexLabel}
            title={service.title[locale]}
            description={service.description[locale]}
          />
          <div className="mt-6">
            <ExampleList
              examples={service.examples}
              locale={locale}
              label={dictionary.services.examples}
            />
          </div>
          <RelatedLink
            slug={service.relatedSlug}
            locale={locale}
            label={dictionary.services.seeSystem}
          />
        </div>

        <div
          className="flex flex-col gap-3"
          aria-hidden
        >
          {nodes.map((node, i) => (
            <motion.div
              key={node}
              className="flex items-center gap-3"
              initial={reduce ? false : { opacity: 0, x: locale === "ar" ? -12 : 12 }}
              whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                delay: i * 0.1,
                duration: 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <span className="relative flex h-3 w-3 shrink-0">
                {!reduce ? (
                  <span
                    className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-40"
                    style={{ animationDelay: `${i * 0.35}s` }}
                  />
                ) : null}
                <span className="relative inline-flex h-3 w-3 rounded-full bg-[var(--accent)]" />
              </span>
              <span className="flex-1 rounded-lg border border-[var(--accent)]/30 bg-[var(--paper)]/80 px-3 py-2 text-sm font-medium text-[var(--ink)] backdrop-blur-sm">
                {node}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </ServiceShell>
  );
}

/** 3 — Platform dashboard strip */
function DashboardsService({
  service,
  locale,
  indexLabel,
  dictionary,
}: {
  service: Service;
  locale: Locale;
  indexLabel: string;
  dictionary: Dictionary;
}) {
  const platforms = ["Zendesk", "HubSpot", "Intercom"] as const;
  const reduce = useReducedMotion();
  const bars = [62, 84, 48, 71, 55, 90];

  return (
    <ServiceShell className="p-6 sm:p-8">
      <div className="flex flex-wrap gap-2" role="list" aria-label={dictionary.services.platformsLabel}>
        {platforms.map((platform) => (
          <span
            key={platform}
            role="listitem"
            className="rounded-md border border-[var(--ink)]/12 bg-[var(--paper-2)] px-3 py-1.5 text-xs font-medium tracking-wide text-[var(--ink)]"
          >
            {platform}
          </span>
        ))}
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(12rem,0.65fr)] lg:items-end">
        <div>
          <ServiceHeader
            indexLabel={indexLabel}
            title={service.title[locale]}
            description={service.description[locale]}
          />
          <div className="mt-6">
            <ExampleList
              examples={service.examples}
              locale={locale}
              label={dictionary.services.examples}
            />
          </div>
          <RelatedLink
            slug={service.relatedSlug}
            locale={locale}
            label={dictionary.services.seeSystem}
          />
        </div>

        <div
          className="rounded-xl border border-[var(--ink)]/10 bg-[var(--paper-2)] p-4"
          aria-hidden
        >
          <div className="mb-3 flex items-center justify-between text-xs text-[var(--muted)]">
            <span>{dictionary.services.dashboardMock}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
          </div>
          <div className="flex h-28 items-end gap-1.5">
            {bars.map((height, i) => (
              <motion.div
                key={i}
                className="flex-1 rounded-t-sm bg-[var(--accent)]/70"
                initial={reduce ? false : { scaleY: 0.2 }}
                whileInView={reduce ? undefined : { scaleY: 1 }}
                viewport={{ once: true }}
                style={{ height: `${height}%`, originY: 1 }}
                transition={{ delay: i * 0.05, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              />
            ))}
          </div>
        </div>
      </div>
    </ServiceShell>
  );
}

/** 4 — Spreadsheet grid treatment */
function SheetsService({
  service,
  locale,
  indexLabel,
  dictionary,
}: {
  service: Service;
  locale: Locale;
  indexLabel: string;
  dictionary: Dictionary;
}) {
  const cols = locale === "ar" ? ["أ", "ب", "ج", "د"] : ["A", "B", "C", "D"];
  const reduce = useReducedMotion();

  return (
    <ServiceShell>
      <div className="grid lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        <div
          className="border-b border-[var(--ink)]/10 bg-[var(--paper-2)] p-4 sm:p-5 lg:border-b-0 lg:border-e"
          aria-hidden
        >
          <div className="overflow-hidden rounded-lg border border-[var(--ink)]/12 bg-[var(--paper)]">
            <div className="grid grid-cols-4 border-b border-[var(--ink)]/10 bg-[var(--paper-2)] text-center text-[0.65rem] text-[var(--muted)]">
              {cols.map((col) => (
                <div key={col} className="border-e border-[var(--ink)]/8 py-1.5 last:border-e-0">
                  {col}
                </div>
              ))}
            </div>
            {Array.from({ length: 5 }).map((_, row) => (
              <div
                key={row}
                className="grid grid-cols-4 border-b border-[var(--ink)]/8 last:border-b-0"
              >
                {Array.from({ length: 4 }).map((_, col) => (
                  <motion.div
                    key={col}
                    className="h-8 border-e border-[var(--ink)]/8 last:border-e-0"
                    initial={reduce ? false : { backgroundColor: "transparent" }}
                    whileInView={
                      reduce
                        ? undefined
                        : {
                            backgroundColor:
                              row === 1 && col === 1
                                ? "color-mix(in srgb, var(--accent) 22%, transparent)"
                                : "transparent",
                          }
                    }
                    viewport={{ once: true }}
                    transition={{ delay: 0.15 + row * 0.04 + col * 0.03 }}
                  />
                ))}
              </div>
            ))}
          </div>
          <p className="mt-3 text-center text-xs text-[var(--muted)]">
            {dictionary.services.sheetsHint}
          </p>
        </div>

        <div className="p-6 sm:p-8">
          <ServiceHeader
            indexLabel={indexLabel}
            title={service.title[locale]}
            description={service.description[locale]}
          />
          <div className="mt-6">
            <ExampleList
              examples={service.examples}
              locale={locale}
              label={dictionary.services.examples}
            />
          </div>
          <RelatedLink
            slug={service.relatedSlug}
            locale={locale}
            label={dictionary.services.seeSystem}
          />
        </div>
      </div>
    </ServiceShell>
  );
}

/** 5 — Consultation pillars */
function ConsultationService({
  service,
  locale,
  indexLabel,
  dictionary,
}: {
  service: Service;
  locale: Locale;
  indexLabel: string;
  dictionary: Dictionary;
}) {
  const pillars =
    locale === "ar"
      ? [
          { key: "activation", label: "التفعيل" },
          { key: "csm", label: "نجاح العملاء" },
          { key: "support", label: "الدعم" },
          { key: "adoption", label: "التبنّي" },
        ]
      : [
          { key: "activation", label: "Activation" },
          { key: "csm", label: "CSM" },
          { key: "support", label: "Support" },
          { key: "adoption", label: "Adoption" },
        ];

  return (
    <ServiceShell className="p-6 sm:p-8">
      <ServiceHeader
        indexLabel={indexLabel}
        title={service.title[locale]}
        description={service.description[locale]}
        eyebrow={dictionary.services.afterSalesLabel}
      />

      <Stagger className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {pillars.map((pillar, i) => (
          <StaggerItem key={pillar.key}>
            <div className="group h-full rounded-xl border border-[var(--ink)]/10 bg-[var(--paper-2)] px-4 py-5 transition duration-200 hover:border-[var(--accent)]/50">
              <p className="text-xs text-[var(--muted)]">
                {String(i + 1).padStart(2, "0")}
              </p>
              <p className="mt-2 font-display text-xl text-[var(--ink)] transition group-hover:text-[var(--accent-deep)]">
                {pillar.label}
              </p>
              {service.examples[i] ? (
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
                  {service.examples[i][locale]}
                </p>
              ) : null}
            </div>
          </StaggerItem>
        ))}
      </Stagger>

      <RelatedLink
        slug={service.relatedSlug}
        locale={locale}
        label={dictionary.services.seeSystem}
      />
    </ServiceShell>
  );
}

function StepItem({
  step,
  locale,
  index,
}: {
  step: EngagementStep;
  locale: Locale;
  index: number;
}) {
  return (
    <li className="border-t border-[var(--ink)]/12 py-4">
      <p className="text-xs text-[var(--muted)]">
        {String(index + 1).padStart(2, "0")}
      </p>
      <p className="mt-1.5 font-medium text-[var(--ink)]">{step.title[locale]}</p>
      <p className="mt-1 text-sm leading-relaxed text-[var(--ink-soft)]">
        {step.detail[locale]}
      </p>
    </li>
  );
}
