import { FilterOption } from '../../../core/interfaces/filter-option.interface';
import { Project, ProjectFact } from '../../../core/interfaces/project.interface';
import { ProjectsFilter } from '../types/projects-filter.types';

/**
 * Texts of the projects page as the author writes them; the in-progress address may be empty.
 */
export interface ProjectsPageTexts {
  readonly eyebrow: string;
  readonly title: string;
  readonly intro: string;
  readonly allFilterLabel: string;
  readonly countSingular: string;
  readonly countPlural: string;
  readonly factLabels: { readonly role: string; readonly stack: string; readonly year: string };
  readonly inProgress: { readonly eyebrow: string; readonly text: string; readonly linkLabel: string; readonly url: string };
  readonly contact: { readonly prompt: string; readonly title: string; readonly text: string; readonly linkLabel: string };
}

/**
 * What the projects page renders for the active filter, already resolved: the filter buttons (empty when they would
 * not narrow anything), the featured project without points or `null`, its fact sheet, the rest and the count text.
 */
export interface ProjectsPageView {
  readonly filters: readonly FilterOption<ProjectsFilter>[];
  readonly featured: Project | null;
  readonly facts: readonly ProjectFact[];
  readonly others: readonly Project[];
  readonly count: string;
}
