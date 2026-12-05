import { IMPACT_METRICS } from '../data/portfolio';

export function ImpactSection() {
  return (
    <section
      id="impact"
      aria-labelledby="impact-heading"
      className="scroll-mt-20 border-b border-zinc-200/80 py-16 sm:py-20 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2
              id="impact-heading"
              className="font-display text-2xl font-bold tracking-tight text-[#111318] sm:text-3xl dark:text-[#F4F5F7]"
            >
              Key Impact Highlights
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-600 sm:text-base dark:text-zinc-300">
              Measured engineering outcomes across enterprise cloud infrastructure, diagnostics, and automated developer platforms.
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {IMPACT_METRICS.map((metric) => (
            <article
              key={metric.id}
              className="flex flex-col justify-between rounded-xl border border-zinc-200/90 bg-white p-6 transition-colors duration-150 hover:border-zinc-300 dark:border-zinc-800/90 dark:bg-[#101216] dark:hover:border-zinc-700"
            >
              <div>
                <p className="font-mono text-3xl font-semibold tracking-tight text-[#111318] tabular-nums dark:text-white">
                  {metric.value}
                </p>
                <h3 className="mt-3 font-display text-sm font-semibold text-blue-600 dark:text-blue-400">
                  {metric.label}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                {metric.context}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
