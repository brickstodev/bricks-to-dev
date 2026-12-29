import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HomeComponent } from './home.component';

describe('HomeComponent', () => {
  let element: HTMLElement;

  beforeEach(async () => {
    TestBed.configureTestingModule({ imports: [HomeComponent], providers: [provideRouter([])] });
    const fixture: ComponentFixture<HomeComponent> = TestBed.createComponent(HomeComponent);
    await fixture.whenStable();
    element = fixture.nativeElement;
  });

  it('should render the hero with a single h1', () => {
    expect(element.querySelector('app-hero')).not.toBeNull();
    expect(element.querySelectorAll('h1').length).toBe(1);
  });

  it('should render the stats right after the hero', () => {
    expect(element.querySelector('app-hero')?.nextElementSibling?.tagName).toBe('APP-STATS');
  });

  it('should render the stack right after the stats keeping a single h1', () => {
    expect(element.querySelector('app-stats')?.nextElementSibling?.tagName).toBe('APP-STACK');
    expect(element.querySelectorAll('h1').length).toBe(1);
  });

  it('should render the projects right after the stack keeping a single h1', () => {
    expect(element.querySelector('app-stack')?.nextElementSibling?.tagName).toBe('APP-PROJECTS');
    expect(element.querySelectorAll('h1').length).toBe(1);
  });

  it('should render the blog right after the projects keeping a single h1', () => {
    expect(element.querySelector('app-projects')?.nextElementSibling?.tagName).toBe('APP-BLOG');
    expect(element.querySelectorAll('h1').length).toBe(1);
  });

  it('should render the about section right after the blog keeping a single h1', () => {
    expect(element.querySelector('app-blog')?.nextElementSibling?.tagName).toBe('APP-ABOUT');
    expect(element.querySelectorAll('h1').length).toBe(1);
  });

  it('should render the contact section right after the about section keeping a single h1', () => {
    expect(element.querySelector('app-about')?.nextElementSibling?.tagName).toBe('APP-CONTACT');
    expect(element.querySelectorAll('h1').length).toBe(1);
  });
});
