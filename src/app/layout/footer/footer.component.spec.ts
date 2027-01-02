import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NAV_LINKS } from '../../core/constants/nav-links.constants';
import { NavLink } from '../../core/interfaces/nav-link.interface';
import { CV_URL } from '../../core/constants/cv.constants';
import { FOOTER } from './constants/footer.constants';
import { FooterComponent } from './footer.component';

/**
 * Collects the value of a property in every style rule that matches an element, with the media query that wraps it or `null` outside any.
 *
 * @param target The element the rules must match.
 * @param property The CSS property to read.
 */
function declarations(target: Element, property: string): { value: string; media: string | null }[] {
  /**
   * Walks a rule list and its media rules looking for matching declarations.
   *
   * @param rules The rules to search.
   * @param media The media query that wraps the rules.
   */
  const collect = (rules: CSSRuleList, media: string | null): { value: string; media: string | null }[] =>
    Array.from(rules).flatMap((rule: CSSRule): { value: string; media: string | null }[] => {
      if (rule instanceof CSSMediaRule) return collect(rule.cssRules, rule.media.mediaText);
      const value: string = rule instanceof CSSStyleRule && target.matches(rule.selectorText) ? rule.style.getPropertyValue(property) : '';
      return value !== '' ? [{ value, media }] : [];
    });
  return Array.from(document.styleSheets).flatMap((sheet: CSSStyleSheet) => collect(sheet.cssRules, null));
}

/**
 * Collects the value of a property in every style rule whose selector contains every given fragment, with the media query that wraps it or `null` outside any.
 *
 * @param fragments Pieces the selector must contain, such as a class or a pseudo-class.
 * @param property The CSS property to read.
 */
function declarationsBySelector(fragments: string[], property: string): { value: string; media: string | null }[] {
  /**
   * Walks a rule list and its media rules looking for rules with every fragment.
   *
   * @param rules The rules to search.
   * @param media The media query that wraps the rules.
   */
  const collect = (rules: CSSRuleList, media: string | null): { value: string; media: string | null }[] =>
    Array.from(rules).flatMap((rule: CSSRule): { value: string; media: string | null }[] => {
      if (rule instanceof CSSMediaRule) return collect(rule.cssRules, rule.media.mediaText);
      const value: string = rule instanceof CSSStyleRule && fragments.every((fragment: string) => rule.selectorText.includes(fragment)) ? rule.style.getPropertyValue(property) : '';
      return value !== '' ? [{ value, media }] : [];
    });
  return Array.from(document.styleSheets).flatMap((sheet: CSSStyleSheet) => collect(sheet.cssRules, null));
}

const DESKTOP = '(min-width: 1024px)';

