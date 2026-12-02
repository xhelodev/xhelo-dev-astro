// First-visit language auto-selection contract.
//
// The runtime is the tiny before-paint inline script in
// src/layouts/Layout.astro (duplicated deliberately so it runs before first
// paint, exactly like the theme bootstrap). These tests pin the policy; keep
// both in sync when changing it.

import { describe, expect, it } from "vitest";
import {
  detectLang,
  firstVisitRedirect,
  isCrawlerUserAgent,
  primarySubtag,
  LANG_STORAGE_KEY,
} from "./lang-redirect";

describe("primarySubtag", () => {
  it("takes the part before the first hyphen, lowercased and trimmed", () => {
    expect(primarySubtag("en-US")).toBe("en");
    expect(primarySubtag("es-419")).toBe("es");
    expect(primarySubtag(" ES-ar ")).toBe("es");
    expect(primarySubtag("fr")).toBe("fr");
  });

  it("returns an empty string for an empty tag", () => {
    expect(primarySubtag("")).toBe("");
  });
});

describe("detectLang", () => {
  it("follows the browser's preference order for supported languages", () => {
    expect(detectLang(["en-US", "es"])).toBe("en");
    expect(detectLang(["es-AR", "en-US"])).toBe("es");
  });

  it("skips unsupported first choices and picks the first supported one", () => {
    expect(detectLang(["pt-BR", "en-US"])).toBe("en");
  });

  it("falls back to Spanish (the site default) when nothing is supported", () => {
    expect(detectLang(["fr-FR", "de-DE"])).toBe("es");
    expect(detectLang([])).toBe("es");
  });
});

describe("firstVisitRedirect", () => {
  it("sends an English browser on the Spanish default page to /en", () => {
    expect(
      firstVisitRedirect({ stored: null, languages: ["en-US"], currentLang: "es" }),
    ).toBe("en");
  });

  it("sends a Spanish browser on the English page back to /", () => {
    expect(
      firstVisitRedirect({ stored: null, languages: ["es-AR"], currentLang: "en" }),
    ).toBe("es");
  });

  it("does nothing when the detected language matches the page", () => {
    expect(
      firstVisitRedirect({ stored: null, languages: ["en-GB"], currentLang: "en" }),
    ).toBeNull();
    expect(
      firstVisitRedirect({ stored: null, languages: ["es-MX"], currentLang: "es" }),
    ).toBeNull();
  });

  it("runs only on the first visit: a stored choice suppresses detection", () => {
    expect(
      firstVisitRedirect({ stored: "en", languages: ["es-AR"], currentLang: "es" }),
    ).toBeNull();
  });

  it("does nothing when the browser reports no language preferences", () => {
    expect(
      firstVisitRedirect({ stored: null, languages: [], currentLang: "es" }),
    ).toBeNull();
  });

  it("treats unsupported languages as Spanish: /en redirects back, / stays", () => {
    expect(
      firstVisitRedirect({ stored: null, languages: ["fr-FR"], currentLang: "en" }),
    ).toBe("es");
    expect(
      firstVisitRedirect({ stored: null, languages: ["fr-FR"], currentLang: "es" }),
    ).toBeNull();
  });
});

describe("isCrawlerUserAgent", () => {
  it("flags common crawlers so they keep the canonical URL they requested", () => {
    expect(isCrawlerUserAgent("Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)")).toBe(true);
    expect(isCrawlerUserAgent("Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)")).toBe(true);
    expect(isCrawlerUserAgent("Slackbot-1.0 (+https://api.slack.com/bots)")).toBe(true);
  });

  it("lets normal browsers through", () => {
    expect(
      isCrawlerUserAgent(
        "Mozilla/5.0 (X11; Linux x86_64; rv:121.0) Gecko/20100101 Firefox/121.0",
      ),
    ).toBe(false);
    expect(
      isCrawlerUserAgent(
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      ),
    ).toBe(false);
  });
});

describe("LANG_STORAGE_KEY", () => {
  it("is namespaced like the other storage keys on the site", () => {
    expect(LANG_STORAGE_KEY).toBe("xhelo-lang");
  });
});
