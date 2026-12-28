import { BlogFilter, PostCategoryId } from '../types/post-category.types';

/**
 * A blog category as the author writes it: the plural names its filter and the singular labels its cards.
 */
export interface PostCategory {
  readonly id: PostCategoryId;
  readonly plural: string;
  readonly singular: string;
}

/**
 * A blog post as the author writes it in the data. `eyebrow` and `summary` are only rendered on the featured post;
 * `date` is shown as written.
 */
export interface Post {
  readonly title: string;
  readonly category: PostCategoryId;
  readonly date: string;
  readonly minutes: number;
  readonly featured?: boolean;
  readonly eyebrow?: string;
  readonly summary?: string;
  readonly url?: string;
}

/**
 * A post card already resolved for rendering: `label` is the eyebrow or the singular category, `meta` is
 * "date · N min", and `summary` and `url` come trimmed or `null`.
 */
export interface PostView {
  readonly title: string;
  readonly label: string;
  readonly summary: string | null;
  readonly meta: string;
  readonly url: string | null;
}

/**
 * A filter button of the blog section, with its text and whether it is the active one.
 */
export interface BlogFilterOption {
  readonly id: BlogFilter;
  readonly label: string;
  readonly pressed: boolean;
}

/**
 * What the blog section renders, already resolved: filters, featured post, cards, whether the filter left it
 * empty and the "see all" address or `null`.
 */
export interface BlogSection {
  readonly filters: readonly BlogFilterOption[];
  readonly featured: PostView | null;
  readonly cards: readonly PostView[];
  readonly empty: boolean;
  readonly allPostsUrl: string | null;
}
