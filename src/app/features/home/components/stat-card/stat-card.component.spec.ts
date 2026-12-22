import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StatCardComponent } from './stat-card.component';

describe('StatCardComponent', () => {
  let fixture: ComponentFixture<StatCardComponent>;
  let element: HTMLElement;

  /**
   * Sets the three inputs of the card and waits for it to render.
   *
   * @param value Visible value of the figure.
   * @param label Visible label below the value.
   * @param screenReaderText Full sentence read by screen readers.
   */
  async function render(value: string, label: string, screenReaderText: string): Promise<void> {
    fixture.componentRef.setInput('value', value);
    fixture.componentRef.setInput('label', label);
    fixture.componentRef.setInput('screenReaderText', screenReaderText);
    await fixture.whenStable();
  }

  beforeEach(async () => {
    fixture = TestBed.createComponent(StatCardComponent);
    element = fixture.nativeElement;
    await render('5+', 'años construyendo software', 'más de 5 años construyendo software');
  });

  it('renders the value and the label inside a container hidden from screen readers', () => {
    const hidden: HTMLElement | null = element.querySelector('[aria-hidden="true"]');

    expect(hidden?.querySelector('.value')?.textContent?.trim()).toBe('5+');
    expect(hidden?.querySelector('.label')?.textContent?.trim()).toBe('años construyendo software');
  });

  it('renders the screen reader text as visually hidden text outside the hidden container', () => {
    const text: HTMLElement | null = element.querySelector('.visually-hidden');

    expect(text?.textContent?.trim()).toBe('más de 5 años construyendo software');
    expect(text?.closest('[aria-hidden="true"]')).toBeNull();
  });

  it('updates the rendered text when the inputs change', async () => {
    await render('10+', 'apps en producción', 'más de 10 apps en producción');

    expect(element.querySelector('.value')?.textContent?.trim()).toBe('10+');
    expect(element.querySelector('.label')?.textContent?.trim()).toBe('apps en producción');
    expect(element.querySelector('.visually-hidden')?.textContent?.trim()).toBe('más de 10 apps en producción');
  });

  it('has no focusable elements', () => {
    expect(element.querySelectorAll('a, button, input, select, textarea, [tabindex]').length).toBe(0);
  });

  it('gives the card a minimum height of 100 px', () => {
    /**
     * Collects the style rules that match an element, including those inside media queries.
     * @param target The element the rules must match.
     * @param rules The rules to search.
     */
    const collect = (target: Element, rules: CSSRuleList): CSSStyleRule[] =>
      Array.from(rules).flatMap((rule: CSSRule): CSSStyleRule[] => {
        if (rule instanceof CSSMediaRule) return collect(target, rule.cssRules);
        return rule instanceof CSSStyleRule && target.matches(rule.selectorText) ? [rule] : [];
      });
    const card: Element = element.querySelector('[aria-hidden="true"]') as Element;
    const values: string[] = Array.from(document.styleSheets)
      .flatMap((sheet: CSSStyleSheet) => collect(card, sheet.cssRules))
      .map((rule: CSSStyleRule) => rule.style.getPropertyValue('min-height'))
      .filter((value: string) => value !== '');

    expect(values).toEqual(['100px']);
  });
});
