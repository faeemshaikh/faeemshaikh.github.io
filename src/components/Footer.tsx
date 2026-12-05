import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { buildMailtoHref } from '../utils/portfolioHelpers';

export function Footer() {
  return (
    <footer className="border-t border-zinc-200/80 py-8 dark:border-zinc-800/80">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-zinc-600 sm:flex-row sm:px-6 lg:px-8 dark:text-zinc-300">
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <span>© 2026 {PROFILE.name}</span>
          <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-600">
            ·
          </span>
          <span className="font-mono">{PROFILE.domain}</span>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <a
            href={buildMailtoHref(PROFILE.email, PROFILE.emailSubject)}
            className="transition-colors hover:text-[#111318] dark:hover:text-white"
          >
            Email
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#111318] dark:hover:text-white"
          >
            LinkedIn
          </a>
          <a
            href="#about"
            className="inline-flex items-center gap-1 font-medium text-zinc-700 transition-colors hover:text-[#111318] dark:text-zinc-200 dark:hover:text-white"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
