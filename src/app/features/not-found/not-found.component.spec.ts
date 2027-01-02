import { RESPONSE_INIT } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../app.routes';
import { NotFoundComponent } from './not-found.component';

describe('NotFoundComponent', () => {
  it('should show the heading and a link to the home page', async () => {
    TestBed.configureTestingModule({ imports: [NotFoundComponent], providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(NotFoundComponent);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('h1')?.textContent?.trim()).toBe('Página no encontrada');
    const link = element.querySelector('a');
    expect(link?.getAttribute('href')).toBe('/');
    expect(link?.textContent?.trim()).toBe('Volver a la portada');
  });

  it('should be rendered for unknown routes', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness = await RouterTestingHarness.create();

    await harness.navigateByUrl('/proyectos', NotFoundComponent);

    expect(harness.routeNativeElement?.querySelector('h1')?.textContent?.trim()).toBe('Página no encontrada');
  });

  it('should not render it on the home page', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness = await RouterTestingHarness.create();

    await harness.navigateByUrl('/');

    expect(harness.fixture.nativeElement.querySelector('app-not-found')).toBeNull();
  });

  it('sets the 404 status in the response init on the server', async () => {
    const init: ResponseInit = { status: 200 };
    TestBed.configureTestingModule({ imports: [NotFoundComponent], providers: [provideRouter([]), { provide: RESPONSE_INIT, useValue: init }] });
    const fixture = TestBed.createComponent(NotFoundComponent);
    await fixture.whenStable();

    expect(init.status).toBe(404);
  });

  it('renders without a response init in the browser', async () => {
    TestBed.configureTestingModule({ imports: [NotFoundComponent], providers: [provideRouter([]), { provide: RESPONSE_INIT, useValue: null }] });
    const fixture = TestBed.createComponent(NotFoundComponent);
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('h1')).not.toBeNull();
  });
});
