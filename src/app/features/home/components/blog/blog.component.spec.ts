import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ALL_POSTS_URL, POST_CATEGORIES, POSTS } from '../../constants/blog.constants';
import { BlogSection, Post, PostCategory, PostView } from '../../interfaces/post.interface';
import { getBlogSection } from '../../utils/blog.utils';
import { BlogComponent } from './blog.component';

const EMPTY_MESSAGE = 'Todavía no hay entradas de esta categoría.';

/**
 * Collects the value of a property in every style rule that matches an element, with the media query that wraps it or `null` outside any.
 * @param target The element the rules must match.
 * @param property The CSS property to read.
 */
function declarations(target: Element, property: string): { value: string; media: string | null }[] {
  /**
   * Walks a rule list and its media rules looking for matching declarations.
   * @param rules The rules to search.
   * @param media The media query that wraps the rules.
   */
  const collect = (rules: CSSRuleList, media: string | null): { value: string; media: string | null }[] =>
    Array.from(rules).flatMap((rule: CSSRule): { value: string; media: string | null }[] => {
      if (rule instanceof CSSMediaRule) return collect(rule.cssRules, rule.media.mediaText);
      const value: string = rule instanceof CSSStyleRule && target.matches(rule.selectorText) ? rule.style.getPropertyValue(property) : '';
      return value !== '' ? [{ value, media }] : [];
    });
  return Array.from(document.styleSheets).flatMap((sheet: CSSStyleSheet) => collect(sheet.cssRules, null));
}

const DESKTOP = '(min-width: 1024px)';

