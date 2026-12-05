import { useState } from 'react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';
import type { ThemeMode } from '../utils/portfolioHelpers';

interface NavbarProps {
  theme: ThemeMode;
  activeSection: string;
  onToggleTheme: () => void;
  onSelectSection: (sectionId: string) => void;
}

export function Navbar({
  theme,
  activeSection,
  onToggleTheme,
  onSelectSection,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-[#FAFAFB]/85 backdrop-blur-md transition-colors duration-200 dark:border-zinc-800/80 dark:bg-[#08090B]/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#about"
          onClick={() => onSelectSection('about')}
          className="shrink-0 whitespace-nowrap font-display text-base font-bold tracking-tight text-[#111318] transition-colors hover:text-blue-600 dark:text-[#F4F5F7] dark:hover:text-blue-400"
        >
          {PROFILE.name}
        </a>

        {/* Zone 2: Smooth-scroll Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => onSelectSection(item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? 'text-[#111318] dark:text-white'
                    : 'text-zinc-600 hover:text-[#111318] dark:text-zinc-300 dark:hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-blue-600 dark:bg-blue-400"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme Toggle + Download Resume */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors duration-150 hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-[#111318] dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:text-white"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
          </button>

          <a
            href={PROFILE.resumePath}
            download={PROFILE.resumeFilename}
            className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#111318] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-zinc-800 sm:inline-flex dark:bg-[#F4F5F7] dark:text-[#08090B] dark:hover:bg-zinc-200"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Download Resume
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-zinc-300 lg:hidden dark:border-zinc-800 dark:bg-[#111318] dark:text-zinc-200 dark:hover:border-zinc-700"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-zinc-200 bg-[#FAFAFB] px-4 pb-5 pt-3 lg:hidden dark:border-zinc-800 dark:bg-[#08090B]"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => {
                  onSelectSection(item.id);
                  setMobileMenuOpen(false);
                }}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-200/60 hover:text-[#111318] dark:text-zinc-200 dark:hover:bg-zinc-800/70 dark:hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-zinc-200 pt-4 sm:hidden dark:border-zinc-800">
            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFilename}
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#111318] px-4 py-2.5 text-sm font-semibold text-white dark:bg-[#F4F5F7] dark:text-[#08090B]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
