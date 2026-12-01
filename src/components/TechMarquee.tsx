import { content } from "../data/content";
import { skills } from "../data/skills";
import { techIcons } from "../lib/icons";

/** Cinta infinita de tecnologías. La copia duplicada está oculta a lectores de pantalla. */
const TechMarquee = () => {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-12 pr-12">
      {skills.map((tech) => {
        const { Icon, label } = techIcons[tech];
        return (
          <li
            key={tech}
            className="flex items-center gap-3 text-sm tracking-[0.2em] text-muted uppercase"
          >
            <Icon aria-hidden="true" className="text-2xl text-accent" />
            {label}
          </li>
        );
      })}
    </ul>
  );

  return (
    <div
      data-tone="dark"
      role="region"
      aria-label={content.marquee.ariaLabel}
      className="overflow-hidden border-y border-line bg-ink-soft [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] py-6"
    >
      <div className="flex w-max animate-marquee">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
};

export default TechMarquee;
