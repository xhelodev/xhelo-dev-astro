---
name: "xhelo.dev — Portfolio & Engineering System"
description: "Dark-first technical portfolio design system balancing recruiter-ready clarity with freelance engineering credibility."
---

## Overview

**xhelo.dev** is the personal engineering portfolio of Marcelo Aguirre, a Fullstack & AI Engineer specializing in TypeScript, LLM/RAG systems, and Web3 infrastructure. The interface speaks to two distinct audiences simultaneously: technical recruiters / hiring managers evaluating senior engineering track records, and freelance clients seeking high-trust execution on AI agents, Web3 bots, and scalable backends.

The aesthetic blends **Minimalism** and **Technical Precision**: deep charcoal-violet dark surfaces, crisp low-contrast hairline borders, generous negative space, and a subtle nod to 16-bit engineering culture in the utility header.

## Colors

The palette uses an indigo-violet primary (`#7C6AF2` seed) paired with deep neutral charcoal surfaces (`#14121A`) so code, metrics, and case studies read with high clarity and zero glare. A warm amber tertiary (`#FFB869` in dark mode) highlights select metrics and freelance engagement accents, while an emerald status token (`#34D399`) signals live availability.

- **Primary:** Interactive CTAs, active tabs, and key links.
- **Secondary:** Subtle container fills and supporting technical tags.
- **Tertiary:** Warm contrast for availability highlights and key outcome callouts.
- **Success:** Live availability indicator ("Open to roles & freelance").

```yaml
colors:
  success: "#34D399"
  light:
    primary: "#5944CD"
    on-primary: "#FFFFFF"
    primary-container: "#725FE7"
    on-primary-container: "#FFFBFF"
    secondary: "#5E588E"
    on-secondary: "#FFFFFF"
    secondary-container: "#CAC2FF"
    on-secondary-container: "#544D83"
    tertiary: "#855000"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#A76500"
    on-tertiary-container: "#FFFBFF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FCF8FF"
    on-background: "#1C1B23"
    surface: "#FCF8FF"
    surface-dim: "#DDD8E4"
    surface-bright: "#FCF8FF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F7F1FE"
    surface-container: "#F1ECF8"
    surface-container-high: "#EBE6F2"
    surface-container-highest: "#E5E0EC"
    on-surface: "#1C1B23"
    surface-variant: "#E5E0F3"
    on-surface-variant: "#474554"
    outline: "#787585"
    outline-variant: "#C9C4D6"
    inverse-surface: "#312F38"
    inverse-on-surface: "#F4EFFB"
    inverse-primary: "#C7BFFF"
  dark:
    primary: "#C7BFFF"
    on-primary: "#2B009E"
    primary-container: "#8F7FFF"
    on-primary-container: "#120052"
    secondary: "#C7BFFD"
    on-secondary: "#30295C"
    secondary-container: "#494277"
    on-secondary-container: "#B9B1EE"
    tertiary: "#FFB869"
    on-tertiary: "#482900"
    tertiary-container: "#CB801B"
    on-tertiary-container: "#221100"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#14121A"
    on-background: "#E5E0EC"
    surface: "#14121A"
    surface-dim: "#14121A"
    surface-bright: "#3A3841"
    surface-container-lowest: "#0E0D15"
    surface-container-low: "#1C1B23"
    surface-container: "#201F27"
    surface-container-high: "#2A2932"
    surface-container-highest: "#35343D"
    on-surface: "#E5E0EC"
    surface-variant: "#474554"
    on-surface-variant: "#C9C4D6"
    outline: "#928EA0"
    outline-variant: "#474554"
    inverse-surface: "#E5E0EC"
    inverse-on-surface: "#312F38"
    inverse-primary: "#5B47CF"
```

## Typography

A three-role technical pairing: **DM Sans** for geometric, confident headings; **Geist** for crisp, highly legible body copy and UI labels; and **DM Mono** for stack tags, dates, metrics, and the 16-bit radio bar.

```yaml
typography:
  display-lg:
    fontFamily: "DM Sans"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 52px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "DM Sans"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "DM Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: "DM Sans"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "DM Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.15px
  body-lg:
    fontFamily: "Geist"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 27px
    letterSpacing: 0px
  body-md:
    fontFamily: "Geist"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Geist"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Geist"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Geist"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-sm:
    fontFamily: "DM Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.25px
```

## Layout & Spacing

The desktop layout uses a **Fixed-Max-Width Centered Grid** (`max-w-4xl` / `960px` container) with generous vertical rhythm so recruiters and clients can scan the page effortlessly without visual fatigue. On mobile, multi-column grids collapse to a single column with `20px` horizontal margins.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on **Tonal Layers** and **Low-Contrast Outlines** rather than heavy drop shadows. Primary background sits at `surface` (`#14121A`), cards step up to `surface-container-low` (`#1C1B23`) or `surface-container` (`#201F27`), and interactive boundaries use `1px` `outline-variant` (`#474554`) hairlines.

## Shapes

Crisp, technical geometry with restrained corner radii: `8px` default for cards and buttons, `6px` for compact stack badges, and `9999px` for status pills.

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Motion is immediate and understated. Interactive elements transition color and border states in `120ms`. Nothing loops except the subtle live indicator when active, and `prefers-reduced-motion` is respected.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

* **Tone of voice:** Direct, technical, and outcome-oriented. Avoid buzzwords ("synergy", "revolutionary", "rockstar"). Lead with concrete metrics, systems built, and business impact.
* **Language:** Spanish (matching the primary site default) with clean English technical terms where standard (`TypeScript`, `RAG`, `Smart Contracts`, `Full-time`, `Senior`).
* **CTAs:** Verb-first, specific outcomes (`Agendar llamada`, `Descargar CV (PDF)`, `Ver caso de estudio`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
