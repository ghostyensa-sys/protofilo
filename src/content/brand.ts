import type { Locale } from "@/i18n/config";

/**
 * Single source for the hero display wordmark.
 * Swap these strings once the final word is chosen — Hero, header, footer, and meta all read from here.
 */
export const HERO_WORDMARK = {
  ar: "علي العيدروس",
  en: "Ali Al Aidarous",
} as const satisfies Record<Locale, string>;

export function getHeroWordmark(locale: Locale): string {
  return HERO_WORDMARK[locale];
}
