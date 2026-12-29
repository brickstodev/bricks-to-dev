import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AboutSection } from '../../interfaces/about.interface';
import { ABOUT } from '../../constants/about.constants';
import { getAboutSection } from '../../utils/about.utils';
import { AboutComponent } from './about.component';

/**
 * Returns the text of an element without the parts hidden from assistive technology, as its accessible name.
 *
 * @param target The element to read.
 */
function visibleName(target: Element): string {
  const clone: Element = target.cloneNode(true) as Element;
  clone.querySelectorAll('[aria-hidden="true"]').forEach((hidden: Element) => hidden.remove());
  return clone.textContent?.trim() ?? '';
}

/**
 * Collects the value of a property in every style rule that matches an element, with the media query that wraps it or `null` outside any.
 *
 * @param target The element the rules must match.
 * @param property The CSS property to read.
 */
function declarations(target: Element, property: string): { value: string; media: string | null }[] {
  /**
   * Walks a rule list and its media rules looking for matching declarations.
   *
   * @param rules The rules to search.
   * @param media The media query that wraps the rules.
   */
  const collect = (rules: CSSRuleList, media: string | null): { value: string; media: string | null }[] =>
    Array.from(rules).flatMap((rule: CSSRule): { value: string; media: string | null }[] => {
      if (rule instanceof CSSMediaRule) return collect(rule.cssRules, rule.media.mediaText);
      const value: string = rule instanceof CSSStyleRule && !rule.selectorText.includes(':has(') && target.matches(rule.selectorText) ? rule.style.getPropertyValue(property) : '';
      return value !== '' ? [{ value, media }] : [];
    });
  return Array.from(document.styleSheets).flatMap((sheet: CSSStyleSheet) => collect(sheet.cssRules, null));
}

/**
 * Collects the value of a property in every style rule whose selector contains every given fragment, with the media query that wraps it or `null` outside any.
 *
 * @param fragments Pieces the selector must contain, such as a class or a pseudo-class.
 * @param property The CSS property to read.
 */
function declarationsBySelector(fragments: string[], property: string): { value: string; media: string | null }[] {
  /**
   * Walks a rule list and its media rules looking for rules with every fragment.
   *
   * @param rules The rules to search.
   * @param media The media query that wraps the rules.
   */
  const collect = (rules: CSSRuleList, media: string | null): { value: string; media: string | null }[] =>
    Array.from(rules).flatMap((rule: CSSRule): { value: string; media: string | null }[] => {
      if (rule instanceof CSSMediaRule) return collect(rule.cssRules, rule.media.mediaText);
      const value: string = rule instanceof CSSStyleRule && fragments.every((fragment: string) => rule.selectorText.includes(fragment)) ? rule.style.getPropertyValue(property) : '';
      return value !== '' ? [{ value, media }] : [];
    });
  return Array.from(document.styleSheets).flatMap((sheet: CSSStyleSheet) => collect(sheet.cssRules, null));
}

const DESKTOP = '(min-width: 1024px)';

