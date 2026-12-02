// i18n dictionaries for xhelo.dev — Spanish (default) and English.
// `en` is typed as Dictionary, so a missing key fails `astro check`.
// The vitest suite walks keys recursively as a runtime guarantee.

export const es = {
  meta: {
    title: "Marcelo Aguirre — Fullstack & AI Engineer | xhelo.dev",
    description:
      "Fullstack & AI Engineer · TypeScript Specialist · Sistemas LLM & Web3. Arquitecturas end-to-end y soluciones a medida en producción.",
  },
  header: {
    nav: {
      experiencia: "Experiencia",
      servicios: "Servicios",
      stack: "Stack",
    },
    radio: {
      label: "16-BIT RADIO",
      off: "— OFF",
      live: "— LIVE",
      aria: "Alternar 16-Bit Radio",
    },
    themeToggle: { aria: "Cambiar tema claro u oscuro" },
  },
  hero: {
    timezone: "UTC-3 · Remoto Global",
    name: "Marcelo Aguirre",
    tagline: "Fullstack & AI Engineer · TypeScript Specialist · Sistemas LLM & Web3",
    bio: "Llevo a producción arquitecturas de extremo a extremo en TypeScript e infraestructura Web3. Más de 6 años ayudando a equipos de ingeniería a escalar productos críticos y a founders a lanzar MVPs robustos.",
    cta: {
      schedule: "Agendar llamada",
    },
    socials: {
      github: "GitHub",
      linkedin: "LinkedIn",
      x: "X",
      telegram: "Telegram",
    },
  },
  experience: {
    heading: "Experiencia",
    subheading: "Trayectoria en equipos de producto y consultoría técnica de alto impacto.",
    roles: [
      {
        period: "may 2025 — Presente",
        title: "Desarrollador Full Stack",
        meta: "Banexcoin · Jornada completa · Lima, Perú",
        tags: ["GCP", "Docker", "NestJS", "Next.js", "Blockchain", "PostgreSQL", "Redis"],
      },
      {
        period: "nov 2024 — feb 2025",
        title: "Back End Developer",
        meta: "Maxillaris - Centro Odontológico Especializado · Contrato temporal · Lima, Perú · Presencial",
        tags: ["NestJS", "PostgreSQL", "Docker"],
      },
      {
        period: "nov 2022 — oct 2024",
        title: "Desarrollador Full Stack",
        meta: "Freelance · Autónomo · En remoto",
        tags: ["Node.js", "PHP", "Linux"],
      },
      {
        period: "mar 2020 — nov 2022",
        title: "Analista de Sistema",
        meta: "Nibiru Design · Autónomo · Montevideo, Uruguay · En remoto",
        tags: ["PHP", "MariaDB", "Linux"],
      },
    ],
  },
  services: {
    heading: "Cómo podemos trabajar juntos",
    subheading: "Dos modalidades claras según lo que necesite tu equipo o proyecto.",
    tracks: [
      {
        kicker: "PARA RECLUTADORES & TEAMS",
        title: "Roles Full-time / Contract",
        sub: "Senior Fullstack · AI Systems Engineer · Remoto",
        bullets: [
          "Integración rápida en equipos de producto con cultura async y code reviews exigentes.",
          "Ownership completo desde el diseño de esquema hasta observabilidad en producción.",
          "Inglés técnico fluido y disponibilidad horaria compatible con US/EU/LATAM.",
        ],
        cta: "Coordinar entrevista técnica",
      },
      {
        kicker: "PARA FOUNDERS & CLIENTES",
        title: "Proyectos Freelance & MVPs",
        sub: "Alcance cerrado por hitos",
        bullets: [
          "Soluciones y automatizaciones a medida, listas para uso real.",
          "Integraciones con las plataformas y herramientas que tu negocio ya usa.",
          "Entregables semanales desplegados, código limpio documentado y traspaso sin lock-in.",
        ],
        cta: "Cotizar proyecto o consultoría",
      },
    ],
  },
  stack: {
    heading: "Tech Stack",
    subheading: "Herramientas principales en producción.",
    categories: [
      {
        label: "AI & LLMs",
        items: ["Skills", "MCP", "AI Agents"],
      },
      {
        label: "Backend",
        items: ["NestJS", "Laravel", "GraphQL", "WebSockets"],
      },
      {
        label: "Frontend",
        items: ["React", "Next.js", "Tailwind CSS"],
      },
      {
        label: "Web3",
        items: ["Solidity", "ethers.js", "Smart Contracts"],
      },
      {
        label: "Infra",
        items: ["Docker", "Linux", "CI/CD", "Server Management"],
      },
      {
        label: "Databases",
        items: ["PostgreSQL", "MariaDB", "SQLite", "Redis"],
      },
    ],
  },
  contact: {
    heading: "¿Conversamos sobre un rol o proyecto?",
    subheading: "Respondo en menos de 24 h por correo o agendando una llamada de 15 min.",
    email: "hi@xhelo.dev",
    copied: "Copiado ✓",
    send: "Enviar mensaje",
    copyAria: "Copiar correo electrónico",
  },
  footer: {
    tagline: "Built with passion for code, cryptography, and decentralized systems.",
    brand: "xhelo.dev · 2026",
  },
};

