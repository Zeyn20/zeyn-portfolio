/**
 * Configuración central del sitio.
 *
 * Este archivo es la única fuente de verdad para datos personales
 * del portafolio. Cambiar aquí actualiza todo el sitio.
 */

export const SITE_CONFIG = {
  // Identidad
  name: "Zeyn",
  fullName: "Eyner Vergara",
  alias: "Zeyn",
  title: "Desarrollador Fullstack",
  tagline:
    "Construyo software para infraestructura crítica en la Autoridad del Canal de Panamá.",

  // Bio corta para hero
  shortBio:
    "Desarrollador fullstack. Actualmente construyo sistemas para la Autoridad del Canal de Panamá.",

  // Contacto
  email: "hola@zeyn.dev", // TODO: reemplazar con email real antes del deploy
  location: "Arraiján, Panamá",
  locale: "es-PA",

  // URLs
  url: "https://zeyn.vercel.app", // TODO: actualizar cuando tengas dominio
  ogImage: "/images/og/og-default.png", // TODO: crear en Fase 5

  // Estado profesional
  status: {
    available: true,
    label: "Disponible para nuevas oportunidades",
  },

  // SEO
  description:
    "Desarrollador fullstack basado en Panamá. Construyo software con React, Next.js y TypeScript. Actualmente trabajando en sistemas para la Autoridad del Canal de Panamá.",
  keywords: [
    "desarrollador fullstack",
    "Next.js",
    "React",
    "TypeScript",
    "Panamá",
    "Eyner Vergara",
    "Zeyn",
  ],
} as const;

export const SOCIAL_LINKS = {
  github: "https://github.com/PLACEHOLDER", // TODO: reemplazar con tu username
  linkedin: "https://www.linkedin.com/in/PLACEHOLDER", // TODO: reemplazar
  email: `mailto:${SITE_CONFIG.email}`,
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/sobre-mi", label: "Sobre mí" },
  { href: "/proyectos", label: "Proyectos" },
  { href: "/contacto", label: "Contacto" },
] as const;

/**
 * Stack tecnológico organizado por categoría.
 * Esta data alimenta la sección de Skills.
 */
export const TECH_STACK = {
  frontend: [
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "MDX",
    "Framer Motion",
  ],
  backend: [
    "Node.js",
    "APIs REST",
    "Power Automate",
    "Azure SQL Database",
    "T-SQL",
  ],
  cloud: ["AWS Cloud Foundations", "Azure", "Vercel"],
  tools: ["Git", "GitHub", "VS Code", "pnpm", "PowerApps Canvas"],
  learning: ["Gemini API", "Prompt Engineering", "Diseño de Sistemas"],
} as const;

/**
 * Proyectos destacados del portafolio.
 * Para más detalles, los case studies completos viven en content/projects/.
 */
export const FEATURED_PROJECTS = [
  {
    slug: "fibracanal",
    title: "FibraCanal",
    subtitle: "Sistema de gestión de red de fibra óptica",
    description:
      "Sistema enterprise para la Autoridad del Canal de Panamá que digitaliza la gestión de su red de fibra óptica, reemplazando procesos basados en Excel. 30 tablas normalizadas, frontend en PowerApps Canvas, backend en Azure SQL.",
    tags: ["Azure SQL", "PowerApps", "Power Automate", "T-SQL"],
    status: "En desarrollo",
    featured: true,
    href: "/proyectos/fibracanal",
    repoUrl: null, // proyecto privado bajo NDA
    liveUrl: null,
  },
  {
    slug: "quiet",
    title: "Quiet",
    subtitle: "Todo app for developers who hate todo apps",
    description:
      "Gestor de tareas minimalista con una sola feature de IA: división inteligente de tareas grandes en subtareas accionables. Sin login, sin sincronización en la nube. Privacy-first.",
    tags: ["Next.js", "TypeScript", "Gemini API", "localStorage"],
    status: "En construcción",
    featured: true,
    href: "/proyectos/quiet",
    repoUrl: null, // se llenará cuando el repo exista
    liveUrl: null,
  },
] as const;