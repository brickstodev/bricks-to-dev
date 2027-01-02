import { FilterOption } from '../../../core/interfaces/filter-option.interface';
import { Project, ProjectCategory, ProjectFact } from '../../../core/interfaces/project.interface';
import { ProjectsPageTexts, ProjectsPageView } from '../interfaces/projects-page.interface';
import { ProjectsFilter } from '../types/projects-filter.types';

/**
 * Writes the project count with the singular text for one and the plural one otherwise.
 *
 * @param count The number of projects.
 * @param singular The text after a count of one.
 * @param plural The text after any other count.
 */
export function formatProjectCount(count: number, singular: string, plural: string): string {
  return `${count} ${count === 1 ? singular : plural}`;
}

/**
 * Tells whether a project belongs to the active filter; a project without categories only passes "all".
 *
 * @param project The project to check.
 * @param filter The active filter.
 */
function matchesFilter(project: Project, filter: ProjectsFilter): boolean {
  return filter === 'all' || (project.categories ?? []).includes(filter);
}

/**
 * Builds the fact sheet of a project from its trimmed role, stack and year, leaving out the empty ones.
 *
 * @param project The featured project.
 * @param labels The visible labels of each fact.
 */
function toFacts(project: Project, labels: ProjectsPageTexts['factLabels']): ProjectFact[] {
  return [
    { label: labels.role, value: project.role?.trim() ?? '' },
    { label: labels.stack, value: project.stack?.trim() ?? '' },
    { label: labels.year, value: project.year?.trim() ?? '' },
  ].filter((fact: ProjectFact) => fact.value !== '');
}

/**
 * Resolves the projects page for the active filter, without changing the input: the filter buttons of the categories
 * with projects (none when every one of them holds every project), the first project marked as featured over the
 * whole list if it passes the filter, its fact sheet, the rest of the filter in their order and the count text.
 *
 * @param projects The projects as written in the data, in display order.
 * @param categories The categories, in filter order.
 * @param texts The page texts, for the "all" filter, the fact labels and the count.
 * @param filter The active filter.
 * @returns The resolved page, or `null` when there are no projects.
 */
export function getProjectsPage(projects: readonly Project[], categories: readonly ProjectCategory[], texts: ProjectsPageTexts, filter: ProjectsFilter): ProjectsPageView | null {
  if (projects.length === 0) {
    return null;
  }

  const used: ProjectCategory[] = categories.filter((category: ProjectCategory) => projects.some((project: Project) => matchesFilter(project, category.id)));
  const narrows: boolean = used.some((category: ProjectCategory) => !projects.every((project: Project) => matchesFilter(project, category.id)));
  const filters: FilterOption<ProjectsFilter>[] = narrows
    ? [{ id: 'all', label: texts.allFilterLabel, pressed: filter === 'all' }, ...used.map((category: ProjectCategory) => ({ id: category.id, label: category.label, pressed: filter === category.id }))]
    : [];
  const featuredIndex: number = projects.findIndex((project: Project) => project.featured);
  const featuredProject: Project | undefined = projects[featuredIndex];
  const featured: Project | null = featuredProject && matchesFilter(featuredProject, filter) ? { ...featuredProject, points: [] } : null;
  const others: Project[] = projects.filter((project: Project, index: number) => index !== featuredIndex && matchesFilter(project, filter));

  return {
    filters,
    featured,
    facts: featured ? toFacts(featured, texts.factLabels) : [],
    others,
    count: formatProjectCount((featured ? 1 : 0) + others.length, texts.countSingular, texts.countPlural),
  };
}
