import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CORE_FOCUS_AREAS,
  EDUCATION,
  EXPERIENCES,
  IMPACT_METRICS,
  PROFILE,
  SKILL_CATEGORIES,
} from '../data/portfolio';
import {
  areAllExperiencesExpanded,
  buildMailtoHref,
  buildTelHref,
  collapseAllExperiences,
  computeActiveSection,
  expandAllExperiences,
  filterSkillCategories,
  resolveInitialTheme,
  toggleExperienceId,
  toggleThemeMode,
} from './portfolioHelpers';

test('resolveInitialTheme defaults to dark unless light is explicitly stored', () => {
  assert.equal(resolveInitialTheme(null), 'dark');
  assert.equal(resolveInitialTheme(undefined), 'dark');
  assert.equal(resolveInitialTheme('dark'), 'dark');
  assert.equal(resolveInitialTheme('invalid'), 'dark');
  assert.equal(resolveInitialTheme('light'), 'light');
});

test('toggleThemeMode switches cleanly between dark and light', () => {
  assert.equal(toggleThemeMode('dark'), 'light');
  assert.equal(toggleThemeMode('light'), 'dark');
});

test('experience expand/collapse helpers manage card IDs accurately', () => {
  const allIds = EXPERIENCES.map((item) => item.id);
  assert.equal(allIds.length, 5);

  const afterRemove = toggleExperienceId(['google', 'microsoft'], 'google');
  assert.deepEqual(afterRemove, ['microsoft']);

  const afterAdd = toggleExperienceId(afterRemove, 'pure-storage');
  assert.deepEqual(afterAdd, ['microsoft', 'pure-storage']);

  const expandedAll = expandAllExperiences(allIds);
  assert.equal(areAllExperiencesExpanded(expandedAll, allIds), true);

  const collapsed = collapseAllExperiences();
  assert.deepEqual(collapsed, []);
  assert.equal(areAllExperiencesExpanded(collapsed, allIds), false);
});

test('filterSkillCategories filters accurately and returns all for "all"', () => {
  const all = filterSkillCategories(SKILL_CATEGORIES, 'all');
  assert.equal(all.length, 5);

  const aiOnly = filterSkillCategories(SKILL_CATEGORIES, 'ai');
  assert.equal(aiOnly.length, 1);
  assert.equal(aiOnly[0].name, 'AI & Agentic Engineering');
  assert.ok(aiOnly[0].skills.includes('Google Jetski'));
  assert.ok(aiOnly[0].skills.includes('GEfG'));

  const unknown = filterSkillCategories(SKILL_CATEGORIES, 'nonexistent');
  assert.equal(unknown.length, 0);
});

test('contact href builders format neutral mailto and tel URIs safely', () => {
  assert.equal(buildMailtoHref(' faeemshaikh123@gmail.com '), 'mailto:faeemshaikh123@gmail.com');
  assert.equal(
    buildMailtoHref(PROFILE.email, PROFILE.emailSubject),
    'mailto:faeemshaikh123@gmail.com?subject=Hello%20Faeem',
  );
  assert.equal(buildTelHref('+91-7795217424'), 'tel:+917795217424');
});

test('computeActiveSection handles top, mid-page offset, and bottom thresholds reliably', () => {
  const sections = [
    { id: 'about', offsetTop: 64 },
    { id: 'impact', offsetTop: 720 },
    { id: 'experience', offsetTop: 1200 },
    { id: 'skills', offsetTop: 2200 },
    { id: 'education', offsetTop: 2900 },
    { id: 'contact', offsetTop: 3400 },
  ];

  // Near top (< 100) always returns about
  assert.equal(
    computeActiveSection({ scrollY: 0, innerHeight: 900, scrollHeight: 4000, sections }),
    'about',
  );
  assert.equal(
    computeActiveSection({ scrollY: 99, innerHeight: 900, scrollHeight: 4000, sections }),
    'about',
  );

  // Scrolled into impact (offsetTop 720 <= 600 + 120)
  assert.equal(
    computeActiveSection({ scrollY: 600, innerHeight: 900, scrollHeight: 4000, sections }),
    'impact',
  );

  // Scrolled into experience (offsetTop 1200 <= 1120 + 120, skills 2200 > 1240)
  assert.equal(
    computeActiveSection({ scrollY: 1120, innerHeight: 900, scrollHeight: 4000, sections }),
    'experience',
  );

  // Scrolled into skills
  assert.equal(
    computeActiveSection({ scrollY: 2150, innerHeight: 900, scrollHeight: 4000, sections }),
    'skills',
  );

  // Near bottom (innerHeight + scrollY >= scrollHeight - 50) always returns contact
  assert.equal(
    computeActiveSection({ scrollY: 3060, innerHeight: 900, scrollHeight: 4000, sections }),
    'contact',
  );
});

test('portfolio dataset matches refined branding and section structure', () => {
  assert.equal(IMPACT_METRICS.length, 4);
  assert.equal(EXPERIENCES.length, 5);
  assert.equal(SKILL_CATEGORIES.length, 5);
  assert.equal(EDUCATION.year, '2015');
  assert.equal(EDUCATION.honors.length, 3);
  assert.equal(PROFILE.domain, 'https://faeemshaikh.github.io');
  assert.equal(PROFILE.subheadline.includes('SRE'), false);
  assert.equal(CORE_FOCUS_AREAS[0].title, 'Cloud Security & Architecture');
  assert.equal(EXPERIENCES[0].role, 'Senior Software Engineer, SRE');
});
