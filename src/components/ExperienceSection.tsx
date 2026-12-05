import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';
import {
  areAllExperiencesExpanded,
  collapseAllExperiences,
  expandAllExperiences,
  toggleExperienceId,
} from '../utils/portfolioHelpers';

const ALL_EXPERIENCE_IDS = EXPERIENCES.map((item) => item.id);
const DEFAULT_EXPANDED_IDS = ['google', 'microsoft'];

export function ExperienceSection() {
  const [expandedIds, setExpandedIds] = useState<string[]>(DEFAULT_EXPANDED_IDS);
  const allExpanded = areAllExperiencesExpanded(expandedIds, ALL_EXPERIENCE_IDS);

  const handleToggleAll = () => {
    setExpandedIds((prev) =>
      areAllExperiencesExpanded(prev, ALL_EXPERIENCE_IDS)
        ? collapseAllExperiences()
        : expandAllExperiences(ALL_EXPERIENCE_IDS),
    );
  };

  const handleToggleItem = (id: string) => {
    setExpandedIds((prev) => toggleExperienceId(prev, id));
  };

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-20 border-b border-zinc-200/80 py-16 sm:py-24 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2
              id="experience-heading"
              className="font-display text-2xl font-bold tracking-tight text-[#111318] sm:text-3xl dark:text-[#F4F5F7]"
            >
              Work Experience
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-600 sm:text-base dark:text-zinc-300">
              A decade of distributed systems, backend architecture, and platform automation across global enterprise teams.
            </p>
          </div>

          <button
            type="button"
            onClick={handleToggleAll}
            className="inline-flex min-h-[40px] shrink-0 items-center self-start whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-700 transition-colors duration-150 hover:border-zinc-300 hover:text-[#111318] sm:self-auto dark:border-zinc-800 dark:bg-[#111318] dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:text-white"
          >
            {allExpanded ? 'Collapse all' : 'Expand all'}
          </button>
        </div>

        {/* Vertical Timeline */}
        <div className="relative mt-12">
          {/* Hairline vertical rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-3 left-[11px] top-3 w-px bg-zinc-200 dark:bg-zinc-800"
          />

          <ol className="space-y-5">
            {EXPERIENCES.map((exp, index) => {
              const isExpanded = expandedIds.includes(exp.id);
              const isCurrent = index === 0;
              const panelId = `experience-panel-${exp.id}`;

              return (
                <li key={exp.id} className="relative pl-9 sm:pl-11">
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-[6px] top-7 flex h-[11px] w-[11px] items-center justify-center rounded-full ring-4 ring-[#FAFAFB] dark:ring-[#08090B] ${
                      isCurrent
                        ? 'bg-blue-600 dark:bg-blue-400'
                        : 'bg-zinc-300 dark:bg-zinc-500'
                    }`}
                  />

                  <div
                    className={`rounded-xl border transition-colors duration-150 ${
                      isExpanded
                        ? 'border-zinc-300 bg-white dark:border-zinc-700 dark:bg-[#101216]'
                        : 'border-zinc-200/90 bg-white hover:border-zinc-300 dark:border-zinc-800/90 dark:bg-[#101216]/75 dark:hover:border-zinc-700'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleToggleItem(exp.id)}
                      aria-expanded={isExpanded}
                      aria-controls={panelId}
                      className="flex w-full items-start justify-between gap-4 p-5 text-left sm:p-6"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                          <h3 className="font-display text-base font-bold text-[#111318] sm:text-lg dark:text-[#F4F5F7]">
                            {exp.company}
                          </h3>
                          <span className="shrink-0 font-mono text-xs font-medium text-zinc-600 tabular-nums dark:text-zinc-300">
                            {exp.period}
                          </span>
                        </div>

                        <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                          <span className="font-medium text-blue-600 dark:text-blue-400">
                            {exp.role}
                          </span>
                          <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-600">
                            ·
                          </span>
                          <span className="text-zinc-600 dark:text-zinc-300">{exp.location}</span>
                        </div>

                        <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                          {exp.summary}
                        </p>
                      </div>

                      <span
                        aria-hidden="true"
                        className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-zinc-200 text-zinc-500 transition-colors dark:border-zinc-700 dark:text-zinc-300"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </span>
                    </button>

                    {isExpanded && (
                      <div
                        id={panelId}
                        className="border-t border-zinc-200/80 px-5 pb-6 pt-5 sm:px-6 dark:border-zinc-800/80"
                      >
                        <ul className="space-y-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-200">
                          {exp.highlights.map((highlight) => (
                            <li key={highlight.text} className="flex items-start gap-3">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-400"
                              />
                              <span>{highlight.text}</span>
                            </li>
                          ))}
                        </ul>

                        {/* Quiet monospace tech metadata */}
                        <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-zinc-100 pt-4 font-mono text-xs text-zinc-600 dark:border-zinc-800/70 dark:text-zinc-300">
                          {exp.stack.map((tech, techIndex) => (
                            <span key={tech} className="inline-flex items-center gap-2.5">
                              <span>{tech}</span>
                              {techIndex < exp.stack.length - 1 && (
                                <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-600">
                                  ·
                                </span>
                              )}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
