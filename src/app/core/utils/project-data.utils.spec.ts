import { Project, ProjectCategory } from '../interfaces/project.interface';
import { hasValidCategories, isValidSlug } from './project-data.utils';

describe('isValidSlug', () => {
  it('accepts lowercase words and digits joined by single hyphens, once trimmed', () => {
    expect(['a', 'a-1', 'abc-def-9', ' proyecto-1 '].every(isValidSlug)).toBe(true);
  });

  it('rejects capitals, accents, edge or double hyphens and inner spaces', () => {
    expect(['Abc', 'diseño', '-abc', 'abc-', 'abc--def', 'abc def', ''].some(isValidSlug)).toBe(false);
  });
});

describe('hasValidCategories', () => {
  const CATEGORIES: readonly ProjectCategory[] = [
    { id: 'web', label: 'Web' },
    { id: 'mobile', label: 'Móvil' },
  ];

  it('accepts a project without categories or with listed ones that do not repeat', () => {
    expect(hasValidCategories({ name: 'A' }, CATEGORIES)).toBe(true);
    expect(hasValidCategories({ name: 'A', categories: ['web', 'mobile'] }, CATEGORIES)).toBe(true);
  });

  it('rejects a repeated category', () => {
    const project: Project = { name: 'A', categories: ['web', 'web'] };

    expect(hasValidCategories(project, CATEGORIES)).toBe(false);
  });

  it('rejects a category outside the list', () => {
    const project: Project = { name: 'A', categories: ['web', 'open-source'] };

    expect(hasValidCategories(project, CATEGORIES)).toBe(false);
  });
});
