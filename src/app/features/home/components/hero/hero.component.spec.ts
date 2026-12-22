import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { HeroComponent } from './hero.component';

describe('HeroComponent', () => {
  let fixture: ComponentFixture<HeroComponent>;
  let element: HTMLElement;
  let router: Router;

  /**
   * Returns the text of an element with its whitespace collapsed.
   * @param node The element to read.
   */
  const text = (node: Element | null): string | undefined => node?.textContent?.replace(/\s+/g, ' ').trim();

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [HeroComponent],
      providers: [
        provideRouter([
          { path: 'projects', children: [] },
          { path: 'blog', children: [] },
        ]),
      ],
    });
    router = TestBed.inject(Router);
    fixture = TestBed.createComponent(HeroComponent);
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('should show the availability label with its dot hidden from screen readers', () => {
    const label: HTMLElement | null = element.querySelector('.availability');
    const dot: HTMLElement | null | undefined = label?.querySelector('span[aria-hidden="true"]');

    expect(text(label)).toBe('Disponible para proyectos');
    expect(dot).toBeTruthy();
    expect(text(dot ?? null)).toBe('');
  });

  it('should render a single h1 with both parts of the headline labelling the section', () => {
    const headings: NodeListOf<HTMLHeadingElement> = element.querySelectorAll('h1');
    const parts: string[] = Array.from(headings[0].querySelectorAll('span')).map((span: HTMLSpanElement) => text(span) ?? '');
    const section: HTMLElement | null = element.querySelector('section');

    expect(headings.length).toBe(1);
    expect(parts).toEqual(['Construyo software,', 'ladrillo a ladrillo.']);
    expect(section?.getAttribute('aria-labelledby')).toBe(headings[0].id);
  });

  it('should show the intro with the name in bold', () => {
    const intro: HTMLParagraphElement | null = element.querySelector('p.intro');

    expect(text(intro)).toBe('Soy Alex Brito de las Cuevas, full-stack developer. Diseño y construyo apps web y móviles completas, del servidor al último píxel, y cuento cómo lo hago en mi blog.');
    expect(text(intro?.querySelector('strong') ?? null)).toBe('Alex Brito de las Cuevas');
  });

  it('should render both calls to action as links to projects and blog without the arrow in their name', () => {
    const links: HTMLAnchorElement[] = Array.from(element.querySelectorAll<HTMLAnchorElement>('.actions a'));
    const arrow: HTMLElement | null = links[0].querySelector('span[aria-hidden="true"]');
    const visibleName = (link: HTMLAnchorElement): string | undefined => {
      const clone: HTMLAnchorElement = link.cloneNode(true) as HTMLAnchorElement;
      clone.querySelectorAll('[aria-hidden="true"]').forEach((hidden: Element) => hidden.remove());
      return text(clone);
    };

    expect(links.map((link: HTMLAnchorElement) => link.getAttribute('href'))).toEqual(['/projects', '/blog']);
    expect(text(links[0])).toBe('Ver proyectos →');
    expect(text(arrow)).toBe('→');
    expect(links.map(visibleName)).toEqual(['Ver proyectos', 'Leer el blog']);
  });

  it.each([
    [0, '/projects'],
    [1, '/blog'],
  ])('should navigate with the router when call to action %i is clicked', async (index: number, url: string) => {
    const links: HTMLAnchorElement[] = Array.from(element.querySelectorAll<HTMLAnchorElement>('.actions a'));

    links[index].dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 }));
    await fixture.whenStable();

    expect(router.url).toBe(url);
  });

  it('should show the social links row', () => {
    expect(element.querySelectorAll('app-social-links a').length).toBe(2);
  });
  it('should show the terminal bar with its three dots and title hidden from screen readers', () => {
    const bar: HTMLElement | null = element.querySelector('.terminal .bar');

    expect(bar?.getAttribute('aria-hidden')).toBe('true');
    expect(bar?.querySelectorAll('.dots > span').length).toBe(3);
    expect(text(bar)).toBe('~/bricksto');
  });

  it('should show the terminal lines in order, ending with a fixed cursor', () => {
    const lines: Element[] = Array.from(element.querySelectorAll('.terminal .output > *'));
    const works: string[] = Array.from(lines[5].querySelectorAll('li')).map((item: HTMLLIElement) => text(item) ?? '');

    expect(lines.slice(0, 5).map((line: Element) => text(line))).toEqual(['$ whoami', 'Alex Brito de las Cuevas', '$ cat role.txt', 'full-stack developer', '$ ls obras/']);
    expect(lines[5].matches('ul[role="list"]')).toBe(true);
    expect(works).toEqual(['bricks-to-dev/', 'smooth-ui/', 'pellizco/']);
    expect(lines.length).toBe(7);
    expect(text(lines[6])).toBe('$');
    expect(lines[6].querySelector('.cursor')).toBeTruthy();
  });

  it('should hide everything in the terminal from screen readers except the list of works', () => {
    const terminal: HTMLElement | null = element.querySelector('.terminal');
    const list: HTMLUListElement | null | undefined = terminal?.querySelector('ul');
    const visible: Element[] = Array.from(terminal?.children ?? []).flatMap((child: Element) => (child.classList.contains('output') ? Array.from(child.children) : [child]));

    expect(terminal?.hasAttribute('aria-hidden')).toBe(false);
    expect(list?.closest('[aria-hidden="true"]')).toBeNull();
    expect(visible.filter((node: Element) => node !== list).every((node: Element) => node.getAttribute('aria-hidden') === 'true')).toBe(true);
  });

  describe('styles', () => {
    interface ScopedRule {
      rule: CSSStyleRule;
      media: string | null;
    }

    /**
     * Collects the style rules that apply to an element of the Hero, with the media query that wraps each one.
     * @param target The element the rules must match.
     */
    const rulesFor = (target: Element): ScopedRule[] => {
      const collect = (rules: CSSRuleList, media: string | null): ScopedRule[] =>
        Array.from(rules).flatMap((rule: CSSRule): ScopedRule[] => {
          if (rule instanceof CSSMediaRule) return collect(rule.cssRules, rule.media.mediaText);
          return rule instanceof CSSStyleRule && target.matches(rule.selectorText) ? [{ rule, media }] : [];
        });
      return Array.from(document.styleSheets).flatMap((sheet: CSSStyleSheet) => collect(sheet.cssRules, null));
    };

    /**
     * Returns the media queries of the rules of an element that set a property, or `null` for the rules outside any media query.
     * @param target The element the rules must match.
     * @param property The CSS property to look for.
     * @param value The value the property must have, if any.
     */
    const mediaSetting = (target: Element, property: string, value?: string): (string | null)[] =>
      rulesFor(target)
        .filter(({ rule }: ScopedRule) => rule.style.getPropertyValue(property) !== '' && (value === undefined || rule.style.getPropertyValue(property) === value))
        .map(({ media }: ScopedRule) => media);

    const section = (): HTMLElement => element.querySelector('section') as HTMLElement;

    it('should not animate anything in the Hero', () => {
      const targets: Element[] = [section(), ...Array.from(section().querySelectorAll('*'))];

      for (const target of targets) {
        expect(rulesFor(target).filter(({ rule }: ScopedRule) => /animation/.test(rule.style.cssText))).toEqual([]);
      }
    });

    it('should lay out the two column grid with the terminal on the right only from 1024 px', () => {
      expect(mediaSetting(section(), 'display', 'grid')).toEqual(['(min-width: 1024px)']);
      expect(mediaSetting(section(), 'grid-template-columns')).toEqual(['(min-width: 1024px)']);
      expect(mediaSetting(element.querySelector('.terminal') as Element, 'grid-column', '2')).toEqual(['(min-width: 1024px)']);
    });

    it('should stack everything in one column below 1024 px, with full width buttons before the social links and the terminal', () => {
      const actions: Element = element.querySelector('.actions') as Element;
      const children: string[] = Array.from(section().children).map((child: Element) => child.className || child.tagName.toLowerCase());

      expect(mediaSetting(section(), 'flex-direction', 'column')).toEqual([null]);
      expect(mediaSetting(actions, 'flex-direction', 'column')).toEqual([null]);
      expect(mediaSetting(actions, 'flex-direction', 'row')).toEqual(['(min-width: 1024px)']);
      expect(mediaSetting(actions.querySelector('a') as Element, 'align-self')).toEqual([]);
      expect(mediaSetting(actions, 'align-items')).not.toContain(null);
      expect(children.slice(-3)).toEqual(['actions', 'app-social-links', 'terminal']);
      expect(Array.from(section().querySelectorAll('*')).flatMap((child: Element) => mediaSetting(child, 'order'))).toEqual([]);
    });

    it('should take its side margin only from the shared page gutter', () => {
      const media: (string | null)[] = rulesFor(section()).map(({ media }: ScopedRule) => media);

      expect(mediaSetting(section(), 'padding-inline', 'var(--page-gutter)')).toEqual([null]);
      expect(mediaSetting(section(), 'padding-inline')).toEqual([null]);
      expect(media).not.toContain('(max-width: 359px)');
      expect(rulesFor(section()).filter(({ rule }: ScopedRule) => /clamp/.test(rule.style.cssText))).toEqual([]);
    });
  });
});
