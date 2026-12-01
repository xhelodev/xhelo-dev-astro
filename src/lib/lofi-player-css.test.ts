import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

// S16 guard: every CSS custom property the LofiPlayer consumes via var(--x)
// must be defined in global.css. The 2026-12 retheme silently dropped
// --accent-hover while the player still used it — hover feedback broke.
const root = resolve(__dirname, "../..");
const player = readFileSync(resolve(root, "src/components/LofiPlayer.astro"), "utf8");
const globalCss = readFileSync(resolve(root, "src/styles/global.css"), "utf8");

function consumedVars(source: string): Set<string> {
  const used = new Set<string>();
  for (const match of source.matchAll(/var\((--[\w-]+)/g)) {
    used.add(match[1]);
  }
  return used;
}

function definedVars(css: string): Set<string> {
  const defined = new Set<string>();
  for (const match of css.matchAll(/(--[\w-]+)\s*:/g)) {
    defined.add(match[1]);
  }
  return defined;
}

describe("LofiPlayer legacy CSS contract", () => {
  it("defines every var(--x) the player consumes in global.css", () => {
    const used = consumedVars(player);
    const defined = definedVars(globalCss);
    const missing = [...used].filter((name) => !defined.has(name));
    expect(missing, `undefined custom properties: ${missing.join(", ")}`).toEqual([]);
  });

  it("player keeps its legacy hooks", () => {
    expect(player).toContain("id=\"lofi-player\"");
    expect(globalCss).toContain(".pixel-btn");
  });

  it("player text uses the mono font, not the pixel face", () => {
    expect(player).not.toContain("font-pixel-label");
    expect(player).toContain("font-mono");
  });
});
