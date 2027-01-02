import { Location, ViewportScroller } from '@angular/common';
import { provideLocationMocks, SpyLocation } from '@angular/common/testing';
import { ApplicationRef, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Event, NavigationSkipped, provideRouter, Router, withInMemoryScrolling } from '@angular/router';
import { SUI_THEME, SuiThemeService } from '@brickstodev/smooth-ui';
import { NAV_LINKS } from '../../core/constants/nav-links.constants';
import { NavLink } from '../../core/interfaces/nav-link.interface';
import { SOCIAL_LINKS } from '../../core/constants/social-links.constants';
import { HeaderComponent } from './header.component';

describe('HeaderComponent', () => {
  let fixture: ComponentFixture<HeaderComponent>;
  let element: HTMLElement;
  let router: Router;
  let scrollToPosition: ReturnType<typeof vi.spyOn>;

  let location: SpyLocation;
  let onWideChange: ((event: { matches: boolean }) => void) | undefined;
  const removeWideListener = vi.fn();

  const theme = signal<SUI_THEME>('light');

  beforeEach(async () => {
    theme.set('light');
    onWideChange = undefined;
    vi.stubGlobal(
      'matchMedia',
      vi.fn(() => ({ matches: false, addEventListener: (_type: string, listener: typeof onWideChange) => (onWideChange = listener), removeEventListener: removeWideListener })),
    );
    TestBed.configureTestingModule({
      imports: [HeaderComponent],
      providers: [
        provideRouter([
          { path: '', pathMatch: 'full', children: [] },
          { path: '**', children: [] },
        ]),
        provideLocationMocks(),
        { provide: SuiThemeService, useValue: { theme: theme.asReadonly(), toggle: vi.fn(() => theme.update((value: SUI_THEME) => (value === 'dark' ? 'light' : 'dark'))) } },
      ],
    });
    scrollToPosition = vi.spyOn(TestBed.inject(ViewportScroller), 'scrollToPosition').mockImplementation(() => undefined);
    router = TestBed.inject(Router);
    location = TestBed.inject(Location) as SpyLocation;
    fixture = TestBed.createComponent(HeaderComponent);
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  afterEach(() => vi.unstubAllGlobals());

  const logo = (): HTMLAnchorElement => element.querySelector('a[aria-label="BricksTo.dev, ir a la portada"]') as HTMLAnchorElement;

  it('should link the logo to the home page', () => {
    expect(logo().getAttribute('href')).toBe('/');
    expect(logo().querySelector('.monogram')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('should scroll to the top when the logo is clicked on the home page', async () => {
    await router.navigateByUrl('/');
    logo().click();
    expect(scrollToPosition).toHaveBeenCalledWith([0, 0]);
  });

  it('should not scroll by hand when the logo is clicked on another page', async () => {
    await router.navigateByUrl('/blog');
    logo().click();
    expect(scrollToPosition).not.toHaveBeenCalled();
  });

  it('should list the main navigation links', () => {
    const links = Array.from(element.querySelectorAll('nav[aria-label="Principal"] a'));
    expect(links.map((link: Element) => [link.textContent?.trim(), link.getAttribute('href')])).toEqual(NAV_LINKS.map((link: NavLink) => [link.label, link.path]));
  });

  it('should link "Hablemos" to the contact section of the home page', () => {
    const talk = Array.from(element.querySelectorAll('a')).find((link) => link.textContent?.trim() === 'Hablemos');
    expect(talk?.getAttribute('href')).toBe('/#contacto');
  });

  /**
   * Returns the links of a navigation landmark that are marked as the current page.
   *
   * @param label The accessible name of the navigation landmark.
   */
  const currentLinks = (label: string): { text: string; active: boolean }[] =>
    Array.from(element.querySelectorAll(`nav[aria-label="${label}"] a[aria-current="page"]`)).map((link: Element) => ({
      text: link.textContent?.replace('→', '').trim() ?? '',
      active: link.classList.contains('active'),
    }));

  it('should mark no navigation link as the current page on the home page', async () => {
    await router.navigateByUrl('/');
    await fixture.whenStable();
    expect(currentLinks('Principal')).toEqual([]);
    expect(element.querySelectorAll('a.active').length).toBe(0);
  });

  it.each(NAV_LINKS.map((link: NavLink) => [link.label, link]))('should mark only "%s" as the current page in the bar and the menu, also below its path', async (_label: string, link: NavLink) => {
    for (const url of [link.path, `${link.path}/x`]) {
      await router.navigateByUrl(url);
      await fixture.whenStable();
      expect(currentLinks('Principal')).toEqual([{ text: link.label, active: true }]);
      expect(element.querySelectorAll('nav[aria-label="Principal"] a.active').length).toBe(1);

      const opened: HTMLElement = await openMenu();
      expect(currentLinks('Menú')).toEqual([{ text: link.label, active: true }]);
      expect(opened.querySelectorAll('a.active').length).toBe(1);
      menuButton().click();
      await fixture.whenStable();
    }
  });

  it('should mark the current page with one accent, semibold rule and no hover or focus rules of its own', () => {
    const rules: CSSStyleRule[] = Array.from(document.styleSheets)
      .flatMap((sheet: CSSStyleSheet) => Array.from(sheet.cssRules))
      .filter((rule: CSSRule): rule is CSSStyleRule => rule instanceof CSSStyleRule && rule.selectorText.includes('.active'));

    expect(rules.length).toBe(1);
    expect(rules[0].selectorText).not.toMatch(/:hover|:focus/);
    expect(rules[0].style.getPropertyValue('color')).toBe('var(--color-text-accent)');
    expect(rules[0].style.getPropertyValue('font-weight')).toBe('600');
  });

  const themeButton = (): HTMLButtonElement => element.querySelector('sui-theme-toggle button') as HTMLButtonElement;

  it('should render a single theme button, the library one', () => {
    expect(element.querySelectorAll('sui-theme-toggle').length).toBe(1);
    expect(element.querySelector('app-theme-toggle')).toBeNull();
    expect(element.querySelector('header .actions > sui-theme-toggle')).not.toBeNull();
  });

  it('should name the theme button in Spanish after the theme it switches to', async () => {
    expect(themeButton().getAttribute('aria-label')).toBe('Activar tema oscuro');
    themeButton().click();
    await fixture.whenStable();
    expect(themeButton().getAttribute('aria-label')).toBe('Activar tema claro');
  });

  it('should render a closed menu button', () => {
    const button = element.querySelector('button[aria-controls="menu-mobile"]') as HTMLButtonElement;
    expect(button.type).toBe('button');
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(button.getAttribute('aria-label')).toBe('Abrir menú');
    const icon = button.querySelector('svg');
    expect(icon?.getAttribute('aria-hidden')).toBe('true');
    expect(icon?.getAttribute('focusable')).toBe('false');
  });

  const menuButton = (): HTMLButtonElement => element.querySelector('button[aria-controls="menu-mobile"]') as HTMLButtonElement;
  const menu = (): HTMLElement | null => element.querySelector('#menu-mobile');

  const openMenu = async (): Promise<HTMLElement> => {
    menuButton().click();
    await fixture.whenStable();
    return menu() as HTMLElement;
  };

  it('should open the mobile menu with its links and "Hablemos" and no theme control', async () => {
    expect(menu()).toBeNull();
    const opened = await openMenu();

    const links = Array.from(opened.querySelectorAll('nav[aria-label="Menú"] a'));
    expect(links.map((link: Element) => [link.textContent?.replace('→', '').trim(), link.getAttribute('href')])).toEqual(NAV_LINKS.map((link: NavLink) => [link.label, link.path]));
    expect(opened.querySelector('button, [role="switch"], sui-theme-toggle, app-theme-toggle')).toBeNull();
    const talk = Array.from(opened.querySelectorAll('a')).find((link) => link.textContent?.trim() === 'Hablemos');
    expect(talk?.getAttribute('href')).toBe('/#contacto');
  });

  it('should not hide the mobile menu navigation and "Hablemos" with the bar styles', async () => {
    const opened = await openMenu();
    const hidingRules = Array.from(document.styleSheets)
      .flatMap((sheet) => Array.from(sheet.cssRules))
      .filter((rule): rule is CSSStyleRule => rule instanceof CSSStyleRule && rule.style.display === 'none');
    const isHidden = (target: Element): boolean => hidingRules.some((rule) => target.matches(rule.selectorText));

    expect(isHidden(opened.querySelector('nav') as HTMLElement)).toBe(false);
    expect(isHidden(opened.querySelector('.menu-talk') as HTMLElement)).toBe(false);
  });

  it('should turn the menu button into a close button and mark the host while the menu is open', async () => {
    expect(element.hasAttribute('data-menu-open')).toBe(false);
    await openMenu();

    expect(menuButton().getAttribute('aria-expanded')).toBe('true');
    expect(menuButton().getAttribute('aria-label')).toBe('Cerrar menú');
    expect(menuButton().querySelector('svg path')?.getAttribute('d')).toBe('M5.5 5.5L16.5 16.5M16.5 5.5L5.5 16.5');
    expect(element.hasAttribute('data-menu-open')).toBe(true);
    expect(fixture.componentInstance.menuOpen()).toBe(true);
  });

  it('should close the menu with the close button and focus the menu button', async () => {
    await openMenu();
    const focus = vi.spyOn(menuButton(), 'focus');
    menuButton().click();
    await fixture.whenStable();

    expect(menu()).toBeNull();
    expect(element.hasAttribute('data-menu-open')).toBe(false);
    expect(menuButton().getAttribute('aria-label')).toBe('Abrir menú');
    expect(focus).toHaveBeenCalled();
  });

  it('should close the menu and navigate with replaceUrl when a menu link is chosen', async () => {
    const navigate = vi.spyOn(router, 'navigateByUrl');
    const opened = await openMenu();
    (opened.querySelector('a[href="/blog"]') as HTMLAnchorElement).click();
    await fixture.whenStable();

    expect(router.url).toBe('/blog');
    expect(navigate).toHaveBeenCalledWith(expect.anything(), expect.objectContaining({ replaceUrl: true }));
    expect(menu()).toBeNull();
  });

  it('should close the menu and navigate to the contact section when "Hablemos" is chosen', async () => {
    await router.navigateByUrl('/blog');
    const opened = await openMenu();
    const talk = Array.from(opened.querySelectorAll('a')).find((link) => link.textContent?.trim() === 'Hablemos') as HTMLAnchorElement;
    talk.click();
    await fixture.whenStable();

    expect(router.url).toBe('/#contacto');
    expect(menu()).toBeNull();
  });

  it('should switch the theme with the bar button and keep the menu open', async () => {
    await openMenu();
    themeButton().click();
    await fixture.whenStable();

    expect(TestBed.inject(SuiThemeService).toggle).toHaveBeenCalledTimes(1);
    expect(theme()).toBe('dark');
    expect(menu()).not.toBeNull();
    expect(fixture.componentInstance.menuOpen()).toBe(true);
    expect(location.getState()).toEqual({ menu: true });
  });

  it('should add a history entry with the same URL when the menu opens', async () => {
    await router.navigateByUrl('/blog');
    await openMenu();

    expect(location.path()).toBe('/blog');
    expect(location.getState()).toEqual({ menu: true });
  });

  it('should close the menu with Escape without changing the URL and focus the menu button', async () => {
    await router.navigateByUrl('/blog');
    await openMenu();
    const focus = vi.spyOn(menuButton(), 'focus');
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await fixture.whenStable();

    expect(menu()).toBeNull();
    expect(location.path()).toBe('/blog');
    expect(location.getState()).not.toEqual({ menu: true });
    expect(router.url).toBe('/blog');
    expect(focus).toHaveBeenCalled();
  });

  it('should close the menu when going back in history without changing the URL and focus the menu button', async () => {
    router.initialNavigation();
    await router.navigateByUrl('/blog');
    await openMenu();
    const focus = vi.spyOn(menuButton(), 'focus');
    const events: Event[] = [];
    router.events.subscribe((event: Event) => events.push(event));
    location.back();
    await fixture.whenStable();
    await new Promise((resolve) => setTimeout(resolve));

    expect(events).toEqual([expect.any(NavigationSkipped)]);

    expect(menu()).toBeNull();
    expect(location.path()).toBe('/blog');
    expect(router.url).toBe('/blog');
    expect(focus).toHaveBeenCalled();
  });

  it('should undo the menu history entry only once when closing twice', async () => {
    await router.navigateByUrl('/blog');
    await openMenu();
    const back = vi.spyOn(location, 'back');
    menuButton().click();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await fixture.whenStable();

    expect(back).toHaveBeenCalledTimes(1);
    expect(location.path()).toBe('/blog');
  });

  it('should do nothing on Escape while the menu is closed', async () => {
    await router.navigateByUrl('/blog');
    const back = vi.spyOn(location, 'back');
    const focus = vi.spyOn(menuButton(), 'focus');
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await fixture.whenStable();

    expect(back).not.toHaveBeenCalled();
    expect(focus).not.toHaveBeenCalled();
    expect(fixture.componentInstance.menuOpen()).toBe(false);
  });

  it('should not go back in history when a menu link navigates', async () => {
    const back = vi.spyOn(location, 'back');
    const opened = await openMenu();
    (opened.querySelector('a[href="/blog"]') as HTMLAnchorElement).click();
    await fixture.whenStable();

    expect(back).not.toHaveBeenCalled();
    expect(location.path()).toBe('/blog');
  });

  it('should undo the menu history entry when a menu link points to the current page', async () => {
    await router.navigateByUrl('/blog');
    await openMenu();
    (menu()?.querySelector('a[href="/blog"]') as HTMLAnchorElement).click();
    await fixture.whenStable();

    expect(menu()).toBeNull();
    expect(location.path()).toBe('/blog');
    expect(location.getState()).not.toEqual({ menu: true });
  });

  const socialLink = (opened: HTMLElement, label: string): HTMLAnchorElement =>
    Array.from(opened.querySelectorAll<HTMLAnchorElement>('.menu-footer app-social-links a')).find((link) => link.textContent?.trim().startsWith(label)) as HTMLAnchorElement;

  it('should show the social links in order after "Hablemos" in the mobile menu footer', async () => {
    const opened = await openMenu();
    const footer = opened.querySelector('.menu-footer') as HTMLElement;

    expect(Array.from(footer.children).map((child) => child.tagName.toLowerCase())).toEqual(['a', 'app-social-links']);
    expect(footer.firstElementChild?.classList.contains('menu-talk')).toBe(true);
    const links = Array.from(footer.querySelectorAll('app-social-links a'));
    expect(links.map((link: Element) => link.getAttribute('href'))).toEqual(SOCIAL_LINKS.map((link) => link.url));
    expect(links.map((link: Element) => link.textContent?.split('(')[0].trim())).toEqual(SOCIAL_LINKS.map((link) => link.label));
  });

  it('should close the menu with a single history back and focus the menu button on a plain social link click', async () => {
    await router.navigateByUrl('/blog');
    const opened = await openMenu();
    const back = vi.spyOn(location, 'back');
    const navigate = vi.spyOn(router, 'navigateByUrl');
    const focus = vi.spyOn(menuButton(), 'focus');
    socialLink(opened, SOCIAL_LINKS[0].label).click();
    await fixture.whenStable();

    expect(back).toHaveBeenCalledTimes(1);
    expect(menu()).toBeNull();
    expect(location.path()).toBe('/blog');
    expect(location.getState()).not.toEqual({ menu: true });
    expect(navigate).not.toHaveBeenCalled();
    expect(focus).toHaveBeenCalled();
  });

  it.each([
    ['Ctrl', { ctrlKey: true }],
    ['Cmd', { metaKey: true }],
    ['Shift', { shiftKey: true }],
    ['Alt', { altKey: true }],
    ['the middle button', { button: 1 }],
  ])('should keep the menu and its history entry on a social link click with %s', async (_how: string, init: MouseEventInit) => {
    await router.navigateByUrl('/blog');
    const opened = await openMenu();
    const back = vi.spyOn(location, 'back');
    socialLink(opened, SOCIAL_LINKS[SOCIAL_LINKS.length - 1].label).dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, ...init }));
    await fixture.whenStable();

    expect(back).not.toHaveBeenCalled();
    expect(menu()).not.toBeNull();
    expect(fixture.componentInstance.menuOpen()).toBe(true);
    expect(location.getState()).toEqual({ menu: true });
  });

  it('should keep the mobile menu footer at the bottom and size its social links like Figma', () => {
    const rules = Array.from(document.styleSheets)
      .flatMap((sheet) => Array.from(sheet.cssRules))
      .filter((rule): rule is CSSStyleRule => rule instanceof CSSStyleRule);
    const footer = rules.find((rule) => /\.menu-footer(\[[^\]]+\])?$/.test(rule.selectorText));
    const socialLinks = rules.find((rule) => /\.menu-footer(\[[^\]]+\])? app-social-links/.test(rule.selectorText));

    expect(footer?.style.marginTop).toBe('auto');
    expect(socialLinks?.style.getPropertyValue('--social-links-font-size').trim()).toBe('0.8125rem');
    expect(socialLinks?.style.getPropertyValue('--social-links-gap').trim()).toBe('8px 16px');
  });

  it('should close the menu when the window grows to 1024 px', async () => {
    await openMenu();
    onWideChange?.({ matches: false });
    await fixture.whenStable();
    expect(menu()).not.toBeNull();

    onWideChange?.({ matches: true });
    await fixture.whenStable();
    expect(menu()).toBeNull();
    expect(location.getState()).not.toEqual({ menu: true });
  });

  it('should stop listening to the 1024 px media query when destroyed', () => {
    fixture.destroy();
    expect(removeWideListener).toHaveBeenCalledWith('change', expect.any(Function));
  });
});

