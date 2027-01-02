import { provideLocationMocks } from '@angular/common/testing';
import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Route, Router, Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { routes } from './app.routes';
import { HomeComponent } from './features/home/home.component';
import { NAV_LINKS } from './core/constants/nav-links.constants';
import { NavLink } from './core/interfaces/nav-link.interface';

@Component({ template: '<section id="contacto" tabindex="-1">Contacto</section>' })
class ContactStub {}

/**
 * Collects the values of a property in every style rule, outside media queries, that matches an element.
 *
 * @param target The element the rules must match.
 * @param property The CSS property to read.
 */
function declared(target: Element, property: string): string[] {
  return Array.from(document.styleSheets)
    .flatMap((sheet: CSSStyleSheet) => Array.from(sheet.cssRules))
    .filter((rule: CSSRule): rule is CSSStyleRule => rule instanceof CSSStyleRule && target.matches(rule.selectorText))
    .map((rule: CSSStyleRule) => rule.style.getPropertyValue(property))
    .filter((value: string) => value !== '');
}

describe('AppComponent', () => {
  let fixture: ComponentFixture<AppComponent>;
  let element: HTMLElement;
  let router: Router;

  const setup = async (appRoutes: Routes): Promise<void> => {
    vi.stubGlobal(
      'matchMedia',
      vi.fn(() => ({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() })),
    );
    TestBed.configureTestingModule({ imports: [AppComponent], providers: [provideRouter(appRoutes), provideLocationMocks()] });
    router = TestBed.inject(Router);
    fixture = TestBed.createComponent(AppComponent);
    element = fixture.nativeElement;
    await fixture.whenStable();
  };

  const navigate = async (url: string): Promise<void> => {
    await router.navigateByUrl(url);
    await fixture.whenStable();
  };

  const main = (): HTMLElement => element.querySelector('main') as HTMLElement;

  /**
   * Returns the rendered footer of the app.
   */
  const footer = (): HTMLElement => element.querySelector('app-footer') as HTMLElement;

  /**
   * Returns the footer anchor that points to the path of a navigation link.
   *
   * @param link The navigation link to look for.
   */
  const footerLink = (link: NavLink): HTMLAnchorElement => footer().querySelector(`a[href="${link.path}"]`) as HTMLAnchorElement;

  const firstFooterLink: NavLink = NAV_LINKS.find((link: NavLink) => link.inFooter) as NavLink;

  afterEach(() => vi.unstubAllGlobals());

  it('should render the header and the main content on any route', async () => {
    await setup(routes);

    for (const url of ['/', '/proyectos']) {
      await navigate(url);
      expect(element.querySelector('app-header')).not.toBeNull();
      expect(main().id).toBe('contenido');
      expect(main().getAttribute('tabindex')).toBe('-1');
      expect(main().querySelector('router-outlet')).not.toBeNull();
    }
  });

  it('should load the home page on the empty route', async () => {
    const route: Route | undefined = routes.find((candidate: Route) => candidate.path === '');
    const component: unknown = await route?.loadComponent?.();

    expect(component).toBe(HomeComponent);
  });

  it('should show the hero with a single h1 on the home page', async () => {
    await setup(routes);
    await navigate('/');

    expect(main().querySelector('app-home app-hero')).not.toBeNull();
    expect(element.querySelectorAll('h1').length).toBe(1);
  });

  it('should make the main content inert while the menu is open', async () => {
    await setup(routes);
    await navigate('/');
    expect(main().hasAttribute('inert')).toBe(false);

    (element.querySelector('button[aria-controls="menu-mobile"]') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(main().hasAttribute('inert')).toBe(true);
  });

  it('should move the focus to the main content after navigating and show the not found page', async () => {
    await setup(routes);
    await navigate('/');
    expect(document.activeElement).not.toBe(main());

    await navigate('/proyectos');
    expect(document.activeElement).toBe(main());
    expect(main().querySelector('app-not-found')).not.toBeNull();
  });

  it('should focus the element of the fragment after navigating to it', async () => {
    await setup([{ path: '', pathMatch: 'full', component: ContactStub }, ...routes.slice(1)]);
    await navigate('/proyectos');

    await navigate('/#contacto');
    expect(document.activeElement).toBe(element.querySelector('#contacto'));
  });

  it('should focus the contact section of the home page after navigating to its fragment', async () => {
    await setup(routes);
    await navigate('/proyectos');

    await navigate('/#contacto');
    expect(document.activeElement).toBe(element.querySelector('app-contact section#contacto'));
  });

  it('should render the footer right after the main content on the home page and on the not found page', async () => {
    await setup(routes);

    for (const url of ['/', '/no-existe']) {
      await navigate(url);
      expect(footer()).not.toBeNull();
      expect(main().nextElementSibling).toBe(footer());
      expect(main().contains(footer())).toBe(false);
      expect(footer().querySelector('footer')).not.toBeNull();
    }
    expect(main().querySelector('app-not-found')).not.toBeNull();
  });

  it('should make the footer inert only while the menu is open', async () => {
    await setup(routes);
    await navigate('/');
    const menuButton: HTMLButtonElement = element.querySelector('button[aria-controls="menu-mobile"]') as HTMLButtonElement;
    expect(footer().hasAttribute('inert')).toBe(false);

    menuButton.click();
    await fixture.whenStable();
    expect(footer().hasAttribute('inert')).toBe(true);

    menuButton.click();
    await fixture.whenStable();
    expect(footer().hasAttribute('inert')).toBe(false);
  });

  it('should move the focus to the main content after following a web link of the footer', async () => {
    await setup(routes);
    await navigate('/');
    expect(document.activeElement).not.toBe(main());

    footerLink(firstFooterLink).click();
    await fixture.whenStable();
    expect(router.url).toBe(firstFooterLink.path);
    expect(document.activeElement).toBe(main());
  });

  it('should not move the focus when a web link of the footer points to the current page', async () => {
    await setup(routes);
    await navigate('/');
    await navigate(firstFooterLink.path);
    const link: HTMLAnchorElement = footerLink(firstFooterLink);
    link.focus();
    expect(document.activeElement).toBe(link);

    link.click();
    await fixture.whenStable();
    expect(router.url).toBe(firstFooterLink.path);
    expect(document.activeElement).toBe(link);
  });

  it('should lay the host out as a full height column whose main content grows', async () => {
    await setup(routes);

    expect(declared(element, 'display')).toContain('flex');
    expect(declared(element, 'flex-direction')).toContain('column');
    expect(declared(element, 'min-height')).toContain('100svh');
    expect(declared(main(), 'flex-grow')).toContain('1');
    expect(declared(main(), 'flex-shrink')).toContain('0');
    expect(declared(main(), 'flex-basis')).toContain('auto');
  });
});
