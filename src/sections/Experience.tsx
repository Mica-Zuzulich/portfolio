import { content } from "../data/content";
import { experience } from "../data/experience";
import { timelineIcons } from "../lib/icons";
import Reveal from "../components/ui/Reveal";
import Section from "../components/ui/Section";
import SectionHeading from "../components/ui/SectionHeading";

const Experience = () => (
  <Section id="experience" tone="light" labelledBy="experience-title">
    <SectionHeading
      id="experience-title"
      eyebrow={content.experience.eyebrow}
      title={content.experience.title}
    />

    <ol className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
      <span
        aria-hidden="true"
        className="absolute top-8 right-[12.5%] left-[12.5%] hidden border-t border-dashed border-accent/50 lg:block"
      />
      {experience.map((item, i) => {
        const Icon = timelineIcons[item.icon];
        return (
          <li key={item.title} className="relative text-center">
            <Reveal delay={i * 0.1}>
              <span className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-accent bg-cream text-2xl text-accent shadow-lg shadow-gold/20 transition-transform duration-300 hover:scale-110">
                <Icon aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-serif text-lg leading-snug">{item.title}</h3>
              <p className="mt-2 text-sm text-muted">{item.place}</p>
              <p className="mt-2 text-xs font-semibold tracking-[0.15em] text-accent uppercase">
                {item.date}
              </p>
            </Reveal>
          </li>
        );
      })}
    </ol>
  </Section>
);

export default Experience;