describe('BlogComponent', () => {
  let fixture: ComponentFixture<BlogComponent>;
  let element: HTMLElement;
  const CATEGORIES: readonly PostCategory[] = [
    { id: 'news', plural: 'Test news', singular: 'Test news item' },
    { id: 'tutorials', plural: 'Test tutorials', singular: 'Test tutorial' },
    { id: 'notes', plural: 'Test notes', singular: 'Test note' },
  ];
  const POSTS_DATA: readonly Post[] = [
    { title: 'Featured test post', category: 'news', date: 'Day one', minutes: 3, featured: true },
    { title: 'Tutorial test post', category: 'tutorials', date: 'Day two', minutes: 5 },
    { title: 'News test post', category: 'news', date: 'Day three', minutes: 1 },
  ];

  /**
   * Creates the component, optionally replacing its protected data before the first render, and waits for it.
   *
   * @param data The data to render instead of the real one, when given.
   * @param data.POSTS The posts.
   * @param data.POST_CATEGORIES The categories.
   * @param data.ALL_POSTS_URL The "see all posts" address.
   */
  async function render(data?: { POSTS?: readonly Post[]; POST_CATEGORIES?: readonly PostCategory[]; ALL_POSTS_URL?: string }): Promise<void> {
    fixture = TestBed.createComponent(BlogComponent);
    element = fixture.nativeElement;
    if (data) {
      Object.assign(fixture.componentInstance, data);
    }
    await fixture.whenStable();
  }

  /**
   * Returns the filter buttons in DOM order.
   */
  function buttons(): HTMLButtonElement[] {
    return Array.from(element.querySelectorAll('app-filter-pills button'));
  }

  /**
   * Returns the titles of the featured post and the cards, in DOM order.
   */
  function titles(): { featured: string[]; cards: string[] } {
    /**
     * Reads the trimmed text of every element that matches a selector.
     *
     * @param selector The selector of the title elements.
     */
    const read = (selector: string): string[] => Array.from(element.querySelectorAll(selector)).map((title: Element) => title.textContent?.trim() ?? '');
    return { featured: read('app-featured-post h3'), cards: read('ul.cards > li > app-post-card h3') };
  }

  /**
   * Returns the live region of the section.
   */
  function status(): HTMLElement | null {
    return element.querySelector('[role="status"]');
  }

  /**
   * Clicks the filter button at a position and waits for the change to render.
   *
   * @param index The position of the button among the filters.
   */
  async function choose(index: number): Promise<void> {
    buttons()[index].click();
    await fixture.whenStable();
  }

  /**
   * Lists the titles a resolved section renders, featured first and then the cards.
   *
   * @param section The resolved section.
   */
  function expectedTitles(section: BlogSection | null): { featured: string[]; cards: string[] } {
    return { featured: section?.featured ? [section.featured.title] : [], cards: section?.cards.map((card: PostView) => card.title) ?? [] };
  }

  describe('with the data', () => {
    const expected: BlogSection | null = getBlogSection(POSTS, POST_CATEGORIES, ALL_POSTS_URL, 'all');

    beforeEach(async () => {
      await render();
    });

    it('renders a section with the "blog" anchor labelled by its "Diario de obra" heading', () => {
      const sections: NodeListOf<HTMLElement> = element.querySelectorAll('section');
      const heading: HTMLHeadingElement | null = element.querySelector('h2');

      expect(sections.length).toBe(expected ? 1 : 0);
      expect(sections[0].id).toBe('blog');
      expect(heading?.textContent?.trim()).toBe('Diario de obra');
      expect(heading?.id).not.toBe('');
      expect(sections[0].getAttribute('aria-labelledby')).toBe(heading?.id);
    });

    it('renders the "03 · Blog" eyebrow', () => {
      expect(element.querySelector('section .eyebrow')?.textContent?.trim()).toBe('03 · Blog');
    });

    it('renders the filters, featured post and cards of the "all" filter', () => {
      expect(buttons().map((button: HTMLButtonElement) => button.textContent?.trim())).toEqual(expected?.filters.map((option) => option.label));
      expect(buttons().map((button: HTMLButtonElement) => button.getAttribute('aria-pressed'))).toEqual(expected?.filters.map((option) => String(option.pressed)));
      expect(titles()).toEqual(expectedTitles(expected));
    });

    it('names the filter group for screen readers', () => {
      expect(element.querySelector('app-filter-pills [role="group"]')?.getAttribute('aria-label')).toBe('Filtrar entradas por categoría');
    });

    it('renders an empty live region on load', () => {
      expect(status()).not.toBeNull();
      expect(status()?.matches(':empty')).toBe(true);
      expect(status()?.textContent).toBe('');
    });

    it('renders one "see all" link per position only when the data has an address', () => {
      expect(element.querySelectorAll('a.all').length).toBe(expected?.allPostsUrl ? 2 : 0);
    });

    it('has no h1, scripts or iframes', () => {
      expect(element.querySelectorAll('h1, script, iframe').length).toBe(0);
    });
  });

  it('renders nothing without posts', async () => {
    await render({ POSTS: [] });

    expect(element.children.length).toBe(0);
  });

  it('renders the cards in a list', async () => {
    await render({ POSTS: POSTS_DATA, POST_CATEGORIES: CATEGORIES });

    expect(element.querySelector('ul.cards')?.getAttribute('role')).toBe('list');
    expect(titles()).toEqual(expectedTitles(getBlogSection(POSTS_DATA, CATEGORIES, '', 'all')));
  });

  it('updates the pressed button and the posts when a filter is clicked, keeping the focus on it', async () => {
    await render({ POSTS: POSTS_DATA, POST_CATEGORIES: CATEGORIES });
    const tutorials: HTMLButtonElement = buttons()[2];
    tutorials.scrollIntoView = vi.fn();
    tutorials.focus();

    await choose(2);

    const section: BlogSection | null = getBlogSection(POSTS_DATA, CATEGORIES, '', 'tutorials');
    expect(buttons().map((button: HTMLButtonElement) => button.getAttribute('aria-pressed'))).toEqual(section?.filters.map((option) => String(option.pressed)));
    expect(titles()).toEqual(expectedTitles(section));
    expect(titles().featured).toEqual([]);
    expect(buttons()[2]).toBe(tutorials);
    expect(document.activeElement).toBe(tutorials);
    expect(status()?.matches(':empty')).toBe(true);
    expect(status()?.textContent).toBe('');
  });

  it('announces the empty message in the live region for a category without posts, and clears it after', async () => {
    await render({ POSTS: POSTS_DATA, POST_CATEGORIES: CATEGORIES });

    await choose(3);

    expect(getBlogSection(POSTS_DATA, CATEGORIES, '', 'notes')?.empty).toBe(true);
    expect(status()?.textContent?.trim()).toBe(EMPTY_MESSAGE);
    expect(titles()).toEqual({ featured: [], cards: [] });
    expect(element.querySelector('ul.cards')).toBeNull();

    await choose(0);

    expect(status()?.matches(':empty')).toBe(true);
    expect(status()?.textContent).toBe('');
    expect(titles()).toEqual(expectedTitles(getBlogSection(POSTS_DATA, CATEGORIES, '', 'all')));
  });

  it('renders neither message nor card list when only the featured post is left', async () => {
    await render({ POSTS: [POSTS_DATA[0], POSTS_DATA[1]], POST_CATEGORIES: CATEGORIES });

    await choose(1);

    expect(titles()).toEqual({ featured: [POSTS_DATA[0].title], cards: [] });
    expect(element.querySelector('ul.cards')).toBeNull();
    expect(status()?.matches(':empty')).toBe(true);
    expect(status()?.textContent).toBe('');
  });

  it('renders no "see all" link without an address', async () => {
    await render({ POSTS: POSTS_DATA, POST_CATEGORIES: CATEGORIES, ALL_POSTS_URL: '' });

    expect(element.querySelectorAll('a').length).toBe(0);
  });

  it('renders two "see all" links with the same address, one in the heading and one closing the section after the live region', async () => {
    await render({ POSTS: POSTS_DATA, POST_CATEGORIES: CATEGORIES, ALL_POSTS_URL: ' /blog ' });

    const section: HTMLElement | null = element.querySelector('section');
    const links: HTMLAnchorElement[] = Array.from(element.querySelectorAll('a.all'));
    const top: HTMLAnchorElement | null = element.querySelector('.heading > a.all.top');
    const bottom: HTMLAnchorElement | null = element.querySelector('section > a.all.bottom');

    expect(links.length).toBe(2);
    expect(links.map((link: HTMLAnchorElement) => link.getAttribute('href'))).toEqual(['/blog', '/blog']);
    expect(links.every((link: HTMLAnchorElement) => !link.hasAttribute('target'))).toBe(true);
    expect(top?.previousElementSibling?.querySelector('h2')).not.toBeNull();
    expect(section?.lastElementChild).toBe(bottom);
    expect(bottom?.previousElementSibling).toBe(status());
    expect(links.map((link: HTMLAnchorElement) => link.textContent?.replace(/\s+/g, ' ').trim())).toEqual(['Ver todas las entradas →', 'Ver todas las entradas →']);
    expect(links.map((link: HTMLAnchorElement) => link.querySelector('[aria-hidden="true"]')?.textContent?.trim())).toEqual(['→', '→']);
  });

  describe('styles', () => {
    let section: Element;

    beforeEach(async () => {
      await render({ POSTS: POSTS_DATA, POST_CATEGORIES: CATEGORIES, ALL_POSTS_URL: '/blog' });
      section = element.querySelector('section') as Element;
    });

    it('draws a surface band with default borders above and below', () => {
      expect(declarations(section, 'background-color')).toEqual([{ value: 'var(--color-bg-surface)', media: null }]);
      expect(declarations(section, 'border-block')).toEqual([{ value: '1px solid var(--color-border-default)', media: null }]);
    });

    it('pads the band 56 px vertically, 88 px from 1024 px, and uses the page gutter inline', () => {
      expect(declarations(section, 'padding-block')).toEqual([
        { value: '56px', media: null },
        { value: '88px', media: DESKTOP },
      ]);
      expect(declarations(section, 'padding-inline')).toEqual([{ value: 'var(--page-gutter)', media: null }]);
    });

    it('stacks the blocks in a column 20 px apart, 32 px from 1024 px', () => {
      expect(declarations(section, 'display')).toEqual([{ value: 'flex', media: null }]);
      expect(declarations(section, 'flex-direction')).toEqual([{ value: 'column', media: null }]);
      expect(declarations(section, 'gap')).toEqual([
        { value: '20px', media: null },
        { value: '32px', media: DESKTOP },
      ]);
    });

    it('lays the heading in a row aligned to the bottom only from 1024 px', () => {
      const heading: Element = element.querySelector('.heading') as Element;

      expect(declarations(heading, 'display')).toEqual([{ value: 'flex', media: DESKTOP }]);
      expect(declarations(heading, 'justify-content')).toEqual([{ value: 'space-between', media: DESKTOP }]);
      expect(declarations(heading, 'align-items')).toEqual([{ value: 'flex-end', media: DESKTOP }]);
    });

    it('sets the eyebrow and the heading with the section heading mixins', () => {
      const eyebrow: Element = element.querySelector('.eyebrow') as Element;
      const heading: Element = element.querySelector('h2') as Element;

      expect(declarations(eyebrow, 'font-family')).toEqual([{ value: 'var(--font-mono), monospace', media: null }]);
      expect(declarations(eyebrow, 'font-size')).toEqual([
        { value: '0.75rem', media: null },
        { value: 'var(--font-size-eyebrow)', media: DESKTOP },
      ]);
      expect(declarations(eyebrow, 'text-transform')).toEqual([{ value: 'uppercase', media: null }]);
      expect(declarations(eyebrow, 'color')).toEqual([{ value: 'var(--color-text-muted)', media: null }]);
      expect(declarations(heading, 'font-size')).toEqual([
        { value: '1.875rem', media: null },
        { value: '2.75rem', media: DESKTOP },
      ]);
      expect(declarations(heading, 'margin-top')).toEqual([
        { value: '8px', media: null },
        { value: '10px', media: DESKTOP },
      ]);
    });

    it('hides the top link outside the desktop media query and the bottom link inside it', () => {
      const top: Element = element.querySelector('.all.top') as Element;
      const bottom: Element = element.querySelector('.all.bottom') as Element;

      expect(declarations(top, 'display')).toContainEqual({ value: 'none', media: null });
      expect(declarations(top, 'display')).not.toContainEqual({ value: 'none', media: DESKTOP });
      expect(declarations(bottom, 'display')).toContainEqual({ value: 'none', media: DESKTOP });
      expect(declarations(bottom, 'display')).not.toContainEqual({ value: 'none', media: null });
      expect(declarations(bottom, 'align-self')).toEqual([{ value: 'flex-start', media: null }]);
    });

    it('sets both links in semibold accent text at 15 px, 16 px from 1024 px, without underline and at least 24 px tall', () => {
      for (const link of Array.from(element.querySelectorAll('a.all'))) {
        expect(declarations(link, 'color')).toContainEqual({ value: 'var(--color-text-accent)', media: null });
        expect(declarations(link, 'font-weight')).toEqual([{ value: '600', media: null }]);
        expect(declarations(link, 'font-size')).toEqual([
          { value: '0.9375rem', media: null },
          { value: '1rem', media: DESKTOP },
        ]);
        expect(declarations(link, 'text-decoration')).toEqual([{ value: 'none', media: null }]);
        expect(declarations(link, 'min-height')).toEqual([{ value: '24px', media: null }]);
        expect(declarations(link, 'display')).toContainEqual({ value: 'inline-flex', media: null });
        expect(declarations(link, 'column-gap')).toEqual([{ value: '0.25em', media: null }]);
      }
    });

    it('lays the cards in one column 20 px apart, three equal columns 24 px apart from 1024 px', () => {
      const cards: Element = element.querySelector('ul.cards') as Element;

      expect(declarations(cards, 'display')).toEqual([{ value: 'grid', media: null }]);
      expect(declarations(cards, 'grid-template-columns')).toEqual([
        { value: 'minmax(0px, 1fr)', media: null },
        { value: 'repeat(3, minmax(0px, 1fr))', media: DESKTOP },
      ]);
      expect(declarations(cards, 'gap')).toEqual([
        { value: '20px', media: null },
        { value: '24px', media: DESKTOP },
      ]);
    });

    it('hides the empty live region visually without removing it, and shows the message in 16 px muted text', () => {
      const region: Element = status() as Element;

      expect(region.matches(':empty')).toBe(true);
      expect(declarations(region, 'position')).toEqual([{ value: 'absolute', media: null }]);
      expect(declarations(region, 'width')).toEqual([{ value: '1px', media: null }]);
      expect(declarations(region, 'height')).toEqual([{ value: '1px', media: null }]);
      expect(declarations(region, 'clip-path')).toEqual([{ value: 'inset(50%)', media: null }]);
      expect(declarations(region, 'display')).toEqual([]);
      expect(declarations(region, 'font-size')).toEqual([{ value: '1rem', media: null }]);
      expect(declarations(region, 'color')).toContainEqual({ value: 'var(--color-text-muted)', media: null });
    });
  });
});
