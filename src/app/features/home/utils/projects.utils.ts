import { Project } from '../../../core/interfaces/project.interface';
import { ProjectsSection } from '../interfaces/project.interface';

/**
 * Trims an address and treats an empty or blank one as missing.
 * @param url The address as written in the data.
 * @returns The trimmed address, or `null` when nothing is left.
 */
function cleanUrl(url: string): string | null {
  return url.trim() || null;
}

/**
 * Splits the projects into what the section renders, without changing the input: the first project marked as featured,
 * with `tags` and `points` always as arrays, the rest in their order, and the "see all" address trimmed or missing.
 * @param projects The projects as written in the data, in display order.
 * @param allProjectsUrl The address of the "see all projects" links.
 * @returns The resolved section, or `null` when there are no projects.
 */
export function getProjectsSection(projects: readonly Project[], allProjectsUrl: string): ProjectsSection | null {
  if (projects.length === 0) {
    return null;
  }

  const featuredIndex: number = projects.findIndex((project: Project) => project.featured);
  const featured: Project | null = featuredIndex === -1 ? null : projects[featuredIndex];

  return {
    featured: featured && { ...featured, tags: featured.tags ?? [], points: featured.points ?? [] },
    others: projects.filter((_: Project, index: number) => index !== featuredIndex),
    allProjectsUrl: cleanUrl(allProjectsUrl),
  };
}
