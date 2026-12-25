import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StackBrick, StackColumn } from '../../interfaces/stack-column.interface';
import { STACK_COLUMNS } from '../../constants/stack.constants';
import { getVisibleStackColumns } from '../../utils/stack.utils';
import { StackComponent } from './stack.component';

/**
 * Builds test columns with distinct names and one brick each.
 * @param count The number of columns to build.
 */
function createColumns(count: number): StackColumn[] {
  return Array.from({ length: count }, (_: unknown, index: number): StackColumn => ({ name: `column ${index + 1}`, bricks: [{ text: `brick ${index + 1}`, type: 'first-tone' }] }));
}

/**
 * Returns the accessible names of the rendered column lists, in order.
 * @param element The host element of the stack section.
 */
function columnNames(element: HTMLElement): (string | null)[] {
  return Array.from(element.querySelectorAll('app-stack-column ul')).map((list: Element) => list.getAttribute('aria-label'));
}

/**
 * Collects the value of a property in every style rule that matches an element, with the media query that wraps it or `null` outside any.
 * @param target The element the rules must match.
 * @param property The CSS property to read.
 */
function declarations(target: Element, property: string): { value: string; media: string | null }[] {
  /**
   * Walks a rule list and its media rules looking for matching declarations.
   * @param rules The rules to search.
   * @param media The media query that wraps the rules.
   */
  const collect = (rules: CSSRuleList, media: string | null): { value: string; media: string | null }[] =>
    Array.from(rules).flatMap((rule: CSSRule): { value: string; media: string | null }[] => {
      if (rule instanceof CSSMediaRule) return collect(rule.cssRules, rule.media.mediaText);
      const value: string = rule instanceof CSSStyleRule && target.matches(rule.selectorText) ? rule.style.getPropertyValue(property) : '';
      return value !== '' ? [{ value, media }] : [];
    });
  return Array.from(document.styleSheets).flatMap((sheet: CSSStyleSheet) => collect(sheet.cssRules, null));
}

const DESKTOP = '(min-width: 1024px)';

