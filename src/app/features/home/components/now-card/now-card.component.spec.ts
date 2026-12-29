import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NowCardView } from '../../interfaces/about.interface';
import { NowCardComponent } from './now-card.component';

describe('NowCardComponent', () => {
  let fixture: ComponentFixture<NowCardComponent>;
  let element: HTMLElement;
  const CARD: NowCardView = {
    updated: 'Test date',
    items: [
      { label: 'First label', value: 'First value' },
      { label: 'Second label', value: 'Second value' },
    ],
  };
  const UNDATED_CARD: NowCardView = { ...CARD, updated: null };

  /**
   * Creates the component with the given card and waits for it to render.
   *
   * @param card The card the component receives.
   */
  async function render(card: NowCardView): Promise<void> {
    fixture = TestBed.createComponent(NowCardComponent);
    element = fixture.nativeElement;
    fixture.componentRef.setInput('card', card);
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

  it('renders the "/ahora" h3 inside a plain container without landmarks', async () => {
    await render(CARD);
    expect(text(element.querySelector('h3'))).toBe('/ahora');
    expect(element.querySelector('.card')?.tagName).toBe('DIV');
    expect(element.querySelector('aside')).toBeNull();
    expect(element.querySelector('[role="region"]')).toBeNull();
  });

  it('shows the short date prefix to sight and the full word to screen readers', async () => {
    await render(CARD);
    const updated: Element | null = element.querySelector('p.updated');
    const shown: Element | null = updated?.querySelector('[aria-hidden="true"]') ?? null;
    const hidden: Element | null = updated?.querySelector('.visually-hidden') ?? null;

    expect(shown?.textContent).toBe('act. ');
    expect(hidden?.textContent).toBe('actualizado ');
    expect(text(updated)).toContain(CARD.updated as string);
    expect(text(updated).endsWith(CARD.updated as string)).toBe(true);
  });

  it('renders no date paragraph without a date', async () => {
    await render(UNDATED_CARD);
    expect(element.querySelector('.updated')).toBeNull();
    expect(element.querySelector('p')).toBeNull();
  });

  it('renders a dt and a dd per row, grouped in a div, in their order', async () => {
    await render(CARD);
    const rows: Element[] = Array.from(element.querySelectorAll('dl > div.row'));

    expect(rows.length).toBe(CARD.items.length);
    rows.forEach((row: Element, index: number) => {
      expect(text(row.querySelector('dt'))).toBe(CARD.items[index].label);
      expect(text(row.querySelector('dd'))).toBe(CARD.items[index].value);
    });
  });

  describe('styles', () => {
    beforeEach(async () => render(CARD));

    it('frames the card with the surface background, default border, 16 px radius, 22/32 px padding and 14/18 px gap', () => {
      const card: Element = element.querySelector('.card') as Element;

      expect(declared(card, 'display').outside).toEqual(['flex']);
      expect(declared(card, 'flex-direction').outside).toEqual(['column']);
      expect(declared(card, 'background-color').outside).toEqual(['var(--color-bg-surface)']);
      expect(declared(card, 'border').outside).toEqual(['1px solid var(--color-border-default)']);
      expect(declared(card, 'border-radius').outside).toEqual(['16px']);
      expect(declared(card, 'padding')).toEqual({ outside: ['22px'], inQuery: ['32px'] });
      expect(declared(card, 'gap')).toEqual({ outside: ['14px'], inQuery: ['18px'] });
    });

    it('wraps the header row on the baseline', () => {
      const head: Element = element.querySelector('.head') as Element;

      expect(declared(head, 'display').outside).toEqual(['flex']);
      expect(declared(head, 'flex-wrap').outside).toEqual(['wrap']);
      expect(declared(head, 'justify-content').outside).toEqual(['space-between']);
      expect(declared(head, 'align-items').outside).toEqual(['baseline']);
      expect(declared(head, 'column-gap').outside).toEqual(['16px']);
    });

    it('styles the h3 as 12/13 px uppercase mono text in the muted color', () => {
      const title: Element = element.querySelector('h3') as Element;

      expect(declared(title, 'font-family').outside).toEqual(['var(--font-mono), monospace']);
      expect(declared(title, 'font-size')).toEqual({ outside: ['0.75rem'], inQuery: ['0.8125rem'] });
      expect(declared(title, 'font-weight').outside).toEqual(['400']);
      expect(declared(title, 'line-height').outside).toEqual(['1.4']);
      expect(declared(title, 'letter-spacing').outside).toEqual(['0.06em']);
      expect(declared(title, 'text-transform').outside).toEqual(['uppercase']);
      expect(declared(title, 'color').outside).toEqual(['var(--color-text-muted)']);
    });

    it('keeps the date on the right when it wraps and lets it break anywhere', () => {
      const updated: Element = element.querySelector('.updated') as Element;

      expect(declared(updated, 'font-family').outside).toEqual(['var(--font-mono), monospace']);
      expect(declared(updated, 'font-size').outside).toEqual(['0.75rem']);
      expect(declared(updated, 'line-height').outside).toEqual(['1.8']);
      expect(declared(updated, 'color').outside).toEqual(['var(--color-text-muted)']);
      expect(declared(updated, 'margin-left').outside).toEqual(['auto']);
      expect(declared(updated, 'text-align').outside).toEqual(['right']);
      expect(declared(updated, 'overflow-wrap').outside).toEqual(['anywhere']);
    });

    it('hides the full date word visually', () => {
      const hidden: Element = element.querySelector('.visually-hidden') as Element;

      expect(declared(hidden, 'position').outside).toEqual(['absolute']);
      expect(declared(hidden, 'clip-path').outside).toEqual(['inset(50%)']);
    });

    it('stacks the rows 14/18 px apart with 2/4 px between label and value', () => {
      const list: Element = element.querySelector('dl') as Element;
      const row: Element = element.querySelector('.row') as Element;

      expect(declared(list, 'display').outside).toEqual(['flex']);
      expect(declared(list, 'flex-direction').outside).toEqual(['column']);
      expect(declared(list, 'gap')).toEqual({ outside: ['14px'], inQuery: ['18px'] });
      expect(declared(row, 'display').outside).toEqual(['flex']);
      expect(declared(row, 'flex-direction').outside).toEqual(['column']);
      expect(declared(row, 'gap')).toEqual({ outside: ['2px'], inQuery: ['4px'] });
    });

    it('styles labels and values with their tokens and lets them break anywhere', () => {
      const label: Element = element.querySelector('dt') as Element;
      const value: Element = element.querySelector('dd') as Element;

      expect(declared(label, 'font-size').outside).toEqual(['0.8125rem']);
      expect(declared(label, 'line-height').outside).toEqual(['1.6']);
      expect(declared(label, 'color').outside).toEqual(['var(--color-text-muted)']);
      expect(declared(label, 'overflow-wrap').outside).toEqual(['anywhere']);
      expect(declared(value, 'font-size')).toEqual({ outside: ['1rem'], inQuery: ['1.0625rem'] });
      expect(declared(value, 'font-weight').outside).toEqual(['600']);
      expect(declared(value, 'line-height').outside).toEqual(['1.2']);
      expect(declared(value, 'color').outside).toEqual(['var(--color-text-primary)']);
      expect(declared(value, 'overflow-wrap').outside).toEqual(['anywhere']);
    });
  });
});
