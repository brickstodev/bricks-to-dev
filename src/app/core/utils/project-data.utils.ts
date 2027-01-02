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
