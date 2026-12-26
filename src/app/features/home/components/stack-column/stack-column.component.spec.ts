import { ComponentFixture, TestBed } from '@angular/core/testing';
import { STACK_ICON_PATHS } from '../../constants/stack.constants';
import { StackBrick } from '../../interfaces/stack-column.interface';
import { StackIcon } from '../../types/stack-icon.types';
import { StackColumnComponent } from './stack-column.component';

describe('StackColumnComponent', () => {
  const BRICKS: readonly StackBrick[] = [
    { text: 'Angular', type: 'first-tone' },
    { text: 'TypeScript', type: 'second-tone' },
    { text: '[tu stack]', type: 'third-tone' },
  ];

  let fixture: ComponentFixture<StackColumnComponent>;
  let element: HTMLElement;

  /**
   * Sets both inputs of the column and waits for it to render.
   *
   * @param name Column name without the trailing slash.
   * @param bricks Bricks to render in order.
   */
  async function render(name: string, bricks: readonly StackBrick[]): Promise<void> {
    fixture.componentRef.setInput('name', name);
    fixture.componentRef.setInput('bricks', bricks);
    await fixture.whenStable();
  }

  /**
   * Returns the rendered bricks as text and class pairs.
   */
  function renderedBricks(): { text: string; className: string }[] {
    return Array.from(element.querySelectorAll('ul > li')).map((li: Element) => ({ text: li.textContent?.trim() ?? '', className: li.className }));
  }

  /**
   * Collects the values a property takes in the rules that match an element, outside any media query and inside the given one.
   *
   * @param target The element the rules must match.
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

  beforeEach(async () => {
    fixture = TestBed.createComponent(StackColumnComponent);
    element = fixture.nativeElement;
    await render('front', BRICKS);
  });

  it('renders the visible name with the slash inside an element hidden from screen readers', () => {
    const hidden: HTMLElement | null = element.querySelector('[aria-hidden="true"]');

    expect(hidden?.textContent?.trim()).toBe('front/');
  });

  it('renders a list labelled with the name without the slash', () => {
    const list: HTMLUListElement | null = element.querySelector('ul');

    expect(list?.getAttribute('role')).toBe('list');
    expect(list?.getAttribute('aria-label')).toBe('front');
    expect(list?.closest('[aria-hidden="true"]')).toBeNull();
  });

  it('leaves the visible name empty and the list unlabelled when the name is empty', async () => {
    await render('', BRICKS);

    expect(element.querySelector('.name')?.textContent?.trim()).toBe('');
    expect(element.querySelector('ul')?.hasAttribute('aria-label')).toBe(false);
  });

  it('renders one list item per brick with its exact text and its type class', () => {
    expect(renderedBricks()).toEqual([
      { text: 'Angular', className: 'first-tone' },
      { text: 'TypeScript', className: 'second-tone' },
      { text: '[tu stack]', className: 'third-tone' },
    ]);
  });

  it('updates the rendered content when the inputs change', async () => {
    await render('back', [
      { text: 'Node', type: 'second-tone' },
      { text: 'Node', type: 'first-tone' },
    ]);

    expect(element.querySelector('[aria-hidden="true"]')?.textContent?.trim()).toBe('back/');
    expect(element.querySelector('ul')?.getAttribute('aria-label')).toBe('back');
    expect(renderedBricks()).toEqual([
      { text: 'Node', className: 'second-tone' },
      { text: 'Node', className: 'first-tone' },
    ]);
  });

  describe('icons', () => {
    const ICON_BRICKS: readonly StackBrick[] = [
      { text: 'With icon', type: 'first-tone', icon: 'sass' },
      { text: 'Without icon', type: 'first-tone' },
    ];

    beforeEach(async () => {
      await render('front', ICON_BRICKS);
    });

    it('renders a single decorative 16 px image as the first child of the brick with an icon', () => {
      const brick: Element = element.querySelectorAll('li')[0];
      const images: NodeListOf<HTMLImageElement> = brick.querySelectorAll('img');

      expect(images.length).toBe(1);
      expect(brick.firstElementChild).toBe(images[0]);
      expect(images[0].getAttribute('alt')).toBe('');
      expect(images[0].getAttribute('aria-hidden')).toBe('true');
      expect(images[0].getAttribute('width')).toBe('16');
      expect(images[0].getAttribute('height')).toBe('16');
      expect(images[0].getAttribute('src')).toBe(STACK_ICON_PATHS.sass);
    });

    it('renders no image in the brick without an icon', () => {
      expect(element.querySelectorAll('li')[1].querySelector('img')).toBeNull();
    });

    it('keeps the brick text as its only text', () => {
      expect(renderedBricks().map(({ text }: { text: string }) => text)).toEqual(ICON_BRICKS.map((brick: StackBrick) => brick.text));
    });

    it('adds or removes the image when the icon input changes', async () => {
      await render('front', [
        { text: 'With icon', type: 'first-tone' },
        { text: 'Without icon', type: 'first-tone', icon: 'angular' },
      ]);
      const [first, second]: Element[] = Array.from(element.querySelectorAll('li'));

      expect(first.querySelector('img')).toBeNull();
      expect(second.querySelector('img')?.getAttribute('src')).toBe(STACK_ICON_PATHS.angular);
    });

    it('centres the icon 8 px from the text and keeps it from shrinking, 14 px, 16 px from 1024 px', () => {
      const brick: Element = element.querySelector('li') as Element;
      const image: Element = brick.querySelector('img') as Element;

      expect(declared(brick, 'gap').outside).toEqual(['8px']);
      expect(declared(brick, 'align-items').outside).toEqual(['center']);
      expect(declared(image, 'flex-shrink').outside).toEqual(['0']);
      expect(declared(image, 'width')).toEqual({ outside: ['14px'], inQuery: ['16px'] });
      expect(declared(image, 'height')).toEqual({ outside: ['14px'], inQuery: ['16px'] });
    });

    it('lets the theme recolour only the white monochrome icons', async () => {
      const recoloured: StackIcon[] = ['apple', 'linux', 'dbeaver', 'kerio', 'pfsense'];
      await render(
        'herramientas',
        ([...recoloured, 'android'] as StackIcon[]).map((icon: StackIcon) => ({ text: icon, type: 'first-tone', icon })),
      );
      const images: Element[] = Array.from(element.querySelectorAll('img'));

      recoloured.forEach((_: StackIcon, index: number) => expect(declared(images[index], 'filter').outside).toEqual(['var(--brick-dark-icon-filter)']));
      expect(declared(images[recoloured.length], 'filter').outside).toEqual([]);
    });
  });

  it('has no links nor focusable elements', () => {
    expect(element.querySelectorAll('a, button, input, select, textarea, [tabindex]').length).toBe(0);
  });

  it('lays out the column as a flex column with 8 px gaps, 10 px from 1024 px', () => {
    const list: Element = element.querySelector('ul') as Element;

    expect(declared(element, 'display').outside).toEqual(['flex']);
    expect(declared(element, 'flex-direction').outside).toEqual(['column']);
    expect(declared(element, 'gap')).toEqual({ outside: ['8px'], inQuery: ['10px'] });
    expect(declared(list, 'gap')).toEqual({ outside: ['8px'], inQuery: ['10px'] });
  });

  it('shows the name in monospace at 12 px, 13 px from 1024 px', () => {
    const name: Element = element.querySelector('.name') as Element;

    expect(declared(name, 'font-family').outside[0]).toContain('var(--font-mono)');
    expect(declared(name, 'font-size')).toEqual({ outside: ['0.75rem'], inQuery: ['0.8125rem'] });
    expect(declared(name, 'color').outside).toEqual(['var(--color-text-muted)']);
  });

  it('keeps one line of height for the name even when it is empty', () => {
    expect(declared(element.querySelector('.name') as Element, 'min-height').outside).toEqual(['1lh']);
  });

  it('gives every brick a 40 px minimum height, 6 px radius, weight 600 and 8/12/16 px side padding', () => {
    const brick: Element = element.querySelector('li') as Element;

    expect(declared(brick, 'min-height').outside).toEqual(['40px']);
    expect(declared(brick, 'border-radius').outside).toEqual(['6px']);
    expect(declared(brick, 'font-weight').outside).toEqual(['600']);
    expect(declared(brick, 'font-size')).toEqual({ outside: ['0.875rem'], inQuery: ['1rem'] });
    expect(declared(brick, 'padding-inline')).toEqual({ outside: ['8px'], inQuery: ['16px'] });
    expect(declared(brick, 'padding-inline', 'min-width: 360px')).toEqual({ outside: ['8px'], inQuery: ['12px'] });
  });

  it('indents even bricks 16 px, 24 px from 1024 px, and leaves odd ones flush', () => {
    const [odd, even]: Element[] = Array.from(element.querySelectorAll('li'));

    expect(declared(even, 'margin-left')).toEqual({ outside: ['16px'], inQuery: ['24px'] });
    expect(declared(odd, 'margin-left')).toEqual({ outside: [], inQuery: [] });
  });

  it('pulls odd bricks in 16 px from the right, 24 px from 1024 px, and leaves even ones flush', () => {
    const [odd, even]: Element[] = Array.from(element.querySelectorAll('li'));

    expect(declared(odd, 'margin-right')).toEqual({ outside: ['16px'], inQuery: ['24px'] });
    expect(declared(even, 'margin-right')).toEqual({ outside: [], inQuery: [] });
  });

  it.each([
    ['first-tone', '001'],
    ['second-tone', '002'],
    ['third-tone', '003'],
    ['fourth-tone', '004'],
    ['fifth-tone', '005'],
  ])('paints the %s brick with its own background and border tokens and the primary text colour', async (tone: string, step: string) => {
    await render('front', [{ text: 'Tone', type: tone as StackBrick['type'] }]);
    const brick: Element = element.querySelector(`li.${tone}`) as Element;

    expect(declared(brick, 'background').outside).toContain(`var(--brick-${step})`);
    expect(declared(brick, 'border-color').outside).toContain(`var(--brick-border-${step})`);
    expect(declared(brick, 'color').outside).toEqual(['var(--color-text-primary)']);
  });

  it('has no hover rules', () => {
    const selectors: string[] = Array.from(document.styleSheets).flatMap((sheet: CSSStyleSheet) =>
      Array.from(sheet.cssRules).flatMap((rule: CSSRule): string[] => (rule instanceof CSSMediaRule ? Array.from(rule.cssRules) : [rule]).map((inner: CSSRule) => inner.cssText)),
    );

    expect(selectors.filter((text: string) => text.includes(':hover'))).toEqual([]);
  });
});
