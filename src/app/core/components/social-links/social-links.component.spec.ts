import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SOCIAL_LINKS } from '../../constants/social-links.constants';
import { SocialLink } from '../../interfaces/social-link.interface';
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

  it('renders every SOCIAL_LINKS entry in order with its URL', () => {
    expect(links.map((link: HTMLAnchorElement) => link.getAttribute('href'))).toEqual(SOCIAL_LINKS.map((link: SocialLink) => link.url));
  });

  it('opens each link in a new tab without sending the referrer', () => {
    for (const link of links) {
      expect(link.getAttribute('target')).toBe('_blank');
      expect(link.getAttribute('rel')).toBe('noopener noreferrer');
    }
  });

  it('names each link with its new tab warning', () => {
    expect(links.map((link: HTMLAnchorElement) => link.textContent?.replace(/\s+/g, ' ').trim())).toEqual(SOCIAL_LINKS.map((link: SocialLink) => `${link.label} (abre en una pestaña nueva)`));
  });

  it('renders the links inside a list', () => {
    expect(element.querySelector('ul[role="list"]')?.querySelectorAll('li > a').length).toBe(SOCIAL_LINKS.length);
  });

  it('loads no images, scripts or iframes', () => {
    expect(element.querySelectorAll('img, script, iframe').length).toBe(0);
  });

  it('emits linkClick with the click event', () => {
    const emitted: MouseEvent[] = [];
    fixture.componentInstance.linkClick.subscribe((event: MouseEvent) => emitted.push(event));
    const click: MouseEvent = new MouseEvent('click', { bubbles: true, cancelable: true });
    click.preventDefault();

    links[0].dispatchEvent(click);

    expect(emitted).toEqual([click]);
  });
});
