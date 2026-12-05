import { useCallback, useEffect, useRef, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { ImpactSection } from './components/ImpactSection';
import { Navbar } from './components/Navbar';
import { SkillsSection } from './components/SkillsSection';
import { NAV_ITEMS } from './data/portfolio';
import {
  computeActiveSection,
  resolveInitialTheme,
  THEME_STORAGE_KEY,
  toggleThemeMode,
  type ThemeMode,
} from './utils/portfolioHelpers';

const SCROLL_SPY_PAUSE_MS = 600;

function readStoredTheme(): ThemeMode {
  try {
    return resolveInitialTheme(window.localStorage.getItem(THEME_STORAGE_KEY));
  } catch {
    return 'dark';
  }
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(readStoredTheme);
  const [activeSection, setActiveSection] = useState<string>('about');
  const scrollSpyPausedUntilRef = useRef<number>(0);
  const rafIdRef = useRef<number | null>(null);

  useEffect(() => {
    document.title = 'Faeem Shaikh — Senior Software Engineer';
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [theme]);

  const syncActiveSection = useCallback(() => {
    if (Date.now() < scrollSpyPausedUntilRef.current) {
      return;
    }

    const sections = NAV_ITEMS.map((item) => {
      const element = document.getElementById(item.id);
      return element ? { id: item.id, offsetTop: element.offsetTop } : null;
    }).filter((entry): entry is { id: string; offsetTop: number } => entry !== null);

    const nextActive = computeActiveSection({
      scrollY: window.scrollY,
      innerHeight: window.innerHeight,
      scrollHeight: document.documentElement.scrollHeight,
      sections,
    });

    setActiveSection((prev) => (prev === nextActive ? prev : nextActive));
  }, []);

  useEffect(() => {
    const handleScrollOrResize = () => {
      if (Date.now() < scrollSpyPausedUntilRef.current) {
        return;
      }
      if (rafIdRef.current !== null) {
        return;
      }
      rafIdRef.current = window.requestAnimationFrame(() => {
        rafIdRef.current = null;
        syncActiveSection();
      });
    };

    syncActiveSection();
    window.addEventListener('scroll', handleScrollOrResize, { passive: true });
    window.addEventListener('resize', handleScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScrollOrResize);
      window.removeEventListener('resize', handleScrollOrResize);
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [syncActiveSection]);

  const handleSelectSection = useCallback((sectionId: string) => {
    setActiveSection(sectionId);
    scrollSpyPausedUntilRef.current = Date.now() + SCROLL_SPY_PAUSE_MS;
  }, []);

  const handleToggleTheme = () => {
    setTheme((prev) => toggleThemeMode(prev));
  };

  return (
    <div className="min-h-screen bg-[#FAFAFB] text-[#111318] transition-colors duration-200 dark:bg-[#08090B] dark:text-[#F4F5F7]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <Navbar
        theme={theme}
        activeSection={activeSection}
        onToggleTheme={handleToggleTheme}
        onSelectSection={handleSelectSection}
      />

      <main id="main-content">
        <HeroSection />
        <ImpactSection />
        <ExperienceSection />
        <SkillsSection />
        <EducationSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
