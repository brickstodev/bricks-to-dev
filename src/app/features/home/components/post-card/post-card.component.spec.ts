import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PostView } from '../../interfaces/post.interface';
import { PostCardComponent } from './post-card.component';

describe('PostCardComponent', () => {
  let fixture: ComponentFixture<PostCardComponent>;
  let element: HTMLElement;
  const POST: PostView = {
    title: 'Test post card',
    label: 'Test category',
    summary: 'A summary the card must not show.',
    meta: 'Test date · 5 min',
    url: null,
  };
  const LINKED_POST: PostView = { ...POST, url: '/test/post-card' };

  /**
   * Creates the component with the given post and waits for it to render.
   *
   * @param post The post the component receives.
   */
  async function render(post: PostView): Promise<void> {
    fixture = TestBed.createComponent(PostCardComponent);
    element = fixture.nativeElement;
    fixture.componentRef.setInput('post', post);
    await fixture.whenStable();
  }

  /**
   * Returns the text of an element with its whitespace collapsed.
   *
   * @param target The element to read.
   */
  function text(target: Element | null): string {
    return (target?.textContent ?? '').replace(/\s+/g, ' ').trim();
  }

  /**
   * Collects the values a stylesheet rule declares for a property on an element, split by media query.
   *
   * @param target The element whose matching rules are read.
   * @param property The CSS property to read.
   * @param query The media condition whose rules go in `inQuery`; rules inside other media queries are skipped.
   */
  function declared(target: Element, property: string, query = 'min-width: 1024px'): { outside: string[]; inQuery: string[] } {
    const result: { outside: string[]; inQuery: string[] } = { outside: [], inQuery: [] };
    /**
     * Walks the rules, recording the property of the matching ones.
     *
     * @param rules The rules to search.
     * @param inQuery Whether the rules are inside the requested media query.
     */
    const walk = (rules: CSSRuleList, inQuery: boolean): void => {
      for (const rule of Array.from(rules)) {
        if (rule instanceof CSSMediaRule) {
          if (rule.conditionText.includes(query)) walk(rule.cssRules, true);
        } else if (rule instanceof CSSStyleRule && !rule.selectorText.includes('::') && !rule.selectorText.includes(':has(') && target.matches(rule.selectorText)) {
          const value: string = rule.style.getPropertyValue(property);
          if (value !== '') (inQuery ? result.inQuery : result.outside).push(value);
        }
      }
    };
    Array.from(document.styleSheets).forEach((sheet: CSSStyleSheet) => walk(sheet.cssRules, false));
    return result;
  }

  /**
   * Returns the values a property takes in the top-level rules whose selector contains every given fragment.
   *
   * @param fragments Pieces the selector must contain, such as a class or a pseudo-class.
   * @param property The CSS property to read.
   */
  function declaredBySelector(fragments: string[], property: string): string[] {
    return Array.from(document.styleSheets)
      .flatMap((sheet: CSSStyleSheet) => Array.from(sheet.cssRules))
      .filter((rule: CSSRule): rule is CSSStyleRule => rule instanceof CSSStyleRule)
      .filter((rule: CSSStyleRule) => fragments.every((fragment: string) => rule.selectorText.includes(fragment)))
      .map((rule: CSSStyleRule) => rule.style.getPropertyValue(property))
      .filter((value: string) => value !== '');
  }

  it('renders the category, the title as an h3 and the meta line', async () => {
    await render(POST);
    expect(text(element.querySelector('.category'))).toBe(POST.label);
    expect(text(element.querySelector('h3'))).toBe(POST.title);
    expect(text(element.querySelector('.meta'))).toBe(POST.meta);
  });

  it('renders neither the summary nor any other paragraph', async () => {
    await render(POST);
    expect(element.querySelectorAll('p').length).toBe(2);
    expect(element.textContent).not.toContain(POST.summary);
  });

  it('renders no link without an address', async () => {
    await render(POST);
    expect(element.querySelector('a')).toBeNull();
    expect(text(element.querySelector('h3'))).toBe(POST.title);
  });

  it('renders a single same-tab link inside the h3 named by the title with an address', async () => {
    await render(LINKED_POST);
    const links: HTMLAnchorElement[] = Array.from(element.querySelectorAll('a'));
    expect(links.length).toBe(1);
    expect(links[0].parentElement?.tagName).toBe('H3');
    expect(text(links[0])).toBe(LINKED_POST.title);
    expect(links[0].getAttribute('href')).toBe(LINKED_POST.url);
    expect(links[0].hasAttribute('target')).toBe(false);
  });

  describe('styles', () => {
    beforeEach(async () => render(LINKED_POST));

    it('frames the card with the page background, default border, 14 px radius and 20/26 px padding', () => {
      const card: Element = element.querySelector('article') as Element;

      expect(declared(card, 'background-color').outside).toEqual(['var(--color-bg-page)']);
      expect(declared(card, 'border').outside).toEqual(['1px solid var(--color-border-default)']);
      expect(declared(card, 'border-radius').outside).toEqual(['14px']);
      expect(declared(card, 'padding')).toEqual({ outside: ['20px'], inQuery: ['26px'] });
      expect(declared(card, 'position').outside).toEqual(['relative']);
    });

    it('stacks the card in a full-height column with an 8/12 px gap', () => {
      const card: Element = element.querySelector('article') as Element;

      expect(declared(card, 'height').outside).toEqual(['100%']);
      expect(declared(card, 'display').outside).toEqual(['flex']);
      expect(declared(card, 'flex-direction').outside).toEqual(['column']);
      expect(declared(card, 'gap')).toEqual({ outside: ['8px'], inQuery: ['12px'] });
    });

    it('styles the category as uppercase mono text in the strong accent color', () => {
      const category: Element = element.querySelector('.category') as Element;

      expect(declared(category, 'font-family').outside).toEqual(['var(--font-mono), monospace']);
      expect(declared(category, 'font-size').outside).toEqual(['0.75rem']);
      expect(declared(category, 'line-height').outside).toEqual(['1.8']);
      expect(declared(category, 'text-transform').outside).toEqual(['uppercase']);
      expect(declared(category, 'color').outside).toEqual(['var(--color-text-accent-strong)']);
    });

    it('sizes the title 18 px, and 21 px from 1024 px, in the primary color', () => {
      const title: Element = element.querySelector('h3') as Element;

      expect(declared(title, 'font-size')).toEqual({ outside: ['1.125rem'], inQuery: ['1.3125rem'] });
      expect(declared(title, 'line-height').outside).toEqual(['1.25']);
      expect(declared(title, 'letter-spacing').outside).toEqual(['-0.01em']);
      expect(declared(title, 'color').outside).toEqual(['var(--color-text-primary)']);
    });

    it('styles the meta line as 13 px mono text in the muted color', () => {
      const meta: Element = element.querySelector('.meta') as Element;

      expect(declared(meta, 'font-family').outside).toEqual(['var(--font-mono), monospace']);
      expect(declared(meta, 'font-size').outside).toEqual(['0.8125rem']);
      expect(declared(meta, 'line-height').outside).toEqual(['1.8']);
      expect(declared(meta, 'color').outside).toEqual(['var(--color-text-muted)']);
    });

    it('stretches the title link over the whole card without its own color or underline', () => {
      const link: Element = element.querySelector('a') as Element;

      expect(declared(link, 'color').outside).toContainEqual('inherit');
      expect(declared(link, 'text-decoration').outside).toEqual(['none']);
      expect(declaredBySelector(['a', '::after'], 'position')).toEqual(['absolute']);
      expect(declaredBySelector(['a', '::after'], 'inset')).toEqual(['0px']);
      expect(declaredBySelector(['a', '::after'], 'content').map((value: string) => value.replace(/"/g, "'"))).toEqual(["''"]);
    });

    it('moves the focus ring to the whole card and changes the border on hover', () => {
      expect(declaredBySelector([' a', ':focus-visible'], 'outline-style')).toEqual(['none']);
      expect(declaredBySelector(['article', ':has(', ':focus-visible'], 'outline')).toEqual(['2px solid var(--color-focus-ring)']);
      expect(declaredBySelector(['article', ':has(', ':focus-visible'], 'outline-offset')).toEqual(['2px']);
      expect(declaredBySelector(['article', ':has(', ':hover'], 'border-color')).toEqual(['var(--color-border-strong)']);
    });
  });
});
