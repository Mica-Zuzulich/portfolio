import { content } from "../data/content";
import { profile } from "../data/profile";
import { skills } from "../data/skills";
import Reveal from "../components/ui/Reveal";
import Section from "../components/ui/Section";
import SectionHeading from "../components/ui/SectionHeading";
import TechIcon from "../components/ui/TechIcon";

const About = () => (
  <Section id="about" tone="light" labelledBy="about-title" className="pt-32 md:pt-40">
    <div className="grid gap-12 md:grid-cols-2">
      <SectionHeading
        id="about-title"
        eyebrow={content.about.eyebrow}
        title={content.about.title}
      />

      <Reveal>
        <div className="space-y-4 leading-relaxed text-muted">
          {profile.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <h3 className="mt-10 text-xs font-semibold tracking-[0.2em] text-accent uppercase">
          {content.about.skillsTitle}
        </h3>
        <ul className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-5">
          {skills.map((tech) => (
            <li
              key={tech}
              className="flex justify-center rounded-xl border border-line bg-card py-4 text-3xl text-fg transition-colors hover:border-accent hover:text-accent"
            >
              <TechIcon tech={tech} showLabel />
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  </Section>
);

export default About;
