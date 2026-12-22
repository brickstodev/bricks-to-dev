import { provideLocationMocks } from '@angular/common/testing';
import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Route, Router, Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { routes } from './app.routes';
import { HomeComponent } from './features/home/home.component';

@Component({ template: '<section id="contacto" tabindex="-1">Contacto</section>' })
class ContactStub {}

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
});
