import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ProjectContactTexts } from '../../interfaces/project-contact.interface';
import { ProjectContactComponent } from './project-contact.component';

/**
 * Collects the values a stylesheet rule declares for a property on an element, split by media query.
 *
 * @param target The element whose matching rules are read.
 * @param property The CSS property to read.
 * @param query The media condition whose rules go in `inQuery`; rules inside other media queries are skipped.
 */
function declared(target: Element, property: string, query = 'min-width: 1024px'): { outside: string[]; inQuery: string[] } {
  const result: { outside: string[]; inQuery: string[] } = { outside: [], inQuery: [] };
  /**
   * Walks the rules, recording the property of the matching ones.
   *
   * @param rules The rules to search.
   * @param inQuery Whether the rules are inside the requested media query.
   */
  const walk = (rules: CSSRuleList, inQuery: boolean): void => {
    for (const rule of Array.from(rules)) {
      if (rule instanceof CSSMediaRule) {
        if (rule.conditionText.includes(query)) walk(rule.cssRules, true);
      } else if (rule instanceof CSSStyleRule && !rule.selectorText.includes('::') && target.matches(rule.selectorText)) {
        const value: string = rule.style.getPropertyValue(property);
        if (value !== '') (inQuery ? result.inQuery : result.outside).push(value);
      }
    }
  };
  Array.from(document.styleSheets).forEach((sheet: CSSStyleSheet) => walk(sheet.cssRules, false));
  return result;
}

describe('ProjectContactComponent', () => {
  let fixture: ComponentFixture<ProjectContactComponent>;
  let element: HTMLElement;
  const TEXTS: ProjectContactTexts = { prompt: '$ test prompt', title: 'Test contact title', text: 'Test contact text', linkLabel: 'Test talk' };

  beforeEach(async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    fixture = TestBed.createComponent(ProjectContactComponent);
    element = fixture.nativeElement;
    fixture.componentRef.setInput('texts', TEXTS);
    await fixture.whenStable();
  });

  it('renders a section named by its h2, with the text of the data', () => {
    const section: Element | null = element.querySelector('section');
    const heading: Element | null = element.querySelector('h2');

    expect(heading?.id).not.toBe('');
    expect(section?.getAttribute('aria-labelledby')).toBe(heading?.id);
    expect(heading?.textContent?.trim()).toBe(TEXTS.title);
    expect(element.querySelector('p.text')?.textContent?.trim()).toBe(TEXTS.text);
  });

  it('shows the prompt hidden from screen readers', () => {
    const prompt: Element | null = element.querySelector('p.prompt');

    expect(prompt?.textContent?.trim()).toBe(TEXTS.prompt);
    expect(prompt?.getAttribute('aria-hidden')).toBe('true');
  });

  it('shows the prompt trimmed', async () => {
    fixture.componentRef.setInput('texts', { ...TEXTS, prompt: '  $ padded prompt  ' });
    await fixture.whenStable();

    expect(element.querySelector('p.prompt')?.textContent).toBe('$ padded prompt');
  });

  it('shows no prompt when the texts have none or only spaces', async () => {
    fixture.componentRef.setInput('texts', { ...TEXTS, prompt: undefined });
    await fixture.whenStable();

    expect(element.querySelector('.prompt')).toBeNull();

    fixture.componentRef.setInput('texts', { ...TEXTS, prompt: '   ' });
    await fixture.whenStable();

    expect(element.querySelector('.prompt')).toBeNull();
    expect(element.querySelector('h2')?.textContent?.trim()).toBe(TEXTS.title);
  });

  it('links to the contact section of the home page with the router', () => {
    const link: HTMLAnchorElement | null = element.querySelector('a.talk');

    expect(link?.getAttribute('href')).toBe('/#contacto');
    expect(link?.hasAttribute('target')).toBe(false);
    expect(link?.textContent?.trim()).toBe(TEXTS.linkLabel);
  });

  describe('styles', () => {
    it('pads the section 56 px below, 96 px from 1024 px, with the page gutter inline', () => {
      const section: Element = element.querySelector('section') as Element;

      expect(declared(section, 'padding-bottom')).toEqual({ outside: ['56px'], inQuery: ['96px'] });
      expect(declared(section, 'padding-inline').outside).toEqual(['var(--page-gutter)']);
    });

    it('stacks the inverse block 14 px apart with 28 × 22 px padding, and spreads it in a row with 48 × 56 px by default from 1024 px', () => {
      const block: Element = element.querySelector('.block') as Element;

      expect(declared(block, 'background-color').outside).toEqual(['var(--color-bg-inverse)']);
      expect(declared(block, 'border-radius')).toEqual({ outside: ['18px'], inQuery: ['20px'] });
      expect(declared(block, 'flex-direction')).toEqual({ outside: ['column'], inQuery: ['row'] });
      expect(declared(block, 'gap').outside).toEqual(['14px']);
      expect(declared(block, 'padding')).toEqual({ outside: ['28px 22px'], inQuery: ['var(--project-contact-padding, 48px 56px)'] });
      expect(declared(block, 'justify-content').inQuery).toEqual(['space-between']);
    });

    it('keeps the prompt, the title and the text 14 px apart, 12 px by default from 1024 px', () => {
      expect(declared(element.querySelector('.copy') as Element, 'gap')).toEqual({ outside: ['14px'], inQuery: ['var(--project-contact-gap, 12px)'] });
    });

    it('sizes the title 28 px, 36 px by default from 1024 px, and the text 15 px, 17 px from 1024 px, in inverse colors', () => {
      const title: Element = element.querySelector('h2') as Element;
      const text: Element = element.querySelector('p.text') as Element;

      expect(declared(title, 'font-size')).toEqual({ outside: ['1.75rem'], inQuery: ['var(--project-contact-title-size, 2.25rem)'] });
      expect(declared(title, 'color').outside).toEqual(['var(--color-text-on-inverse)']);
      expect(declared(text, 'font-size')).toEqual({ outside: ['0.9375rem'], inQuery: ['1.0625rem'] });
      expect(declared(text, 'color').outside).toEqual(['var(--color-text-on-inverse-muted)']);
    });

    it('styles "Hablemos" as the accent button', () => {
      const link: Element = element.querySelector('a.talk') as Element;

      expect(declared(link, 'background-color').outside).toEqual(['var(--color-action-accent-bg)']);
      expect(declared(link, 'color').outside).toEqual(['var(--color-action-accent-fg)']);
      expect(declared(link, 'padding').outside).toEqual(['16px 24px']);
      expect(declared(link, 'border-radius').outside).toEqual(['10px']);
    });
  });
});
