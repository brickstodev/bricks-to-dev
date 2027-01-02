import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ProjectPagerLink } from '../../interfaces/project-detail.interface';
import { ProjectPagerComponent } from './project-pager.component';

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

describe('ProjectPagerComponent', () => {
  let fixture: ComponentFixture<ProjectPagerComponent>;
  let element: HTMLElement;
  const PREVIOUS: ProjectPagerLink = { name: 'Previous project', path: '/projects/previous-project' };
  const NEXT: ProjectPagerLink = { name: 'Next project', path: '/projects/next-project' };

  /**
   * Renders the pager with the given neighbours and invented labels.
   *
   * @param previous The previous project, or `null`.
   * @param next The next project, or `null`.
   */
  async function render(previous: ProjectPagerLink | null, next: ProjectPagerLink | null): Promise<void> {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    fixture = TestBed.createComponent(ProjectPagerComponent);
    element = fixture.nativeElement;
    fixture.componentRef.setInput('previous', previous);
    fixture.componentRef.setInput('next', next);
    fixture.componentRef.setInput('previousLabel', 'Prev');
    fixture.componentRef.setInput('nextLabel', 'Next');
    await fixture.whenStable();
  }

  it('renders a plain list, without a landmark, with both links to their pages', async () => {
    await render(PREVIOUS, NEXT);
    const links: HTMLAnchorElement[] = Array.from(element.querySelectorAll<HTMLAnchorElement>('ul > li > a'));

    expect(element.querySelector('nav, [role="navigation"], section, aside')).toBeNull();
    expect(element.querySelector('ul')?.getAttribute('role')).toBe('list');
    expect(links.map((link: HTMLAnchorElement) => link.getAttribute('href'))).toEqual([PREVIOUS.path, NEXT.path]);
    expect(element.querySelector('li.previous a')?.getAttribute('href')).toBe(PREVIOUS.path);
    expect(element.querySelector('li.next a')?.getAttribute('href')).toBe(NEXT.path);
  });

  it('names each link with its label, a colon and the project name, with the arrow hidden', async () => {
    await render(PREVIOUS, NEXT);
    const previous: Element = element.querySelector('li.previous a') as Element;
    const next: Element = element.querySelector('li.next a') as Element;

    expect(previous.getAttribute('aria-label')).toBe(`Prev: ${PREVIOUS.name}`);
    expect(next.getAttribute('aria-label')).toBe(`Next: ${NEXT.name}`);
    expect(previous.querySelector('[aria-hidden="true"]')?.textContent?.trim()).toBe('←');
    expect(next.querySelector('[aria-hidden="true"]')?.textContent?.trim()).toBe('→');
    expect(previous.querySelector('.label')?.textContent?.replace('←', '').trim()).toBe('Prev');
    expect(previous.querySelector('.name')?.textContent?.trim()).toBe(PREVIOUS.name);
  });

  it('renders only the link it has', async () => {
    await render(null, NEXT);

    expect(element.querySelector('li.previous')).toBeNull();
    expect(element.querySelectorAll('li').length).toBe(1);
    expect(element.querySelector('li.next a')?.getAttribute('href')).toBe(NEXT.path);
  });

  it('renders nothing without neighbours', async () => {
    await render(null, null);

    expect(element.querySelector('ul')).toBeNull();
    expect(element.textContent?.trim()).toBe('');
  });

  describe('styles', () => {
    beforeEach(async () => {
      await render(PREVIOUS, NEXT);
    });

    it('stacks the cards 12 px apart, 48 px above the end, and splits two halves 24 px apart, 88 px above the end, from 1024 px', () => {
      const list: Element = element.querySelector('ul') as Element;

      expect(declared(list, 'display').outside).toEqual(['grid']);
      expect(declared(list, 'gap')).toEqual({ outside: ['12px'], inQuery: ['24px'] });
      expect(declared(list, 'grid-template-columns').inQuery).toEqual(['1fr 1fr']);
      expect(declared(list, 'padding-bottom')).toEqual({ outside: ['48px'], inQuery: ['88px'] });
      expect(declared(list, 'padding-inline').outside).toEqual(['var(--page-gutter)']);
    });

    it('keeps the next link in the second half, aligned right from 1024 px only', () => {
      const next: Element = element.querySelector('li.next') as Element;

      expect(declared(next, 'grid-column').inQuery).toEqual(['2']);
      expect(declared(next, 'text-align')).toEqual({ outside: [], inQuery: ['right'] });
    });

    it('draws each link as a surface card with the default border and 14 px radius, 18 × 20 px with 4 px gap, 24 × 28 px with 6 px from 1024 px', () => {
      const link: Element = element.querySelector('a') as Element;

      expect(declared(link, 'display').outside).toEqual(['flex']);
      expect(declared(link, 'flex-direction').outside).toEqual(['column']);
      expect(declared(link, 'background-color').outside).toEqual(['var(--color-bg-surface)']);
      expect(declared(link, 'border').outside).toEqual(['1px solid var(--color-border-default)']);
      expect(declared(link, 'border-radius').outside).toEqual(['14px']);
      expect(declared(link, 'padding')).toEqual({ outside: ['18px 20px'], inQuery: ['24px 28px'] });
      expect(declared(link, 'gap')).toEqual({ outside: ['4px'], inQuery: ['6px'] });
      expect(declared(link, 'text-decoration').outside).toEqual(['none']);
    });

    it('sets the label in muted mono 12 px, 13 px from 1024 px, and the name in primary 19 px, 22 px from 1024 px', () => {
      const label: Element = element.querySelector('.label') as Element;
      const name: Element = element.querySelector('.name') as Element;

      expect(declared(label, 'font-family').outside).toEqual(['var(--font-mono), monospace']);
      expect(declared(label, 'font-size')).toEqual({ outside: ['0.75rem'], inQuery: ['0.8125rem'] });
      expect(declared(label, 'line-height').outside).toEqual(['1.8']);
      expect(declared(label, 'color').outside).toEqual(['var(--color-text-muted)']);
      expect(declared(name, 'font-size')).toEqual({ outside: ['1.1875rem'], inQuery: ['1.375rem'] });
      expect(declared(name, 'font-weight').outside).toEqual(['800']);
      expect(declared(name, 'line-height').outside).toEqual(['1.25']);
      expect(declared(name, 'letter-spacing').outside).toEqual(['-0.01em']);
      expect(declared(name, 'color').outside).toEqual(['var(--color-text-primary)']);
      expect(declared(name, 'overflow-wrap').outside).toEqual(['break-word']);
    });
  });
});
