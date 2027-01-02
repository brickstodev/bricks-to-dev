import { ProjectCategoryId } from '../types/project-category.types';

/**
 * A project as the author writes it in the data. Only the name is required; `image` is a path of the own domain
 * and `points` go without the bullet, which the CSS adds. `year` is text so it can hold a placeholder.
 * The demo, GitHub and store addresses are http(s) or empty, and an empty one shows no button.
 */
export interface Project {
  readonly name: string;
  readonly slug?: string;
  readonly featured?: boolean;
  readonly categories?: readonly ProjectCategoryId[];
  readonly image?: string;
  readonly imageText?: string;
  readonly meta?: string;
  readonly description?: string;
  readonly tags?: readonly string[];
  readonly points?: readonly string[];
  readonly role?: string;
  readonly stack?: string;
  readonly year?: string;
  readonly summary?: string;
  readonly platforms?: string;
  readonly demoUrl?: string;
  readonly githubUrl?: string;
  readonly appStoreUrl?: string;
  readonly googlePlayUrl?: string;
}

/**
 * A project category with its visible label.
 */
export interface ProjectCategory {
  readonly id: ProjectCategoryId;
  readonly label: string;
}

/**
 * A label and value pair of the featured project's fact sheet.
 */
export interface ProjectFact {
  readonly label: string;
  readonly value: string;
}
