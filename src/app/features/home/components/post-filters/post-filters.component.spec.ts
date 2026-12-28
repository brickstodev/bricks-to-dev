import { Mock } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BlogFilterOption } from '../../interfaces/post.interface';
import { BlogFilter } from '../../types/post-category.types';
import { PostFiltersComponent } from './post-filters.component';

describe('PostFiltersComponent', () => {
  let fixture: ComponentFixture<PostFiltersComponent>;
  let element: HTMLElement;
  const OPTIONS: readonly BlogFilterOption[] = [
    { id: 'all', label: 'Every test post', pressed: false },
    { id: 'news', label: 'Test news', pressed: true },
    { id: 'notes', label: 'Test notes', pressed: false },
  ];

  /**
   * Creates the component with the given options and waits for it to render.
   *
   * @param options The filter options the component receives.
   */
  async function render(options: readonly BlogFilterOption[]): Promise<void> {
    fixture = TestBed.createComponent(PostFiltersComponent);
    element = fixture.nativeElement;
    fixture.componentRef.setInput('options', options);
    await fixture.whenStable();
  }

  /**
   * Returns the filter buttons in DOM order.
   */
  function buttons(): HTMLButtonElement[] {
    return Array.from(element.querySelectorAll('button'));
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
        } else if (rule instanceof CSSStyleRule && !rule.selectorText.includes('::') && target.matches(rule.selectorText)) {
          const value: string = rule.style.getPropertyValue(property);
          if (value !== '') (inQuery ? result.inQuery : result.outside).push(value);
        }
      }
    };
    Array.from(document.styleSheets).forEach((sheet: CSSStyleSheet) => walk(sheet.cssRules, false));
    return result;
  }

  it('wraps the buttons in a group named for screen readers', async () => {
    await render(OPTIONS);
    const group: Element | null = element.querySelector('[role="group"]');
    expect(group?.getAttribute('aria-label')).toBe('Filtrar entradas por categoría');
    expect(group?.querySelectorAll('button').length).toBe(OPTIONS.length);
  });

  it('renders one native button per option, in order, with its text and pressed state', async () => {
    await render(OPTIONS);
    expect(buttons().map((button: HTMLButtonElement) => button.getAttribute('type'))).toEqual(OPTIONS.map(() => 'button'));
    expect(buttons().map((button: HTMLButtonElement) => button.textContent?.trim())).toEqual(OPTIONS.map((option: BlogFilterOption) => option.label));
    expect(buttons().map((button: HTMLButtonElement) => button.getAttribute('aria-pressed'))).toEqual(OPTIONS.map((option: BlogFilterOption) => String(option.pressed)));
  });

  it('emits the id of the clicked option through filterChange', async () => {
    await render(OPTIONS);
    const emitted: BlogFilter[] = [];
    fixture.componentInstance.filterChange.subscribe((id: BlogFilter) => emitted.push(id));
    buttons().forEach((button: HTMLButtonElement) => button.click());
    expect(emitted).toEqual(OPTIONS.map((option: BlogFilterOption) => option.id));
  });

  it('scrolls the focused button fully into the lane, without moving the page more than needed', async () => {
    await render(OPTIONS);
    const scrollIntoView: Mock<(options?: boolean | ScrollIntoViewOptions) => void> = vi.fn();
    const button: HTMLButtonElement = buttons()[1];
    button.scrollIntoView = scrollIntoView;
    button.dispatchEvent(new FocusEvent('focus'));
    expect(scrollIntoView).toHaveBeenCalledExactlyOnceWith({ block: 'nearest', inline: 'nearest' });
  });

  describe('styles', () => {
    beforeEach(async () => render(OPTIONS));

    it('shapes every button as a 10 × 14 px pill, 10 × 16 px from 1024 px, that never wraps', () => {
      const button: Element = buttons()[0];

      expect(declared(button, 'padding')).toEqual({ outside: ['10px 14px'], inQuery: ['10px 16px'] });
      expect(declared(button, 'border-radius').outside).toEqual(['999px']);
      expect(declared(button, 'white-space').outside).toEqual(['nowrap']);
      expect(declared(button, 'font-size').outside).toEqual(['0.875rem']);
      expect(declared(button, 'font-weight').outside).toEqual(['600']);
      expect(declared(button, 'line-height').outside).toEqual(['1.2']);
    });

    it('colours the pressed and the unpressed buttons with their tokens', () => {
      const pressed: Element = buttons()[OPTIONS.findIndex((option: BlogFilterOption) => option.pressed)];
      const unpressed: Element = buttons()[OPTIONS.findIndex((option: BlogFilterOption) => !option.pressed)];

      expect(declared(unpressed, 'background-color').outside).toEqual(['var(--color-bg-page)']);
      expect(declared(unpressed, 'border').outside).toEqual(['1px solid var(--color-border-default)']);
      expect(declared(unpressed, 'color').outside).toEqual(['var(--color-text-primary)']);
      expect(declared(pressed, 'background-color').outside.at(-1)).toBe('var(--color-action-primary-bg)');
      expect(declared(pressed, 'border-color').outside.at(-1)).toBe('transparent');
      expect(declared(pressed, 'color').outside.at(-1)).toBe('var(--color-action-primary-fg)');
    });

    it('scrolls the row sideways below 1024 px leaving room for the focus ring, and wraps it from 1024 px', () => {
      const rail: Element = element.querySelector('[role="group"]') as Element;

      expect(declared(rail, 'display').outside).toEqual(['flex']);
      expect(declared(rail, 'gap').outside).toEqual(['8px']);
      expect(declared(rail, 'flex-wrap')).toEqual({ outside: ['nowrap'], inQuery: ['wrap'] });
      expect(declared(rail, 'overflow-x')).toEqual({ outside: ['auto'], inQuery: ['visible'] });
      expect(declared(rail, 'padding').outside).toEqual(['4px']);
      expect(declared(rail, 'margin').outside).toEqual(['-4px']);
      expect(declared(rail, 'scroll-padding-inline').outside).toEqual(['4px']);
    });
  });
});
