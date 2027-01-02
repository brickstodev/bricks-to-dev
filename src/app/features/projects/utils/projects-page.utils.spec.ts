import { FilterOption } from '../../../core/interfaces/filter-option.interface';
import { Project, ProjectCategory } from '../../../core/interfaces/project.interface';
import { ProjectsPageTexts, ProjectsPageView } from '../interfaces/projects-page.interface';
import { ProjectsFilter } from '../types/projects-filter.types';
import { formatProjectCount, getProjectsPage } from './projects-page.utils';

describe('formatProjectCount', () => {
  it('uses the singular for one and the plural otherwise', () => {
    expect(formatProjectCount(1, 'item', 'items')).toBe('1 item');
    expect(formatProjectCount(0, 'item', 'items')).toBe('0 items');
    expect(formatProjectCount(3, 'item', 'items')).toBe('3 items');
  });
});

describe('getProjectsPage', () => {
  const CATEGORIES: readonly ProjectCategory[] = [
    { id: 'web', label: 'Test web' },
    { id: 'mobile', label: 'Test mobile' },
    { id: 'open-source', label: 'Test open' },
  ];
  const TEXTS: ProjectsPageTexts = {
    eyebrow: 'Test eyebrow',
    title: 'Test title',
    intro: 'Test intro',
    allFilterLabel: 'Test all',
    countSingular: 'item',
    countPlural: 'items',
    factLabels: { role: 'Test role', stack: 'Test stack', year: 'Test year' },
    inProgress: { eyebrow: 'Test in progress', text: 'Test text', linkLabel: 'Test link', url: '' },
    contact: { prompt: 'Test prompt', title: 'Test contact', text: 'Test contact text', linkLabel: 'Test talk' },
  };
  const PROJECTS: readonly Project[] = [
    { name: 'A', categories: ['mobile'] },
    { name: 'B', featured: true, categories: ['web', 'mobile'], points: ['Point'], role: ' Lead ', stack: '   ', year: '2026' },
    { name: 'C', categories: ['web'] },
    { name: 'D' },
    { name: 'E', featured: true, categories: ['mobile'] },
  ];

  /**
   * Returns the names of the projects in the view: the featured one first, then the rest.
   *
   * @param view The resolved page.
   */
  const names = (view: ProjectsPageView | null): string[] => [...(view?.featured ? [view.featured.name] : []), ...(view?.others ?? []).map((project: Project) => project.name)];

  it('returns null without projects', () => {
    expect(getProjectsPage([], CATEGORIES, TEXTS, 'all')).toBeNull();
  });

  it('lists "all" first and then the categories with projects, in their order', () => {
    const view: ProjectsPageView | null = getProjectsPage(PROJECTS, CATEGORIES, TEXTS, 'all');

    expect(view?.filters.map((option: FilterOption<ProjectsFilter>) => option.id)).toEqual(['all', 'web', 'mobile']);
    expect(view?.filters.map((option: FilterOption<ProjectsFilter>) => option.label)).toEqual([TEXTS.allFilterLabel, 'Test web', 'Test mobile']);
  });

  it('leaves no filters without categories, with one shared by every project and with a single project', () => {
    expect(getProjectsPage([{ name: 'A' }, { name: 'B' }], CATEGORIES, TEXTS, 'all')?.filters).toEqual([]);
    expect(
      getProjectsPage(
        [
          { name: 'A', categories: ['web'] },
          { name: 'B', categories: ['web'] },
        ],
        CATEGORIES,
        TEXTS,
        'all',
      )?.filters,
    ).toEqual([]);
    expect(getProjectsPage([{ name: 'A', categories: ['web', 'mobile'] }], CATEGORIES, TEXTS, 'all')?.filters).toEqual([]);
  });

  it('presses only the active filter', () => {
    /**
     * Returns the pressed state of every filter button for a filter.
     *
     * @param filter The active filter.
     */
    const pressed = (filter: ProjectsFilter): boolean[] | undefined => getProjectsPage(PROJECTS, CATEGORIES, TEXTS, filter)?.filters.map((option: FilterOption<ProjectsFilter>) => option.pressed);

    expect(pressed('all')).toEqual([true, false, false]);
    expect(pressed('mobile')).toEqual([false, false, true]);
  });

  it('shows every project with "all" and only those of the category otherwise, in order', () => {
    expect(names(getProjectsPage(PROJECTS, CATEGORIES, TEXTS, 'all'))).toEqual(['B', 'A', 'C', 'D', 'E']);
    expect(names(getProjectsPage(PROJECTS, CATEGORIES, TEXTS, 'web'))).toEqual(['B', 'C']);
    expect(names(getProjectsPage(PROJECTS, CATEGORIES, TEXTS, 'mobile'))).toEqual(['B', 'A', 'E']);
    expect(names(getProjectsPage(PROJECTS, CATEGORIES, TEXTS, 'open-source'))).toEqual([]);
  });

  it('features the first marked project without its points, and drops it when the filter leaves it out', () => {
    const view: ProjectsPageView | null = getProjectsPage(PROJECTS, CATEGORIES, TEXTS, 'all');
    const kept: ProjectsPageView | null = getProjectsPage([{ name: 'A', categories: ['web'] }, ...PROJECTS.slice(1, 3)], CATEGORIES, TEXTS, 'web');

    expect(view?.featured?.name).toBe('B');
    expect(view?.featured?.points).toEqual([]);
    expect(view?.others.map((project: Project) => project.name)).not.toContain('B');
    expect(getProjectsPage(PROJECTS.slice(2, 4), CATEGORIES, TEXTS, 'all')?.featured).toBeNull();
    expect(
      getProjectsPage(
        [
          { name: 'A', categories: ['web'] },
          { name: 'B', featured: true, categories: ['mobile'] },
        ],
        CATEGORIES,
        TEXTS,
        'web',
      )?.featured,
    ).toBeNull();
    expect(kept?.featured?.name).toBe('B');
  });

  it('builds the fact sheet from the trimmed role, stack and year, without empty ones', () => {
    expect(getProjectsPage(PROJECTS, CATEGORIES, TEXTS, 'all')?.facts).toEqual([
      { label: TEXTS.factLabels.role, value: 'Lead' },
      { label: TEXTS.factLabels.year, value: '2026' },
    ]);
    expect(getProjectsPage([{ name: 'A', featured: true }], CATEGORIES, TEXTS, 'all')?.facts).toEqual([]);
    expect(getProjectsPage(PROJECTS, CATEGORIES, TEXTS, 'open-source')?.facts).toEqual([]);
  });

  it('counts the featured project with the rest, in the singular and the plural', () => {
    expect(getProjectsPage(PROJECTS, CATEGORIES, TEXTS, 'all')?.count).toBe('5 items');
    expect(getProjectsPage(PROJECTS, CATEGORIES, TEXTS, 'web')?.count).toBe('2 items');
    expect(getProjectsPage([{ name: 'A', featured: true }], CATEGORIES, TEXTS, 'all')?.count).toBe('1 item');
    expect(getProjectsPage(PROJECTS, CATEGORIES, TEXTS, 'open-source')?.count).toBe('0 items');
  });

  it('does not change its input', () => {
    const projects: readonly Project[] = structuredClone(PROJECTS);

    getProjectsPage(projects, CATEGORIES, TEXTS, 'mobile');
    expect(projects).toEqual(PROJECTS);
  });
});
