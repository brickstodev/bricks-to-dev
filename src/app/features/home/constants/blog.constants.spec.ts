import { isValidUrl } from '../../../core/utils/url.utils';
import { Post, PostCategory } from '../interfaces/post.interface';
import { PostCategoryId } from '../types/post-category.types';
import { ALL_POSTS_URL, MAX_POST_CARDS, POST_CATEGORIES, POSTS } from './blog.constants';

/**
 * Tells whether a value is a string with some text once trimmed.
 *
 * @param value Value to check.
 */
function isFilled(value: unknown): boolean {
  return typeof value === 'string' && value.trim() !== '';
}

describe('POST_CATEGORIES', () => {
  it('has at least one category and no repeated ids', () => {
    expect(POST_CATEGORIES.length).toBeGreaterThan(0);
    expect(new Set(POST_CATEGORIES.map((category: PostCategory) => category.id)).size).toBe(POST_CATEGORIES.length);
  });

  it('gives every category a plural and a singular that are not empty once trimmed', () => {
    expect(POST_CATEGORIES.every((category: PostCategory) => isFilled(category.plural) && isFilled(category.singular))).toBe(true);
  });
});

describe('POSTS', () => {
  const categoryIds: readonly PostCategoryId[] = POST_CATEGORIES.map((category: PostCategory) => category.id);

  it('gives every post a title and a date that are not empty once trimmed', () => {
    expect(POSTS.every((post: Post) => isFilled(post.title) && isFilled(post.date))).toBe(true);
  });

  it('puts every post in a category of the list', () => {
    expect(POSTS.every((post: Post) => categoryIds.includes(post.category))).toBe(true);
  });

  it('gives every post a whole and positive number of reading minutes', () => {
    expect(POSTS.every((post: Post) => Number.isInteger(post.minutes) && post.minutes > 0)).toBe(true);
  });

  it('uses empty, internal or http(s) addresses', () => {
    const urls: string[] = POSTS.flatMap((post: Post) => (post.url === undefined ? [] : [post.url]));

    expect(urls.every((url: string) => isValidUrl(url))).toBe(true);
  });
});

describe('ALL_POSTS_URL', () => {
  it('is an empty, internal or http(s) address', () => {
    expect(isValidUrl(ALL_POSTS_URL)).toBe(true);
  });
});

describe('MAX_POST_CARDS', () => {
  it('is a whole and positive number', () => {
    expect(Number.isInteger(MAX_POST_CARDS) && MAX_POST_CARDS > 0).toBe(true);
  });
});
