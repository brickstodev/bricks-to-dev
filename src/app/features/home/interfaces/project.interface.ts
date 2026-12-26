/**
 * A project as the author writes it in the data. Only the name is required; `image` is a path of the own domain
 * and `points` go without the bullet, which the CSS adds.
 */
export interface Project {
  readonly name: string;
  readonly featured?: boolean;
  readonly image?: string;
  readonly imageText?: string;
  readonly meta?: string;
  readonly description?: string;
  readonly tags?: readonly string[];
  readonly points?: readonly string[];
}

/**
 * What the projects section renders, already resolved: the featured project (with `tags` and `points` always as
 * arrays), the rest in their order and the "see all" address or `null`.
 */
export interface ProjectsSection {
  readonly featured: Project | null;
  readonly others: readonly Project[];
  readonly allProjectsUrl: string | null;
}
