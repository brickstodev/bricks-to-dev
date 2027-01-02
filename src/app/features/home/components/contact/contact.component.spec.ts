import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CONTACT } from '../../constants/contact.constants';
import { getContactEmail } from '../../utils/contact.utils';
import { ContactComponent } from './contact.component';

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

describe('ContactComponent', () => {
  let fixture: ComponentFixture<ContactComponent>;
  let element: HTMLElement;

  /**
   * Creates the component, optionally replacing its protected email before the first render, and waits for it.
   *
   * @param email The email to render instead of the one resolved from the data, when given.
   */
  async function render(email?: string | null): Promise<void> {
    fixture = TestBed.createComponent(ContactComponent);
    element = fixture.nativeElement;
    if (email !== undefined) {
      Object.assign(fixture.componentInstance, { email });
    }
    await fixture.whenStable();
  }

  /**
   * Returns the element children of the dark block, in order.
   */
  function blockChildren(): Element[] {
    return Array.from(element.querySelector('section .block')?.children ?? []);
  }

  describe('with the data', () => {
    const email: string | null = getContactEmail(CONTACT.email);

    beforeEach(async () => {
      await render();
    });

    it('renders a section with the "contacto" anchor labelled by its heading with the data title', () => {
      const sections: NodeListOf<HTMLElement> = element.querySelectorAll('section');
      const heading: HTMLHeadingElement | null = element.querySelector('h2');

      expect(sections.length).toBe(1);
      expect(sections[0].id).toBe('contacto');
      expect(heading?.textContent?.trim()).toBe(CONTACT.title.trim());
      expect(heading?.id).not.toBe('');
      expect(sections[0].getAttribute('aria-labelledby')).toBe(heading?.id);
    });

    it('lets the section take the focus from code, outside the tab order', () => {
      const section: HTMLElement = element.querySelector('section') as HTMLElement;

      expect(section.getAttribute('tabindex')).toBe('-1');
      section.focus();
      expect(document.activeElement).toBe(section);
    });

    it('renders the prompt before the heading with the "--idea" flag', () => {
      const children: Element[] = blockChildren();
      const prompt: Element | null = element.querySelector('.block .prompt');

      expect(prompt).not.toBeNull();
      expect(children.indexOf(prompt as Element)).toBeLessThan(children.indexOf(element.querySelector('h2') as Element));
      expect(prompt?.querySelector('.flag')?.textContent?.trim()).toBe('--idea');
    });

    it('renders the data text in its paragraph', () => {
      expect(element.querySelector('.block p.text')?.textContent?.trim()).toBe(CONTACT.text.trim());
    });

    it('renders the actions last with a same-tab mailto link and the email as plain text', () => {
      const actions: Element | undefined = blockChildren().at(-1);
      const links: NodeListOf<HTMLAnchorElement> = element.querySelectorAll('a');
      const emailText: HTMLParagraphElement | null | undefined = actions?.querySelector('p');

      expect(email).not.toBeNull();
      expect(actions?.classList.contains('actions')).toBe(true);
      expect(links.length).toBe(1);
      expect(actions?.contains(links[0])).toBe(true);
      expect(links[0].getAttribute('href')).toBe(`mailto:${email}`);
      expect(links[0].getAttribute('aria-label')).toBe('Escríbeme por correo');
      expect(links[0].textContent?.trim()).toBe('Escríbeme');
      expect(links[0].hasAttribute('target')).toBe(false);
      expect(emailText?.textContent?.trim()).toBe(email);
      expect(emailText?.closest('a')).toBeNull();
    });
  });

  describe('with invented emails', () => {
    it('renders the link and the text for a valid email', async () => {
      await render(getContactEmail('ana@example.com'));

      expect(element.querySelector('.actions a')?.getAttribute('href')).toBe('mailto:ana@example.com');
      expect(element.querySelector('.actions p')?.textContent?.trim()).toBe('ana@example.com');
    });

    it.each(['', 'ana@example'])('renders no actions nor links and ends the block in the paragraph for "%s"', async (invalid: string) => {
      await render(getContactEmail(invalid));

      expect(element.querySelector('.actions')).toBeNull();
      expect(element.querySelector('a')).toBeNull();
      expect(blockChildren().at(-1)?.classList.contains('text')).toBe(true);
    });
  });

  describe('styles', () => {
    beforeEach(async () => {
      await render(getContactEmail('ana@example.com'));
    });

    it('draws no outline when the section takes the focus', () => {
      expect(declarationsBySelector(['section', ':focus'], 'outline-style')).toEqual([{ value: 'none', media: null }]);
    });

    it('pads the section with the page gutter inline, nothing on top and 56 px below, 96 px from 1024 px', () => {
      const section: Element = element.querySelector('section') as Element;

      expect(declarations(section, 'padding-inline')).toEqual([{ value: 'var(--page-gutter)', media: null }]);
      expect(declarations(section, 'padding-top')).toEqual([]);
      expect(declarations(section, 'padding-block')).toEqual([]);
      expect(declarations(section, 'padding-bottom')).toEqual([
        { value: '56px', media: null },
        { value: '96px', media: DESKTOP },
      ]);
    });

    it('draws the block on the inverse background with the inverse border, padded 28/22 px, 56 px from 1024 px', () => {
      const block: Element = element.querySelector('.block') as Element;

      expect(declarations(block, 'background-color')).toEqual([{ value: 'var(--color-bg-inverse)', media: null }]);
      expect(declarations(block, 'border')).toEqual([{ value: '1px solid var(--color-border-inverse)', media: null }]);
      expect(declarations(block, 'padding-top')).toEqual([
        { value: '28px', media: null },
        { value: '56px', media: DESKTOP },
      ]);
      expect(declarations(block, 'padding-left')).toEqual([
        { value: '22px', media: null },
        { value: '56px', media: DESKTOP },
      ]);
    });

    it('rounds the block 18 px, 20 px from 1024 px, and stacks it in a column 16 px apart, 18 px from 1024 px', () => {
      const block: Element = element.querySelector('.block') as Element;

      expect(declarations(block, 'border-radius')).toEqual([
        { value: '18px', media: null },
        { value: '20px', media: DESKTOP },
      ]);
      expect(declarations(block, 'display')).toEqual([{ value: 'flex', media: null }]);
      expect(declarations(block, 'flex-direction')).toEqual([{ value: 'column', media: null }]);
      expect(declarations(block, 'column-gap')).toEqual([
        { value: '16px', media: null },
        { value: '18px', media: DESKTOP },
      ]);
    });

    it('sets the prompt in mono at 12 px, 13 px from 1024 px, with a 1.8 line height in the prompt colour and keeps the flag in one line', () => {
      const prompt: Element = element.querySelector('.prompt') as Element;

      expect(declarations(prompt, 'font-family')).toEqual([{ value: 'var(--font-mono), monospace', media: null }]);
      expect(declarations(prompt, 'font-size')).toEqual([
        { value: '0.75rem', media: null },
        { value: '0.8125rem', media: DESKTOP },
      ]);
      expect(declarations(prompt, 'line-height')).toEqual([{ value: '1.8', media: null }]);
      expect(declarations(prompt, 'color')).toEqual([{ value: 'var(--color-code-prompt)', media: null }]);
      expect(declarations(element.querySelector('.flag') as Element, 'white-space')).toEqual([{ value: 'nowrap', media: null }]);
    });

    it('sets the heading at 30 px, 44 px from 1024 px, with no margin in the on-inverse colour, breaking long words anywhere', () => {
      const heading: Element = element.querySelector('h2') as Element;

      expect(declarationsBySelector(['section', 'h2[_ngcontent'], 'font-size')).toEqual([
        { value: '1.875rem', media: null },
        { value: '2.75rem', media: DESKTOP },
      ]);
      expect(declarationsBySelector(['section', 'h2[_ngcontent'], 'line-height')).toEqual([
        { value: '1.1', media: null },
        { value: '1.08', media: DESKTOP },
      ]);
      expect(declarations(heading, 'margin')).toContainEqual({ value: '0px', media: null });
      expect(declarations(heading, 'color')).toContainEqual({ value: 'var(--color-text-on-inverse)', media: null });
      expect(declarations(heading, 'overflow-wrap')).toEqual([{ value: 'anywhere', media: null }]);
    });

    it('sets the text at 15 px, 17 px from 1024 px, with a 1.6 line height in the muted on-inverse colour, up to 70ch', () => {
      const text: Element = element.querySelector('.text') as Element;

      expect(declarations(text, 'font-size')).toEqual([
        { value: '0.9375rem', media: null },
        { value: '1.0625rem', media: DESKTOP },
      ]);
      expect(declarations(text, 'line-height')).toEqual([{ value: '1.6', media: null }]);
      expect(declarations(text, 'color')).toEqual([{ value: 'var(--color-text-on-inverse-muted)', media: null }]);
      expect(declarations(text, 'max-width')).toEqual([{ value: '70ch', media: null }]);
    });

    it('sets the email in mono at 14 px, 15 px from 1024 px, with a 1.8 line height in the on-inverse colour, breaking anywhere without hyphens', () => {
      const email: Element = element.querySelector('.email') as Element;

      expect(declarations(email, 'font-family')).toEqual([{ value: 'var(--font-mono), monospace', media: null }]);
      expect(declarations(email, 'font-size')).toEqual([
        { value: '0.875rem', media: null },
        { value: '0.9375rem', media: DESKTOP },
      ]);
      expect(declarations(email, 'line-height')).toEqual([{ value: '1.8', media: null }]);
      expect(declarations(email, 'color')).toEqual([{ value: 'var(--color-text-on-inverse)', media: null }]);
      expect(declarations(email, 'overflow-wrap')).toEqual([{ value: 'anywhere', media: null }]);
      expect(declarations(email, 'hyphens')).toEqual([]);
    });

    it('stacks the actions in a column 16 px apart and lays them in a wrapping row centred vertically only from 1024 px', () => {
      const actions: Element = element.querySelector('.actions') as Element;

      expect(declarations(actions, 'display')).toEqual([{ value: 'flex', media: null }]);
      expect(declarations(actions, 'flex-direction')).toEqual([
        { value: 'column', media: null },
        { value: 'row', media: DESKTOP },
      ]);
      expect(declarations(actions, 'column-gap')).toEqual([{ value: '16px', media: null }]);
      expect(declarations(actions, 'flex-wrap')).toEqual([{ value: 'wrap', media: DESKTOP }]);
      expect(declarations(actions, 'align-items')).toEqual([{ value: 'center', media: DESKTOP }]);
    });

    it('pads the button 16/24 px with a 10 px radius in the accent colours without underline, centred, and darkens it on hover', () => {
      const button: Element = element.querySelector('.write') as Element;

      expect(declarations(button, 'display')).toEqual([{ value: 'inline-flex', media: null }]);
      expect(declarations(button, 'justify-content')).toEqual([{ value: 'center', media: null }]);
      expect(declarations(button, 'padding-top')).toEqual([{ value: '16px', media: null }]);
      expect(declarations(button, 'padding-left')).toEqual([{ value: '24px', media: null }]);
      expect(declarations(button, 'border-radius')).toEqual([{ value: '10px', media: null }]);
      expect(declarations(button, 'background-color')).toEqual([{ value: 'var(--color-action-accent-bg)', media: null }]);
      expect(declarations(button, 'color')).toContainEqual({ value: 'var(--color-action-accent-fg)', media: null });
      expect(declarations(button, 'text-decoration')).toContainEqual({ value: 'none', media: null });
      expect(declarationsBySelector(['.write', ':hover'], 'background-color')).toEqual([{ value: 'var(--color-action-accent-bg-hover)', media: null }]);
      expect(declarations(button, 'flex-grow')).toEqual([{ value: '0', media: DESKTOP }]);
      expect(declarations(button, 'flex-shrink')).toEqual([{ value: '0', media: DESKTOP }]);
      expect(button.classList.contains('text-label')).toBe(true);
    });
  });
});
