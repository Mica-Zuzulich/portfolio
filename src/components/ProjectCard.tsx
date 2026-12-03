import { FaGithub } from "react-icons/fa";
import { Link } from "react-router-dom";
import { content } from "../data/content";
import type { Project } from "../types/content";
import TechIcon from "./ui/TechIcon";

const linkClass =
  "text-xs font-semibold uppercase tracking-[0.15em] text-accent underline-offset-4 hover:underline";

const ProjectCard = ({ project, index }: { project: Project; index: number }) => (
  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card transition duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-2xl hover:shadow-gold/10 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
    <div className="relative overflow-hidden">
      <span
        aria-hidden="true"
        className="absolute top-4 left-4 z-10 rounded-full border border-gold/50 bg-ink/70 px-3 py-1 font-serif text-sm text-gold backdrop-blur"
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-gradient-to-t from-ink-soft via-transparent to-transparent"
      />
      <img
        src={project.image}
        alt={project.imageAlt}
        loading="lazy"
        className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
    </div>

    <div className="flex flex-1 flex-col p-5 sm:p-6">
      <h3 className="font-serif text-xl">{project.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>

      <ul className="mt-4 flex gap-3 text-xl text-muted" aria-label="Tecnologías">
        {project.tech.map((t) => (
          <li key={t}>
            <TechIcon tech={t} />
          </li>
        ))}
      </ul>

      <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
        {project.caseStudy ? (
          <Link to={`/projects/${project.slug}`} className={linkClass}>
            {content.projects.viewDetail} →
          </Link>
        ) : (
          project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${content.projects.viewLive}: ${project.title}`}
              className={linkClass}
            >
              {content.projects.viewLive} →
            </a>
          )
        )}
        {project.links.code && (
          <a
            href={project.links.code}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${content.projects.viewCode}: ${project.title}`}
            className="ml-auto text-xl text-muted transition-colors hover:text-accent"
          >
            <FaGithub aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  </article>
);

export default ProjectCard;
