import { content } from "../data/content";
import { getStats } from "../lib/stats";

/** Barra de métricas flotante entre el hero y la siguiente sección. */
const StatsBar = () => (
  <div data-tone="dark" className="relative z-10 -mt-12 px-6 md:px-10">
    <dl
      aria-label={content.stats.ariaLabel}
      className="mx-auto grid max-w-4xl grid-cols-3 divide-x divide-line rounded-2xl border border-line bg-ink-soft py-6 shadow-2xl shadow-black/30"
    >
      {getStats().map((stat) => (
        <div key={stat.label} className="px-3 text-center">
          <dd className="font-serif text-3xl text-accent md:text-4xl">{stat.value}</dd>
          <dt className="mt-1 text-[0.65rem] tracking-[0.15em] text-muted uppercase md:text-xs">
            {stat.label}
          </dt>
        </div>
      ))}
    </dl>
  </div>
);

export default StatsBar;
