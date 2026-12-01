import { content } from "../data/content";
import { experience } from "../data/experience";
import { projects } from "../data/projects";
import { skills } from "../data/skills";

/** Métricas derivadas de los datos: no hay números escritos a mano. */
export const getStats = () => [
  { value: String(projects.length), label: content.stats.projects },
  { value: String(skills.length), label: content.stats.technologies },
  { value: String(experience.length), label: content.stats.milestones },
];
