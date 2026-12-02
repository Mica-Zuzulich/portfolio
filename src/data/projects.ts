import type { Project } from "../types/content";

import clpImg from "../assets/clp-preview.jpg";
import rizziImg from "../assets/rizzi-preview.png";
import rizziSubirImg from "../assets/rizzi-pag.png";
import gasgoImg from "../assets/gasgo-preview.png";

/**
 * Para agregar un proyecto: sumá un objeto a este array. Nada más.
 * (Guardá la imagen en src/assets e importala arriba.)
 */
export const projects: Project[] = [
  {
    slug: "rizzi-inversiones",
    title: "Rizzi Inversiones",
    description:
      "Sitio web institucional responsive enfocado en la presentación de servicios y la optimización del UX/UI. Desarrollado con React y Vite.",
    tech: ["react", "tailwind", "php"],
    image: rizziImg,
    imageAlt: "Captura del sitio de Rizzi Inversiones",
    links: {
      live: "https://fusion-rizzi.vercel.app/",
      code: "https://github.com/mica-zuzulich/fusion-rizzi",
    },
  },
  {
    slug: "construcciones-la-plata",
    title: "Construcciones La Plata S.A.",
    description:
      "Sitio institucional bilingüe (ES/EN) para una empresa constructora con más de 45 años de trayectoria. Prerenderizado estático con React Router, Tailwind 4 e i18n con Paraglide.",
    tech: ["react", "typescript", "tailwind"],
    image: clpImg,
    imageAlt: "Captura del sitio de Construcciones La Plata S.A.",
    links: {
      live: "https://clp.com.ar/es/",
      code: "https://github.com/Mica-Zuzulich/clpsa-web",
    },
  },
  {
    slug: "rizzi-segunda-pagina",
    title: "Rizzi - Segunda Página",
    description:
      "Segunda página para la misma empresa, con información complementaria y estilo coherente.",
    tech: ["html", "css", "php"],
    image: rizziSubirImg,
    imageAlt: "Captura de la segunda página de Rizzi",
    links: {
      live: "https://rizzi-subir.vercel.app/",
      code: "https://github.com/Mica-Zuzulich/rizzi-subir",
    },
  },
  {
    slug: "gasgo",
    title: "GasGo",
    description:
      "Aplicación móvil para la gestión e intermediación de pedidos de garrafas. Frontend con React Native, backend con Node.js/Express y base de datos PostgreSQL.",
    tech: ["reactNative", "node", "postgres"],
    image: gasgoImg,
    imageAlt: "Captura de la app móvil GasGo",
    links: {},
    caseStudy: {
      paragraphs: [
        "¡Mi primera app en marcha! Hace meses que vengo trabajando en este proyecto, entre estudio y trabajo, y no siempre tuve tiempo de mostrar todo lo que fui creando.",
        "GasGo es una aplicación móvil desarrollada con React Native, Node.js y PostgreSQL. Permite gestionar pedidos, asignar repartos y hacer seguimiento de entregas en tiempo real. Ya está desplegada en Railway.",
      ],
      videoEmbedUrl: "https://www.youtube.com/embed/W056Z-2rSp4",
      videoUrl: "https://www.youtube.com/shorts/W056Z-2rSp4",
      highlights: ["React Native", "PostgreSQL", "REST API / Express", "Deploy en Railway"],
    },
  },
];

export const findProject = (slug: string) => projects.find((p) => p.slug === slug);
