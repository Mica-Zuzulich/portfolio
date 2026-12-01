import { content } from "../data/content";
import { profile } from "../data/profile";
import { heroStack } from "../data/skills";
import Button from "../components/ui/Button";
import Reveal from "../components/ui/Reveal";
import TechIcon from "../components/ui/TechIcon";

const Hero = () => (
  <section
    id="hero"
    data-tone="dark"
    aria-labelledby="hero-title"
    className="relative isolate overflow-hidden bg-ink px-6 pt-32 pb-28 text-fg md:px-10 md:pt-40 md:pb-36"
  >
    {/* Fondo decorativo */}
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-0 bg-grid" />
      <div className="absolute top-10 -right-24 h-[34rem] w-[34rem] rounded-full bg-gold/20 blur-[120px]" />
      <div className="absolute bottom-0 -left-32 h-80 w-80 rounded-full bg-gold/10 blur-[100px]" />
    </div>

    <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-[1.2fr_1fr]">
      <Reveal>
        <p className="mb-5 inline-flex items-center gap-3 text-xs font-semibold tracking-[0.25em] text-accent uppercase">
          <span aria-hidden="true" className="h-px w-10 bg-gold" />
          {content.hero.eyebrow}
        </p>
        <h1 id="hero-title" className="font-serif text-5xl leading-[1.05] md:text-7xl">
          {profile.greeting} <em className="text-gold-gradient">{profile.name}</em>
        </h1>
        <p className="mt-5 text-sm font-medium tracking-[0.18em] text-on-dark uppercase">
          {profile.role}
        </p>
        <p className="mt-5 max-w-lg text-lg text-muted">{profile.tagline}</p>

        <div className="mt-9 flex flex-col gap-4 sm:flex-row">
          <Button href="#projects" className="shadow-lg shadow-gold/20">
            {content.hero.ctaProjects}
          </Button>
          <Button href={profile.cvUrl} download variant="outline">
            {content.hero.ctaCv}
          </Button>
        </div>

        <ul
          aria-label={content.hero.stackLabel}
          className="mt-10 flex flex-wrap gap-5 text-3xl text-muted"
        >
          {heroStack.map((tech) => (
            <li
              key={tech}
              className="transition duration-200 hover:-translate-y-1 hover:text-accent"
            >
              <TechIcon tech={tech} />
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal delay={0.15} className="relative mx-auto w-full max-w-sm">
        {/* Anillo giratorio */}
        <div
          aria-hidden="true"
          className="absolute -inset-6 animate-spin-slow rounded-full border border-dashed border-gold/30"
        />
        <div className="relative rounded-t-full border border-accent bg-ink-soft p-3 shadow-2xl shadow-gold/10">
          <img
            src={profile.avatar.src}
            alt={profile.avatar.alt}
            className="aspect-[4/5] w-full rounded-t-full object-cover"
          />
        </div>

        {/* Badges flotantes */}
        <p className="absolute top-16 -left-4 flex animate-float items-center gap-2 rounded-full border border-line bg-ink-soft/90 px-4 py-2 text-xs text-fg shadow-xl backdrop-blur md:-left-10">
          <span aria-hidden="true" className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </span>
          {profile.availability}
        </p>
        <ul
          aria-hidden="true"
          className="absolute -right-3 bottom-14 flex animate-float gap-3 rounded-2xl border border-line bg-ink-soft/90 px-4 py-3 text-2xl text-accent shadow-xl backdrop-blur [animation-delay:-3s] md:-right-8"
        >
          {heroStack.slice(3, 6).map((tech) => (
            <li key={tech}>
              <TechIcon tech={tech} />
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  </section>
);

export default Hero;
