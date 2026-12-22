import { ComponentFixture, TestBed } from '@angular/core/testing';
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

  it('renders GitHub and LinkedIn in order with their URLs', () => {
    expect(links.map((link: HTMLAnchorElement) => link.getAttribute('href'))).toEqual(['https://github.com/brickstodev', 'https://www.linkedin.com/in/alex-brito-de-las-cuevas/']);
  });

  it('opens each link in a new tab without sending the referrer', () => {
    for (const link of links) {
      expect(link.getAttribute('target')).toBe('_blank');
      expect(link.getAttribute('rel')).toBe('noopener noreferrer');
    }
  });

  it('names each link with its new tab warning', () => {
    expect(links.map((link: HTMLAnchorElement) => link.textContent?.replace(/\s+/g, ' ').trim())).toEqual(['GitHub (abre en una pestaña nueva)', 'LinkedIn (abre en una pestaña nueva)']);
  });

  it('renders the links inside a list', () => {
    expect(element.querySelector('ul[role="list"]')?.querySelectorAll('li > a').length).toBe(2);
  });

  it('loads no images, scripts or iframes', () => {
    expect(element.querySelectorAll('img, script, iframe').length).toBe(0);
  });

  it('emits linkClick with the click event', () => {
    const emitted: MouseEvent[] = [];
    fixture.componentInstance.linkClick.subscribe((event: MouseEvent) => emitted.push(event));
    const click: MouseEvent = new MouseEvent('click', { bubbles: true, cancelable: true });
    click.preventDefault();

    links[1].dispatchEvent(click);

    expect(emitted).toEqual([click]);
  });
});
