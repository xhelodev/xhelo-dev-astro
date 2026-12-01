// i18n dictionaries for xhelo.dev — Spanish (default) and English.
// `en` is typed as Dictionary, so a missing key fails `astro check`.
// The vitest suite walks keys recursively as a runtime guarantee.

export const es = {
  meta: {
    title: "Marcelo Aguirre — Fullstack & AI Engineer | xhelo.dev",
    description:
      "Fullstack & AI Engineer · TypeScript Specialist · Sistemas LLM, agentes & Web3. Arquitecturas end-to-end, pipelines RAG y protocolos DeFi en producción.",
  },
  header: {
    nav: {
      proyectos: "Proyectos",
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
    status: "Disponible · Roles Senior & Proyectos Freelance",
    timezone: "UTC-3 · Remoto Global",
    name: "Marcelo Aguirre",
    tagline: "Fullstack & AI Engineer · TypeScript Specialist · Sistemas LLM & Web3",
    bio: "Diseño y llevo a producción arquitecturas de extremo a extremo en TypeScript, agentes autónomos con RAG/MCP e infraestructura Web3. Más de 6 años ayudando a equipos de ingeniería a escalar productos críticos y a founders a lanzar MVPs robustos.",
    cta: {
      schedule: "Agendar llamada",
      cv: "Descargar CV (PDF)",
    },
    socials: {
      github: "GitHub",
      linkedin: "LinkedIn",
      xTelegram: "X / Telegram",
    },
  },
  projects: {
    heading: "Casos de estudio destacados",
    subheading: "Sistemas en producción con métricas de arquitectura y retorno de negocio.",
    count: "3 proyectos seleccionados",
    cases: [
      {
        kicker: "AI SYSTEMS · CLIENTE FINTECH",
        title: "Orquestador Multi-Agente & Pipeline RAG en Producción",
        metric: "-62% latencia · 14.2k req/día",
        challenge:
          "Unificar 80k+ documentos regulatorios con respuestas auditables y cero alucinaciones críticas para equipos de soporte y compliance.",
        solution:
          "Grafo de agentes en LangGraph + MCP, búsqueda híbrida en Qdrant/pgvector y suite de evals continuos en CI/CD.",
        challengeLabel: "El reto:",
        solutionLabel: "La solución:",
        tags: ["TypeScript", "LangGraph", "Qdrant", "NestJS"],
        cta: "Solicitar arquitectura similar",
      },
      {
        kicker: "WEB3 & DEFI",
        title: "Motor de Ejecución On-Chain & Bot MEV-Aware",
        metric: "99.94% uptime",
        description:
          "Indexador de eventos EVM en tiempo real con viem, simulación de rutas de liquidez y ejecución automatizada por debajo de 180ms.",
        tags: ["Solidity", "viem", "Redis"],
      },
      {
        kicker: "FULLSTACK SAAS",
        title: "Plataforma Voice AI & Dashboard Operativo",
        metric: "3.4x throughput",
        description:
          "Streaming bidireccional por WebSockets para asistentes de voz con panel en Next.js, colas de eventos y observabilidad en Docker.",
        tags: ["Next.js", "FastAPI", "PostgreSQL"],
      },
    ],
  },
  experience: {
    heading: "Experiencia",
    subheading: "Trayectoria en equipos de producto y consultoría técnica de alto impacto.",
    cvLink: "CV completo (ES / EN)",
    roles: [
      {
        period: "2023 — Presente",
        title: "Senior Fullstack & AI Eng.",
        org: "Consultor Independiente & Tech Lead",
        bullets: [
          "Diseñé pipelines RAG y sistemas multi-agente en LangGraph/MCP reduciendo tiempos de respuesta operativa en un 62%.",
          "Lideré el desarrollo de APIs en NestJS y FastAPI con PostgreSQL/pgvector y despliegues automatizados en Docker y Linux.",
        ],
      },
      {
        period: "2021 — 2023",
        title: "TypeScript & Web3 Engineer",
        org: "Protocolos DeFi · Remoto",
        bullets: [
          "Construí dApps en React/Next.js integradas con ethers.js/viem y contratos inteligentes en Solidity auditados.",
          "Implementé microservicios de indexación on-chain con colas Redis y WebSockets soportando picos de alta concurrencia.",
        ],
      },
      {
        period: "2019 — 2021",
        title: "Backend & Fullstack Dev",
        org: "Plataformas B2B SaaS",
        bullets: [
          "Migré monolitos heredados en Laravel/Node.js hacia APIs tipadas en TypeScript con cobertura de tests automatizados.",
          "Administré servidores Linux, pipelines CI/CD y bases de datos relacionales (PostgreSQL y MariaDB) con alta disponibilidad.",
        ],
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
        sub: "Alcance cerrado por hitos · 2 a 6 semanas",
        bullets: [
          "Agentes autónomos, pipelines RAG y herramientas internas con LLMs listos para uso real.",
          "Bots de trading, integraciones DeFi/wallets y smart contracts en ecosistemas EVM.",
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
        label: "AI & LLMS",
        items: ["LangGraph", "RAG", "MCP", "AI Agents", "Evals", "Voice AI"],
      },
      {
        label: "CORE & BACKEND",
        items: ["TypeScript", "Node.js", "NestJS", "FastAPI", "GraphQL", "WebSockets"],
      },
      {
        label: "FRONTEND & WEB3",
        items: ["React", "Next.js", "Tailwind CSS", "Solidity", "viem", "DeFi Protocols"],
      },
      {
        label: "INFRA & DATA",
        items: ["Docker", "Linux", "CI/CD", "PostgreSQL", "Redis", "pgvector", "Qdrant"],
      },
    ],
  },
  contact: {
    heading: "¿Conversamos sobre un rol o proyecto?",
    subheading: "Respondo en menos de 24 h por correo o agendando una llamada de 15 min.",
    email: "marcelo@xhelo.dev",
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
      "Fullstack & AI Engineer · TypeScript Specialist · LLM systems, agents & Web3. End-to-end architectures, RAG pipelines and DeFi protocols in production.",
  },
  header: {
    nav: {
      proyectos: "Projects",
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
    status: "Available · Senior Roles & Freelance Projects",
    timezone: "UTC-3 · Remote Global",
    name: "Marcelo Aguirre",
    tagline: "Fullstack & AI Engineer · TypeScript Specialist · LLM & Web3 Systems",
    bio: "I design and take end-to-end architectures to production in TypeScript: autonomous agents with RAG/MCP and Web3 infrastructure. 6+ years helping engineering teams scale critical products and founders launch robust MVPs.",
    cta: {
      schedule: "Book a call",
      cv: "Download CV (PDF)",
    },
    socials: {
      github: "GitHub",
      linkedin: "LinkedIn",
      xTelegram: "X / Telegram",
    },
  },
  projects: {
    heading: "Featured case studies",
    subheading: "Production systems with architecture metrics and business impact.",
    count: "3 selected projects",
    cases: [
      {
        kicker: "AI SYSTEMS · FINTECH CLIENT",
        title: "Multi-Agent Orchestrator & RAG Pipeline in Production",
        metric: "-62% latency · 14.2k req/day",
        challenge:
          "Unify 80k+ regulatory documents with auditable answers and zero critical hallucinations for support and compliance teams.",
        solution:
          "Agent graph on LangGraph + MCP, hybrid search on Qdrant/pgvector and a continuous evals suite in CI/CD.",
        challengeLabel: "The challenge:",
        solutionLabel: "The solution:",
        tags: ["TypeScript", "LangGraph", "Qdrant", "NestJS"],
        cta: "Request a similar architecture",
      },
      {
        kicker: "WEB3 & DEFI",
        title: "On-Chain Execution Engine & MEV-Aware Bot",
        metric: "99.94% uptime",
        description:
          "Real-time EVM event indexer built with viem, liquidity route simulation and automated execution under 180ms.",
        tags: ["Solidity", "viem", "Redis"],
      },
      {
        kicker: "FULLSTACK SAAS",
        title: "Voice AI Platform & Operations Dashboard",
        metric: "3.4x throughput",
        description:
          "Bidirectional WebSocket streaming for voice assistants with a Next.js panel, event queues and Docker observability.",
        tags: ["Next.js", "FastAPI", "PostgreSQL"],
      },
    ],
  },
  experience: {
    heading: "Experience",
    subheading: "Track record across product teams and high-impact technical consulting.",
    cvLink: "Full CV (ES / EN)",
    roles: [
      {
        period: "2023 — Present",
        title: "Senior Fullstack & AI Eng.",
        org: "Independent Consultant & Tech Lead",
        bullets: [
          "Designed RAG pipelines and multi-agent systems on LangGraph/MCP, cutting operational response times by 62%.",
          "Led API development on NestJS and FastAPI with PostgreSQL/pgvector and automated deployments on Docker and Linux.",
        ],
      },
      {
        period: "2021 — 2023",
        title: "TypeScript & Web3 Engineer",
        org: "DeFi Protocols · Remote",
        bullets: [
          "Built React/Next.js dApps integrated with ethers.js/viem and audited Solidity smart contracts.",
          "Implemented on-chain indexing microservices with Redis queues and WebSockets sustaining high-concurrency peaks.",
        ],
      },
      {
        period: "2019 — 2021",
        title: "Backend & Fullstack Dev",
        org: "B2B SaaS Platforms",
        bullets: [
          "Migrated legacy Laravel/Node.js monoliths to typed TypeScript APIs with automated test coverage.",
          "Administered Linux servers, CI/CD pipelines and relational databases (PostgreSQL and MariaDB) with high availability.",
        ],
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
        sub: "Fixed scope by milestone · 2 to 6 weeks",
        bullets: [
          "Autonomous agents, RAG pipelines and LLM-powered internal tools ready for real use.",
          "Trading bots, DeFi/wallet integrations and smart contracts on EVM ecosystems.",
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
        label: "AI & LLMS",
        items: ["LangGraph", "RAG", "MCP", "AI Agents", "Evals", "Voice AI"],
      },
      {
        label: "CORE & BACKEND",
        items: ["TypeScript", "Node.js", "NestJS", "FastAPI", "GraphQL", "WebSockets"],
      },
      {
        label: "FRONTEND & WEB3",
        items: ["React", "Next.js", "Tailwind CSS", "Solidity", "viem", "DeFi Protocols"],
      },
      {
        label: "INFRA & DATA",
        items: ["Docker", "Linux", "CI/CD", "PostgreSQL", "Redis", "pgvector", "Qdrant"],
      },
    ],
  },
  contact: {
    heading: "Shall we talk about a role or project?",
    subheading: "I reply within 24 h by email or a scheduled 15-min call.",
    email: "marcelo@xhelo.dev",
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
