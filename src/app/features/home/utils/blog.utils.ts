import { ALL_FILTER_LABEL, MAX_POST_CARDS } from '../constants/blog.constants';
import { BlogFilterOption, BlogSection, Post, PostCategory, PostView } from '../interfaces/post.interface';
import { BlogFilter } from '../types/post-category.types';

/**
 * Resolves a post into what its card renders: label, trimmed summary and address or `null`, and the meta line.
 *
 * @param post The post as written in the data.
 * @param categories The categories, to find the singular of the post's one.
 * @param featured Whether the post is rendered as the featured card, the only one with eyebrow and summary.
 * @returns The resolved card.
 */
function toPostView(post: Post, categories: readonly PostCategory[], featured: boolean): PostView {
  const singular: string = categories.find((category: PostCategory) => category.id === post.category)?.singular ?? '';

  return {
    title: post.title,
    label: (featured && post.eyebrow?.trim()) || singular,
    summary: (featured && post.summary?.trim()) || null,
    meta: `${post.date} · ${post.minutes} min`,
    url: post.url?.trim() || null,
  };
}

/**
 * Tells whether a post belongs to the active filter.
 *
 * @param post The post to check.
 * @param filter The active filter.
 * @returns `true` for every post with "all", otherwise only for posts of that category.
 */
function matchesFilter(post: Post, filter: BlogFilter): boolean {
  return filter === 'all' || post.category === filter;
}

/**
 * Resolves the blog section for the active filter, without changing the input: the filter buttons, the first post
 * marked as featured over the whole list if it passes the filter, up to MAX_POST_CARDS regular cards of the filter in
 * their order, whether the filter left nothing, and the "see all" address trimmed or missing.
 *
 * @param posts The posts as written in the data, in display order.
 * @param categories The categories, in filter order.
 * @param allPostsUrl The address of the "see all posts" links.
 * @param filter The active filter.
 * @returns The resolved section, or `null` when there are no posts.
 */
export function getBlogSection(posts: readonly Post[], categories: readonly PostCategory[], allPostsUrl: string, filter: BlogFilter): BlogSection | null {
  if (posts.length === 0) {
    return null;
  }

  const filters: BlogFilterOption[] = [
    { id: 'all', label: ALL_FILTER_LABEL, pressed: filter === 'all' },
    ...categories.map((category: PostCategory) => ({ id: category.id, label: category.plural, pressed: filter === category.id })),
  ];
  const featuredIndex: number = posts.findIndex((post: Post) => post.featured);
  const featuredPost: Post | undefined = posts[featuredIndex];
  const featured: PostView | null = featuredPost && matchesFilter(featuredPost, filter) ? toPostView(featuredPost, categories, true) : null;
  const cards: PostView[] = posts
    .filter((post: Post, index: number) => index !== featuredIndex && matchesFilter(post, filter))
    .slice(0, MAX_POST_CARDS)
    .map((post: Post) => toPostView(post, categories, false));

  return { filters, featured, cards, empty: !featured && cards.length === 0, allPostsUrl: allPostsUrl.trim() || null };
}