describe('StackComponent', () => {
  let fixture: ComponentFixture<StackComponent>;
  let element: HTMLElement;

  beforeEach(async () => {
    fixture = TestBed.createComponent(StackComponent);
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('renders a section labelled by its "Los ladrillos con los que construyo" heading', () => {
    const sections: NodeListOf<HTMLElement> = element.querySelectorAll('section');
    const heading: HTMLHeadingElement | null = element.querySelector('h2');

    expect(sections.length).toBe(1);
    expect(heading?.textContent?.trim()).toBe('Los ladrillos con los que construyo');
    expect(heading?.id).not.toBe('');
    expect(sections[0].getAttribute('aria-labelledby')).toBe(heading?.id);
  });

  it('renders the "01 · Stack" eyebrow', () => {
    expect(element.querySelector('section .eyebrow')?.textContent?.trim()).toBe('01 · Stack');
  });

  it('renders one stack column per visible data column, in order', () => {
    const visible: StackColumn[] = getVisibleStackColumns(STACK_COLUMNS);

    expect(element.querySelectorAll('app-stack-column').length).toBe(visible.length);
    expect(columnNames(element)).toEqual(visible.map((column: StackColumn) => column.name || null));
  });

  it('has no h1, scripts or iframes', () => {
    expect(element.querySelectorAll('h1, script, iframe').length).toBe(0);
  });

  it('renders one image under /icons/tech/ per visible brick with an icon', () => {
    const withIcon: StackBrick[] = getVisibleStackColumns(STACK_COLUMNS)
      .flatMap((column: StackColumn) => column.bricks)
      .filter((brick: StackBrick) => brick.icon !== undefined);
    const images: HTMLImageElement[] = Array.from(element.querySelectorAll('img'));

    expect(images.length).toBe(withIcon.length);
    expect(images.every((image: HTMLImageElement) => image.getAttribute('src')?.startsWith('/icons/tech/'))).toBe(true);
  });

  it.each([1, 2, 4, 5, 9])('renders %i stack columns in order when columns has that many', async (count: number) => {
    const columns: StackColumn[] = createColumns(count);
    const otherFixture: ComponentFixture<StackComponent> = TestBed.createComponent(StackComponent);
    Object.assign(otherFixture.componentInstance, { columns });
    await otherFixture.whenStable();
    const otherElement: HTMLElement = otherFixture.nativeElement;

    expect(otherElement.querySelectorAll('app-stack-column').length).toBe(count);
    expect(columnNames(otherElement)).toEqual(columns.map((column: StackColumn) => column.name));
  });

  it('renders two unnamed columns, both without aria-label', async () => {
    const columns: StackColumn[] = [
      { name: '', bricks: [{ text: 'brick 1', type: 'first-tone' }] },
      { name: '', bricks: [{ text: 'brick 2', type: 'second-tone' }] },
    ];
    const otherFixture: ComponentFixture<StackComponent> = TestBed.createComponent(StackComponent);
    Object.assign(otherFixture.componentInstance, { columns });
    await otherFixture.whenStable();
    const otherElement: HTMLElement = otherFixture.nativeElement;

    expect(otherElement.querySelectorAll('app-stack-column').length).toBe(2);
    expect(columnNames(otherElement)).toEqual([null, null]);
  });

  describe('styles', () => {
    let section: Element;
    let wall: Element;

    beforeEach(() => {
      section = element.querySelector('section') as Element;
      wall = element.querySelector('.wall') as Element;
    });

    it('pads the band 56 px vertically, 88 px from 1024 px, and uses the page gutter inline', () => {
      expect(declarations(section, 'padding-block')).toEqual([
        { value: '56px', media: null },
        { value: '88px', media: DESKTOP },
      ]);
      expect(declarations(section, 'padding-inline')).toEqual([{ value: 'var(--page-gutter)', media: null }]);
    });

    it('paints the band with the surface background and 1 px default borders above and below', () => {
      expect(declarations(section, 'background')).toEqual([{ value: 'var(--color-bg-surface)', media: null }]);
      expect(declarations(section, 'border-block')).toEqual([{ value: '1px solid var(--color-border-default)', media: null }]);
    });

    it('lays the wall in two equal columns, 24 px between rows and 16 px between columns, outside the desktop media query', () => {
      expect(declarations(wall, 'grid-template-columns')).toContainEqual({ value: 'repeat(2, minmax(0px, 1fr))', media: null });
      expect(declarations(wall, 'gap')).toContainEqual({ value: '24px 16px', media: null });
    });

    it('lays up to four columns per row automatically, 24 px apart, inside the desktop media query', () => {
      expect(declarations(wall, 'grid-template-columns').filter(({ media }: { media: string | null }) => media === DESKTOP)).toEqual([
        { value: 'repeat(auto-fit, minmax(calc(25% - 19px), 1fr))', media: DESKTOP },
      ]);
      expect(declarations(wall, 'gap').filter(({ media }: { media: string | null }) => media === DESKTOP)).toEqual([{ value: '24px', media: DESKTOP }]);
    });

    it('sets the eyebrow in muted uppercase mono at 12 px, 13 px from 1024 px', () => {
      const eyebrow: Element = element.querySelector('.eyebrow') as Element;

      expect(declarations(eyebrow, 'font-family')).toEqual([{ value: 'var(--font-mono), monospace', media: null }]);
      expect(declarations(eyebrow, 'font-size')).toEqual([
        { value: '0.75rem', media: null },
        { value: 'var(--font-size-eyebrow)', media: DESKTOP },
      ]);
      expect(declarations(eyebrow, 'text-transform')).toEqual([{ value: 'uppercase', media: null }]);
      expect(declarations(eyebrow, 'color')).toEqual([{ value: 'var(--color-text-muted)', media: null }]);
      expect(eyebrow.textContent?.trim()).toBe('01 · Stack');
    });

    it('sets the heading at 30 px, 44 px from 1024 px, 8 px below the eyebrow and 10 px from 1024 px', () => {
      const heading: Element = element.querySelector('h2') as Element;

      expect(declarations(heading, 'font-size')).toEqual([
        { value: '1.875rem', media: null },
        { value: '2.75rem', media: DESKTOP },
      ]);
      expect(declarations(heading, 'margin-top')).toEqual([
        { value: '8px', media: null },
        { value: '10px', media: DESKTOP },
      ]);
    });

    it('separates the heading from the wall by 28 px, 40 px from 1024 px', () => {
      expect(declarations(wall, 'margin-top')).toEqual([
        { value: '28px', media: null },
        { value: '40px', media: DESKTOP },
      ]);
    });
  });
});
