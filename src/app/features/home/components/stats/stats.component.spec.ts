import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Stat } from '../../interfaces/stat.interface';
import { STATS } from '../../constants/stats.constants';
import { StatsComponent } from './stats.component';

/**
 * Builds test figures with distinct labels, values and screen reader sentences.
 * @param count The number of figures to build.
 */
function createStats(count: number): Stat[] {
  return Array.from({ length: count }, (_: unknown, index: number): Stat => ({ value: `${index + 1}`, label: `test label ${index + 1}`, screenReaderText: `${index + 1} test label ${index + 1}` }));
}

describe('StatsComponent', () => {
  let fixture: ComponentFixture<StatsComponent>;
  let element: HTMLElement;

  beforeEach(async () => {
    fixture = TestBed.createComponent(StatsComponent);
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('renders a single list named "Cifras"', () => {
    const lists: NodeListOf<HTMLUListElement> = element.querySelectorAll('ul');

    expect(lists.length).toBe(1);
    expect(lists[0].getAttribute('role')).toBe('list');
    expect(lists[0].getAttribute('aria-label')).toBe('Cifras');
  });

  it('renders one list item with a stat card for each entry of STATS, in order', () => {
    const items: HTMLLIElement[] = Array.from(element.querySelectorAll<HTMLLIElement>('ul > li'));

    expect(items.length).toBe(STATS.length);
    expect(items.map((item: HTMLLIElement) => item.querySelectorAll(':scope > app-stat-card').length)).toEqual(STATS.map(() => 1));
    expect(items.map((item: HTMLLIElement) => item.querySelector('.value')?.textContent?.trim())).toEqual(STATS.map((stat: Stat) => stat.value));
    expect(items.map((item: HTMLLIElement) => item.querySelector('.label')?.textContent?.trim())).toEqual(STATS.map((stat: Stat) => stat.label));
    expect(items.map((item: HTMLLIElement) => item.querySelector('.visually-hidden')?.textContent?.trim())).toEqual(STATS.map((stat: Stat) => stat.screenReaderText));
  });

  it.each([1, 2, 4, 5, 9])('renders %i list items with a stat card each, in order, when STATS has that many figures', async (count: number) => {
    const stats: Stat[] = createStats(count);
    const otherFixture: ComponentFixture<StatsComponent> = TestBed.createComponent(StatsComponent);
    Object.assign(otherFixture.componentInstance, { STATS: stats });
    await otherFixture.whenStable();
    const items: HTMLLIElement[] = Array.from((otherFixture.nativeElement as HTMLElement).querySelectorAll<HTMLLIElement>('ul > li'));

    expect(items.length).toBe(count);
    expect(items.map((item: HTMLLIElement) => item.querySelectorAll(':scope > app-stat-card').length)).toEqual(stats.map(() => 1));
    expect(items.map((item: HTMLLIElement) => item.querySelector('.label')?.textContent?.trim())).toEqual(stats.map((stat: Stat) => stat.label));
    expect(items.map((item: HTMLLIElement) => item.querySelector('.value')?.textContent?.trim())).toEqual(stats.map((stat: Stat) => stat.value));
  });

  it('has no headings or sections', () => {
    expect(element.querySelectorAll('h1, h2, h3, h4, h5, h6, section').length).toBe(0);
  });

  it('loads no images, scripts or iframes', () => {
    expect(element.querySelectorAll('img, script, iframe').length).toBe(0);
  });

  it('takes its side margin from the shared page gutter', () => {
    /**
     * Collects the style rules that match an element, including those inside media queries.
     * @param rules The rules to search.
     */
    const collect = (rules: CSSRuleList): CSSStyleRule[] =>
      Array.from(rules).flatMap((rule: CSSRule): CSSStyleRule[] => {
        if (rule instanceof CSSMediaRule) return collect(rule.cssRules);
        return rule instanceof CSSStyleRule && element.matches(rule.selectorText) ? [rule] : [];
      });
    const values: string[] = Array.from(document.styleSheets)
      .flatMap((sheet: CSSStyleSheet) => collect(sheet.cssRules))
      .map((rule: CSSStyleRule) => rule.style.getPropertyValue('padding-inline'))
      .filter((value: string) => value !== '');

    expect(values).toEqual(['var(--page-gutter)']);
  });

  it('separates the cards by 12 px outside the desktop media query', () => {
    /**
     * Collects the media query of each style rule that matches an element and sets `gap`, or `null` outside any media query.
     * @param target The element the rules must match.
     * @param rules The rules to search.
     * @param media The media query that wraps the rules.
     */
    const collect = (target: Element, rules: CSSRuleList, media: string | null): { gap: string; media: string | null }[] =>
      Array.from(rules).flatMap((rule: CSSRule): { gap: string; media: string | null }[] => {
        if (rule instanceof CSSMediaRule) return collect(target, rule.cssRules, rule.media.mediaText);
        return rule instanceof CSSStyleRule && target.matches(rule.selectorText) && rule.style.getPropertyValue('gap') !== '' ? [{ gap: rule.style.getPropertyValue('gap'), media }] : [];
      });
    const list: Element = element.querySelector('ul') as Element;
    const gaps: { gap: string; media: string | null }[] = Array.from(document.styleSheets).flatMap((sheet: CSSStyleSheet) => collect(list, sheet.cssRules, null));

    expect(gaps.filter(({ media }: { media: string | null }) => media !== '(min-width: 1024px)')).toEqual([{ gap: '12px', media: null }]);
  });

  it('lays up to four cards per row automatically, 16 px apart, only inside the desktop media query', () => {
    /**
     * Collects the media query, columns and gap of each style rule that matches an element and sets `grid-template-columns`, or `null` outside any media query.
     * @param target The element the rules must match.
     * @param rules The rules to search.
     * @param media The media query that wraps the rules.
     */
    const collect = (target: Element, rules: CSSRuleList, media: string | null): { columns: string; gap: string; media: string | null }[] =>
      Array.from(rules).flatMap((rule: CSSRule): { columns: string; gap: string; media: string | null }[] => {
        if (rule instanceof CSSMediaRule) return collect(target, rule.cssRules, rule.media.mediaText);
        const columns: string = rule instanceof CSSStyleRule && target.matches(rule.selectorText) ? rule.style.getPropertyValue('grid-template-columns') : '';
        return columns !== '' ? [{ columns, gap: (rule as CSSStyleRule).style.getPropertyValue('gap'), media }] : [];
      });
    const list: Element = element.querySelector('ul') as Element;
    const layouts: { columns: string; gap: string; media: string | null }[] = Array.from(document.styleSheets).flatMap((sheet: CSSStyleSheet) => collect(list, sheet.cssRules, null));

    expect(layouts).toEqual([{ columns: 'repeat(auto-fit, minmax(calc(25% - 13px), 1fr))', gap: '16px', media: '(min-width: 1024px)' }]);
  });
});
