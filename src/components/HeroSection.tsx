import { ArrowDownRight, Download, Linkedin, Mail, MapPin } from 'lucide-react';
import { CORE_FOCUS_AREAS, PROFILE, TRUST_COMPANIES } from '../data/portfolio';
import { buildMailtoHref } from '../utils/portfolioHelpers';

export function HeroSection() {
  const mailtoHref = buildMailtoHref(PROFILE.email, PROFILE.emailSubject);

  return (
    <section
      id="about"
      aria-labelledby="hero-heading"
      className="relative scroll-mt-20 overflow-hidden border-b border-zinc-200/80 dark:border-zinc-800/80"
    >
      {/* Subtle architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#d4d4d8_1px,transparent_1px)] [background-size:28px_28px] opacity-40 [mask-image:radial-gradient(ellipse_80%_65%_at_50%_0%,#000_55%,transparent_100%)] dark:bg-[radial-gradient(#27272a_1px,transparent_1px)] dark:opacity-50"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-16 sm:px-6 sm:pb-20 sm:pt-20 lg:px-8 lg:pb-24 lg:pt-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Primary Executive Intro Column */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <div>
              {/* Display Headline */}
              <h1
                id="hero-heading"
                className="font-display text-[clamp(2.5rem,5vw,4.25rem)] font-bold leading-[1.06] tracking-tight text-[#111318] dark:text-[#F4F5F7]"
              >
                {PROFILE.headline}
              </h1>

              {/* Subheadline */}
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-zinc-600 sm:text-xl dark:text-zinc-200">
                {PROFILE.subheadline}
              </p>

              {/* Location metadata line */}
              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-zinc-600 dark:text-zinc-300">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {PROFILE.location}
                </span>
                <span aria-hidden="true" className="text-zinc-400 dark:text-zinc-500">
                  ·
                </span>
                <span>{PROFILE.domain}</span>
              </div>
            </div>

            {/* CTAs & Social Links */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFilename}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#111318] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-zinc-800 dark:bg-[#F4F5F7] dark:text-[#08090B] dark:hover:bg-zinc-200"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#111318] transition-colors duration-150 hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-[#111318] dark:text-zinc-100 dark:hover:border-zinc-600 dark:hover:bg-[#171A21]"
              >
                Get in Touch
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <div className="flex items-center gap-2 sm:ml-2">
                <a
                  href={mailtoHref}
                  aria-label={`Email Faeem Shaikh at ${PROFILE.email}`}
                  title={PROFILE.email}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors duration-150 hover:border-zinc-400 hover:text-[#111318] dark:border-zinc-800 dark:bg-[#111318] dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:text-white"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Faeem Shaikh on LinkedIn"
                  title="LinkedIn"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors duration-150 hover:border-zinc-400 hover:text-[#111318] dark:border-zinc-800 dark:bg-[#111318] dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:text-white"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Engineering Scope Matrix */}
          <div className="flex flex-col justify-between rounded-xl border border-zinc-200/90 bg-white p-6 dark:border-zinc-800/90 dark:bg-[#101216] lg:col-span-5">
            <div className="border-b border-zinc-200/80 pb-3.5 dark:border-zinc-800/80">
              <h2 className="font-display text-sm font-semibold text-[#111318] dark:text-[#F4F5F7]">
                Core Engineering Domains
              </h2>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {CORE_FOCUS_AREAS.map((area) => (
                <div key={area.id} className="space-y-1">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-sm font-semibold text-[#111318] dark:text-zinc-100">
                      {area.title}
                    </h3>
                    <span className="shrink-0 font-mono text-[11px] text-blue-600 dark:text-blue-400">
                      {area.domain}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {area.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Company Trust Strip */}
        <div className="mt-14 border-t border-zinc-200/80 pt-8 dark:border-zinc-800/80">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="shrink-0 font-mono text-xs text-zinc-600 dark:text-zinc-300">
              Engineering track record across
            </p>
            <ul
              aria-label="Companies worked at"
              className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold tracking-tight text-zinc-700 sm:gap-x-5 sm:text-base dark:text-zinc-200"
            >
              {TRUST_COMPANIES.map((company, idx) => (
                <li key={company} className="inline-flex items-center gap-4 sm:gap-5">
                  <span className="font-display transition-colors hover:text-[#111318] dark:hover:text-white">
                    {company}
                  </span>
                  {idx < TRUST_COMPANIES.length - 1 && (
                    <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-600">
                      •
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
