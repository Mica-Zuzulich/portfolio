import type { ReactNode } from "react";

export type Tone = "dark" | "light";

interface SectionProps {
  id: string;
  tone: Tone;
  labelledBy?: string;
  className?: string;
  children: ReactNode;
}

const toneClasses: Record<Tone, string> = {
  dark: "bg-ink text-fg",
  light: "bg-cream text-fg",
};

/** Contenedor de sección: define el tono (los tokens fg/muted/accent/line/card se adaptan). */
const Section = ({ id, tone, labelledBy, className = "", children }: SectionProps) => (
  <section
    id={id}
    data-tone={tone}
    aria-labelledby={labelledBy}
    className={`relative isolate scroll-mt-16 overflow-hidden px-6 py-20 md:px-10 md:py-28 ${toneClasses[tone]} ${className}`}
  >
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute -right-40 -top-40 -z-10 h-96 w-96 rounded-full blur-[110px] ${
        tone === "dark" ? "bg-gold/10" : "bg-gold/20"
      }`}
    />
    <div className="mx-auto max-w-6xl">{children}</div>
  </section>
);

export default Section;
