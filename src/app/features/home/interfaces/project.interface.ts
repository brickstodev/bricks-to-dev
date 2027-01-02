import { Project } from '../../../core/interfaces/project.interface';

/**
 * What the projects section renders, already resolved: the featured project (with `tags` and `points` always as
 * arrays), the rest in their order and the "see all" address or `null`.
 */
export interface ProjectsSection {
  readonly featured: Project | null;
  readonly others: readonly Project[];
  readonly allProjectsUrl: string | null;
}