describe('HeaderComponent with in-memory scrolling', () => {
  let appRef: ApplicationRef;
  let host: HTMLElement;
  let router: Router;
  let location: SpyLocation;
  let scrollToPosition: ReturnType<typeof vi.spyOn>;
  let scrollToAnchor: ReturnType<typeof vi.spyOn>;
  let setOffset: ReturnType<typeof vi.spyOn>;

  beforeEach(async () => {
    vi.stubGlobal(
      'matchMedia',
      vi.fn(() => ({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() })),
    );
    TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: '**', children: [] }], withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' })),
        provideLocationMocks(),
        { provide: SuiThemeService, useValue: { theme: signal<SUI_THEME>('light').asReadonly(), toggle: vi.fn() } },
      ],
    });
    const scroller: ViewportScroller = TestBed.inject(ViewportScroller);
    scrollToPosition = vi.spyOn(scroller, 'scrollToPosition').mockImplementation(() => undefined);
    vi.spyOn(scroller, 'getScrollPosition').mockReturnValue([0, 600]);
    scrollToAnchor = vi.spyOn(scroller, 'scrollToAnchor').mockImplementation(() => undefined);
    setOffset = vi.spyOn(scroller, 'setOffset');
    router = TestBed.inject(Router);
    location = TestBed.inject(Location) as SpyLocation;
    appRef = TestBed.inject(ApplicationRef);
    host = document.body.appendChild(document.createElement('app-header'));
    appRef.bootstrap(HeaderComponent, host);
    await router.navigateByUrl('/blog');
    await settle();
    scrollToPosition.mockClear();
  });

  afterEach(() => {
    host.remove();
    vi.unstubAllGlobals();
  });

  const settle = async (): Promise<void> => {
    await appRef.whenStable();
    await new Promise((resolve) => setTimeout(resolve, 50));
  };
  const menuButton = (): HTMLButtonElement => host.querySelector('button[aria-controls="menu-mobile"]') as HTMLButtonElement;

  it.each([
    ['the close button', () => menuButton().click()],
    ['the browser back button', () => location.back()],
  ])('should keep the scroll position when the menu is closed with %s', async (_how: string, close: () => void) => {
    menuButton().click();
    await settle();
    close();
    await settle();

    expect(scrollToPosition).toHaveBeenLastCalledWith([0, 600]);
  });

  it('should restore the scroll position when a social link closes the menu', async () => {
    menuButton().click();
    await settle();
    (host.querySelector('#menu-mobile app-social-links a') as HTMLAnchorElement).click();
    await settle();

    expect(scrollToPosition).toHaveBeenLastCalledWith([0, 600]);
  });

  it('should not restore the scroll position when a menu link points to the current page', async () => {
    menuButton().click();
    await settle();
    (host.querySelector('#menu-mobile a[href="/blog"]') as HTMLAnchorElement).click();
    await settle();

    expect(scrollToPosition).toHaveBeenCalledWith([0, 0]);
    expect(scrollToPosition).not.toHaveBeenCalledWith([0, 600]);
  });

  const talkLink = (root: ParentNode): HTMLAnchorElement => Array.from(root.querySelectorAll('a')).find((link) => link.textContent?.trim() === 'Hablemos') as HTMLAnchorElement;
  const header = (): HeaderComponent => appRef.components[0].instance as HeaderComponent;

  it('should offset the router scroll by the current header height after rendering', () => {
    const offset = setOffset.mock.lastCall?.[0] as () => [number, number];
    Object.defineProperty(host, 'offsetHeight', { configurable: true, value: 77 });
    expect(offset()).toEqual([0, 77]);

    Object.defineProperty(host, 'offsetHeight', { configurable: true, value: 69 });
    expect(offset()).toEqual([0, 69]);
  });

  it('should scroll to the contact section on every desktop "Hablemos" click with the URL already on it', async () => {
    await router.navigateByUrl('/#contacto');
    await settle();
    scrollToAnchor.mockClear();

    talkLink(host.querySelector('header') as HTMLElement).click();
    await settle();
    talkLink(host.querySelector('header') as HTMLElement).click();
    await settle();

    expect(router.url).toBe('/#contacto');
    expect(scrollToAnchor).toHaveBeenCalledTimes(2);
    expect(scrollToAnchor).toHaveBeenNthCalledWith(1, 'contacto');
    expect(scrollToAnchor).toHaveBeenNthCalledWith(2, 'contacto');
  });

  it.each(['/blog', '/#contacto'])('should close the menu and then scroll to the contact section when its "Hablemos" is chosen from %s', async (start: string) => {
    await router.navigateByUrl(start);
    await settle();
    menuButton().click();
    await settle();
    scrollToAnchor.mockClear();
    scrollToPosition.mockClear();
    const menuOpenOnScroll: boolean[] = [];
    scrollToAnchor.mockImplementation(() => menuOpenOnScroll.push(header().menuOpen()));

    talkLink(host.querySelector('#menu-mobile') as HTMLElement).click();
    await settle();

    expect(header().menuOpen()).toBe(false);
    expect(host.querySelector('#menu-mobile')).toBeNull();
    expect(router.url).toBe('/#contacto');
    expect(scrollToAnchor).toHaveBeenLastCalledWith('contacto');
    expect(menuOpenOnScroll.at(-1)).toBe(false);
    expect(scrollToPosition).not.toHaveBeenCalledWith([0, 600]);
  });
});
