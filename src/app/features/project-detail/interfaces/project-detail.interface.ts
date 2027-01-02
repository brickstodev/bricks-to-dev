import { ProjectContactTexts } from '../../../core/interfaces/project-contact.interface';
import { Project, ProjectFact } from '../../../core/interfaces/project.interface';

/**
 * Fixed texts of the project detail page, as the author writes them.
 */
export interface ProjectDetailTexts {
  readonly breadcrumbLabel: string;
  readonly breadcrumbParent: string;
  readonly factLabels: { readonly role: string; readonly year: string; readonly stack: string; readonly platforms: string };
  readonly linkLabels: { readonly demo: string; readonly github: string; readonly appStore: string; readonly googlePlay: string };
  readonly previousLabel: string;
  readonly nextLabel: string;
  readonly contact: ProjectContactTexts;
}

/**
 * An external link of a project with its visible label and the button style it takes.
 */
export interface ProjectLink {
  readonly label: string;
  readonly url: string;
  readonly kind: 'primary' | 'secondary' | 'store';
}

/**
 * The name and page path of the previous or next project.
 */
export interface ProjectPagerLink {
  readonly name: string;
  readonly path: string;
}

/**
 * What the project detail page renders, already resolved: the project, its subtitle or `null`, its fact sheet,
 * its links with an address and its neighbours, `null` at either end.
 */
export interface ProjectDetailView {
  readonly project: Project;
  readonly subtitle: string | null;
  readonly facts: readonly ProjectFact[];
  readonly links: readonly ProjectLink[];
  readonly previous: ProjectPagerLink | null;
  readonly next: ProjectPagerLink | null;
}
