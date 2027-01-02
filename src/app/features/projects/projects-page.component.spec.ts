import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PROJECT_CATEGORIES, PROJECTS } from '../../core/constants/projects.constants';
import { FilterOption } from '../../core/interfaces/filter-option.interface';
import { Project, ProjectCategory } from '../../core/interfaces/project.interface';
import { Meta, Title } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { RenderMode, ServerRoute } from '@angular/ssr';
import { routes } from '../../app.routes';
import { serverRoutes } from '../../app.routes.server';
import { SITE_TITLE } from '../../core/constants/site.constants';
import { PROJECTS_PAGE } from './constants/projects-page.constants';
import { ProjectsPageView } from './interfaces/projects-page.interface';
import { ProjectsFilter } from './types/projects-filter.types';
import { getProjectsPage } from './utils/projects-page.utils';
import { ProjectsPageComponent } from './projects-page.component';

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

describe('ProjectsPageComponent', () => {
  let fixture: ComponentFixture<ProjectsPageComponent>;
  let element: HTMLElement;

  const CATEGORIES: readonly ProjectCategory[] = [
    { id: 'web', label: 'Test web' },
    { id: 'mobile', label: 'Test mobile' },
    { id: 'open-source', label: 'Test open' },
  ];
  const TEST_PROJECTS: readonly Project[] = [
    { name: 'Featured test', featured: true, categories: ['web'], tags: ['Alpha'], points: ['Hidden point'], role: 'Test role', year: '2026' },
    { name: 'Card one', categories: ['mobile'] },
    { name: 'Card two', categories: ['web', 'mobile'] },
    { name: 'Card three' },
  ];

  /**
   * Creates the page, optionally replacing its protected data before the first render, and waits for it.
   *
   * @param overrides The protected fields to replace.
   * @param overrides.PROJECTS The projects to render instead of the data.
   * @param overrides.PROJECT_CATEGORIES The categories to use instead of the data.
   */
  async function render(overrides: { PROJECTS?: readonly Project[]; PROJECT_CATEGORIES?: readonly ProjectCategory[] } = {}): Promise<void> {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    fixture = TestBed.createComponent(ProjectsPageComponent);
    element = fixture.nativeElement;
    Object.assign(fixture.componentInstance, overrides);
    await fixture.whenStable();
  }

  /**
   * Returns the filter buttons in DOM order.
   */
  function buttons(): HTMLButtonElement[] {
    return Array.from(element.querySelectorAll('app-filter-pills button'));
  }

  /**
   * Returns the live region with the count.
   */
  function status(): HTMLElement | null {
    return element.querySelector('[role="status"]');
  }

  /**
   * Returns the project names in DOM order: the featured one first, then the cards.
   */
  function names(): string[] {
    return Array.from(element.querySelectorAll('app-featured-project .name, ul.cards > li > app-project-card .name')).map((name: Element) => name.textContent?.trim() ?? '');
  }

  /**
   * Lists the names a resolved page renders, featured first and then the rest.
   *
   * @param view The resolved page.
   */
  function expectedNames(view: ProjectsPageView | null): string[] {
    return [...(view?.featured ? [view.featured.name] : []), ...(view?.others ?? []).map((project: Project) => project.name)];
  }

  beforeEach(() => {
    window.HTMLElement.prototype.scrollIntoView = vi.fn();
  });

  it('renders a section labelled by its h1, with the eyebrow, the title and the intro of the data', async () => {
    await render();
    const section: Element | null = element.querySelector('section');
    const heading: Element | null = element.querySelector('h1');

    expect(element.querySelectorAll('h1').length).toBe(1);
    expect(heading?.id).not.toBe('');
    expect(section?.getAttribute('aria-labelledby')).toBe(heading?.id);
    expect(section?.querySelector('p.eyebrow')?.textContent?.trim()).toBe(PROJECTS_PAGE.eyebrow);
    expect(heading?.textContent?.trim()).toBe(PROJECTS_PAGE.title);
    expect(section?.querySelector('p.intro')?.textContent?.trim()).toBe(PROJECTS_PAGE.intro);
  });

  it('sets the page title and the intro as the description', async () => {
    await render();
    expect(TestBed.inject(Title).getTitle()).toBe(`Proyectos · ${SITE_TITLE}`);
    expect(TestBed.inject(Meta).getTag("name='description'")?.content).toBe(PROJECTS_PAGE.intro);
  });

  it('restores the site title and removes the description when destroyed', async () => {
    await render();
    fixture.destroy();

    expect(TestBed.inject(Title).getTitle()).toBe(SITE_TITLE);
    expect(TestBed.inject(Meta).getTag("name='description'")).toBeNull();
  });

  it('loads no scripts, iframes or images', async () => {
    await render();
    expect(element.querySelector('script, iframe, img')).toBeNull();
  });

  describe('with the data', () => {
    const expected: ProjectsPageView | null = getProjectsPage(PROJECTS, PROJECT_CATEGORIES, PROJECTS_PAGE, 'all');

    beforeEach(async () => render());

    it('renders the filters of the data in a named group, with "all" pressed', () => {
      expect(element.querySelectorAll('app-filter-pills').length).toBe(expected?.filters.length ? 1 : 0);
      expect(buttons().map((button: HTMLButtonElement) => button.textContent?.trim())).toEqual(expected?.filters.map((option: FilterOption<ProjectsFilter>) => option.label) ?? []);
      expect(buttons().map((button: HTMLButtonElement) => button.getAttribute('aria-pressed'))).toEqual(expected?.filters.map((option: FilterOption<ProjectsFilter>) => String(option.pressed)) ?? []);
    });

    it('renders the count in a live region inside the header, and every project of the data', () => {
      expect(element.querySelector('section [role="status"]')?.textContent?.trim()).toBe(expected?.count);
      expect(names()).toEqual(expectedNames(expected));
    });

    it('gives the featured project its fact sheet', () => {
      expect(element.querySelectorAll('app-featured-project dl.facts > div').length).toBe(expected?.featured ? expected.facts.length : 0);
    });
  });

  it('names the filter group and presses only "all" on load', async () => {
    await render({ PROJECTS: TEST_PROJECTS, PROJECT_CATEGORIES: CATEGORIES });

    expect(element.querySelector('app-filter-pills [role="group"]')?.getAttribute('aria-label')).toBe('Filtrar proyectos por categoría');
    expect(buttons().map((button: HTMLButtonElement) => button.getAttribute('aria-pressed'))).toEqual(['true', 'false', 'false']);
  });

  it('renders every project on load, the featured one with its facts and without points, and all names as h2', async () => {
    await render({ PROJECTS: TEST_PROJECTS, PROJECT_CATEGORIES: CATEGORIES });
    const view: ProjectsPageView | null = getProjectsPage(TEST_PROJECTS, CATEGORIES, PROJECTS_PAGE, 'all');

    expect(names()).toEqual(TEST_PROJECTS.map((project: Project) => project.name));
    expect(element.querySelectorAll('h2.name').length).toBe(TEST_PROJECTS.length);
    expect(element.querySelector('h3')).toBeNull();
    expect(element.querySelector('ul.cards')?.getAttribute('role')).toBe('list');
    expect(Array.from(element.querySelectorAll('app-featured-project dt')).map((term: Element) => term.textContent?.trim())).toEqual(view?.facts.map((fact) => fact.label));
    expect(element.querySelector('app-featured-project ul.points')).toBeNull();
    expect(status()?.textContent?.trim()).toBe(view?.count);
  });

  it('updates the pressed button, the projects and the count when a filter is clicked, keeping the focus on it', async () => {
    await render({ PROJECTS: TEST_PROJECTS, PROJECT_CATEGORIES: CATEGORIES });
    const mobile: HTMLButtonElement = buttons()[2];
    mobile.focus();

    mobile.click();
    await fixture.whenStable();

    const view: ProjectsPageView | null = getProjectsPage(TEST_PROJECTS, CATEGORIES, PROJECTS_PAGE, 'mobile');
    expect(buttons().map((button: HTMLButtonElement) => button.getAttribute('aria-pressed'))).toEqual(['false', 'false', 'true']);
    expect(names()).toEqual(expectedNames(view));
    expect(element.querySelector('app-featured-project')).toBeNull();
    expect(status()?.textContent?.trim()).toBe(view?.count);
    expect(buttons()[2]).toBe(mobile);
    expect(document.activeElement).toBe(mobile);
  });

  it('keeps the same element for a card that stays visible after a filter change', async () => {
    await render({ PROJECTS: TEST_PROJECTS, PROJECT_CATEGORIES: CATEGORIES });
    /**
     * Returns the card list item that shows a project name.
     *
     * @param name The project name to look for.
     */
    const card = (name: string): Element | undefined => Array.from(element.querySelectorAll('ul.cards > li')).find((item: Element) => item.querySelector('.name')?.textContent?.trim() === name);
    const kept: Project = TEST_PROJECTS[2];
    const before: Element | undefined = card(kept.name);

    buttons()[1].click();
    await fixture.whenStable();

    expect(element.querySelectorAll('ul.cards > li').length).toBe(getProjectsPage(TEST_PROJECTS, CATEGORIES, PROJECTS_PAGE, 'web')?.others.length);
    expect(before).toBeDefined();
    expect(card(kept.name)).toBe(before);
  });

  it('keeps the same count node and text when the active filter is clicked again', async () => {
    await render({ PROJECTS: TEST_PROJECTS, PROJECT_CATEGORIES: CATEGORIES });
    const region: HTMLElement | null = status();
    const text: string | undefined = region?.textContent;

    buttons()[0].click();
    await fixture.whenStable();

    expect(status()).toBe(region);
    expect(status()?.textContent).toBe(text);
  });

  it('hides the filters but keeps the count when they would not narrow anything', async () => {
    const cases: (readonly Project[])[] = [
      [{ name: 'A' }, { name: 'B' }],
      [
        { name: 'A', categories: ['web'] },
        { name: 'B', categories: ['web'] },
      ],
      [{ name: 'A', categories: ['web'] }],
    ];

    for (const projects of cases) {
      TestBed.resetTestingModule();
      await render({ PROJECTS: projects, PROJECT_CATEGORIES: CATEGORIES });

      expect(element.querySelector('app-filter-pills')).toBeNull();
      expect(status()?.textContent?.trim()).toBe(getProjectsPage(projects, CATEGORIES, PROJECTS_PAGE, 'all')?.count);
    }
  });

  it('renders the header but no filters, count or list without projects', async () => {
    await render({ PROJECTS: [], PROJECT_CATEGORIES: CATEGORIES });

    expect(element.querySelector('h1')).not.toBeNull();
    expect(element.querySelector('app-filter-pills, [role="status"], app-featured-project, ul.cards')).toBeNull();
  });

  it('renders the in-progress block and the contact block after the list, with their texts', async () => {
    await render({ PROJECTS: TEST_PROJECTS, PROJECT_CATEGORIES: CATEGORIES });
    const inProgress: Element | null = element.querySelector('.list > app-in-progress');
    const contact: Element | null = element.querySelector('app-project-contact');

    expect(inProgress?.previousElementSibling?.matches('ul.cards')).toBe(true);
    expect(element.querySelector('.list')?.nextElementSibling).toBe(contact);
    expect(contact?.querySelector('h2')?.textContent?.trim()).toBe(PROJECTS_PAGE.contact.title);
    expect(contact?.querySelector('.prompt')?.textContent?.trim()).toBe(PROJECTS_PAGE.contact.prompt.trim());
    expect(inProgress?.querySelector('p.text')?.textContent?.trim() ?? '').toBe(PROJECTS_PAGE.inProgress.text.trim());
  });

  it('keeps the in-progress and contact blocks without projects', async () => {
    await render({ PROJECTS: [], PROJECT_CATEGORIES: CATEGORIES });

    expect(element.querySelector('app-in-progress')).not.toBeNull();
    expect(element.querySelector('app-project-contact')).not.toBeNull();
  });

  it('renders no card list when only the featured project is left', async () => {
    await render({ PROJECTS: [TEST_PROJECTS[0], TEST_PROJECTS[1]], PROJECT_CATEGORIES: CATEGORIES });

    buttons()[1].click();
    await fixture.whenStable();

    expect(names()).toEqual([TEST_PROJECTS[0].name]);
    expect(element.querySelector('ul.cards')).toBeNull();
  });

  describe('styles', () => {
    beforeEach(async () => render({ PROJECTS: TEST_PROJECTS, PROJECT_CATEGORIES: CATEGORIES }));

    it('stacks the filters and the count 12 px apart, and spreads them in a centred row 12 px below the intro from 1024 px', () => {
      const toolbar: Element = element.querySelector('.toolbar') as Element;

      expect(declared(toolbar, 'display').outside).toEqual(['flex']);
      expect(declared(toolbar, 'flex-direction')).toEqual({ outside: ['column'], inQuery: ['row'] });
      expect(declared(toolbar, 'gap').outside).toEqual(['12px']);
      expect(declared(toolbar, 'padding-top')).toEqual({ outside: [], inQuery: ['12px'] });
      expect(declared(toolbar, 'justify-content').inQuery).toEqual(['space-between']);
      expect(declared(toolbar, 'align-items').inQuery).toEqual(['center']);
      expect(declared(element.querySelector('app-filter-pills') as Element, 'min-width').outside).toEqual(['0px']);
    });

    it('sets the count in muted mono 14 px with a 1.8 line height', () => {
      const count: Element = status() as Element;

      expect(declared(count, 'font-family').outside).toEqual(['var(--font-mono), monospace']);
      expect(declared(count, 'font-size').outside).toEqual(['0.875rem']);
      expect(declared(count, 'line-height').outside).toEqual(['1.8']);
      expect(declared(count, 'color').outside).toEqual(['var(--color-text-muted)']);
    });

    it('pads the list 56 px below, 96 px from 1024 px, with the page gutter inline and 20/24 px between blocks', () => {
      const list: Element = element.querySelector('.list') as Element;

      expect(declared(list, 'display').outside).toEqual(['flex']);
      expect(declared(list, 'flex-direction').outside).toEqual(['column']);
      expect(declared(list, 'gap')).toEqual({ outside: ['20px'], inQuery: ['24px'] });
      expect(declared(list, 'padding-bottom')).toEqual({ outside: ['56px'], inQuery: ['96px'] });
      expect(declared(list, 'padding-inline').outside).toEqual(['var(--page-gutter)']);
    });

    it('keeps the default split of the featured project with a screenshot as tall as its content', () => {
      const featured: Element = element.querySelector('app-featured-project') as Element;

      expect(declared(featured, '--featured-project-columns')).toEqual({ outside: [], inQuery: [] });
      expect(declared(featured, '--featured-project-screenshot-height').outside).toEqual(['100%']);
    });

    it('lays the cards in one column 20 px apart, and two 24 px apart from 1024 px', () => {
      const cards: Element = element.querySelector('ul.cards') as Element;

      expect(declared(cards, 'display').outside).toEqual(['grid']);
      expect(declared(cards, 'grid-template-columns')).toEqual({ outside: ['minmax(0px, 1fr)'], inQuery: ['repeat(2, minmax(0px, 1fr))'] });
      expect(declared(cards, 'gap')).toEqual({ outside: ['20px'], inQuery: ['24px'] });
    });

    it('pads the header 40/32 px with a 16 px gap, 80/48 px with 20 px from 1024 px, and uses the page gutter inline', () => {
      const section: Element = element.querySelector('section') as Element;

      expect(declared(section, 'display').outside).toEqual(['flex']);
      expect(declared(section, 'flex-direction').outside).toEqual(['column']);
      expect(declared(section, 'gap')).toEqual({ outside: ['16px'], inQuery: ['20px'] });
      expect(declared(section, 'padding-top')).toEqual({ outside: ['40px'], inQuery: ['80px'] });
      expect(declared(section, 'padding-bottom')).toEqual({ outside: ['32px'], inQuery: ['48px'] });
      expect(declared(section, 'padding-inline').outside).toEqual(['var(--page-gutter)']);
    });

    it('sets the eyebrow in muted uppercase mono at 12 px, 13 px from 1024 px', () => {
      const eyebrow: Element = element.querySelector('p.eyebrow') as Element;

      expect(declared(eyebrow, 'font-family').outside).toEqual(['var(--font-mono), monospace']);
      expect(declared(eyebrow, 'font-size')).toEqual({ outside: ['0.75rem'], inQuery: ['var(--font-size-eyebrow)'] });
      expect(declared(eyebrow, 'text-transform').outside).toEqual(['uppercase']);
      expect(declared(eyebrow, 'color').outside).toEqual(['var(--color-text-muted)']);
    });

    it('sizes the h1 40 px, 64 px from 1024 px, with a 1.04 line height and -0.04 em spacing', () => {
      const heading: Element = element.querySelector('h1') as Element;

      expect(declared(heading, 'font-size').outside.at(-1)).toBe('2.5rem');
      expect(declared(heading, 'font-size').inQuery.at(-1)).toBe('4rem');
      expect(declared(heading, 'line-height').outside.at(-1)).toBe('1.04');
      expect(declared(heading, 'letter-spacing').outside.at(-1)).toBe('-0.04em');
    });

    it('sets the intro at 17 px, 20 px from 1024 px, with a 1.55 line height, the body color and at most 760 px wide', () => {
      const intro: Element = element.querySelector('p.intro') as Element;

      expect(declared(intro, 'font-size')).toEqual({ outside: ['1.0625rem'], inQuery: ['1.25rem'] });
      expect(declared(intro, 'line-height').outside).toEqual(['1.55']);
      expect(declared(intro, 'color').outside).toEqual(['var(--color-text-body)']);
      expect(declared(intro, 'max-width').outside).toEqual(['760px']);
    });
  });
});

describe('projects route', () => {
  it('renders the projects page at /projects', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness: RouterTestingHarness = await RouterTestingHarness.create();

    const page: ProjectsPageComponent = await harness.navigateByUrl('/projects', ProjectsPageComponent);

    expect(page).toBeInstanceOf(ProjectsPageComponent);
  });

  it('is prerendered', () => {
    expect(serverRoutes.find((route: ServerRoute) => route.path === 'projects')?.renderMode).toBe(RenderMode.Prerender);
  });
});
