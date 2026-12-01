import { describe, expect, it } from "vitest";
import { en, es, getDict, langPath } from "./i18n";

/** Recursively assert `en` mirrors `es`: same keys, same array lengths, no empty strings where ES has content. */
function assertParallelShape(esValue: unknown, enValue: unknown, path: string): void {
  if (esValue === null || typeof esValue !== "object") {
    if (typeof esValue === "string" && esValue.length > 0) {
      const enLeaf = enValue as string | null | undefined;
      expect(enLeaf, `en['${path}'] must not be empty`).toBeTruthy();
    }
    return;
  }
  if (Array.isArray(esValue)) {
    const enArray = enValue as unknown[];
    expect(Array.isArray(enValue), `en['${path}'] must be an array`).toBe(true);
    expect(enArray.length, `en['${path}'] length must match`).toBe(esValue.length);
    esValue.forEach((item, i) => assertParallelShape(item, enArray[i], `${path}[${i}]`));
    return;
  }
  const esRecord = esValue as Record<string, unknown>;
  const enRecord = (enValue ?? {}) as Record<string, unknown>;
  for (const key of Object.keys(esRecord)) {
    assertParallelShape(esRecord[key], enRecord[key], path ? `${path}.${key}` : key);
  }
}

describe("i18n dictionaries", () => {
  it("en mirrors es: same keys, same array lengths, no empty strings", () => {
    assertParallelShape(es, en, "");
  });

  it("getDict falls back to Spanish for unknown langs", () => {
    expect(getDict("es")).toBe(es);
    expect(getDict("en")).toBe(en);
    expect(getDict("fr" as never)).toBe(es);
  });

  it("langPath maps es to / and en to /en keeping anchors", () => {
    expect(langPath("es")).toBe("/");
    expect(langPath("en")).toBe("/en");
    expect(langPath("es", "proyectos")).toBe("/#proyectos");
    expect(langPath("en", "stack")).toBe("/en#stack");
  });
});
