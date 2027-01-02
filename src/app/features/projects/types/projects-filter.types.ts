import { ProjectCategoryId } from '../../../core/types/project-category.types';

/**
 * Active filter of the projects page: a category or every project.
 */
export type ProjectsFilter = ProjectCategoryId | 'all';
