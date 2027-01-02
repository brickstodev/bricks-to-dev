import { Signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProjectsPageTexts } from '../../interfaces/projects-page.interface';
import { InProgressComponent } from './in-progress.component';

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
      } else if (rule instanceof CSSStyleRule && !rule.selectorText.includes('::') && target.matches(rule.selectorText)) {
        const value: string = rule.style.getPropertyValue(property);
        if (value !== '') (inQuery ? result.inQuery : result.outside).push(value);
      }
    }
  };
  Array.from(document.styleSheets).forEach((sheet: CSSStyleSheet) => walk(sheet.cssRules, false));
  return result;
}

describe('InProgressComponent', () => {
  let fixture: ComponentFixture<InProgressComponent>;
  let element: HTMLElement;
  const TEXTS: ProjectsPageTexts['inProgress'] = { eyebrow: 'Test eyebrow', text: 'Test next project', linkLabel: 'Test follow', url: 'https://example.com/log' };

  /**
   * Creates the component with the given texts and waits for it to render.
   *
   * @param texts The in-progress texts the component receives.
   */
  async function render(texts: ProjectsPageTexts['inProgress']): Promise<void> {
    fixture = TestBed.createComponent(InProgressComponent);
    element = fixture.nativeElement;
    fixture.componentRef.setInput('texts', texts);
    await fixture.whenStable();
  }

  it('renders the eyebrow and the text as paragraphs, not headings', async () => {
    await render(TEXTS);

    expect(element.querySelector('.in-progress p.eyebrow')?.textContent?.trim()).toBe(TEXTS.eyebrow);
    expect(element.querySelector('.in-progress p.text')?.textContent?.trim()).toBe(TEXTS.text);
    expect(element.querySelector('h1, h2, h3, h4, h5, h6')).toBeNull();
  });

  it('exposes the text and the address already trimmed and renders them as they are', async () => {
    await render({ ...TEXTS, text: `  ${TEXTS.text}  `, url: ` ${TEXTS.url} ` });
    const component: { text: Signal<string>; url: Signal<string> } = fixture.componentInstance as unknown as { text: Signal<string>; url: Signal<string> };

    expect(component.text()).toBe(TEXTS.text);
    expect(component.url()).toBe(TEXTS.url);
    expect(element.querySelector('p.text')?.textContent).toBe(TEXTS.text);
    expect(element.querySelector('a.button')?.getAttribute('href')).toBe(TEXTS.url);
  });

  it('renders nothing without text', async () => {
    await render({ ...TEXTS, text: '   ' });

    expect(element.querySelector('.in-progress')).toBeNull();
  });

  it('renders no link without an address', async () => {
    await render({ ...TEXTS, url: '  ' });

    expect(element.querySelector('.in-progress')).not.toBeNull();
    expect(element.querySelector('a')).toBeNull();
  });

  it('links to the data address in the same tab, with a hidden arrow', async () => {
    await render(TEXTS);
    const link: HTMLAnchorElement | null = element.querySelector('a.button');

    expect(link?.getAttribute('href')).toBe(TEXTS.url);
    expect(link?.hasAttribute('target')).toBe(false);
    expect(link?.textContent?.replace(/\s+/g, ' ').trim()).toBe(`${TEXTS.linkLabel} →`);
    expect(link?.querySelector('[aria-hidden="true"]')?.textContent?.trim()).toBe('→');
  });

  describe('styles', () => {
    beforeEach(async () => render(TEXTS));

    it('frames the block with a dashed strong border, the page background and a 16 px radius', () => {
      const block: Element = element.querySelector('.in-progress') as Element;

      expect(declared(block, 'border').outside).toEqual(['1px dashed var(--color-border-strong)']);
      expect(declared(block, 'border-radius').outside).toEqual(['16px']);
      expect(declared(block, 'background-color').outside).toEqual(['var(--color-bg-page)']);
    });

    it('stacks the block 10 px apart with 22 × 20 px padding, and spreads it in a row with 28 × 32 px from 1024 px', () => {
      const block: Element = element.querySelector('.in-progress') as Element;

      expect(declared(block, 'display').outside).toEqual(['flex']);
      expect(declared(block, 'flex-direction')).toEqual({ outside: ['column'], inQuery: ['row'] });
      expect(declared(block, 'gap').outside).toEqual(['10px']);
      expect(declared(block, 'padding')).toEqual({ outside: ['22px 20px'], inQuery: ['28px 32px'] });
      expect(declared(block, 'justify-content').inQuery).toEqual(['space-between']);
    });

    it('keeps the eyebrow and the text 10 px apart, 6 px from 1024 px', () => {
      expect(declared(element.querySelector('.copy') as Element, 'gap')).toEqual({ outside: ['10px'], inQuery: ['6px'] });
    });

    it('sets the text in ExtraBold 18 px, 22 px from 1024 px, with a 1.25 line height', () => {
      const text: Element = element.querySelector('p.text') as Element;

      expect(declared(text, 'font-size')).toEqual({ outside: ['1.125rem'], inQuery: ['1.375rem'] });
      expect(declared(text, 'font-weight').outside).toEqual(['800']);
      expect(declared(text, 'line-height').outside).toEqual(['1.25']);
      expect(declared(text, 'color').outside).toEqual(['var(--color-text-primary)']);
    });

    it('styles the link as a secondary button, full width below 1024 px', () => {
      const link: Element = element.querySelector('a.button') as Element;

      expect(declared(link, 'background-color').outside).toEqual(['var(--color-action-secondary-bg)']);
      expect(declared(link, 'border').outside).toEqual(['1px solid var(--color-action-secondary-border)']);
      expect(declared(link, 'color').outside).toEqual(['var(--color-action-secondary-fg)']);
      expect(declared(link, 'padding').outside).toEqual(['16px 24px']);
      expect(declared(link, 'border-radius').outside).toEqual(['10px']);
      expect(declared(link, 'font-weight').outside).toEqual(['600']);
      expect(declared(link, 'justify-content').outside).toEqual(['center']);
      expect(declared(link, 'flex').inQuery).toEqual(['0 0 auto']);
    });
  });
});
