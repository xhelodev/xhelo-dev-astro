// First-visit language auto-selection for xhelo.dev.
//
// Policy: only the very first visit (no stored choice) auto-selects the
// language from the browser's language preferences (equivalent to the
// Accept-Language header). Afterwards the stored choice suppresses detection
// forever, so the ES/EN header links always win.
//
// The runtime is a small before-paint inline script in
// src/layouts/Layout.astro that mirrors this logic (duplicated on purpose so
// it runs before first paint, like the theme bootstrap). These exported
// functions pin the contract; change both together.

import type { Lang } from "./i18n";

/** localStorage key holding the visitor's language decision. */
export const LANG_STORAGE_KEY = "xhelo-lang";

/** Crawler user agents: keep them on the canonical URL they requested. */
const CRAWLER_PATTERN =
  /bot|crawl|spider|slurp|bing|yandex|facebook|twitter|linkedin|pinterest|whatsapp|telegram|slack/i;

/** Primary subtag of a BCP-47 language tag: "en" in "en-US". */
export function primarySubtag(tag: string): string {
  return tag.trim().toLowerCase().split("-")[0] ?? "";
}

/** First supported language in the browser's preference order; "es" (site default) when none match. */
export function detectLang(languages: readonly string[]): Lang {
  for (const tag of languages) {
    const primary = primarySubtag(tag);
    if (primary === "es" || primary === "en") return primary;
  }
  return "es";
}

/** True for crawler user agents, so static pages keep their canonical URL. */
export function isCrawlerUserAgent(userAgent: string): boolean {
  return CRAWLER_PATTERN.test(userAgent);
}

/**
 * Language to redirect to on the first visit, or null when no redirect is
 * wanted: a choice is already stored (not the first visit), the browser
 * reports no language preferences, or the page already matches the detected
 * language.
 */
export function firstVisitRedirect(options: {
  stored: string | null;
  languages: readonly string[];
  currentLang: string;
}): Lang | null {
  if (options.stored !== null) return null;
  if (options.languages.length === 0) return null;
  const detected = detectLang(options.languages);
  return detected === options.currentLang ? null : detected;
}
