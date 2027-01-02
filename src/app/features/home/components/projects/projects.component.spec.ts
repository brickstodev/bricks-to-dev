import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideRouter, RouterLink } from '@angular/router';
import { ProjectsSection } from '../../interfaces/project.interface';
import { PROJECTS } from '../../../../core/constants/projects.constants';
import { ALL_PROJECTS_URL } from '../../constants/projects.constants';
import { getProjectsSection } from '../../utils/projects.utils';
import { ProjectsComponent } from './projects.component';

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

describe('ProjectsComponent', () => {
  let fixture: ComponentFixture<ProjectsComponent>;
  let element: HTMLElement;
  const SECTION: ProjectsSection = {
    featured: { name: 'Featured test', tags: [], points: [] },
    others: [{ name: 'Card one' }, { name: 'Card two' }, { name: 'Card three' }],
    allProjectsUrl: '/projects',
  };

  /**
   * Creates the component, optionally replacing its protected section before the first render, and waits for it.
   *
   * @param section The section to render instead of the one built from the data, when given.
   */
  async function render(section?: ProjectsSection | null): Promise<void> {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    fixture = TestBed.createComponent(ProjectsComponent);
    element = fixture.nativeElement;
    if (section !== undefined) {
      Object.assign(fixture.componentInstance, { section });
    }
    await fixture.whenStable();
  }

  describe('with the data', () => {
    const expected: ProjectsSection | null = getProjectsSection(PROJECTS, ALL_PROJECTS_URL);

    beforeEach(async () => {
      await render();
    });

    it('renders a section with the "proyectos" anchor labelled by its "Obras terminadas" heading', () => {
      const sections: NodeListOf<HTMLElement> = element.querySelectorAll('section');
      const heading: HTMLHeadingElement | null = element.querySelector('h2');

      expect(sections.length).toBe(1);
      expect(sections[0].id).toBe('proyectos');
      expect(heading?.textContent?.trim()).toBe('Obras terminadas');
      expect(heading?.id).not.toBe('');
      expect(sections[0].getAttribute('aria-labelledby')).toBe(heading?.id);
    });

    it('renders the "02 · Proyectos" eyebrow', () => {
      expect(element.querySelector('section .eyebrow')?.textContent?.trim()).toBe('02 · Proyectos');
    });

    it('renders as many featured projects and cards as the resolved section has', () => {
      expect(element.querySelectorAll('app-featured-project').length).toBe(expected?.featured ? 1 : 0);
      expect(element.querySelectorAll('ul.cards > li > app-project-card').length).toBe(expected?.others.length ?? 0);
    });

    it('renders one "see all" link per position only when the data has an address', () => {
      expect(element.querySelectorAll('a.all').length).toBe(expected?.allProjectsUrl ? 2 : 0);
    });

    it('builds the "see all" links with the router, to the data address', () => {
      const links: HTMLAnchorElement[] = fixture.debugElement
        .queryAll(By.directive(RouterLink))
        .map((link) => link.nativeElement as HTMLAnchorElement)
        .filter((link: HTMLAnchorElement) => link.matches('a.all'));

      expect(links.length).toBe(expected?.allProjectsUrl ? 2 : 0);
      expect(links.every((link: HTMLAnchorElement) => link.getAttribute('href') === ALL_PROJECTS_URL.trim())).toBe(true);
    });

    it('has no h1, scripts or iframes', () => {
      expect(element.querySelectorAll('h1, script, iframe').length).toBe(0);
    });
  });

  it('renders nothing when there is no section', async () => {
    await render(null);

    expect(element.children.length).toBe(0);
  });

  it('renders no featured project when the section has none', async () => {
    await render({ ...SECTION, featured: null });

    expect(element.querySelector('app-featured-project')).toBeNull();
    expect(element.querySelectorAll('app-project-card').length).toBe(SECTION.others.length);
  });

  it('renders the cards in a list, in order', async () => {
    await render(SECTION);

    const list: HTMLUListElement | null = element.querySelector('ul.cards');
    const names: string[] = Array.from(element.querySelectorAll('app-project-card h3')).map((title: Element) => title.textContent?.trim() ?? '');

    expect(list?.getAttribute('role')).toBe('list');
    expect(names).toEqual(SECTION.others.map((project: { name: string }) => project.name));
  });

  it('renders no card list when there are no other projects', async () => {
    await render({ ...SECTION, others: [] });

    expect(element.querySelector('ul.cards')).toBeNull();
    expect(element.querySelector('app-project-card')).toBeNull();
    expect(element.querySelector('app-featured-project')).not.toBeNull();
  });

  it('renders no "see all" link without an address', async () => {
    await render({ ...SECTION, allProjectsUrl: null });

    expect(element.querySelectorAll('a.all').length).toBe(0);
  });

  it('renders two "see all" links with the same address, one after the heading and one closing the section', async () => {
    await render(SECTION);

    const section: HTMLElement | null = element.querySelector('section');
    const links: HTMLAnchorElement[] = Array.from(element.querySelectorAll('a.all'));
    const top: HTMLAnchorElement | null = element.querySelector('.heading > a.all.top');
    const bottom: HTMLAnchorElement | null = element.querySelector('section > a.all.bottom');

    expect(links.length).toBe(2);
    expect(links.map((link: HTMLAnchorElement) => link.getAttribute('href'))).toEqual([SECTION.allProjectsUrl, SECTION.allProjectsUrl]);
    expect(links.every((link: HTMLAnchorElement) => !link.hasAttribute('target'))).toBe(true);
    expect(top?.previousElementSibling?.querySelector('h2')).not.toBeNull();
    expect(section?.lastElementChild).toBe(bottom);
    expect(links.map((link: HTMLAnchorElement) => link.textContent?.replace(/\s+/g, ' ').trim())).toEqual(['Ver todos los proyectos →', 'Ver todos los proyectos →']);
    expect(links.map((link: HTMLAnchorElement) => link.querySelector('[aria-hidden="true"]')?.textContent?.trim())).toEqual(['→', '→']);
  });

  describe('styles', () => {
    let section: Element;

    beforeEach(async () => {
      await render(SECTION);
      section = element.querySelector('section') as Element;
    });

    it('pads the section 56 px vertically, 96 px from 1024 px, and uses the page gutter inline', () => {
      expect(declarations(section, 'padding-block')).toEqual([
        { value: '56px', media: null },
        { value: '96px', media: DESKTOP },
      ]);
      expect(declarations(section, 'padding-inline')).toEqual([{ value: 'var(--page-gutter)', media: null }]);
    });

    it('stacks the blocks in a column 24 px apart, 40 px from 1024 px', () => {
      expect(declarations(section, 'display')).toEqual([{ value: 'flex', media: null }]);
      expect(declarations(section, 'flex-direction')).toEqual([{ value: 'column', media: null }]);
      expect(declarations(section, 'gap')).toEqual([
        { value: '24px', media: null },
        { value: '40px', media: DESKTOP },
      ]);
    });

    it('lays the heading in a row aligned to the bottom only from 1024 px', () => {
      const heading: Element = element.querySelector('.heading') as Element;

      expect(declarations(heading, 'display')).toEqual([{ value: 'flex', media: DESKTOP }]);
      expect(declarations(heading, 'justify-content')).toEqual([{ value: 'space-between', media: DESKTOP }]);
      expect(declarations(heading, 'align-items')).toEqual([{ value: 'flex-end', media: DESKTOP }]);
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

    it('hides the top link outside the desktop media query and the bottom link inside it', () => {
      const top: Element = element.querySelector('.all.top') as Element;
      const bottom: Element = element.querySelector('.all.bottom') as Element;

      expect(declarations(top, 'display')).toContainEqual({ value: 'none', media: null });
      expect(declarations(top, 'display')).not.toContainEqual({ value: 'none', media: DESKTOP });
      expect(declarations(bottom, 'display')).toContainEqual({ value: 'none', media: DESKTOP });
      expect(declarations(bottom, 'display')).not.toContainEqual({ value: 'none', media: null });
    });

    it('keeps the bottom link from stretching in the column and lets the top link follow the bottom alignment of the heading', () => {
      const top: Element = element.querySelector('.all.top') as Element;
      const bottom: Element = element.querySelector('.all.bottom') as Element;

      expect(declarations(bottom, 'align-self')).toEqual([{ value: 'flex-start', media: null }]);
      expect(declarations(top, 'align-self')).toEqual([]);
    });

    it('sets both links in semibold accent text at 15 px, 16 px from 1024 px, without underline and at least 24 px tall', () => {
      for (const link of Array.from(element.querySelectorAll('a.all'))) {
        expect(declarations(link, 'color')).toContainEqual({ value: 'var(--color-text-accent)', media: null });
        expect(declarations(link, 'font-weight')).toEqual([{ value: '600', media: null }]);
        expect(declarations(link, 'font-size')).toEqual([
          { value: '0.9375rem', media: null },
          { value: '1rem', media: DESKTOP },
        ]);
        expect(declarations(link, 'text-decoration')).toEqual([{ value: 'none', media: null }]);
        expect(declarations(link, 'min-height')).toEqual([{ value: '24px', media: null }]);
        expect(declarations(link, 'display')).toContainEqual({ value: 'inline-flex', media: null });
      }
    });

    it('keeps a space-wide gap before the arrow, which the flex layout would otherwise drop', () => {
      for (const link of Array.from(element.querySelectorAll('a.all'))) {
        expect(declarations(link, 'column-gap')).toEqual([{ value: '0.25em', media: null }]);
      }
    });

    it('lays the cards in one column, two equal columns from 1024 px, 24 px apart', () => {
      const cards: Element = element.querySelector('ul.cards') as Element;

      expect(declarations(cards, 'display')).toEqual([{ value: 'grid', media: null }]);
      expect(declarations(cards, 'grid-template-columns')).toEqual([
        { value: 'minmax(0px, 1fr)', media: null },
        { value: 'repeat(2, minmax(0px, 1fr))', media: DESKTOP },
      ]);
      expect(declarations(cards, 'gap')).toEqual([{ value: '24px', media: null }]);
    });
  });
});
