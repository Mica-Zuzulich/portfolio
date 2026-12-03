import { content } from "../data/content";
import { projects } from "../data/projects";
import ProjectCard from "../components/ProjectCard";
import Reveal from "../components/ui/Reveal";
import Section from "../components/ui/Section";
import SectionHeading from "../components/ui/SectionHeading";

const Projects = () => (
  <Section id="projects" tone="dark" labelledBy="projects-title">
    <SectionHeading
      id="projects-title"
      eyebrow={content.projects.eyebrow}
      title={content.projects.title}
    />
    <ul className="mt-12 grid gap-6 sm:gap-8 md:grid-cols-2">
      {projects.map((project, i) => (
        <li key={project.slug}>
          <Reveal delay={(i % 2) * 0.1} className="h-full">
            <ProjectCard project={project} index={i} />
          </Reveal>
        </li>
      ))}
    </ul>
  </Section>
);

export default Projects;
