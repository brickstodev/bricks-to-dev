import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { ServerRoute } from '@angular/ssr';
import { routes } from '../../app.routes';
import { serverRoutes } from '../../app.routes.server';
import { PROJECTS } from '../../core/constants/projects.constants';
import { Project } from '../../core/interfaces/project.interface';
import { getProjectPages } from '../../core/utils/project-data.utils';
import { NotFoundComponent } from '../not-found/not-found.component';
import { PROJECT_DETAIL } from './constants/project-detail.constants';
import { SITE_TITLE } from '../../core/constants/site.constants';
import { ProjectDetailView } from './interfaces/project-detail.interface';
import { getProjectDetail } from './utils/project-detail.utils';
import { of } from 'rxjs';
import { ProjectDetailComponent } from './project-detail.component';

const PAGES: Project[] = getProjectPages(PROJECTS);

/**
 * Gives the trimmed slug of a project with a page.
 *
 * @param project The project.
 */
function slugOf(project: Project): string {
  return project.slug?.trim() ?? '';
}

/**
 * Resolves the detail of a project with a page from the real data.
 *
 * @param project The project.
 */
function viewOf(project: Project): ProjectDetailView {
  return getProjectDetail(PROJECTS, slugOf(project), PROJECT_DETAIL) as ProjectDetailView;
}

describe('ProjectDetailComponent', () => {
  let harness: RouterTestingHarness;

  beforeEach(async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    harness = await RouterTestingHarness.create();
  });

  /**
   * Reads the current description meta tag, or `null` when there is none.
   */
  const description = (): string | null => TestBed.inject(Meta).getTag("name='description'")?.content ?? null;

  it('has at least one project with a page in the data', () => {
    expect(PAGES.length).toBeGreaterThan(0);
  });

  it('renders the detail of every project with a page, with its name as the only h1', async () => {
    for (const project of PAGES) {
      await harness.navigateByUrl(`/projects/${slugOf(project)}`, ProjectDetailComponent);
      const headings: NodeListOf<Element> = (harness.routeNativeElement as HTMLElement).querySelectorAll('h1');

      expect(headings.length).toBe(1);
      expect(headings[0].textContent?.trim()).toBe(project.name);
    }
  });

  it('sets the title with the name and the description with the subtitle on entering', async () => {
    const project: Project = PAGES[0];
    const view: ProjectDetailView = viewOf(project);

    await harness.navigateByUrl(`/projects/${slugOf(project)}`, ProjectDetailComponent);

    expect(TestBed.inject(Title).getTitle()).toBe(`${project.name} · ${SITE_TITLE}`);
    expect(description()).toBe(view.subtitle);
  });

  it.runIf(PAGES.length > 1)('updates the title and the description when moving to another project', async () => {
    const [first, second]: Project[] = PAGES;

    await harness.navigateByUrl(`/projects/${slugOf(first)}`, ProjectDetailComponent);
    await harness.navigateByUrl(`/projects/${slugOf(second)}`, ProjectDetailComponent);

    expect(TestBed.inject(Title).getTitle()).toBe(`${second.name} · ${SITE_TITLE}`);
    expect(description()).toBe(viewOf(second).subtitle);
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent?.trim()).toBe(second.name);
  });

  it('restores the site title without description on leaving', async () => {
    await harness.navigateByUrl(`/projects/${slugOf(PAGES[0])}`, ProjectDetailComponent);
    await harness.navigateByUrl('/zzz-unknown', NotFoundComponent);

    expect(TestBed.inject(Title).getTitle()).toBe(SITE_TITLE);
    expect(description()).toBeNull();
  });

  it('leads an unknown or capitalised slug to "not found"', async () => {
    await harness.navigateByUrl('/projects/zzz-unknown', NotFoundComponent);
    await harness.navigateByUrl(`/projects/${slugOf(PAGES[0]).toUpperCase()}`, NotFoundComponent);

    expect(harness.routeNativeElement?.querySelector('h1')?.textContent?.trim()).not.toBe(PAGES[0].name);
  });
});

describe('serverRoutes for project pages', () => {
  it('prerenders every project with a page and nothing else', async () => {
    const route: ServerRoute | undefined = serverRoutes.find((candidate: ServerRoute) => candidate.path === 'projects/:slug');
    const getParams: (() => Promise<Record<string, string>[]>) | undefined = route !== undefined && 'getPrerenderParams' in route ? route.getPrerenderParams : undefined;

    expect(await getParams?.()).toEqual(PAGES.map((project: Project) => ({ slug: slugOf(project) })));
  });
});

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

