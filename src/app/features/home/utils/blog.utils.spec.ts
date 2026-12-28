import { MAX_POST_CARDS } from '../constants/blog.constants';
import { BlogFilterOption, BlogSection, Post, PostCategory, PostView } from '../interfaces/post.interface';
import { getBlogSection } from './blog.utils';

const CATEGORIES: PostCategory[] = [
  { id: 'news', plural: 'News plural', singular: 'News singular' },
  { id: 'tutorials', plural: 'Tutorials plural', singular: 'Tutorials singular' },
  { id: 'notes', plural: 'Notes plural', singular: 'Notes singular' },
];

/**
 * Builds a made-up post with the given title and category and any other fields overridden.
 * @param title The post title.
 * @param category The post category.
 * @param extra Fields to add or override.
 * @returns The made-up post.
 */
function post(title: string, category: Post['category'] = 'news', extra: Partial<Post> = {}): Post {
  return { title, category, date: '1 Jan', minutes: 3, ...extra };
}

/**
 * Lists the titles of the given cards.
 * @param cards The resolved cards.
 * @returns Their titles, in order.
 */
function titles(cards: readonly PostView[] | undefined): string[] {
  return (cards ?? []).map((card: PostView) => card.title);
}

describe('getBlogSection', () => {
  it('returns null when there are no posts', () => {
    expect(getBlogSection([], CATEGORIES, '/blog', 'all')).toBeNull();
  });

  it('lists the all filter first and then every category in order with its plural, even without posts', () => {
    const section: BlogSection | null = getBlogSection([post('A', 'news')], CATEGORIES, '', 'all');

    expect(section?.filters.map((option: BlogFilterOption) => option.id)).toEqual(['all', ...CATEGORIES.map((category: PostCategory) => category.id)]);
    expect(section?.filters.slice(1).map((option: BlogFilterOption) => option.label)).toEqual(CATEGORIES.map((category: PostCategory) => category.plural));
    expect(section?.filters[0].label.trim()).not.toBe('');
  });

  it('presses only the active filter', () => {
    const posts: Post[] = [post('A')];

    expect(getBlogSection(posts, CATEGORIES, '', 'all')?.filters.map((option: BlogFilterOption) => option.pressed)).toEqual([true, false, false, false]);
    expect(getBlogSection(posts, CATEGORIES, '', 'tutorials')?.filters.map((option: BlogFilterOption) => option.pressed)).toEqual([false, false, true, false]);
  });

  it('features the first marked post and keeps the other marked ones as regular cards', () => {
    const posts: Post[] = [post('A'), post('B', 'news', { featured: true }), post('C', 'news', { featured: true })];

    const section: BlogSection | null = getBlogSection(posts, CATEGORIES, '', 'all');

    expect(section?.featured?.title).toBe('B');
    expect(titles(section?.cards)).toEqual(['A', 'C']);
  });

  it('shows every post as a regular card when none is marked', () => {
    const section: BlogSection | null = getBlogSection([post('A'), post('B', 'notes')], CATEGORIES, '', 'all');

    expect(section?.featured).toBeNull();
    expect(titles(section?.cards)).toEqual(['A', 'B']);
  });

  it('picks the featured post over the whole list and drops it, with nothing in its place, when the filter excludes it', () => {
    const posts: Post[] = [post('A', 'news', { featured: true }), post('B', 'tutorials', { featured: true }), post('C', 'tutorials')];

    const section: BlogSection | null = getBlogSection(posts, CATEGORIES, '', 'tutorials');

    expect(section?.featured).toBeNull();
    expect(titles(section?.cards)).toEqual(['B', 'C']);
  });

  it('keeps only the regular cards of the active filter, in order, up to the maximum', () => {
    const news: Post[] = Array.from({ length: MAX_POST_CARDS + 2 }, (_: unknown, index: number) => post(`N${index}`, 'news'));
    const posts: Post[] = [post('T', 'tutorials'), ...news];

    const section: BlogSection | null = getBlogSection(posts, CATEGORIES, '', 'news');

    expect(titles(section?.cards)).toEqual(news.slice(0, MAX_POST_CARDS).map((item: Post) => item.title));
  });

  it('is empty only when the filter leaves neither featured post nor cards', () => {
    const posts: Post[] = [post('A', 'news', { featured: true }), post('B', 'tutorials')];

    expect(getBlogSection(posts, CATEGORIES, '', 'notes')?.empty).toBe(true);
    expect(getBlogSection(posts, CATEGORIES, '', 'news')?.empty).toBe(false);
    expect(getBlogSection(posts, CATEGORIES, '', 'news')?.cards).toEqual([]);
    expect(getBlogSection(posts, CATEGORIES, '', 'all')?.empty).toBe(false);
  });

  it('labels the featured post with its trimmed eyebrow or, when it is missing, empty or blank, its singular category', () => {
    const cases: [string | undefined, string][] = [
      [' Every friday ', 'Every friday'],
      [undefined, 'Tutorials singular'],
      ['', 'Tutorials singular'],
      ['  \t', 'Tutorials singular'],
    ];

    for (const [eyebrow, expected] of cases) {
      expect(getBlogSection([post('A', 'tutorials', { featured: true, eyebrow })], CATEGORIES, '', 'all')?.featured?.label).toBe(expected);
    }
  });

  it('labels regular cards with their singular category and gives them no summary, even with an eyebrow and a summary', () => {
    const section: BlogSection | null = getBlogSection([post('A', 'notes', { eyebrow: 'Eyebrow', summary: 'Summary' })], CATEGORIES, '', 'all');

    expect(section?.cards[0].label).toBe('Notes singular');
    expect(section?.cards[0].summary).toBeNull();
  });

  it('returns a null summary when it is missing, empty or blank and trims it otherwise', () => {
    const cases: [string | undefined, string | null][] = [
      [undefined, null],
      ['', null],
      ['  ', null],
      [' Text ', 'Text'],
    ];

    for (const [summary, expected] of cases) {
      expect(getBlogSection([post('A', 'news', { featured: true, summary })], CATEGORIES, '', 'all')?.featured?.summary).toBe(expected);
    }
  });

  it('returns a null post address when it is missing, empty or blank and trims it otherwise, on both kinds of card', () => {
    const cases: [string | undefined, string | null][] = [
      [undefined, null],
      ['', null],
      [' \t', null],
      [' /blog/a ', '/blog/a'],
    ];

    for (const [url, expected] of cases) {
      const section: BlogSection | null = getBlogSection([post('A', 'news', { featured: true, url }), post('B', 'news', { url })], CATEGORIES, '', 'all');

      expect([section?.featured?.url, section?.cards[0].url]).toEqual([expected, expected]);
    }
  });

  it('builds the meta line as "date · N min"', () => {
    const section: BlogSection | null = getBlogSection([post('A', 'news', { featured: true, date: '2 Feb', minutes: 7 }), post('B', 'news', { date: '3 Mar', minutes: 12 })], CATEGORIES, '', 'all');

    expect(section?.featured?.meta).toBe('2 Feb · 7 min');
    expect(section?.cards[0].meta).toBe('3 Mar · 12 min');
  });

  it('returns a null all-posts address when it is empty or blank and trims it otherwise', () => {
    const posts: Post[] = [post('A')];

    expect(getBlogSection(posts, CATEGORIES, '', 'all')?.allPostsUrl).toBeNull();
    expect(getBlogSection(posts, CATEGORIES, '  \t', 'all')?.allPostsUrl).toBeNull();
    expect(getBlogSection(posts, CATEGORIES, ' /blog ', 'all')?.allPostsUrl).toBe('/blog');
  });

  it('does not modify its input', () => {
    const posts: Post[] = [post('A', 'news', { featured: true, eyebrow: ' E ', summary: ' S ', url: ' /a ' }), post('B', 'notes')];
    const categories: PostCategory[] = structuredClone(CATEGORIES);
    const snapshot: Post[] = structuredClone(posts);

    getBlogSection(posts, categories, ' /blog ', 'news');

    expect(posts).toEqual(snapshot);
    expect(categories).toEqual(CATEGORIES);
  });
});
