"use client";

import type { Dictionary } from "@/i18n/dictionaries";

export function KineticMarquee({ dictionary }: { dictionary: Dictionary }) {
  const items = dictionary.marquee.items;
  const loop = [...items, ...items];

  return (
    <section
      aria-label={dictionary.aiTools.eyebrow}
      className="overflow-hidden border-y border-[var(--surface-border)] bg-[var(--paper-2)] py-5"
    >
      <div className="marquee-rail">
        <div className="marquee-track" aria-hidden>
          {loop.map((item, index) => (
            <span
              key={`a-${item}-${index}`}
              className="inline-flex items-center gap-3 whitespace-nowrap text-sm font-medium text-[var(--ink-soft)]"
            >
              <span className="h-1 w-1 rounded-full bg-[var(--crimson)]" />
              {item}
            </span>
          ))}
        </div>
      </div>
      <div className="marquee-rail mt-3">
        <div className="marquee-track reverse" aria-hidden>
          {loop.map((item, index) => (
            <span
              key={`b-${item}-${index}`}
              className="inline-flex items-center gap-3 whitespace-nowrap text-sm font-medium text-[var(--muted)]"
            >
              <span className="h-1 w-1 rounded-full bg-[var(--cobalt)]" />
              {item}
            </span>
          ))}
        </div>
      </div>
      <p className="sr-only">{items.join(" · ")}</p>
    </section>
  );
}
