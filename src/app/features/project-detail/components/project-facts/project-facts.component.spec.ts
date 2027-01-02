import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProjectFact } from '../../../../core/interfaces/project.interface';
import { ProjectFactsComponent } from './project-facts.component';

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

describe('ProjectFactsComponent', () => {
  let fixture: ComponentFixture<ProjectFactsComponent>;
  let element: HTMLElement;
  const FACTS: readonly ProjectFact[] = [
    { label: 'Label A', value: 'Value A' },
    { label: 'Label B', value: 'Value B' },
    { label: 'Label C', value: 'Value C' },
  ];

  /**
   * Renders the component with the given facts.
   *
   * @param facts The facts to show.
   */
  async function render(facts: readonly ProjectFact[]): Promise<void> {
    fixture = TestBed.createComponent(ProjectFactsComponent);
    element = fixture.nativeElement;
    fixture.componentRef.setInput('facts', facts);
    await fixture.whenStable();
  }

  it('renders a description list with one cell per fact, in their order', async () => {
    await render(FACTS);
    const cells: Element[] = Array.from(element.querySelectorAll('dl > div'));

    expect(cells.length).toBe(FACTS.length);
    expect(cells.map((cell: Element) => cell.querySelector('dt')?.textContent?.trim())).toEqual(FACTS.map((fact: ProjectFact) => fact.label));
    expect(cells.map((cell: Element) => cell.querySelector('dd')?.textContent?.trim())).toEqual(FACTS.map((fact: ProjectFact) => fact.value));
  });

  it('renders nothing without facts', async () => {
    await render([]);

    expect(element.querySelector('dl')).toBeNull();
    expect(element.textContent?.trim()).toBe('');
  });

  describe('styles', () => {
    beforeEach(async () => {
      await render(FACTS);
    });

    it('frames the list as a surface card with the default border, 14 px radius and the page gutter, 28 px below, 40 px from 1024 px', () => {
      const list: Element = element.querySelector('dl') as Element;

      expect(declared(list, 'background-color').outside).toEqual(['var(--color-bg-surface)']);
      expect(declared(list, 'border').outside).toEqual(['1px solid var(--color-border-default)']);
      expect(declared(list, 'border-radius').outside).toEqual(['14px']);
      expect(declared(list, 'margin-inline').outside).toEqual(['var(--page-gutter)']);
      expect(declared(list, 'margin-bottom')).toEqual({ outside: ['28px'], inQuery: ['40px'] });
    });

    it('stacks the cells in one column and shares one row in equal cells from 1024 px', () => {
      const list: Element = element.querySelector('dl') as Element;

      expect(declared(list, 'display').outside).toEqual(['flex']);
      expect(declared(list, 'flex-direction').outside).toEqual(['column']);
      expect(declared(list, 'display').inQuery).toEqual(['grid']);
      expect(declared(list, 'grid-auto-flow').inQuery).toEqual(['column']);
      expect(declared(list, 'grid-auto-columns').inQuery).toEqual(['1fr']);
    });

    it('pads each cell 14 × 16 px with a 4 px gap, and 20 × 24 px with a 6 px gap from 1024 px', () => {
      const cell: Element = element.querySelector('dl > div') as Element;

      expect(declared(cell, 'display').outside).toEqual(['flex']);
      expect(declared(cell, 'flex-direction').outside).toEqual(['column']);
      expect(declared(cell, 'padding')).toEqual({ outside: ['14px 16px'], inQuery: ['20px 24px'] });
      expect(declared(cell, 'gap')).toEqual({ outside: ['4px'], inQuery: ['6px'] });
    });

    it('separates the cells with a left border only from 1024 px, and not before the first one', () => {
      const [first, second]: Element[] = Array.from(element.querySelectorAll('dl > div'));

      expect(declared(second, 'border-left')).toEqual({ outside: [], inQuery: ['1px solid var(--color-border-default)'] });
      expect(declared(first, 'border-left')).toEqual({ outside: [], inQuery: [] });
    });

    it('sets the label in muted uppercase mono, 11 px, 12 px from 1024 px', () => {
      const label: Element = element.querySelector('dt') as Element;

      expect(declared(label, 'font-family').outside).toEqual(['var(--font-mono), monospace']);
      expect(declared(label, 'font-size')).toEqual({ outside: ['0.6875rem'], inQuery: ['0.75rem'] });
      expect(declared(label, 'line-height').outside).toEqual(['1.4']);
      expect(declared(label, 'letter-spacing').outside).toEqual(['0.06em']);
      expect(declared(label, 'text-transform').outside).toEqual(['uppercase']);
      expect(declared(label, 'color').outside).toEqual(['var(--color-text-muted)']);
    });

    it('sets the value in primary semibold, 14 px, 16 px from 1024 px', () => {
      const value: Element = element.querySelector('dd') as Element;

      expect(declared(value, 'font-size')).toEqual({ outside: ['0.875rem'], inQuery: ['1rem'] });
      expect(declared(value, 'font-weight').outside).toEqual(['600']);
      expect(declared(value, 'line-height').outside).toEqual(['1.2']);
      expect(declared(value, 'color').outside).toEqual(['var(--color-text-primary)']);
      expect(declared(value, 'overflow-wrap').outside).toEqual(['break-word']);
    });
  });
});