describe('FooterComponent', () => {
  let fixture: ComponentFixture<FooterComponent>;
  let element: HTMLElement;

  /**
   * Creates the component, optionally replacing its protected data before the first render, and waits for it.
   *
   * @param overrides Protected properties to replace, such as `webLinks` or `SOCIAL_LINKS`.
   */
  async function render(overrides: Record<string, unknown> = {}): Promise<void> {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    fixture = TestBed.createComponent(FooterComponent);
    element = fixture.nativeElement;
    Object.assign(fixture.componentInstance, overrides);
    await fixture.whenStable();
  }

  /**
   * Returns the nav named by the element whose text is the given title, or `null` when there is none.
   *
   * @param title The visible title that must name the nav.
   */
  function navByTitle(title: string): HTMLElement | null {
    return (
      Array.from(element.querySelectorAll<HTMLElement>('nav')).find((nav: HTMLElement) => {
        const id: string | null = nav.getAttribute('aria-labelledby');
        return id !== null && element.querySelector(`[id="${id}"]`)?.textContent?.trim() === title;
      }) ?? null
    );
  }

  describe('with the data', () => {
    beforeEach(async () => {
      await render();
    });

    it('renders a single footer', () => {
      expect(element.querySelectorAll('footer').length).toBe(1);
    });

    it('renders the wordmark as text, without a link, with ".dev" in its span', () => {
      const wordmark: HTMLElement | null = element.querySelector('footer .wordmark');

      expect(wordmark?.textContent?.trim()).toBe('BricksTo.dev');
      expect(wordmark?.querySelector('span.dev')?.textContent).toBe('.dev');
      expect(wordmark?.closest('a')).toBeNull();
      expect(wordmark?.querySelector('a')).toBeNull();
    });

    it('groups the tagline and the copyright lines in one signature block right after the wordmark', () => {
      const signature: Element | null = element.querySelector('footer .brand > .wordmark + .signature');
      const lines: (string | undefined)[] = Array.from(signature?.children ?? []).map((line: Element) => line.textContent?.trim());

      expect(signature?.parentElement?.children.length).toBe(2);
      expect(lines).toEqual([FOOTER.tagline.trim(), FOOTER.copyright.trim()]);
    });

    it('renders the tagline and the copyright lines from the data', () => {
      const texts: (string | undefined)[] = Array.from(element.querySelectorAll('footer .brand p')).map((p: Element) => p.textContent?.trim());

      expect(texts).toContain(FOOTER.tagline.trim());
      expect(texts).toContain(FOOTER.copyright.trim());
    });

    it('renders the web, more and social navs in that order, named by their visible titles, different from the header ones, and no headings', () => {
      const navs: NodeListOf<HTMLElement> = element.querySelectorAll('footer nav');
      const names: (string | undefined)[] = Array.from(navs).map((nav: HTMLElement) => element.querySelector(`[id="${nav.getAttribute('aria-labelledby')}"]`)?.textContent?.trim());

      expect(navs.length).toBe(3);
      expect(names).toEqual([FOOTER.webTitle, FOOTER.moreTitle, FOOTER.socialTitle]);
      expect(names).not.toContain('Principal');
      expect(names).not.toContain('Menú');
      expect(Array.from(navs).every((nav: HTMLElement) => !nav.hasAttribute('aria-label'))).toBe(true);
      expect(element.querySelector('h1, h2, h3, h4, h5, h6, section')).toBeNull();
    });

    it('renders in the web column the texts and hrefs of the links marked for the footer, in order', () => {
      const expected: readonly NavLink[] = NAV_LINKS.filter((link: NavLink) => link.inFooter);
      const links: HTMLAnchorElement[] = Array.from(navByTitle(FOOTER.webTitle)?.querySelectorAll('a') ?? []);

      expect(expected.length).toBeGreaterThan(0);
      expect(links.map((link: HTMLAnchorElement) => link.textContent?.trim())).toEqual(expected.map((link: NavLink) => link.label));
      expect(links.map((link: HTMLAnchorElement) => link.getAttribute('href'))).toEqual(expected.map((link: NavLink) => link.path));
    });

    it('leaves out of the footer every link not marked for it', () => {
      const hrefs: (string | null)[] = Array.from(element.querySelectorAll('footer a')).map((link: Element) => link.getAttribute('href'));

      NAV_LINKS.filter((link: NavLink) => !link.inFooter).forEach((link: NavLink) => expect(hrefs).not.toContain(link.path));
    });

    it('renders in the more column the contact link to the home fragment, and RSS and CV only with an address', () => {
      const links: HTMLAnchorElement[] = Array.from(navByTitle(FOOTER.moreTitle)?.querySelectorAll('a') ?? []);
      const expected: string[] = [FOOTER.contactLabel, ...(FOOTER.rssUrl.trim() ? [FOOTER.rssLabel] : []), ...(CV_URL.trim() ? [FOOTER.cvLabel] : [])];

      expect(links.map((link: HTMLAnchorElement) => link.textContent?.trim())).toEqual(expected);
      expect(links[0].getAttribute('href')).toBe(`/#${FOOTER.contactFragment}`);
    });

    it('marks no link as the current page', () => {
      expect(element.querySelector('footer [aria-current], footer a.active')).toBeNull();
    });

    it('renders the social links component in the social column', () => {
      expect(navByTitle(FOOTER.socialTitle)?.querySelectorAll('app-social-links').length).toBe(1);
    });

    it('renders no images, scripts nor iframes', () => {
      expect(element.querySelector('img, svg, script, iframe')).toBeNull();
    });
  });

  describe('with invented data', () => {
    it('removes the web nav when there are no web links', async () => {
      await render({ webLinks: [] });

      expect(navByTitle(FOOTER.webTitle)).toBeNull();
      expect(element.querySelector(`[id="footer-web-title"]`)).toBeNull();
      expect(navByTitle(FOOTER.moreTitle)).not.toBeNull();
      expect(navByTitle(FOOTER.socialTitle)).not.toBeNull();
      expect(element.querySelectorAll('footer nav').length).toBe(2);
    });

    it('removes the social nav when there are no social links', async () => {
      await render({ SOCIAL_LINKS: [] });

      expect(navByTitle(FOOTER.socialTitle)).toBeNull();
      expect(element.querySelector('app-social-links')).toBeNull();
      expect(navByTitle(FOOTER.webTitle)).not.toBeNull();
      expect(element.querySelectorAll('footer nav').length).toBe(2);
    });

    it('renders the contact, RSS and CV links in order, the CV as a download, all in the same tab', async () => {
      await render({ FOOTER: { ...FOOTER, rssUrl: ' https://example.com/rss.xml ' }, CV_URL: ' /files/test-cv.pdf ' });
      const links: HTMLAnchorElement[] = Array.from(navByTitle(FOOTER.moreTitle)?.querySelectorAll('a') ?? []);

      expect(links.map((link: HTMLAnchorElement) => [link.textContent?.trim(), link.getAttribute('href')])).toEqual([
        [FOOTER.contactLabel, `/#${FOOTER.contactFragment}`],
        [FOOTER.rssLabel, 'https://example.com/rss.xml'],
        [FOOTER.cvLabel, '/files/test-cv.pdf'],
      ]);
      expect(links.map((link: HTMLAnchorElement) => link.hasAttribute('download'))).toEqual([false, false, true]);
      expect(links.every((link: HTMLAnchorElement) => !link.hasAttribute('target'))).toBe(true);
    });

    it('leaves out the RSS and CV links with blank addresses', async () => {
      await render({ FOOTER: { ...FOOTER, rssUrl: '   ' }, CV_URL: '   ' });

      expect(Array.from(navByTitle(FOOTER.moreTitle)?.querySelectorAll('a') ?? []).map((link: HTMLAnchorElement) => link.textContent?.trim())).toEqual([FOOTER.contactLabel]);
    });

    it('removes the more nav when none of its links has an address', async () => {
      await render({ FOOTER: { ...FOOTER, contactFragment: ' ', rssUrl: '' }, CV_URL: '' });

      expect(navByTitle(FOOTER.moreTitle)).toBeNull();
      expect(element.querySelector('[id="footer-more-title"]')).toBeNull();
      expect(element.querySelectorAll('footer nav').length).toBe(2);
    });

    it('leaves only the brand when every column is empty', async () => {
      await render({ webLinks: [], SOCIAL_LINKS: [], FOOTER: { ...FOOTER, contactFragment: '', rssUrl: '' }, CV_URL: '' });

      const children: Element[] = Array.from(element.querySelector('footer')?.children ?? []);

      expect(children.length).toBe(1);
      expect(children[0].classList.contains('brand')).toBe(true);
      expect(element.querySelector('nav')).toBeNull();
    });
  });

  describe('styles', () => {
    beforeEach(async () => {
      await render();
    });

    it('sets the band on the surface background with a 1 px top border and the page gutter, 40/48 px tall on mobile and 48 px from 1024 px', () => {
      const footer: Element = element.querySelector('footer') as Element;

      expect(declarations(footer, 'padding')).toEqual([
        { value: '40px var(--page-gutter) 48px', media: null },
        { value: '48px var(--page-gutter)', media: DESKTOP },
      ]);
      expect(declarations(footer, 'border-top')).toEqual([{ value: '1px solid var(--color-border-default)', media: null }]);
      expect(declarations(footer, 'background')).toEqual([{ value: 'var(--color-bg-surface)', media: null }]);
    });

    it('stacks the band in a column 28 px apart and lays it in a row spaced between and aligned to the top 48 px apart from 1024 px', () => {
      const footer: Element = element.querySelector('footer') as Element;

      expect(declarations(footer, 'display')).toEqual([{ value: 'flex', media: null }]);
      expect(declarations(footer, 'flex-direction')).toEqual([
        { value: 'column', media: null },
        { value: 'row', media: DESKTOP },
      ]);
      expect(declarations(footer, 'column-gap')).toEqual([
        { value: '28px', media: null },
        { value: '48px', media: DESKTOP },
      ]);
      expect(declarations(footer, 'justify-content')).toEqual([{ value: 'space-between', media: DESKTOP }]);
      expect(declarations(footer, 'align-items')).toEqual([{ value: 'flex-start', media: DESKTOP }]);
    });

    it('stacks the brand in a column 8 px apart, 10 px from 1024 px', () => {
      const brand: Element = element.querySelector('.brand') as Element;

      expect(declarations(brand, 'display')).toEqual([{ value: 'flex', media: null }]);
      expect(declarations(brand, 'flex-direction')).toEqual([{ value: 'column', media: null }]);
      expect(declarations(brand, 'column-gap')).toEqual([
        { value: '8px', media: null },
        { value: '10px', media: DESKTOP },
      ]);
    });

    it('sets the wordmark like the header one, at 22 px, weight 800, 1.25 line height and -0.03 em in the primary colour, with ".dev" at weight 500 in the accent colour', () => {
      const wordmark: Element = element.querySelector('.wordmark') as Element;
      const dev: Element = element.querySelector('.wordmark .dev') as Element;

      expect(declarations(wordmark, 'font-size')).toEqual([{ value: '1.375rem', media: null }]);
      expect(declarations(wordmark, 'font-weight')).toEqual([{ value: '800', media: null }]);
      expect(declarations(wordmark, 'line-height')).toEqual([{ value: '1.25', media: null }]);
      expect(declarations(wordmark, 'letter-spacing')).toEqual([{ value: '-0.03em', media: null }]);
      expect(declarations(wordmark, 'color')).toEqual([{ value: 'var(--color-text-primary)', media: null }]);
      expect(declarations(dev, 'font-weight')).toEqual([{ value: '500', media: null }]);
      expect(declarations(dev, 'color')).toEqual([{ value: 'var(--color-text-accent)', media: null }]);
    });

    it('keeps the signature lines apart only by their line height, with no gap or margin between them', () => {
      const signature: Element = element.querySelector('.signature') as Element;

      ['display', 'column-gap', 'row-gap', 'margin', 'padding'].forEach((property: string) => expect(declarations(signature, property)).toEqual([]));
      Array.from(signature.children).forEach((line: Element) =>
        ['margin', 'margin-top', 'margin-bottom', 'padding'].forEach((property: string) => expect(declarations(line, property).filter(({ value }) => value !== '0' && value !== '0px')).toEqual([])),
      );
    });

    it('sets the signature lines at 14 px, 15 px from 1024 px, with a 1.6 line height in the muted colour, up to 45ch and breaking long words', () => {
      const lines: Element[] = Array.from(element.querySelectorAll('.brand .signature p'));

      expect(lines.length).toBe(2);
      lines.forEach((line: Element) => {
        expect(declarations(line, 'font-size')).toEqual([
          { value: '0.875rem', media: null },
          { value: '0.9375rem', media: DESKTOP },
        ]);
        expect(declarations(line, 'line-height')).toEqual([{ value: '1.6', media: null }]);
        expect(declarations(line, 'color')).toEqual([{ value: 'var(--color-text-muted)', media: null }]);
        expect(declarations(line, 'max-width')).toEqual([{ value: '45ch', media: null }]);
        expect(declarations(line, 'overflow-wrap')).toContainEqual({ value: 'break-word', media: null });
      });
    });

    it('lays the columns in a row 16 px apart sharing the width, 48 px apart without shrinking from 1024 px', () => {
      const columns: Element = element.querySelector('.columns') as Element;
      const navs: Element[] = Array.from(element.querySelectorAll('.columns nav'));

      expect(declarations(columns, 'display')).toEqual([{ value: 'flex', media: null }]);
      expect(declarations(columns, 'column-gap')).toEqual([
        { value: '16px', media: null },
        { value: '48px', media: DESKTOP },
      ]);
      navs.forEach((nav: Element) => {
        expect(declarations(nav, 'flex-grow')).toEqual([
          { value: '1', media: null },
          { value: '0', media: DESKTOP },
        ]);
        expect(declarations(nav, 'flex-shrink')).toEqual([
          { value: '1', media: null },
          { value: '0', media: DESKTOP },
        ]);
        expect(declarations(nav, 'flex-basis')).toEqual([
          { value: '0px', media: null },
          { value: 'auto', media: DESKTOP },
        ]);
        expect(declarations(nav, 'min-width')).toEqual([{ value: '0px', media: null }]);
      });
    });

    it('stacks each column and the web list 10 px apart, 8 px from 1024 px', () => {
      const stacks: Element[] = [...Array.from(element.querySelectorAll('.columns nav')), element.querySelector('nav ul[role="list"]') as Element];

      stacks.forEach((stack: Element) => {
        expect(declarations(stack, 'display')).toEqual([{ value: 'flex', media: null }]);
        expect(declarations(stack, 'flex-direction')).toEqual([{ value: 'column', media: null }]);
        expect(declarations(stack, 'column-gap')).toEqual([
          { value: '10px', media: null },
          { value: '8px', media: DESKTOP },
        ]);
      });
    });

    it('sets the column titles in mono at 12 px with a 1.8 line height in the muted colour, without changing their case', () => {
      const titles: Element[] = Array.from(element.querySelectorAll('.title'));

      expect(titles.length).toBe(element.querySelectorAll('.columns nav').length);
      titles.forEach((title: Element) => {
        expect(declarations(title, 'font-family')).toEqual([{ value: 'var(--font-mono), monospace', media: null }]);
        expect(declarations(title, 'font-size')).toEqual([{ value: '0.75rem', media: null }]);
        expect(declarations(title, 'line-height')).toEqual([{ value: '1.8', media: null }]);
        expect(declarations(title, 'color')).toEqual([{ value: 'var(--color-text-muted)', media: null }]);
        expect(declarations(title, 'text-transform')).toEqual([]);
      });
    });

    it('sets the web links at 15 px with a 1.6 line height in the primary colour, at least 24 px tall, breaking anywhere, without underline and in the accent colour on hover', () => {
      const link: Element = navByTitle(FOOTER.webTitle)?.querySelector('a') as Element;

      expect(declarations(link, 'display')).toEqual([{ value: 'block', media: null }]);
      expect(declarations(link, 'font-size')).toEqual([{ value: '0.9375rem', media: null }]);
      expect(declarations(link, 'line-height')).toEqual([{ value: '1.6', media: null }]);
      expect(declarations(link, 'color')).toEqual([{ value: 'var(--color-text-primary)', media: null }]);
      expect(declarations(link, 'min-height')).toEqual([{ value: '24px', media: null }]);
      expect(declarations(link, 'overflow-wrap')).toEqual([{ value: 'anywhere', media: null }]);
      expect(declarationsBySelector(['.columns', 'a[_ngcontent', ':hover'], 'color')).toEqual([{ value: 'var(--color-text-accent)', media: null }]);
      expect(declarations(link, 'text-decoration')).toEqual([{ value: 'none', media: null }]);
      expect(declarationsBySelector(['.columns', 'a[_ngcontent', ':hover'], 'text-decoration')).toEqual([]);
    });

    it('sets the social links in a column in sans at 15 px with a 1.6 line height in the primary colour without underline, 10 px apart and 8 px from 1024 px', () => {
      const social: Element = element.querySelector('app-social-links') as Element;

      expect(declarations(social, '--social-links-direction')).toEqual([{ value: 'column', media: null }]);
      expect(declarations(social, '--social-links-color')).toEqual([{ value: 'var(--color-text-primary)', media: null }]);
      expect(declarations(social, '--social-links-font-family')).toEqual([{ value: 'var(--font-sans)', media: null }]);
      expect(declarations(social, '--social-links-font-size')).toEqual([{ value: '0.9375rem', media: null }]);
      expect(declarations(social, '--social-links-line-height')).toEqual([{ value: '1.6', media: null }]);
      expect(declarations(social, '--social-links-text-decoration')).toEqual([{ value: 'none', media: null }]);
      expect(declarations(social, '--social-links-gap')).toEqual([
        { value: '10px', media: null },
        { value: '8px', media: DESKTOP },
      ]);
    });
  });
});
