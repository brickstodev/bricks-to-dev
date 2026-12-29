import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SOCIAL_LINKS } from '../../constants/social-links.constants';
import { SocialLink } from '../../interfaces/social-link.interface';
import { SocialLinksComponent } from './social-links.component';

describe('SocialLinksComponent', () => {
  let fixture: ComponentFixture<SocialLinksComponent>;
  let element: HTMLElement;
  let links: HTMLAnchorElement[];

  beforeEach(async () => {
    fixture = TestBed.createComponent(SocialLinksComponent);
    element = fixture.nativeElement;
    await fixture.whenStable();
    links = Array.from(element.querySelectorAll<HTMLAnchorElement>('a'));
  });

  it('renders every SOCIAL_LINKS entry in order with its URL', () => {
    expect(links.map((link: HTMLAnchorElement) => link.getAttribute('href'))).toEqual(SOCIAL_LINKS.map((link: SocialLink) => link.url));
  });

  it('opens each link in a new tab without sending the referrer', () => {
    for (const link of links) {
      expect(link.getAttribute('target')).toBe('_blank');
      expect(link.getAttribute('rel')).toBe('noopener noreferrer');
    }
  });

  it('names each link with its new tab warning', () => {
    expect(links.map((link: HTMLAnchorElement) => link.textContent?.replace(/\s+/g, ' ').trim())).toEqual(SOCIAL_LINKS.map((link: SocialLink) => `${link.label} (abre en una pestaña nueva)`));
  });

  it('renders the links inside a list', () => {
    expect(element.querySelector('ul[role="list"]')?.querySelectorAll('li > a').length).toBe(SOCIAL_LINKS.length);
  });

  it('loads no images, scripts or iframes', () => {
    expect(element.querySelectorAll('img, script, iframe').length).toBe(0);
  });

  it('emits linkClick with the click event', () => {
    const emitted: MouseEvent[] = [];
    fixture.componentInstance.linkClick.subscribe((event: MouseEvent) => emitted.push(event));
    const click: MouseEvent = new MouseEvent('click', { bubbles: true, cancelable: true });
    click.preventDefault();

    links[0].dispatchEvent(click);

    expect(emitted).toEqual([click]);
  });

  describe('custom properties', () => {
    /**
     * Collects the values of a property declared by the stylesheet rules matching an element, skipping pseudo-element rules and media queries.
     *
     * @param target The element whose matching rules are read.
     * @param property The CSS property to read.
     */
    function declared(target: Element, property: string): string[] {
      const result: string[] = [];
      /**
       * Walks the rules, recording the property of the matching ones.
       *
       * @param rules The rules to search.
       */
      const walk = (rules: CSSRuleList): void => {
        for (const rule of Array.from(rules)) {
          if (rule instanceof CSSStyleRule && !rule.selectorText.includes('::') && !rule.selectorText.includes(':') && target.matches(rule.selectorText)) {
            const value: string = rule.style.getPropertyValue(property);
            if (value !== '') result.push(value);
          }
        }
      };
      Array.from(document.styleSheets).forEach((sheet: CSSStyleSheet) => walk(sheet.cssRules));
      return result;
    }

    /**
     * Gives the computed line height of an element divided by its computed font size, since jsdom resolves both to pixels.
     *
     * @param target The element to measure.
     */
    function lineHeightRatio(target: Element): number {
      const style: CSSStyleDeclaration = getComputedStyle(target);
      return parseFloat(style.lineHeight) / parseFloat(style.fontSize);
    }

    it('keeps the current link color, font family and line height by default', () => {
      expect(declared(links[0], 'color')).toEqual(['var(--social-links-color, var(--color-text-muted))']);
      expect(declared(links[0], 'font-family')).toEqual(['var(--social-links-font-family, var(--font-mono), monospace)']);
      expect(declared(links[0], 'line-height')).toEqual(['var(--social-links-line-height, 1.8)']);
    });

    it('keeps the current underline by default', () => {
      expect(getComputedStyle(links[0]).textDecorationLine).toBe('underline');
    });

    it('takes the text decoration given from outside', () => {
      element.style.setProperty('--social-links-text-decoration', 'none');

      expect(getComputedStyle(links[0]).textDecorationLine).toBe('none');
    });

    it('keeps the current list direction by default', () => {
      const list: Element = element.querySelector('ul')!;

      expect(declared(list, 'flex-direction')).toEqual(['var(--social-links-direction, row)']);
      expect(getComputedStyle(list).flexDirection).toBe('row');
      expect(lineHeightRatio(links[0])).toBeCloseTo(1.8);
    });

    it('takes the values given from outside', () => {
      element.style.setProperty('--social-links-color', 'rgb(1, 2, 3)');
      element.style.setProperty('--social-links-font-family', 'serif');
      element.style.setProperty('--social-links-line-height', '1.6');
      element.style.setProperty('--social-links-direction', 'column');

      expect(getComputedStyle(links[0]).color).toBe('rgb(1, 2, 3)');
      expect(getComputedStyle(links[0]).fontFamily).toBe('serif');
      expect(lineHeightRatio(links[0])).toBeCloseTo(1.6);
      expect(getComputedStyle(element.querySelector('ul')!).flexDirection).toBe('column');
    });
  });
});
