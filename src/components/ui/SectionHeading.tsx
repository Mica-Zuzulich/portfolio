import type { HighlightedText } from "../../types/content";
import Highlighted from "./Highlighted";

interface SectionHeadingProps {
  id: string;
  eyebrow: string;
  title: HighlightedText;
  description?: string;
  className?: string;
}

const SectionHeading = ({
  id,
  eyebrow,
  title,
  description,
  className = "",
}: SectionHeadingProps) => (
  <header className={`max-w-xl ${className}`}>
    <p className="mb-3 flex items-center gap-3 text-xs font-semibold tracking-[0.25em] text-accent uppercase">
      <span aria-hidden="true" className="h-px w-10 bg-accent" />
      {eyebrow}
    </p>
    <h2 id={id} className="font-serif text-3xl leading-tight md:text-5xl">
      <Highlighted {...title} />
    </h2>
    {description && <p className="mt-4 text-muted">{description}</p>}
  </header>
);

export default SectionHeading;