describe('AboutComponent', () => {
  let fixture: ComponentFixture<AboutComponent>;
  let element: HTMLElement;
  const expected: AboutSection = getAboutSection(ABOUT);

  /**
   * Creates the component, optionally replacing its protected section before the first render, and waits for it.
   *
   * @param section The section to render instead of the one built from the data, when given.
   */
  async function render(section?: AboutSection): Promise<void> {
    fixture = TestBed.createComponent(AboutComponent);
    element = fixture.nativeElement;
    if (section !== undefined) {
      Object.assign(fixture.componentInstance, { section });
    }
    await fixture.whenStable();
  }

  describe('with the data', () => {
    beforeEach(async () => {
      await render();
    });

    it('renders a section with the "sobre-mi" anchor labelled by its "Bases sólidas, piezas que encajan" heading', () => {
      const sections: NodeListOf<HTMLElement> = element.querySelectorAll('section');
      const heading: HTMLHeadingElement | null = element.querySelector('h2');

      expect(sections.length).toBe(1);
      expect(sections[0].id).toBe('sobre-mi');
      expect(heading?.textContent?.trim()).toBe('Bases sólidas, piezas que encajan');
      expect(heading?.id).not.toBe('');
      expect(sections[0].getAttribute('aria-labelledby')).toBe(heading?.id);
    });

    it('renders the "04 · Sobre mí" eyebrow', () => {
      expect(element.querySelector('section .eyebrow')?.textContent?.trim()).toBe('04 · Sobre mí');
    });

    it('renders the story in a single paragraph', () => {
      const stories: NodeListOf<HTMLParagraphElement> = element.querySelectorAll('p.story');

      expect(stories.length).toBe(1);
      expect(stories[0].textContent?.trim()).toBe(expected.story.trim());
    });

    it('renders the "Trayectoria" list with one item per stage holding its title and years in order', () => {
      const list: HTMLUListElement | null = element.querySelector('ul.stages');
      const items: HTMLLIElement[] = Array.from(list?.querySelectorAll(':scope > li') ?? []);

      expect(list?.getAttribute('role')).toBe('list');
      expect(list?.getAttribute('aria-label')).toBe('Trayectoria');
      expect(items.map((item: HTMLLIElement) => item.querySelector('.title')?.textContent?.trim())).toEqual(expected.stages.map(({ title }) => title));
      expect(items.map((item: HTMLLIElement) => item.querySelector('.years')?.textContent?.trim())).toEqual(expected.stages.map(({ years }) => years));
    });

    it('renders the card when the resolved section has one and the CV link only when it has a path', () => {
      expect(element.querySelectorAll('app-now-card').length).toBe(expected.now ? 1 : 0);
      expect(element.querySelectorAll('a.cv').length).toBe(expected.cvUrl ? 1 : 0);
    });
  });

  describe('with invented sections', () => {
    const SECTION: AboutSection = {
      story: 'Test story',
      stages: [
        { title: 'Stage one', years: '2020' },
        { title: 'Stage two', years: '2021' },
      ],
      now: { updated: null, items: [{ label: 'Label', value: 'Value' }] },
      cvUrl: null,
    };

    it('renders no list without stages', async () => {
      await render({ ...SECTION, stages: [] });

      expect(element.querySelector('ul')).toBeNull();
    });

    it('renders no card without one', async () => {
      await render({ ...SECTION, now: null });

      expect(element.querySelector('app-now-card')).toBeNull();
    });

    it('renders the card when there is one', async () => {
      await render(SECTION);

      expect(element.querySelectorAll('app-now-card').length).toBe(1);
    });

    it('renders no link without a CV path', async () => {
      await render(SECTION);

      expect(element.querySelector('a')).toBeNull();
    });

    it('renders a download link named "Descargar CV (PDF)" with a hidden arrow when there is a CV path', async () => {
      await render({ ...SECTION, cvUrl: '/cv/test.pdf' });
      const links: NodeListOf<HTMLAnchorElement> = element.querySelectorAll('a');
      const arrow: HTMLElement | null = links[0]?.querySelector('[aria-hidden="true"]');

      expect(links.length).toBe(1);
      expect(links[0].hasAttribute('download')).toBe(true);
      expect(links[0].getAttribute('href')).toBe('/cv/test.pdf');
      expect(links[0].hasAttribute('target')).toBe(false);
      expect(visibleName(links[0])).toBe('Descargar CV (PDF)');
      expect(arrow?.textContent?.trim()).toBe('→');
    });
  });

  describe('styles', () => {
    const SECTION: AboutSection = {
      story: 'Test story',
      stages: [{ title: 'Stage one', years: '2020' }],
      now: { updated: null, items: [{ label: 'Label', value: 'Value' }] },
      cvUrl: '/cv/test.pdf',
    };
    let section: Element;

    beforeEach(async () => {
      await render(SECTION);
      section = element.querySelector('section') as Element;
    });

    it('pads the section 56 px vertically, 96 px from 1024 px, uses the page gutter inline and has no background', () => {
      expect(declarations(section, 'padding-block')).toEqual([
        { value: '56px', media: null },
        { value: '96px', media: DESKTOP },
      ]);
      expect(declarations(section, 'padding-inline')).toEqual([{ value: 'var(--page-gutter)', media: null }]);
      expect(declarations(section, 'background')).toEqual([]);
      expect(declarations(section, 'background-color')).toEqual([]);
    });

    it('stacks the section in a column 20 px apart and lays it in a row aligned to the top 48 px apart from 1024 px', () => {
      expect(declarations(section, 'display')).toEqual([{ value: 'flex', media: null }]);
      expect(declarations(section, 'flex-direction')).toEqual([
        { value: 'column', media: null },
        { value: 'row', media: DESKTOP },
      ]);
      expect(declarations(section, 'align-items')).toEqual([{ value: 'flex-start', media: DESKTOP }]);
      expect(declarations(section, 'gap')).toEqual([
        { value: '20px', media: null },
        { value: '48px', media: DESKTOP },
      ]);
    });

    it('stacks the main column 20 px apart, 24 px from 1024 px, where it takes the free width', () => {
      const main: Element = element.querySelector('.main') as Element;

      expect(declarations(main, 'display')).toEqual([{ value: 'flex', media: null }]);
      expect(declarations(main, 'flex-direction')).toEqual([{ value: 'column', media: null }]);
      expect(declarations(main, 'gap')).toEqual([
        { value: '20px', media: null },
        { value: '24px', media: DESKTOP },
      ]);
      expect(declarations(main, 'flex-grow')).toEqual([{ value: '1', media: DESKTOP }]);
      expect(declarations(main, 'flex-shrink')).toEqual([{ value: '1', media: DESKTOP }]);
      expect(declarations(main, 'flex-basis')).toEqual([{ value: '0px', media: DESKTOP }]);
      expect(declarations(main, 'min-width')).toHaveLength(1);
      expect(declarations(main, 'min-width')[0].media).toBe(DESKTOP);
    });

    it('keeps the card 380 px wide from 1024 px without growing or shrinking', () => {
      const card: Element = element.querySelector('app-now-card') as Element;

      expect(declarations(card, 'width')).toEqual([{ value: '380px', media: DESKTOP }]);
      expect(declarations(card, 'flex-grow')).toEqual([{ value: '0', media: DESKTOP }]);
      expect(declarations(card, 'flex-shrink')).toEqual([{ value: '0', media: DESKTOP }]);
    });

    it('limits the story to 70ch from 1024 px only when the section has no card', () => {
      expect(declarationsBySelector([':not(:has(app-now-card))', '.story'], 'max-width')).toEqual([{ value: '70ch', media: DESKTOP }]);
      expect(declarations(element.querySelector('.story') as Element, 'max-width')).toEqual([]);
    });

    it('sets the story in body text at 16 px, 18 px from 1024 px, with a 1.6 line height, breaking long words anywhere', () => {
      const story: Element = element.querySelector('.story') as Element;

      expect(declarations(story, 'color')).toEqual([{ value: 'var(--color-text-body)', media: null }]);
      expect(declarations(story, 'font-size')).toEqual([
        { value: '1rem', media: null },
        { value: '1.125rem', media: DESKTOP },
      ]);
      expect(declarations(story, 'line-height')).toEqual([{ value: '1.6', media: null }]);
      expect(declarations(story, 'overflow-wrap')).toEqual([{ value: 'anywhere', media: null }]);
    });

    it('draws the default border above the list and below each stage', () => {
      const list: Element = element.querySelector('ul.stages') as Element;
      const item: Element = element.querySelector('ul.stages > li') as Element;

      expect(declarations(list, 'border-top')).toEqual([{ value: '1px solid var(--color-border-default)', media: null }]);
      expect(declarations(item, 'border-bottom')).toEqual([{ value: '1px solid var(--color-border-default)', media: null }]);
    });

    it('stacks each stage 4 px apart with 14 px padding and lays it in a wrapping row with 18 px padding from 1024 px', () => {
      const item: Element = element.querySelector('ul.stages > li') as Element;

      expect(declarations(item, 'display')).toEqual([{ value: 'flex', media: null }]);
      expect(declarations(item, 'flex-direction')).toEqual([
        { value: 'column', media: null },
        { value: 'row', media: DESKTOP },
      ]);
      expect(declarations(item, 'gap')).toEqual([{ value: '4px', media: null }]);
      expect(declarations(item, 'column-gap')).toEqual([
        { value: '4px', media: null },
        { value: '16px', media: DESKTOP },
      ]);
      expect(declarations(item, 'flex-wrap')).toEqual([{ value: 'wrap', media: DESKTOP }]);
      expect(declarations(item, 'justify-content')).toEqual([{ value: 'space-between', media: DESKTOP }]);
      expect(declarations(item, 'padding-block')).toEqual([
        { value: '14px', media: null },
        { value: '18px', media: DESKTOP },
      ]);
    });

    it('sets the stage title in semibold primary text at 15 px, 16 px from 1024 px, with a 16rem basis and breaking long words anywhere', () => {
      const title: Element = element.querySelector('.stages .title') as Element;

      expect(declarations(title, 'color')).toEqual([{ value: 'var(--color-text-primary)', media: null }]);
      expect(declarations(title, 'font-weight')).toEqual([{ value: '600', media: null }]);
      expect(declarations(title, 'font-size')).toEqual([
        { value: '0.9375rem', media: null },
        { value: '1rem', media: DESKTOP },
      ]);
      expect(declarations(title, 'line-height')).toEqual([{ value: '1.2', media: null }]);
      expect(declarations(title, 'flex-grow')).toEqual([{ value: '1', media: DESKTOP }]);
      expect(declarations(title, 'flex-shrink')).toEqual([{ value: '1', media: DESKTOP }]);
      expect(declarations(title, 'flex-basis')).toEqual([{ value: '16rem', media: DESKTOP }]);
      expect(declarations(title, 'min-width')).toHaveLength(1);
      expect(declarations(title, 'min-width')[0].media).toBe(DESKTOP);
      expect(declarations(title, 'overflow-wrap')).toEqual([{ value: 'anywhere', media: null }]);
    });

    it('sets the stage years in muted mono at 13 px, 14 px from 1024 px, breaking anywhere below 1024 px and never wrapping from it', () => {
      const years: Element = element.querySelector('.stages .years') as Element;

      expect(declarations(years, 'color')).toEqual([{ value: 'var(--color-text-muted)', media: null }]);
      expect(declarations(years, 'font-family')).toEqual([{ value: 'var(--font-mono), monospace', media: null }]);
      expect(declarations(years, 'font-size')).toEqual([
        { value: '0.8125rem', media: null },
        { value: '0.875rem', media: DESKTOP },
      ]);
      expect(declarations(years, 'line-height')).toEqual([{ value: '1.8', media: null }]);
      expect(declarations(years, 'overflow-wrap')).toEqual([{ value: 'anywhere', media: null }]);
      expect(declarations(years, 'white-space')).toEqual([{ value: 'nowrap', media: DESKTOP }]);
      expect(declarations(years, 'flex-shrink')).toEqual([{ value: '0', media: DESKTOP }]);
    });

    it('keeps the CV link at least 24 px tall without stretching in the column', () => {
      const link: Element = element.querySelector('a.cv') as Element;

      expect(declarations(link, 'min-height')).toEqual([{ value: '24px', media: null }]);
      expect(declarations(link, 'align-self')).toEqual([{ value: 'flex-start', media: null }]);
    });

    it('styles the eyebrow, the heading and the CV link with the shared section mixins', () => {
      const eyebrow: Element = element.querySelector('.eyebrow') as Element;
      const heading: Element = element.querySelector('h2') as Element;
      const link: Element = element.querySelector('a.cv') as Element;

      expect(declarations(eyebrow, 'font-size')).toEqual([
        { value: '0.75rem', media: null },
        { value: 'var(--font-size-eyebrow)', media: DESKTOP },
      ]);
      expect(declarations(eyebrow, 'text-transform')).toEqual([{ value: 'uppercase', media: null }]);
      expect(declarations(heading, 'font-size')).toEqual([
        { value: '1.875rem', media: null },
        { value: '2.75rem', media: DESKTOP },
      ]);
      expect(declarations(heading, 'margin-top')).toEqual([
        { value: '8px', media: null },
        { value: '10px', media: DESKTOP },
      ]);
      expect(declarations(link, 'color')).toEqual([{ value: 'var(--color-text-accent)', media: null }]);
      expect(declarations(link, 'font-weight')).toEqual([{ value: '600', media: null }]);
      expect(declarations(link, 'font-size')).toEqual([
        { value: '0.9375rem', media: null },
        { value: '1rem', media: DESKTOP },
      ]);
      expect(declarations(link, 'display')).toEqual([{ value: 'inline-flex', media: null }]);
      expect(declarations(link, 'text-decoration')).toEqual([{ value: 'none', media: null }]);
    });
  });
});
