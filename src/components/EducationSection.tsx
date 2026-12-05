import { EDUCATION } from '../data/portfolio';

export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="scroll-mt-20 border-b border-zinc-200/80 py-16 sm:py-24 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2
          id="education-heading"
          className="font-display text-2xl font-bold tracking-tight text-[#111318] sm:text-3xl dark:text-[#F4F5F7]"
        >
          Education &amp; Achievements
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-zinc-600 sm:text-base dark:text-zinc-300">
          Computer science and information technology foundations built at one of India&apos;s premier engineering institutes.
        </p>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Degree Card */}
          <article className="flex flex-col justify-between rounded-xl border border-zinc-200/90 bg-white p-6 sm:p-7 dark:border-zinc-800/90 dark:bg-[#101216] lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-3 font-mono text-xs text-zinc-600 dark:text-zinc-300">
                <span>Undergraduate Degree</span>
                <span className="tabular-nums">Class of {EDUCATION.year}</span>
              </div>

              <h3 className="mt-4 font-display text-xl font-bold text-[#111318] dark:text-[#F4F5F7]">
                {EDUCATION.degree}
              </h3>

              <p className="mt-2 text-sm font-medium text-blue-600 dark:text-blue-400">
                {EDUCATION.institution}
              </p>
            </div>

            <div className="mt-8 border-t border-zinc-200/80 pt-4 font-mono text-xs text-zinc-600 dark:border-zinc-800/80 dark:text-zinc-300">
              {EDUCATION.location}
            </div>
          </article>

          {/* Academic Honors */}
          <div className="flex flex-col justify-between rounded-xl border border-zinc-200/90 bg-white p-6 sm:p-7 dark:border-zinc-800/90 dark:bg-[#101216] lg:col-span-7">
            <div className="border-b border-zinc-200/80 pb-4 dark:border-zinc-800/80">
              <h3 className="font-display text-base font-bold text-[#111318] dark:text-[#F4F5F7]">
                Academic Honors
              </h3>
            </div>

            <ul className="divide-y divide-zinc-200/80 dark:divide-zinc-800/80">
              {EDUCATION.honors.map((honor) => (
                <li
                  key={honor.id}
                  className="flex flex-col gap-1 py-4 first:pt-5 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#111318] dark:text-zinc-100">
                      {honor.title}
                    </p>
                    <p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-300">
                      {honor.detail}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-sm font-semibold text-blue-600 tabular-nums dark:text-blue-400">
                    {honor.rank}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
