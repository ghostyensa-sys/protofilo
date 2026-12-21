"use client";

import { Reveal } from "@/components/motion/Reveal";
import { ScopePicker } from "@/components/ScopePicker";
import { contact } from "@/content/contact";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";

export function SiteFooter({
  dictionary,
  locale,
}: {
  dictionary: Dictionary;
  locale: Locale;
}) {
  return (
    <footer id="contact" className="scroll-mt-24 border-t border-[var(--ink)]/10">
      <div className="frame flex flex-col gap-10 py-16 lg:flex-row lg:items-start lg:justify-between lg:gap-12 lg:py-20">
        <Reveal className="max-w-xl shrink-0">
          <p className="eyebrow mb-3 text-xs text-[var(--muted)]">
            {dictionary.contact.eyebrow}
          </p>
          <h2 className="font-display display-tight text-3xl text-[var(--ink)] sm:text-4xl">
            {dictionary.contact.title}
          </h2>
          <p className="mt-3 max-w-md text-[var(--ink-soft)]">
            {dictionary.contact.lead}
          </p>
          <div className="mt-8 flex flex-col items-start gap-4">
            <a
              href={contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <span>{dictionary.contact.whatsapp}</span>
              <span dir="ltr">{contact.whatsappDisplay}</span>
            </a>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <a
                href={contact.email}
                className="text-[var(--ink-soft)] transition hover:text-[var(--accent-deep)]"
              >
                <span className="sr-only">{dictionary.contact.email}: </span>
                <span dir="ltr">{contact.emailDisplay}</span>
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--ink-soft)] transition hover:text-[var(--accent-deep)]"
              >
                {dictionary.contact.linkedin}
              </a>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.08} className="min-w-0 flex-1 lg:max-w-xl lg:ms-auto">
          <ScopePicker locale={locale} dictionary={dictionary} />
        </Reveal>
      </div>
      <p className="frame pb-10 text-xs text-[var(--muted)]">
        © {new Date().getFullYear()} {dictionary.hero.name}.{" "}
        {dictionary.caseStudy.privacyNote}
      </p>
    </footer>
  );
}
