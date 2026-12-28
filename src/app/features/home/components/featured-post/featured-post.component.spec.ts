import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PostView } from '../../interfaces/post.interface';
import { FeaturedPostComponent } from './featured-post.component';

describe('FeaturedPostComponent', () => {
  let fixture: ComponentFixture<FeaturedPostComponent>;
  let element: HTMLElement;
  const POST: PostView = {
    title: 'Test featured post',
    label: 'Test label',
    summary: 'A test summary.',
    meta: 'Test date · 3 min',
    url: null,
  };
  const LINKED_POST: PostView = { ...POST, url: '/test/featured-post' };

  /**
   * Creates the component with the given post and waits for it to render.
   *
   * @param post The post the component receives.
   */
  async function render(post: PostView): Promise<void> {
    fixture = TestBed.createComponent(FeaturedPostComponent);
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

  it('renders the label, the title as an h3, the summary and the meta line', async () => {
    await render(POST);
    expect(text(element.querySelector('.label'))).toBe(POST.label);
    expect(text(element.querySelector('h3'))).toBe(POST.title);
    expect(text(element.querySelector('.summary'))).toBe(POST.summary);
    expect(text(element.querySelector('.meta'))).toBe(POST.meta);
  });

  it('renders no summary paragraph without a summary', async () => {
    await render({ ...POST, summary: null });
    expect(element.querySelector('.summary')).toBeNull();
    expect(element.querySelectorAll('p').length).toBe(2);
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

    it('frames the card with the inverse background and border, 16 px radius and 24/40 px padding', () => {
      const card: Element = element.querySelector('article') as Element;

      expect(declared(card, 'background-color').outside).toEqual(['var(--color-bg-inverse)']);
      expect(declared(card, 'border').outside).toEqual(['1px solid var(--color-border-inverse)']);
      expect(declared(card, 'border-radius').outside).toEqual(['16px']);
      expect(declared(card, 'padding')).toEqual({ outside: ['24px'], inQuery: ['40px'] });
      expect(declared(card, 'position').outside).toEqual(['relative']);
    });

    it('stacks the card in a 12 px column, and lays it out as a bottom-aligned row from 1024 px', () => {
      const card: Element = element.querySelector('article') as Element;
      const content: Element = element.querySelector('.text') as Element;
      const meta: Element = element.querySelector('.meta') as Element;

      expect(declared(card, 'display').outside).toEqual(['flex']);
      expect(declared(card, 'flex-direction')).toEqual({ outside: ['column'], inQuery: ['row'] });
      expect(declared(card, 'gap')).toEqual({ outside: ['12px'], inQuery: ['24px'] });
      expect(declared(card, 'justify-content').inQuery).toEqual(['space-between']);
      expect(declared(card, 'align-items').inQuery).toEqual(['flex-end']);
      expect(declared(content, 'flex').inQuery).toEqual(['0 1 720px']);
      expect(declared(content, 'min-width').outside).toEqual(['0px']);
      expect(declared(content, 'gap')).toEqual({ outside: ['12px'], inQuery: ['14px'] });
      expect(declared(meta, 'flex').inQuery).toEqual(['0 0 auto']);
      expect(declared(meta, 'white-space')).toEqual({ outside: [], inQuery: ['nowrap'] });
    });

    it('styles the label as uppercase mono text in the prompt color', () => {
      const label: Element = element.querySelector('.label') as Element;

      expect(declared(label, 'font-family').outside).toEqual(['var(--font-mono), monospace']);
      expect(declared(label, 'font-size')).toEqual({ outside: ['0.75rem'], inQuery: ['0.8125rem'] });
      expect(declared(label, 'line-height').outside).toEqual(['1.4']);
      expect(declared(label, 'letter-spacing').outside).toEqual(['0.06em']);
      expect(declared(label, 'text-transform').outside).toEqual(['uppercase']);
      expect(declared(label, 'color').outside).toEqual(['var(--color-code-prompt)']);
    });

    it('sizes the title 24 px, and 34 px from 1024 px, in the on-inverse color', () => {
      const title: Element = element.querySelector('h3') as Element;

      expect(declared(title, 'font-size')).toEqual({ outside: ['1.5rem'], inQuery: ['2.125rem'] });
      expect(declared(title, 'line-height')).toEqual({ outside: ['1.18'], inQuery: ['1.15'] });
      expect(declared(title, 'letter-spacing').outside).toEqual(['-0.035em']);
      expect(declared(title, 'color').outside).toEqual(['var(--color-text-on-inverse)']);
    });

    it('sizes the summary and the meta line with their tokens', () => {
      const summary: Element = element.querySelector('.summary') as Element;
      const meta: Element = element.querySelector('.meta') as Element;

      expect(declared(summary, 'font-size')).toEqual({ outside: ['0.9375rem'], inQuery: ['1.0625rem'] });
      expect(declared(summary, 'line-height').outside).toEqual(['1.6']);
      expect(declared(summary, 'color').outside).toEqual(['var(--color-text-on-inverse-muted)']);
      expect(declared(meta, 'font-family').outside).toEqual(['var(--font-mono), monospace']);
      expect(declared(meta, 'font-size')).toEqual({ outside: ['0.8125rem'], inQuery: ['0.875rem'] });
      expect(declared(meta, 'line-height').outside).toEqual(['1.8']);
      expect(declared(meta, 'color').outside).toEqual(['var(--color-code-comment)']);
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
