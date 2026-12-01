import type { HighlightedText } from "../types/content";

/** Textos de interfaz (títulos de sección, etiquetas, mensajes). */
export const content = {
  meta: { title: "Micaela Zuzulich · Frontend Developer" },
  hero: {
    eyebrow: "Portfolio",
    ctaProjects: "Ver mis proyectos",
    ctaCv: "Descargar CV",
    stackLabel: "Stack principal",
  },
  marquee: { ariaLabel: "Tecnologías con las que trabajo" },
  stats: {
    ariaLabel: "Resumen en números",
    projects: "Proyectos publicados",
    technologies: "Tecnologías",
    milestones: "Formación y experiencia",
  },
  about: {
    eyebrow: "Sobre mí",
    title: { before: "Código sólido,", highlight: "diseño cuidado" } satisfies HighlightedText,
    skillsTitle: "Tecnologías que uso",
  },
  projects: {
    eyebrow: "Proyectos destacados",
    title: { before: "Trabajos que", highlight: "hablan solos" } satisfies HighlightedText,
    viewLive: "Ver proyecto",
    viewDetail: "Ver caso de estudio",
    viewCode: "Código en GitHub",
  },
  experience: {
    eyebrow: "Trayectoria",
    title: { before: "Un camino de", highlight: "aprendizaje constante" } satisfies HighlightedText,
  },
  contact: {
    eyebrow: "Contacto",
    title: { before: "Hablemos de tu", highlight: "próximo proyecto" } satisfies HighlightedText,
    description:
      "¿Tenés un proyecto, una idea o querés colaborar? Escribime y lo charlamos.",
    copyEmail: "Copiar email",
    copied: "Copiado",
    form: {
      name: "Nombre",
      namePlaceholder: "Tu nombre",
      email: "Correo",
      emailPlaceholder: "tu@correo.com",
      message: "Mensaje",
      messagePlaceholder: "Contame sobre tu proyecto…",
      submit: "Enviar mensaje",
    },
  },
  footer: { rights: "Todos los derechos reservados." },
  detail: {
    back: "Volver al portfolio",
    demo: "Ver demo",
    notFoundTitle: "Proyecto no encontrado",
    videoTitle: "Demo de",
  },
  nav: { ariaLabel: "Principal", openMenu: "Abrir menú", closeMenu: "Cerrar menú" },
} as const;
