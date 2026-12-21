"use client";

import { MagneticButton } from "@/components/MagneticButton";
import { Reveal } from "@/components/motion/Reveal";
import { contact } from "@/content/contact";
import type { Dictionary } from "@/i18n/dictionaries";
import { useState } from "react";

export function SiteFooter({ dictionary }: { dictionary: Dictionary }) {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contact.emailDisplay);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <footer id="contact" className="scroll-mt-24">
      <div className="contact-sheen border-y border-[var(--surface-border)] bg-[var(--obsidian)] text-[#f8fafc]">
        <div className="frame relative z-10 flex flex-col gap-10 py-20 lg:flex-row lg:items-end lg:justify-between lg:py-24">
          <Reveal className="max-w-xl">
            <p className="eyebrow mb-3 text-xs text-[var(--silver)]">
              {dictionary.contact.eyebrow}
            </p>
            <h2 className="font-display display-tight text-3xl text-[#f8fafc] sm:text-5xl">
              {dictionary.contact.title}
            </h2>
            <p className="mt-4 max-w-md text-[var(--silver)]">
              {dictionary.contact.lead}
            </p>
          </Reveal>
          <Reveal delay={0.08} className="flex flex-col items-start gap-4">
            <MagneticButton
              href={contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              strength={0.3}
            >
              <span>{dictionary.contact.whatsapp}</span>
              <span dir="ltr">{contact.whatsappDisplay}</span>
            </MagneticButton>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 border border-white/15 px-4 py-2.5 text-sm text-[#f8fafc] transition hover:border-[var(--crimson)] hover:text-[var(--crimson-hot)]"
            >
              <span dir="ltr">{contact.emailDisplay}</span>
              <span className="text-[var(--silver)]">
                {copied ? (
                  <span className="inline-flex items-center gap-1 text-[var(--crimson-hot)]">
                    <CheckIcon />
                    {dictionary.contact.copied}
                  </span>
                ) : (
                  dictionary.contact.copy
                )}
              </span>
            </button>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--silver)] transition hover:text-[var(--crimson-hot)]"
              >
                {dictionary.contact.linkedin}
              </a>
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--silver)] transition hover:text-[var(--crimson-hot)]"
              >
                {dictionary.contact.github}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
      <p className="frame py-8 text-xs text-[var(--muted)]">
        © {new Date().getFullYear()} {dictionary.hero.name}.{" "}
        {dictionary.caseStudy.privacyNote}
      </p>
    </footer>
  );
}

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M5 12.5 10 17l9-10"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
