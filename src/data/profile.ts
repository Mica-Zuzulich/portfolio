import type { Profile } from "../types/content";

export const profile: Profile = {
  name: "Micaela Zuzulich",
  brand: { monogram: "MZ", name: "Micaela Zuzulich" },
  greeting: "Hola, soy",
  role: "Desarrollo de Software • Java • React • Backend",
  tagline:
    "Estudiante de la Tecnicatura en Desarrollo de Aplicaciones Informáticas (UNICEN). Me apasiona el código limpio, la resolución de problemas y el trabajo en equipo.",
  bio: [
    "Estudio la Tecnicatura Universitaria en Desarrollo de Aplicaciones Informáticas en la UNICEN, con sólida formación en Programación Orientada a Objetos y Java.",
    "Tengo experiencia en desarrollo web y mobile con stacks modernos como React, React Native, Node.js y PostgreSQL, y participé de un proyecto de software colaborativo trabajando con Git, revisión de código y comunicación activa en equipo.",
    "Me interesa el diseño de código limpio, la ciberseguridad y la nube, y sigo formándome en esas áreas.",
  ],
  email: "micaazuzulich@gmail.com",
  location: "Tandil, Buenos Aires, Argentina",
  cvUrl: "/CV-Micaela-Zuzulich.pdf",
  availability: "Disponible para nuevos proyectos",
  avatar: {
    src: "https://avatars.githubusercontent.com/u/9919?v=4",
    alt: "Retrato de Micaela Zuzulich",
  },
  socials: [
    {
      key: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/micaela-zuzulich-88851b275/",
    },
    { key: "github", label: "GitHub", href: "https://github.com/Mica-Zuzulich" },
  ],
};