describe('ProjectDetailComponent header and screenshot', () => {
  let fixture: ComponentFixture<ProjectDetailComponent>;
  let element: HTMLElement;
  const FULL: Project = {
    name: 'Test project',
    slug: 'test-project',
    tags: ['Tag one', 'Tag two'],
    summary: 'Test summary',
    image: '/images/test.png',
    imageText: 'Test capture',
  };

  /**
   * Renders the detail of the first invented project with the slug of that project.
   *
   * @param projects The invented projects that replace the data.
   */
  async function render(projects: readonly Project[]): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), { provide: ActivatedRoute, useValue: { paramMap: of(convertToParamMap({ slug: projects[0].slug })) } }],
    });
    fixture = TestBed.createComponent(ProjectDetailComponent);
    Object.assign(fixture.componentInstance, { PROJECTS: projects });
    element = fixture.nativeElement;
    await fixture.whenStable();
  }

  it('renders the breadcrumb as a navigation named from the data, with a link to the projects page', async () => {
    await render([FULL]);
    const nav: Element | null = element.querySelector('header.intro nav');
    const items: HTMLLIElement[] = Array.from(nav?.querySelectorAll<HTMLLIElement>('ol > li') ?? []);
    const link: HTMLAnchorElement | null = items[0]?.querySelector('a') ?? null;

    expect(nav?.getAttribute('aria-label')).toBe(PROJECT_DETAIL.breadcrumbLabel);
    expect(nav?.querySelector('ol')?.getAttribute('role')).toBe('list');
    expect(items.length).toBe(3);
    expect(link?.getAttribute('href')).toBe('/projects');
    expect(link?.querySelector('span[aria-hidden="true"]')?.textContent?.trim()).toBe('←');
    expect(link?.textContent?.replace('←', '').trim()).toBe(PROJECT_DETAIL.breadcrumbParent);
    expect(
      Array.from(link?.childNodes ?? [])
        .filter((node: ChildNode) => node.nodeType === Node.TEXT_NODE)
        .map((node: ChildNode) => node.textContent)
        .join(''),
    ).toBe(PROJECT_DETAIL.breadcrumbParent);
    expect(items[1].getAttribute('aria-hidden')).toBe('true');
    expect(items[1].textContent?.trim()).toBe('/');
    expect(items[2].querySelector('[aria-current="page"]')?.textContent?.trim()).toBe(FULL.name);
    expect(items[2].querySelector('a')).toBeNull();
  });

  it('renders the outline tags, the name as the only h1 and the subtitle, in that order', async () => {
    await render([FULL]);
    const intro: Element = element.querySelector('header.intro') as Element;
    const tags: string[] = Array.from(intro.querySelectorAll('ul.tags > li')).map((tag: Element) => tag.textContent?.trim() ?? '');

    expect(intro.querySelector('ul.tags')?.getAttribute('role')).toBe('list');
    expect(tags).toEqual(FULL.tags);
    expect(element.querySelectorAll('h1').length).toBe(1);
    expect(intro.querySelector('h1')?.textContent?.trim()).toBe(FULL.name);
    expect(intro.querySelector('p.subtitle')?.textContent?.trim()).toBe(FULL.summary);
    expect(Array.from(intro.children).map((child: Element) => child.tagName.toLowerCase())).toEqual(['nav', 'ul', 'h1', 'p']);
  });

  it('leaves out the tags and the subtitle without a gap when they are missing or only spaces', async () => {
    await render([{ name: 'Bare', slug: 'bare', tags: ['  ', ''], summary: '   ' }]);
    const intro: Element = element.querySelector('header.intro') as Element;

    expect(intro.querySelector('ul.tags')).toBeNull();
    expect(intro.querySelector('p.subtitle')).toBeNull();
    expect(Array.from(intro.children).map((child: Element) => child.tagName.toLowerCase())).toEqual(['nav', 'h1']);
  });

  it('trims the tags and leaves out the empty ones', async () => {
    await render([{ ...FULL, tags: [' Tag one ', '   ', 'Tag two'] }]);

    expect(Array.from(element.querySelectorAll('ul.tags > li')).map((tag: Element) => tag.textContent)).toEqual(['Tag one', 'Tag two']);
  });

  it('shows the screenshot after the header, with the image of the project and its text as the alternative', async () => {
    await render([FULL]);
    const screenshot: Element | null = element.querySelector('header.intro + app-project-facts + app-screenshot');
    const image: HTMLImageElement | null = screenshot?.querySelector('img') ?? null;

    expect(image?.getAttribute('src')).toBe(FULL.image);
    expect(image?.getAttribute('alt')).toBe(FULL.imageText);
    expect(image?.getAttribute('width')).toBe('1136');
    expect(image?.getAttribute('height')).toBe('640');
  });

  it('shows the capture text in the box without an image, and an empty box without either', async () => {
    await render([{ name: 'A', slug: 'a', imageText: 'Only text' }]);

    expect(element.querySelector('app-screenshot img')).toBeNull();
    expect(element.querySelector('app-screenshot span')?.textContent?.trim()).toBe('Only text');

    TestBed.resetTestingModule();
    await render([{ name: 'B', slug: 'b' }]);

    expect(element.querySelector('app-screenshot img, app-screenshot span')).toBeNull();
    expect(element.querySelector('app-screenshot')).not.toBeNull();
  });

  const LINKED: Project = {
    ...FULL,
    demoUrl: 'https://example.com/demo',
    githubUrl: 'https://example.com/code',
    appStoreUrl: 'https://example.com/ios',
    googlePlayUrl: 'https://example.com/play',
  };

  /**
   * Gives the link buttons of the header, in document order.
   */
  const buttons = (): HTMLAnchorElement[] => Array.from(element.querySelectorAll<HTMLAnchorElement>('header.intro ul.links a'));

  it('renders the link buttons after the subtitle, in the order and with the labels of the resolved page', async () => {
    await render([LINKED]);
    const view: ProjectDetailView = getProjectDetail([LINKED], 'test-project', PROJECT_DETAIL) as ProjectDetailView;
    const list: Element | null = element.querySelector('header.intro ul.links');

    expect(list?.getAttribute('role')).toBe('list');
    expect(list?.previousElementSibling?.matches('p.subtitle')).toBe(true);
    expect(buttons().map((link: HTMLAnchorElement) => link.getAttribute('href'))).toEqual(view.links.map((link) => link.url));
    expect(buttons().map((link: HTMLAnchorElement) => link.firstChild?.textContent?.trim())).toEqual(view.links.map((link) => link.label));
  });

  it('opens every link in a new tab, safely, and says so to screen readers only', async () => {
    await render([LINKED]);

    expect(buttons().length).toBeGreaterThan(0);

    for (const link of buttons()) {
      const notice: Element | null = link.querySelector('span.visually-hidden');

      expect(link.getAttribute('target')).toBe('_blank');
      expect(link.getAttribute('rel')).toBe('noopener noreferrer');
      expect(notice?.textContent).toBe(' (abre en una pestaña nueva)');
    }
  });

  it('styles the demo as the primary button and GitHub and the stores as secondary ones, with both stores in one item', async () => {
    await render([LINKED]);
    const items: Element[] = Array.from(element.querySelectorAll('ul.links > li'));

    expect(buttons().map((link: HTMLAnchorElement) => link.className)).toEqual(['button primary', 'button secondary', 'button secondary', 'button secondary']);
    expect(items.length).toBe(3);
    expect(items[2].matches('li.stores')).toBe(true);
    expect(items[2].querySelectorAll('a').length).toBe(2);
  });

  it('keeps a single store alone in the stores item', async () => {
    await render([{ ...FULL, googlePlayUrl: 'https://example.com/play' }]);

    expect(element.querySelectorAll('ul.links > li').length).toBe(1);
    expect(element.querySelectorAll('li.stores > a').length).toBe(1);
  });

  it('renders no buttons and no list when no address is a valid http(s) one', async () => {
    await render([{ ...FULL, demoUrl: '', githubUrl: '   ', appStoreUrl: '/internal', googlePlayUrl: 'ftp://example.com' }]);

    expect(element.querySelector('ul.links')).toBeNull();
    expect(element.querySelector('a[target="_blank"]')).toBeNull();
  });

  it('renders no stores item without store addresses', async () => {
    await render([{ ...FULL, demoUrl: 'https://example.com/demo' }]);

    expect(element.querySelector('li.stores')).toBeNull();
    expect(buttons().length).toBe(1);
  });

  it('places the facts of the resolved page between the header and the screenshot', async () => {
    const project: Project = { ...FULL, role: 'Test role', year: '2026', stack: ' Test stack ', platforms: '  ' };
    await render([project]);
    const view: ProjectDetailView = getProjectDetail([project], 'test-project', PROJECT_DETAIL) as ProjectDetailView;
    const facts: Element | null = element.querySelector('header.intro + app-project-facts');

    expect(facts?.nextElementSibling?.matches('app-screenshot')).toBe(true);
    expect(Array.from(facts?.querySelectorAll('dd') ?? []).map((value: Element) => value.textContent?.trim())).toEqual(view.facts.map((fact) => fact.value));
  });

  it('places the pager after the screenshot with the neighbours of the resolved page', async () => {
    const projects: readonly Project[] = [FULL, { name: 'Other A', slug: 'other-a' }, { name: 'Other B', slug: 'other-b' }];
    await render([projects[1], projects[0], projects[2]]);
    const view: ProjectDetailView = getProjectDetail([projects[1], projects[0], projects[2]], 'other-a', PROJECT_DETAIL) as ProjectDetailView;
    const pager: Element | null = element.querySelector('app-screenshot + app-project-pager');

    expect(view.previous).toBeNull();
    expect(Array.from(pager?.querySelectorAll('a') ?? []).map((link: Element) => link.getAttribute('href'))).toEqual([view.next?.path]);
  });

  it('ends with the contact block of the detail texts, without a prompt, linking to the home contact', async () => {
    await render([FULL]);
    const contact: Element | null = element.querySelector('app-project-pager + app-project-contact');

    expect(contact?.nextElementSibling).toBeNull();
    expect(contact?.querySelector('h2')?.textContent?.trim()).toBe(PROJECT_DETAIL.contact.title);
    expect(contact?.querySelector('p.text')?.textContent?.trim()).toBe(PROJECT_DETAIL.contact.text);
    expect(contact?.querySelector('.prompt')).toBeNull();
    expect(contact?.querySelector('a.talk')?.getAttribute('href')).toBe('/#contacto');
  });

  describe('styles', () => {
    beforeEach(async () => {
      await render([FULL]);
    });

    it('pads the header 32/28 px, 56/40 px from 1024 px, in a column 16 px apart, 22 px from 1024 px, with the page gutter', () => {
      const intro: Element = element.querySelector('header.intro') as Element;

      expect(declared(intro, 'display').outside).toEqual(['flex']);
      expect(declared(intro, 'flex-direction').outside).toEqual(['column']);
      expect(declared(intro, 'padding-top')).toEqual({ outside: ['32px'], inQuery: ['56px'] });
      expect(declared(intro, 'padding-bottom')).toEqual({ outside: ['28px'], inQuery: ['40px'] });
      expect(declared(intro, 'gap')).toEqual({ outside: ['16px'], inQuery: ['22px'] });
      expect(declared(intro, 'padding-inline').outside).toEqual(['var(--page-gutter)']);
    });

    it('sets the breadcrumb in a muted mono row, 13 px, 14 px from 1024 px', () => {
      const nav: Element = element.querySelector('header.intro nav') as Element;
      const list: Element = nav.querySelector('ol') as Element;
      const link: Element = nav.querySelector('a') as Element;

      expect(declared(nav, 'font-family').outside).toEqual(['var(--font-mono), monospace']);
      expect(declared(nav, 'font-size')).toEqual({ outside: ['0.8125rem'], inQuery: ['0.875rem'] });
      expect(declared(nav, 'line-height').outside).toEqual(['1.8']);
      expect(declared(nav, 'color').outside).toEqual(['var(--color-text-muted)']);
      expect(declared(list, 'display').outside).toEqual(['flex']);
      expect(declared(list, 'flex-wrap').outside).toEqual(['wrap']);
      expect(declared(link, 'color').outside).toEqual(['inherit']);
      expect(declared(link, 'text-decoration').outside).toEqual(['none']);
    });

    it('outlines the tags, 6 px apart with wrapping, 8 px from 1024 px', () => {
      const list: Element = element.querySelector('ul.tags') as Element;
      const tag: Element = list.querySelector('li') as Element;

      expect(declared(list, 'flex-wrap').outside).toEqual(['wrap']);
      expect(declared(list, 'gap')).toEqual({ outside: ['6px'], inQuery: ['8px'] });
      expect(declared(tag, 'border').outside).toEqual(['1px solid var(--color-border-default)']);
      expect(declared(tag, 'border-radius').outside).toEqual(['999px']);
      expect(declared(tag, 'padding').outside).toEqual(['5px 10px']);
      expect(declared(tag, 'font-size').outside).toEqual(['0.75rem']);
      expect(declared(tag, 'line-height').outside).toEqual(['1.4']);
      expect(declared(tag, 'color').outside).toEqual(['var(--color-text-primary)']);
    });

    it('sizes the name 42 px, 64 px from 1024 px, and the subtitle 17 px, 20 px from 1024 px, up to 780 px wide', () => {
      const title: Element = element.querySelector('h1') as Element;
      const subtitle: Element = element.querySelector('p.subtitle') as Element;

      expect(declared(title, 'font-size')).toEqual({ outside: ['2.625rem'], inQuery: ['4rem'] });
      expect(declared(title, 'overflow-wrap').outside).toEqual(['break-word']);
      expect(declared(subtitle, 'font-size')).toEqual({ outside: ['1.0625rem'], inQuery: ['1.25rem'] });
      expect(declared(subtitle, 'line-height').outside).toEqual(['1.55']);
      expect(declared(subtitle, 'color').outside).toEqual(['var(--color-text-body)']);
      expect(declared(subtitle, 'max-width').outside).toEqual(['780px']);
    });

    it('gives the screenshot 220 px on mobile and 16:9 from 1024 px, rounded, with the gutter and 40/80 px below', () => {
      const screenshot: Element = element.querySelector('app-screenshot') as Element;

      expect(declared(screenshot, '--screenshot-height')).toEqual({ outside: ['220px'], inQuery: ['100%'] });
      expect(declared(screenshot, 'aspect-ratio').inQuery).toEqual(['16 / 9']);
      expect(declared(screenshot, 'border-radius').outside).toEqual(['14px']);
      expect(declared(screenshot, 'overflow').outside).toEqual(['hidden']);
      expect(declared(screenshot, 'margin-inline').outside).toEqual(['var(--page-gutter)']);
      expect(declared(screenshot, 'margin-bottom')).toEqual({ outside: ['40px'], inQuery: ['80px'] });
    });
    it('stacks the buttons full width 10 px apart and puts them in a row 12 px apart from 1024 px', async () => {
      TestBed.resetTestingModule();
      await render([LINKED]);
      const list: Element = element.querySelector('ul.links') as Element;
      const link: Element = list.querySelector('a') as Element;

      expect(declared(list, 'display').outside).toEqual(['flex']);
      expect(declared(list, 'flex-direction')).toEqual({ outside: ['column'], inQuery: ['row'] });
      expect(declared(list, 'gap')).toEqual({ outside: ['10px'], inQuery: ['12px'] });
      expect(declared(list, 'flex-wrap').inQuery).toEqual(['wrap']);
      expect(declared(link, 'width')).toEqual({ outside: ['100%'], inQuery: ['auto'] });
    });

    it('shares the stores row in equal parts 10 px apart, and sizes them to their text 12 px apart from 1024 px', async () => {
      TestBed.resetTestingModule();
      await render([LINKED]);
      const stores: Element = element.querySelector('li.stores') as Element;
      const store: Element = stores.querySelector('a') as Element;

      expect(declared(stores, 'display').outside).toEqual(['flex']);
      expect(declared(stores, 'gap')).toEqual({ outside: ['10px'], inQuery: ['12px'] });
      expect(declared(store, 'flex')).toEqual({ outside: ['1 1 0px'], inQuery: ['0 0 auto'] });
      expect(declared(store, 'min-width').outside).toEqual(['0px']);
    });

    it('gives the buttons the shared button styles, primary and secondary', async () => {
      TestBed.resetTestingModule();
      await render([LINKED]);
      const [primary, secondary]: HTMLAnchorElement[] = buttons();

      for (const link of [primary, secondary]) {
        expect(declared(link, 'padding').outside).toEqual(['16px 24px']);
        expect(declared(link, 'border-radius').outside).toEqual(['10px']);
        expect(declared(link, 'font-weight').outside).toEqual(['600']);
        expect(declared(link, 'line-height').outside).toEqual(['1.2']);
        expect(declared(link, 'text-decoration').outside).toEqual(['none']);
      }

      expect(declared(primary, 'background-color').outside).toEqual(['var(--color-action-primary-bg)']);
      expect(declared(primary, 'color').outside).toEqual(['var(--color-action-primary-fg)']);
      expect(declared(secondary, 'background-color').outside).toEqual(['var(--color-action-secondary-bg)']);
      expect(declared(secondary, 'border').outside).toEqual(['1px solid var(--color-action-secondary-border)']);
      expect(declared(secondary, 'color').outside).toEqual(['var(--color-action-secondary-fg)']);
    });

    it('sizes the contact block with the desktop padding, gap and title of the detail page', () => {
      const contact: Element = element.querySelector('app-project-contact') as Element;

      expect(declared(contact, '--project-contact-padding').outside).toEqual(['44px 56px']);
      expect(declared(contact, '--project-contact-gap').outside).toEqual(['10px']);
      expect(declared(contact, '--project-contact-title-size').outside).toEqual(['2rem']);
    });
  });
});
