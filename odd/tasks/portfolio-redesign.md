# Portfolio redesign — xhelo.dev (Tailwind v4 + shadcn-style, Astro)

Implement `design/xhelo.dev_portfolio_redise_ado` into the Astro site: shadcn-style Astro
components (no React), replace the homepage, wire the full lofi player behind the header
radio toggle, add a lightweight `/en` route.

## Specs

- S1: User request: "implement this designs with tailwdin and shadcn, the designs are in /home/chelo/Dev/xhelo-dev-astro/design"
- S2: Decision: shadcn is wired Astro-native — pure `.astro` components in `src/components/ui/`, same token/variant conventions as shadcn, NO react/react-dom/@astrojs/react.
- S3: Decision: "Replace index now" — redesign becomes the live homepage; old design stays recoverable in git history.
- S4: Decision: "Wire full player" — header "16-BIT RADIO" toggle controls the existing `LofiPlayer.astro` (AI tracks, transport, .MID export all preserved).
- S5: Decision: "Wire EN lightweight" — Spanish default at `/`, English at `/en` from an EN strings dictionary; header ES/EN controls are links between the routes; same anchor ids on both.
- S6: Design sources of truth: `design/xhelo.dev_design_system.md` (tokens, typography, spacing, shapes, motion) and `design/xhelo.dev_portfolio_redise_ado/code.html` (section structure and markup).
- S7: Hero status badge verbatim: "Disponible · Roles Senior & Proyectos Freelance"; side note "UTC-3 · Remoto Global".
- S8: Hero name "Marcelo Aguirre"; tagline "Fullstack & AI Engineer · TypeScript Specialist · Sistemas LLM & Web3".
- S9: Hero bio verbatim ES: "Diseño y llevo a producción arquitecturas de extremo a extremo en TypeScript, agentes autónomos con RAG/MCP e infraestructura Web3. Más de 6 años ayudando a equipos de ingeniería a escalar productos críticos y a founders a lanzar MVPs robustos."
- S10: CTAs verbatim ES: "Agendar llamada", "Coordinar entrevista técnica", "Cotizar proyecto o consultoría", "Enviar mensaje"; contact email "hi@xhelo.dev" (supersedes mock's marcelo@ per L15). ("Solicitar arquitectura similar", "CV completo (ES / EN)" and "Descargar CV (PDF)" removed per L8/L9/L24.)
- S11: Header radio shows "16-BIT RADIO" with state suffix "— OFF" / "— LIVE"; toggling reveals the player bar and starts playback; state label follows player state.
- S12: Theme: dark-first default, `.dark` class on `<html>`, persisted in localStorage, no flash (inline head script), respects prefers-reduced-motion for surfaces.
- S13: Copy-email button copies "hi@xhelo.dev" (supersedes mock per L15) and shows "Copiado ✓" for ~1.8s, then restores the address.
- S14: Tokens per design system: light/dark palettes verbatim (primary #5944CD/#C7BFFF seed, tertiary #855000/#FFB869, success #34D399, surfaces #14121A family), fonts DM Sans (display/headline), Geist (body/label), DM Mono (mono), radii 6/8/12/16/full, 120ms ease-out state transitions, max-w-4xl container, section rhythm 64px.
- S15: Sections and anchors: #experiencia (roles), #servicios (2 track cards), #stack (4 category rows), #contacto (conversion card); footer verbatim "Built with passion for code, cryptography, and decentralized systems." and "xhelo.dev · 2026". Case studies section removed per L8.
- S16: LofiPlayer legacy contract preserved: CSS vars `--accent`, `--accent-hover`, `--bg`, `--bg-soft`, `--fg`, `--fg-muted`, `--fg-faint`, `--border`, `--border-strong`, `--tertiary` and classes `.font-pixel-label`, `.pixel-btn`, `.eq-bar(s)`, `.eq-playing`, `.lofi-progress`, `.lofi-vol-btn`, `.lofi-vol-block`, `.lofi-chip` keep working (remapped to the new palette); `astro:before-swap` cleanup intact.
- S17: Verification gate: existing vitest suite green, `astro check` clean, `astro build` succeeds; lofi e2e script still passes or its failure is diagnosed.
- S18: Experience section uses the user's REAL employment history (L7-data, Freelance date superseded by L10), newest first: Banexcoin (2025 — Presente, Desarrollador full stack, Lima, Perú), Maxillaris (nov 2024 — feb 2025, Back End Developer, Lima, Perú · Presencial), Freelance · Autónomo (nov 2022 — oct 2024, Desarrollador full stack, En remoto), Nibiru Design (mar 2020 — nov 2022, Analista de sistema, Montevideo, Uruguay · En remoto). Mock's invented roles/metric bullets are dropped; no fabricated achievement claims.

## Tasks

- T1 [S14,S16] Retheme `src/styles/global.css`: shadcn-convention tokens (@theme light/.dark), fonts, radii, motion; remap legacy vars; drop dead old-page classes. → C1 ac9cf3a
- T2 [S14] Add deps: @fontsource/dm-sans, @fontsource/geist, @fontsource/geist-mono, @fontsource/dm-mono, @iconify-json/material-symbols. → C1 ac9cf3a
- T3 [S1,S2] UI primitives `src/components/ui/{button,badge,card,separator}.astro` with variant maps. → C1 ac9cf3a
- T4 [S5] `src/lib/i18n.ts` ES/EN dictionaries + vitest completeness test (en keys == es keys). → C2 91e89cf (Dictionary widened from `as const` in bba2cf8 — literals made EN unsatisfiable)
- T5 [S5,S11,S12,S15] `SiteHeader.astro` (radio slot, nav, ES/EN links, theme toggle) + `SiteFooter.astro`. → C3 bba2cf8
- T6 [S7,S8,S9,S10,S15] Page sections: Hero, CaseStudies, Experience, Services, Stack, Contact. → C3 bba2cf8
- T7 [S3,S5] Rebuild `src/pages/index.astro` (ES) + `src/pages/en.astro` (/en); slim `Layout.astro` (drop Alpine, keep ClientRouter, FOUC `.dark` script, title/desc props). → C3 bba2cf8
- T8 [S4,S11,S13] Radio↔player integration (player emits `lofi:state`, `lofi:toggle` opens prompt or toggles playback, hidden-by-default panel under header) + copy-email script. → C4/C5 471df21
- T9 [S17] Verify: pnpm test, astro check, build, lofi e2e; gentle-ai-verify subagent on the diff. → in progress

## Log

- L1: "implement this designs with tailwdin and shadcn, the designs are in /home/chelo/Dev/xhelo-dev-astro/design"
- L2: User decisions (ask_user_question): Astro-native (no React); Replace index now; Wire full player; Wire EN lightweight.
- L3: Technical resolutions: drop Alpine.js CDN (was only used for theme/lang); `.dark` class replaces `html.dark-mode` for the new token system while legacy vars stay defined for LofiPlayer; `/en` served by `src/pages/en.astro`; social icons keep real brand SVGs, UI glyphs via astro-icon material-symbols set.
- L4: C1 (tokens+fonts+ui primitives) committed as one 691-line slice; accepted as the foundation boundary — subsequent slices stay under ~400 lines. C3 (full page) is 1983 lines total across the branch, one behavior unit (the redesign itself); flagged for review size.
- L5: Radio↔player contract: header dispatches `lofi:toggle`; player answers `lofi:state {playing}`. With no track loaded, toggle opens the style prompt inside the same user gesture (autoplay policy) instead of failing silently. Player init now boots via `astro:page-load` with before-swap cleanup — required because executed scripts do not re-run on ClientRouter swaps (old single-page site never exercised this path).
- L6: Socials ship 4 real links (GitHub, LinkedIn, X, Telegram) instead of the mock's 3 combined labels; real destinations preserved. CV buttons keep the mock's `#experiencia`/`#contacto` anchors — no CV PDF exists in `public/` yet (follow-up). `pnpm test:ai` needs the dev server + OPENROUTER_API_KEY (present).
- L7: User pasted real employment history (verbatim below) — replaces the mock's fictional roles and metric bullets in #experiencia. e2e note: `pnpm test:ai` failed 1/4 ("sunny beach morning": drums has no events) — nondeterministic LLM output; `git diff origin/master..HEAD -- src/lib/lofi src/pages/api scripts` is EMPTY, so unrelated to this branch.
- L7-data (verbatim): Banexcoin — Desarrollador full stack, Jornada completa, may. de 2025 - actualidad (1 año 7 meses), Lima, Perú. Maxillaris - Centro Odontológico Especializado — Back End Developer, Contrato temporal, nov. de 2024 - feb. de 2025 (4 meses), Lima, Perú · Presencial. Freelance · Autónomo — Desarrollador full stack, nov. de 2022 - ene. de 2025 (2 años 3 meses), En remoto. Nibiru Design — Analista de sistema, Autónomo, mar. de 2020 - nov. de 2022 (2 años 9 meses), Montevideo, Montevideo, Uruguay · En remoto. Skills: "PHP, Docker y 6 aptitudes más".
- L8: "quitemos Casos de estudio destacados" (user pasted the full section text) — the entire #proyectos section is dropped: CaseStudies component deleted, page usage removed, nav link removed, projects i18n keys removed (es+en).
- L9: "quita CV completo (ES / EN)" — the experience header link (t.experience.cvLink) is removed on both routes; hero CTA "Descargar CV (PDF)" untouched.
- L10: "ajusta freelance para terminar antes del siguiente" — Freelance period becomes "nov 2022 — oct 2024" / "Nov 2022 — Oct 2024" so it ends the month before Maxillaris starts (nov 2024); displayed timeline is non-overlapping.
- L11: "x y telegram son cosas diferentes" — the combined "X / Telegram" social link splits into separate X (https://x.com/xhelodev) and Telegram (https://t.me/xhelodev) links with brand icons; four socials total (GitHub, LinkedIn, X, Telegram).
- L12: "recupera el tech stack q tenia antes con el diseño nuevo pero como estaba antes" — stack matrix restores the OLD site's full 8-category content (AI & LLMs, Core, Backend, Frontend, Web3, Infra, Databases, Emerging with every item) rendered with the new design's badge/grid styling.
- L13: User provides real per-role skills: Banexcoin = GCP, Docker, NestJS, Next.js, Blockchain, PostgreSQL, Redis; Maxillaris = NestJS, PostgreSQL, Docker; Freelance = Node.js, PHP, Linux; Nibiru = PHP, MariaDB, Linux. (Supersedes the earlier PHP/Docker-only guess for Banexcoin.)
- L14: User pasted the desired stack list — categories trimmed to: AI & LLMs [MCP], Core [Node.js], Backend [NestJS, Laravel, GraphQL, WebSockets], Frontend [React, Next.js, Tailwind CSS], Web3 [Solidity, ethers.js, Smart Contracts], Infra [Docker, Linux, CI/CD, Server Management], Databases [PostgreSQL, MariaDB, SQLite, Redis], Emerging [AI Agents, Blockchain Bots, Trading Systems]. "Skills" in the paste treated as an artifact, not an item (surfaced to user). Labels render uppercase per design.
- L15: "cambia marcelo@xhelo.dev por hi@xhelo.dev y revisa en cloudflare que este hecha la redireccion" — contact email becomes hi@xhelo.dev (both routes); Cloudflare email-routing redirect to be verified.
- L16: "agregue algunos tambien en techstack, no los agregastes" — "Skills" WAS an intended item, not an artifact: AI & LLMs = [Skills, MCP].
- L17: "y quita core" — the Core category (Node.js) is removed from the stack matrix.
- L18: "comence en mayo en banexcoin" — Banexcoin period becomes "may 2025 — Presente" / "May 2025 — Present".
- L19: "quita Blockchain Bots, Trading Systems y AI Agents; muévelo a AI and LLMs" — Emerging category removed (all three items dropped), AI Agents moved into AI & LLMs → [Skills, MCP, AI Agents].
- L20: "16-BIT RADIO — se repite 2 veces" — the LofiPlayer brand span (duplicate of the header radio button) is removed along with its script hooks; the eq bars keep the visual identity and the track name still appears once a track exists. Header keeps the single "16-BIT RADIO — OFF/LIVE" control.
- L21: "dejalo como antes <span class='font-pixel-label text-xs...'>16-BIT RADIO</span>" — the player bar brand is RESTORED exactly as before (pixel font, accent color, tooltip, i18n title); the header radio keeps its pixel-font label too. User accepts the label showing in both places.
- L22: "con la fuente vieja" — header radio label goes back to its old DM Mono (font-mono text-mono-sm); the player bar keeps the Silkscreen brand. The two 16-BIT RADIO texts are visually distinct again.
- L23: "quita este <div class='flex items-center gap-2.5 min-w-0'>…</div>" — the player bar's left group is removed entirely (eq bars, 16-BIT RADIO brand, track share button, time display) with its script hooks; progress bar, transport, status, search and chips stay. Share/time features recoverable from git history.
- L24: "quita el boton de Descargar CV (PDF)" — hero keeps only "Agendar llamada".
- L25: "usa siempre la fuente del botón, ya no más esa media robótica" — all player text (status, BUSCAR, GEN, .MID, chips) uses DM Mono (font-mono text-mono-sm) like the header button; Silkscreen import, .font-pixel-label class and font dep usage removed; guard test forbids the pixel face in the player.
