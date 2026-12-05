import { useState } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolio';
import { filterSkillCategories } from '../utils/portfolioHelpers';

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const visibleCategories = filterSkillCategories(SKILL_CATEGORIES, activeCategory);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-20 border-b border-zinc-200/80 py-16 sm:py-24 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6">
          <div>
            <h2
              id="skills-heading"
              className="font-display text-2xl font-bold tracking-tight text-[#111318] sm:text-3xl dark:text-[#F4F5F7]"
            >
              Technical Skills
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-600 sm:text-base dark:text-zinc-300">
              Production languages, cloud reliability infrastructure, distributed backends, and agentic AI workflows.
            </p>
          </div>

          {/* Interactive Category Filter Controls */}
          <div
            role="group"
            aria-label="Filter technical skills by category"
            className="flex flex-wrap items-center gap-1.5"
          >
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              aria-pressed={activeCategory === 'all'}
              className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 ${
                activeCategory === 'all'
                  ? 'bg-[#111318] text-white dark:bg-[#F4F5F7] dark:text-[#08090B]'
                  : 'border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-[#111318] dark:border-zinc-800 dark:bg-[#101216] dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-white'
              }`}
            >
              All Categories
            </button>

            {SKILL_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  aria-pressed={isSelected}
                  className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 ${
                    isSelected
                      ? 'bg-[#111318] text-white dark:bg-[#F4F5F7] dark:text-[#08090B]'
                      : 'border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-[#111318] dark:border-zinc-800 dark:bg-[#101216] dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-white'
                  }`}
                >
                  {category.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Categorized Skill Grid */}
        <div
          className={`mt-8 grid gap-4 ${
            visibleCategories.length === 1
              ? 'grid-cols-1'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-6'
          }`}
        >
          {visibleCategories.map((category, idx) => {
            const spanClass =
              visibleCategories.length === 5
                ? idx < 3
                  ? 'lg:col-span-2'
                  : 'lg:col-span-3'
                : '';

            return (
              <article
                key={category.id}
                className={`flex flex-col justify-between rounded-xl border border-zinc-200/90 bg-white p-6 dark:border-zinc-800/90 dark:bg-[#101216] ${spanClass}`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-base font-bold text-[#111318] dark:text-[#F4F5F7]">
                      {category.name}
                    </h3>
                    <span className="font-mono text-xs text-zinc-500 tabular-nums dark:text-zinc-300">
                      {category.skills.length}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {category.description}
                  </p>
                </div>

                <ul
                  aria-label={`${category.name} skills`}
                  className="mt-5 flex flex-wrap gap-2"
                >
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-zinc-200/90 bg-[#FAFAFB] px-2.5 py-1 font-mono text-xs font-medium text-zinc-800 dark:border-zinc-700/90 dark:bg-[#161920] dark:text-zinc-100"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