// NOTE: intentionally NOT `as const` — Dictionary must widen strings so the
// English dictionary can differ from the Spanish literals.

export type Dictionary = typeof es;

export const en: Dictionary = {
  meta: {
    title: "Marcelo Aguirre — Fullstack & AI Engineer | xhelo.dev",
    description:
      "Fullstack & AI Engineer · TypeScript Specialist · LLM systems & Web3. End-to-end architectures and custom solutions in production.",
  },
  header: {
    nav: {
      experiencia: "Experience",
      servicios: "Services",
      stack: "Stack",
    },
    radio: {
      label: "16-BIT RADIO",
      off: "— OFF",
      live: "— LIVE",
      aria: "Toggle 16-Bit Radio",
    },
    themeToggle: { aria: "Toggle light and dark theme" },
  },
  hero: {
    timezone: "UTC-3 · Remote Global",
    name: "Marcelo Aguirre",
    tagline: "Fullstack & AI Engineer · TypeScript Specialist · LLM & Web3 Systems",
    bio: "I take end-to-end TypeScript architectures and Web3 infrastructure to production. 6+ years helping engineering teams scale critical products and founders launch robust MVPs.",
    cta: {
      schedule: "Book a call",
    },
    socials: {
      github: "GitHub",
      linkedin: "LinkedIn",
      x: "X",
      telegram: "Telegram",
    },
  },
  experience: {
    heading: "Experience",
    subheading: "Track record across product teams and high-impact technical consulting.",
    roles: [
      {
        period: "May 2025 — Present",
        title: "Full Stack Developer",
        meta: "Banexcoin · Full-time · Lima, Peru",
        tags: ["GCP", "Docker", "NestJS", "Next.js", "Blockchain", "PostgreSQL", "Redis"],
      },
      {
        period: "Nov 2024 — Feb 2025",
        title: "Back End Developer",
        meta: "Maxillaris - Centro Odontológico Especializado · Temporary contract · Lima, Peru · On-site",
        tags: ["NestJS", "PostgreSQL", "Docker"],
      },
      {
        period: "Nov 2022 — Oct 2024",
        title: "Full Stack Developer",
        meta: "Freelance · Self-employed · Remote",
        tags: ["Node.js", "PHP", "Linux"],
      },
      {
        period: "Mar 2020 — Nov 2022",
        title: "Systems Analyst",
        meta: "Nibiru Design · Self-employed · Montevideo, Uruguay · Remote",
        tags: ["PHP", "MariaDB", "Linux"],
      },
    ],
  },
  services: {
    heading: "How we can work together",
    subheading: "Two clear engagement models, depending on what your team or project needs.",
    tracks: [
      {
        kicker: "FOR RECRUITERS & TEAMS",
        title: "Full-time / Contract Roles",
        sub: "Senior Fullstack · AI Systems Engineer · Remote",
        bullets: [
          "Fast integration into product teams with async culture and demanding code reviews.",
          "Full ownership from schema design to production observability.",
          "Fluent technical English and availability aligned with US/EU/LATAM time zones.",
        ],
        cta: "Schedule a technical interview",
      },
      {
        kicker: "FOR FOUNDERS & CLIENTS",
        title: "Freelance Projects & MVPs",
        sub: "Fixed scope by milestone",
        bullets: [
          "Custom solutions and automations ready for real use.",
          "Integrations with the platforms and tools your business already uses.",
          "Weekly deployed deliverables, clean documented code and lock-in-free handover.",
        ],
        cta: "Quote a project or consulting",
      },
    ],
  },
  stack: {
    heading: "Tech Stack",
    subheading: "Core tools in production.",
    categories: [
      {
        label: "AI & LLMs",
        items: ["Skills", "MCP", "AI Agents"],
      },
      {
        label: "Backend",
        items: ["NestJS", "Laravel", "GraphQL", "WebSockets"],
      },
      {
        label: "Frontend",
        items: ["React", "Next.js", "Tailwind CSS"],
      },
      {
        label: "Web3",
        items: ["Solidity", "ethers.js", "Smart Contracts"],
      },
      {
        label: "Infra",
        items: ["Docker", "Linux", "CI/CD", "Server Management"],
      },
      {
        label: "Databases",
        items: ["PostgreSQL", "MariaDB", "SQLite", "Redis"],
      },
    ],
  },
  contact: {
    heading: "Shall we talk about a role or project?",
    subheading: "I reply within 24 h by email or a scheduled 15-min call.",
    email: "hi@xhelo.dev",
    copied: "Copied ✓",
    send: "Send message",
    copyAria: "Copy email address",
  },
  footer: {
    tagline: "Built with passion for code, cryptography, and decentralized systems.",
    brand: "xhelo.dev · 2026",
  },
};

export type Lang = "es" | "en";

export function getDict(lang: Lang): Dictionary {
  return lang === "en" ? en : es;
}

/** Route path for a language ("es" lives at "/", "en" at "/en"). */
export function langPath(lang: Lang, anchor = ""): string {
  const base = lang === "en" ? "/en" : "/";
  return anchor ? `${base}#${anchor}` : base;
}
