import { Project, ProjectCategory } from '../interfaces/project.interface';
import { ProjectCategoryId } from '../types/project-category.types';

/**
 * Tells whether a project slug, once trimmed, is lowercase words and digits joined by single hyphens.
 *
 * @param slug The slug to check.
 */
export function isValidSlug(slug: string): boolean {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug.trim());
}

/**
 * Tells whether every category of a project is in the list and none repeats.
 *
 * @param project The project to check.
 * @param categories The allowed categories.
 */
export function hasValidCategories(project: Project, categories: readonly ProjectCategory[]): boolean {
  const ids: readonly ProjectCategoryId[] = project.categories ?? [];

  return new Set(ids).size === ids.length && ids.every((id: ProjectCategoryId) => categories.some((category: ProjectCategory) => category.id === id));
}

/**
 * Gives the path of a project's own page, or `null` when its slug is missing, only spaces or not valid.
 *
 * @param project The project to link to.
 */
export function getProjectPath(project: Project): string | null {
  const slug: string = project.slug?.trim() ?? '';

  return slug !== '' && isValidSlug(slug) ? `/projects/${slug}` : null;
}

/**
 * Gives the projects that have their own page, in the order of the projects page: the first project marked as
 * featured over the whole list, then the rest in their order. The filter of that page does not apply.
 *
 * @param projects The projects as written in the data, in display order.
 */
export function getProjectPages(projects: readonly Project[]): Project[] {
  const featured: Project | undefined = projects.find((project: Project) => project.featured === true);
  const ordered: Project[] = featured === undefined ? [...projects] : [featured, ...projects.filter((project: Project) => project !== featured)];

  return ordered.filter((project: Project) => getProjectPath(project) !== null);
}

/**
 * Tells whether a slug, with capitals as they are, is the trimmed slug of a project that has its own page.
 *
 * @param projects The projects as written in the data.
 * @param slug The slug of the address, if any.
 */
export function isProjectSlug(projects: readonly Project[], slug: string | undefined): boolean {
  return slug !== undefined && slug !== '' && getProjectPages(projects).some((project: Project) => project.slug?.trim() === slug);
}
