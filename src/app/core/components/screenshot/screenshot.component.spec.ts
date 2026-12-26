import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ScreenshotComponent } from './screenshot.component';

describe('ScreenshotComponent', () => {
  let fixture: ComponentFixture<ScreenshotComponent>;
  let element: HTMLElement;
  const originalComplete: PropertyDescriptor = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'complete') as PropertyDescriptor;
  const originalNaturalWidth: PropertyDescriptor = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'naturalWidth') as PropertyDescriptor;

  /**
   * Creates the component with the given inputs and waits for it to render.
   *
   * @param src Image path, or undefined for no image.
   * @param text Text of the placeholder box and alternative text of the image.
   */
  async function render(src: string | undefined, text?: string): Promise<void> {
    fixture = TestBed.createComponent(ScreenshotComponent);
    element = fixture.nativeElement;
    fixture.componentRef.setInput('src', src);
    if (text !== undefined) fixture.componentRef.setInput('text', text);
    fixture.componentRef.setInput('width', 556);
    fixture.componentRef.setInput('height', 324);
    await fixture.whenStable();
  }

  /**
   * Fixes the loading state every image reports, since jsdom never loads images.
   *
   * @param complete Value returned by `complete`.
   * @param naturalWidth Value returned by `naturalWidth`.
   */
  function fixImageState(complete: boolean, naturalWidth: number): void {
    Object.defineProperty(HTMLImageElement.prototype, 'complete', { configurable: true, get: (): boolean => complete });
    Object.defineProperty(HTMLImageElement.prototype, 'naturalWidth', { configurable: true, get: (): number => naturalWidth });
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
        } else if (rule instanceof CSSStyleRule && target.matches(rule.selectorText)) {
          const value: string = rule.style.getPropertyValue(property);
          if (value !== '') (inQuery ? result.inQuery : result.outside).push(value);
        }
      }
    };
    Array.from(document.styleSheets).forEach((sheet: CSSStyleSheet) => walk(sheet.cssRules, false));
    return result;
  }

  afterEach(() => {
    Object.defineProperty(HTMLImageElement.prototype, 'complete', originalComplete);
    Object.defineProperty(HTMLImageElement.prototype, 'naturalWidth', originalNaturalWidth);
  });

  it('renders a lazy, async image with its size and the text as alternative text', async () => {
    await render('/images/projects/test.png', 'Captura de prueba');
    const image: HTMLImageElement | null = element.querySelector('img');

    expect(image?.getAttribute('src')).toBe('/images/projects/test.png');
    expect(image?.getAttribute('width')).toBe('556');
    expect(image?.getAttribute('height')).toBe('324');
    expect(image?.getAttribute('loading')).toBe('lazy');
    expect(image?.getAttribute('decoding')).toBe('async');
    expect(image?.getAttribute('alt')).toBe('Captura de prueba');
  });

  it('renders a decorative image with an empty alt when there is no text', async () => {
    await render('/images/projects/test.png');

    expect(element.querySelector('img')?.getAttribute('alt')).toBe('');
  });

  it('renders the text inside the box in an element hidden from screen readers', async () => {
    await render('/images/projects/test.png', 'Captura de prueba');
    const hidden: HTMLElement | null = element.querySelector('.screenshot [aria-hidden="true"]');

    expect(hidden?.textContent?.trim()).toBe('Captura de prueba');
  });

  it('renders no image without src, keeping the box with its text', async () => {
    await render(undefined, 'Captura de prueba');

    expect(element.querySelector('img')).toBeNull();
    expect(element.querySelector('.screenshot')?.textContent?.trim()).toBe('Captura de prueba');
  });

  it('leaves the box empty without text', async () => {
    await render(undefined);

    expect(element.querySelector('.screenshot')).not.toBeNull();
    expect(element.querySelector('.screenshot')?.textContent?.trim()).toBe('');
  });

  it('removes the image when it fires an error event', async () => {
    await render('/images/projects/missing.png', 'Captura de prueba');

    element.querySelector('img')?.dispatchEvent(new Event('error'));
    await fixture.whenStable();

    expect(element.querySelector('img')).toBeNull();
    expect(element.querySelector('.screenshot')?.textContent?.trim()).toBe('Captura de prueba');
  });

  it('removes an image that already failed before the first render check', async () => {
    fixImageState(true, 0);
    await render('/images/projects/missing.png', 'Captura de prueba');

    expect(element.querySelector('img')).toBeNull();
  });

  it('keeps an image that has not loaded yet', async () => {
    fixImageState(false, 0);
    await render('/images/projects/test.png', 'Captura de prueba');

    expect(element.querySelector('img')).not.toBeNull();
  });

  it('keeps an image that loaded correctly', async () => {
    fixImageState(true, 556);
    await render('/images/projects/test.png', 'Captura de prueba');

    expect(element.querySelector('img')).not.toBeNull();
  });

  it('styles the box with the height set by the parent and the subtle background', async () => {
    await render('/images/projects/test.png', 'Captura de prueba');
    const box: Element = element.querySelector('.screenshot') as Element;

    expect(declared(box, 'position').outside).toEqual(['relative']);
    expect(declared(box, 'height').outside).toEqual(['var(--screenshot-height)']);
    expect(declared(box, 'background-color').outside).toEqual(['var(--color-bg-subtle)']);
  });

  it('centers the box text in the muted color at 13 px, and 14 px from 1024 px', async () => {
    await render('/images/projects/test.png', 'Captura de prueba');
    const box: Element = element.querySelector('.screenshot') as Element;
    const text: Element = element.querySelector('.screenshot span') as Element;

    expect(declared(box, 'place-items').outside).toEqual(['center']);
    expect(declared(text, 'text-align').outside).toEqual(['center']);
    expect(declared(text, 'color').outside).toEqual(['var(--color-text-muted)']);
    expect(declared(text, 'font-size')).toEqual({ outside: ['0.8125rem'], inQuery: ['0.875rem'] });
  });

  it('places the image over the whole box, covering it', async () => {
    await render('/images/projects/test.png', 'Captura de prueba');
    const image: Element = element.querySelector('img') as Element;

    expect(declared(image, 'position').outside).toEqual(['absolute']);
    expect(declared(image, 'inset').outside).toEqual(['0px']);
    expect(declared(image, 'width').outside).toEqual(['100%']);
    expect(declared(image, 'height').outside).toEqual(['100%']);
    expect(declared(image, 'object-fit').outside).toEqual(['cover']);
  });

  it('has no focusable elements', async () => {
    await render('/images/projects/test.png', 'Captura de prueba');

    expect(element.querySelectorAll('a, button, input, select, textarea, [tabindex]').length).toBe(0);
  });
});
