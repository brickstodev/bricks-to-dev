import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Project } from '../../interfaces/project.interface';
import { ProjectCardComponent } from './project-card.component';

describe('ProjectCardComponent', () => {
  let fixture: ComponentFixture<ProjectCardComponent>;
  let element: HTMLElement;
  const PROJECT: Project = {
    name: 'Test card',
    featured: true,
    image: '/images/projects/card.png',
    imageText: 'Card screenshot',
    meta: 'Angular · 2026',
    description: 'A one-sentence test description.',
    tags: ['Alpha', 'Beta'],
    points: ['First point', 'Second point'],
  };

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });

  /**
   * Creates the component with the given project and waits for it to render.
   *
   * @param project The project the component receives.
   */
  async function render(project: Project): Promise<void> {
    fixture = TestBed.createComponent(ProjectCardComponent);
    element = fixture.nativeElement;
    fixture.componentRef.setInput('project', project);
    await fixture.whenStable();
  }

  /**
   * Returns the text of an element with its whitespace collapsed.
   *
   * @param target The element to read.
   */
  function text(target: Element | null): string {
    return (target?.textContent ?? '').replace(/\s+/g, ' ').trim();
  }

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

  it('renders the screenshot with the card size, image and text', async () => {
    await render(PROJECT);
    const img: HTMLImageElement | null = element.querySelector('app-screenshot img');
    expect(img?.getAttribute('width')).toBe('556');
    expect(img?.getAttribute('height')).toBe('324');
    expect(img?.getAttribute('src')).toBe(PROJECT.image);
    expect(img?.getAttribute('alt')).toBe(PROJECT.imageText);
  });

  it('renders the meta line, the name as an h3 and the description', async () => {
    await render(PROJECT);
    expect(text(element.querySelector('p.meta'))).toBe(PROJECT.meta);
    expect(text(element.querySelector('h3'))).toBe(PROJECT.name);
    expect(text(element.querySelector('p.description'))).toBe(PROJECT.description);
  });

  it('renders the name as an h3 by default and as an h2 with the same style class when the heading level is 2', async () => {
    await render(PROJECT);
    expect(element.querySelector('h3.name')).not.toBeNull();
    expect(element.querySelector('h2')).toBeNull();

    fixture.componentRef.setInput('headingLevel', 2);
    await fixture.whenStable();
    expect(text(element.querySelector('h2.name'))).toBe(PROJECT.name);
    expect(element.querySelector('h3')).toBeNull();
  });

  it('ignores tags and points and renders no links without a valid slug', async () => {
    await render(PROJECT);
    expect(element.querySelector('a')).toBeNull();
    expect(element.querySelector('ul, ol, li')).toBeNull();
    (PROJECT.tags ?? []).concat(PROJECT.points ?? []).forEach((value: string) => expect(element.textContent).not.toContain(value));

    fixture.componentRef.setInput('project', { ...PROJECT, slug: 'Not Valid' });
    await fixture.whenStable();
    expect(element.querySelector('a')).toBeNull();
    expect(text(element.querySelector('h3.name'))).toBe(PROJECT.name);
  });

  it('links only the name, inside its heading, to the page of a project with a valid slug', async () => {
    await render({ ...PROJECT, slug: ' test-card ' });
    const links: HTMLAnchorElement[] = Array.from(element.querySelectorAll('a'));

    expect(links.length).toBe(1);
    expect(links[0].parentElement?.matches('h3.name')).toBe(true);
    expect(links[0].getAttribute('href')).toBe('/projects/test-card');
    expect(text(links[0])).toBe(PROJECT.name);
  });

  it('renders neither meta nor description when the project has none', async () => {
    await render({ name: PROJECT.name });
    expect(element.querySelector('p')).toBeNull();
    expect(text(element.querySelector('h3'))).toBe(PROJECT.name);
  });

  describe('styles', () => {
    beforeEach(async () => render(PROJECT));

    it('fills its cell as a block', () => {
      expect(declared(element, 'display').outside).toEqual(['block']);
      expect(declared(element, 'height').outside).toEqual(['100%']);
    });

    it('frames the card like the featured one, in a full-height column', () => {
      const card: Element = element.querySelector('article') as Element;

      expect(declared(card, 'background-color').outside).toEqual(['var(--color-bg-surface)']);
      expect(declared(card, 'border').outside).toEqual(['1px solid var(--color-border-default)']);
      expect(declared(card, 'border-radius').outside).toEqual(['16px']);
      expect(declared(card, 'overflow').outside).toEqual(['hidden']);
      expect(declared(card, 'display').outside).toEqual(['flex']);
      expect(declared(card, 'flex-direction').outside).toEqual(['column']);
      expect(declared(card, 'height').outside).toEqual(['100%']);
    });

    it('sizes the screenshot 190 px, and 324 px from 1024 px', () => {
      const screenshot: Element = element.querySelector('app-screenshot') as Element;

      expect(declared(screenshot, '--screenshot-height')).toEqual({ outside: ['190px'], inQuery: ['324px'] });
    });

    it('pads the content 18 × 20 px, and 24 × 28 px from 1024 px, with 10 px between blocks', () => {
      const content: Element = element.querySelector('.content') as Element;

      expect(declared(content, 'padding')).toEqual({ outside: ['18px 20px'], inQuery: ['24px 28px'] });
      expect(declared(content, 'gap').outside).toEqual(['10px']);
      expect(declared(content, 'display').outside).toEqual(['flex']);
      expect(declared(content, 'flex-direction').outside).toEqual(['column']);
    });

    it('styles an h2 name like the default h3', async () => {
      fixture.componentRef.setInput('headingLevel', 2);
      await fixture.whenStable();
      const title: Element = element.querySelector('h2') as Element;

      expect(declared(title, 'font-size').outside).toEqual(['1.375rem']);
      expect(declared(title, 'line-height').outside).toEqual(['1.25']);
      expect(declared(title, 'letter-spacing').outside).toEqual(['-0.01em']);
    });

    it('styles the meta line, the title and the description with their sizes and tokens', () => {
      const meta: Element = element.querySelector('p.meta') as Element;
      const title: Element = element.querySelector('h3') as Element;
      const description: Element = element.querySelector('p.description') as Element;

      expect(declared(meta, 'font-family').outside).toEqual(['var(--font-mono), monospace']);
      expect(declared(meta, 'font-size').outside).toEqual(['0.75rem']);
      expect(declared(meta, 'line-height').outside).toEqual(['1.8']);
      expect(declared(meta, 'color').outside).toEqual(['var(--color-text-muted)']);
      expect(declared(title, 'font-size').outside).toEqual(['1.375rem']);
      expect(declared(title, 'line-height').outside).toEqual(['1.25']);
      expect(declared(title, 'letter-spacing').outside).toEqual(['-0.01em']);
      expect(declared(title, 'overflow-wrap').outside).toEqual(['break-word']);
      expect(declared(description, 'font-size').outside).toEqual(['1rem']);
      expect(declared(description, 'line-height').outside).toEqual(['1.6']);
      expect(declared(description, 'color').outside).toEqual(['var(--color-text-body)']);
    });

    it('lets the name link inherit the heading color without underline, underlined on hover', async () => {
      fixture.componentRef.setInput('project', { ...PROJECT, slug: 'test-card' });
      await fixture.whenStable();
      const link: Element = element.querySelector('.name a') as Element;
      const hover: string[] = Array.from(document.styleSheets)
        .flatMap((sheet: CSSStyleSheet) => Array.from(sheet.cssRules))
        .filter((rule: CSSRule): rule is CSSStyleRule => rule instanceof CSSStyleRule && ['.name', ' a', ':hover'].every((fragment: string) => rule.selectorText.includes(fragment)))
        .map((rule: CSSStyleRule) => rule.style.getPropertyValue('text-decoration-line'));

      expect(declared(link, 'color').outside).toEqual(['inherit']);
      expect(declared(link, 'text-decoration').outside).toEqual(['none']);
      expect(hover).toEqual(['underline']);
    });
  });
});
