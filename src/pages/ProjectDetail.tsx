import { Link, useParams } from "react-router-dom";
import { content } from "../data/content";
import { findProject } from "../data/projects";
import Button from "../components/ui/Button";
import TechIcon from "../components/ui/TechIcon";

const ProjectDetail = () => {
  const { slug = "" } = useParams();
  const project = findProject(slug);
  const study = project?.caseStudy;

  if (!project || !study) {
    return (
      <main
        data-tone="dark"
        className="flex min-h-screen flex-col items-center justify-center gap-6 bg-ink text-fg"
      >
        <h1 className="font-serif text-3xl">{content.detail.notFoundTitle}</h1>
        <Link to="/" className="text-accent underline">
          {content.detail.back}
        </Link>
      </main>
    );
  }

  return (
    <main data-tone="dark" className="min-h-screen bg-ink px-6 py-20 text-fg md:px-10">
      <div className="mx-auto max-w-4xl">
        <Link to="/" className="text-xs tracking-[0.15em] text-accent uppercase hover:underline">
          ← {content.detail.back}
        </Link>

        <h1 className="mt-8 font-serif text-4xl md:text-6xl">{project.title}</h1>
        <ul className="mt-5 flex gap-4 text-2xl text-muted" aria-label="Tecnologías">
          {project.tech.map((t) => (
            <li key={t}>
              <TechIcon tech={t} />
            </li>
          ))}
        </ul>

        <div className="mt-8 space-y-4 text-lg leading-relaxed text-muted">
          {study.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        {study.videoEmbedUrl && (
          <div className="mt-10 aspect-video overflow-hidden rounded-2xl border border-line">
            <iframe
              src={study.videoEmbedUrl}
              title={`${content.detail.videoTitle} ${project.title}`}
              className="h-full w-full"
              allowFullScreen
            />
          </div>
        )}

        <ul className="mt-8 flex flex-wrap gap-3">
          {study.highlights.map((h) => (
            <li key={h} className="rounded-full border border-line px-4 py-2 text-sm text-fg">
              {h}
            </li>
          ))}
        </ul>

        {study.videoUrl && (
          <div className="mt-10">
            <Button href={study.videoUrl} target="_blank" rel="noopener noreferrer">
              {content.detail.demo}
            </Button>
          </div>
        )}
      </div>
    </main>
  );
};

export default ProjectDetail;
