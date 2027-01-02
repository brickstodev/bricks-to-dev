import { Project, ProjectCategory } from '../interfaces/project.interface';
import { PROJECTS } from '../constants/projects.constants';
import { getProjectPages, getProjectPath, hasValidCategories, isProjectSlug, isValidSlug } from './project-data.utils';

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

describe('getProjectPath', () => {
  it('builds the page path from the trimmed slug', () => {
    expect(getProjectPath({ name: 'A', slug: ' proyecto-a ' })).toBe('/projects/proyecto-a');
  });

  it('gives null without a slug, with only spaces or with an invalid one', () => {
    expect(getProjectPath({ name: 'A' })).toBeNull();
    expect(getProjectPath({ name: 'A', slug: '   ' })).toBeNull();
    expect(getProjectPath({ name: 'A', slug: 'Proyecto A' })).toBeNull();
  });
});

describe('getProjectPages', () => {
  const A: Project = { name: 'A', slug: 'a' };
  const B: Project = { name: 'B', slug: 'b', featured: true };
  const C: Project = { name: 'C', slug: 'c' };

  it('puts the first featured project first and keeps the rest in their order', () => {
    expect(getProjectPages([A, B, C]).map((project: Project) => project.name)).toEqual(['B', 'A', 'C']);
  });

  it('keeps only the projects with a valid slug, without changing the input', () => {
    const projects: readonly Project[] = [{ name: 'X' }, A, { name: 'Y', slug: '  ' }, { name: 'Z', slug: 'Bad Slug' }, C];

    expect(getProjectPages(projects)).toEqual([A, C]);
    expect(projects.length).toBe(5);
  });

  it('leaves a second featured project in its place when the first one has no page', () => {
    const other: Project = { name: 'F2', slug: 'f2', featured: true };

    expect(getProjectPages([A, { name: 'F1', featured: true }, other]).map((project: Project) => project.name)).toEqual(['A', 'F2']);
  });

  it('gives an empty list without projects', () => {
    expect(getProjectPages([])).toEqual([]);
  });
});

describe('isProjectSlug', () => {
  const SLUGS: string[] = getProjectPages(PROJECTS).map((project: Project) => project.slug?.trim() ?? '');

  it('accepts the trimmed slug of every project with a page', () => {
    expect(SLUGS.length).toBeGreaterThan(0);
    expect(SLUGS.every((slug: string) => isProjectSlug(PROJECTS, slug))).toBe(true);
  });

  it('rejects a slug of a page written with capitals', () => {
    const capitalised: string[] = SLUGS.map((slug: string) => slug.toUpperCase()).filter((slug: string) => !SLUGS.includes(slug));

    expect(capitalised.some((slug: string) => isProjectSlug(PROJECTS, slug))).toBe(false);
  });

  it('rejects an unknown slug, a missing one and an empty one', () => {
    const unknown = `${SLUGS.join('-')}-unknown`;

    expect(isProjectSlug(PROJECTS, unknown)).toBe(false);
    expect(isProjectSlug(PROJECTS, undefined)).toBe(false);
    expect(isProjectSlug(PROJECTS, '')).toBe(false);
  });
});
