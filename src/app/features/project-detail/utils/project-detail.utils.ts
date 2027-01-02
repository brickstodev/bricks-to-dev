import { Project, ProjectFact } from '../../../core/interfaces/project.interface';
import { getProjectPages, getProjectPath } from '../../../core/utils/project-data.utils';
import { isExternalUrl } from '../../../core/utils/url.utils';
import { ProjectDetailTexts, ProjectDetailView, ProjectLink, ProjectPagerLink } from '../interfaces/project-detail.interface';

/**
 * Turns a project with a page into the link to it, or gives `null` when there is no project.
 *
 * @param project The neighbour project, if any.
 */
function toPagerLink(project: Project | undefined): ProjectPagerLink | null {
  const path: string | null = project === undefined ? null : getProjectPath(project);

  return project === undefined || path === null ? null : { name: project.name, path };
}

/**
 * Resolves the detail page of a project by its slug, without changing the input: the subtitle from the trimmed
 * summary or else the description, the trimmed role, year, stack and platforms without the empty ones, the links
 * with an http(s) address in demo, GitHub, App Store and Google Play order, and its neighbours without wrapping.
 *
 * @param projects The projects as written in the data, in display order.
 * @param slug The slug of the address, compared with capitals as they are.
 * @param texts The page texts, for the fact and link labels.
 * @returns The resolved page, or `null` when no project with a page has that slug.
 */
export function getProjectDetail(projects: readonly Project[], slug: string, texts: ProjectDetailTexts): ProjectDetailView | null {
  const pages: Project[] = getProjectPages(projects);
  const index: number = pages.findIndex((page: Project) => page.slug?.trim() === slug);

  if (index === -1) {
    return null;
  }

  const project: Project = pages[index];
  const subtitle: string = project.summary?.trim() || project.description?.trim() || '';
  const facts: ProjectFact[] = [
    { label: texts.factLabels.role, value: project.role?.trim() ?? '' },
    { label: texts.factLabels.year, value: project.year?.trim() ?? '' },
    { label: texts.factLabels.stack, value: project.stack?.trim() ?? '' },
    { label: texts.factLabels.platforms, value: project.platforms?.trim() ?? '' },
  ].filter((fact: ProjectFact) => fact.value !== '');
  const links: ProjectLink[] = (
    [
      { label: texts.linkLabels.demo, url: project.demoUrl?.trim() ?? '', kind: 'primary' },
      { label: texts.linkLabels.github, url: project.githubUrl?.trim() ?? '', kind: 'secondary' },
      { label: texts.linkLabels.appStore, url: project.appStoreUrl?.trim() ?? '', kind: 'store' },
      { label: texts.linkLabels.googlePlay, url: project.googlePlayUrl?.trim() ?? '', kind: 'store' },
    ] satisfies ProjectLink[]
  ).filter((link: ProjectLink) => link.url !== '' && isExternalUrl(link.url));

  return { project, subtitle: subtitle === '' ? null : subtitle, facts, links, previous: toPagerLink(pages[index - 1]), next: toPagerLink(pages[index + 1]) };
}
