import type { SkillCategory } from '../data/portfolio';

export type ThemeMode = 'dark' | 'light';

export const THEME_STORAGE_KEY = 'faeem-portfolio-theme';

/**
 * Resolves the initial theme preference, defaulting strictly to dark mode
 * unless the user explicitly persisted 'light'.
 */
export function resolveInitialTheme(storedValue: string | null | undefined): ThemeMode {
  return storedValue === 'light' ? 'light' : 'dark';
}

/**
 * Toggles between dark and light themes.
 */
export function toggleThemeMode(current: ThemeMode): ThemeMode {
  return current === 'dark' ? 'light' : 'dark';
}

/**
 * Toggles a single experience card ID in the set of expanded card IDs.
 */
export function toggleExperienceId(expandedIds: readonly string[], targetId: string): string[] {
  if (expandedIds.includes(targetId)) {
    return expandedIds.filter((id) => id !== targetId);
  }
  return [...expandedIds, targetId];
}

/**
 * Returns all experience IDs for the "Expand all" action.
 */
export function expandAllExperiences(allIds: readonly string[]): string[] {
  return [...allIds];
}

/**
 * Returns an empty array for the "Collapse all" action.
 */
export function collapseAllExperiences(): string[] {
  return [];
}

/**
 * Checks whether every experience item is currently expanded.
 */
export function areAllExperiencesExpanded(
  expandedIds: readonly string[],
  allIds: readonly string[],
): boolean {
  if (allIds.length === 0) return false;
  return allIds.every((id) => expandedIds.includes(id));
}

/**
 * Filters skill categories by selected category ID ('all' returns every category).
 */
export function filterSkillCategories(
  categories: readonly SkillCategory[],
  activeCategoryId: string,
): SkillCategory[] {
  if (activeCategoryId === 'all') {
    return [...categories];
  }
  return categories.filter((category) => category.id === activeCategoryId);
}

/**
 * Formats a clean mailto or tel URI from contact details.
 */
export function buildMailtoHref(email: string, subject?: string): string {
  const trimmed = email.trim();
  if (!subject) {
    return `mailto:${trimmed}`;
  }
  return `mailto:${trimmed}?subject=${encodeURIComponent(subject)}`;
}

export function buildTelHref(phone: string): string {
  const normalized = phone.replace(/[^+\d]/g, '');
  return `tel:${normalized}`;
}

export interface SectionOffset {
  id: string;
  offsetTop: number;
}

export interface ScrollSpyState {
  scrollY: number;
  innerHeight: number;
  scrollHeight: number;
  sections: readonly SectionOffset[];
}

/**
 * Computes the active navigation section from current scroll position:
 * - Near top (scrollY < 100): 'about'
 * - Near bottom (innerHeight + scrollY >= scrollHeight - 50): 'contact'
 * - Otherwise: last section whose offsetTop <= scrollY + 120
 */
export function computeActiveSection({
  scrollY,
  innerHeight,
  scrollHeight,
  sections,
}: ScrollSpyState): string {
  if (sections.length === 0) {
    return 'about';
  }
  if (scrollY < 100) {
    return 'about';
  }
  if (innerHeight + scrollY >= scrollHeight - 50) {
    return 'contact';
  }

  const threshold = scrollY + 120;
  let activeId = sections[0].id;
  for (const section of sections) {
    if (section.offsetTop <= threshold) {
      activeId = section.id;
    }
  }
  return activeId;
}
