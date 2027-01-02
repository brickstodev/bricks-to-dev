import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PROJECT_PAGE_LINK_LABEL } from '../../constants/projects.constants';
import { Project, ProjectFact } from '../../interfaces/project.interface';
import { FeaturedProjectComponent } from './featured-project.component';

describe('FeaturedProjectComponent', () => {
  let fixture: ComponentFixture<FeaturedProjectComponent>;
  let element: HTMLElement;
  const PROJECT: Project = {
    name: 'Test project',
    featured: true,
    image: '/images/projects/test.png',
    imageText: 'Test screenshots',
    description: 'A test description.',
    tags: ['Alpha', 'Beta'],
    points: ['First point', 'Second point', 'Third point'],
  };
  const FACTS: readonly ProjectFact[] = [
    { label: 'Role', value: 'Test role' },
    { label: 'Stack', value: 'Test stack' },
    { label: 'Year', value: '2026' },
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });

  /**
   * Creates the component with the given project and waits for it to render.
   *
   * @param project The project the component receives.
   */
  async function render(project: Project): Promise<void> {
    fixture = TestBed.createComponent(FeaturedProjectComponent);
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

  /**
   * Returns the values a property takes in the top-level rules whose selector contains every given fragment.
   *
   * @param fragments Pieces the selector must contain, such as a class or a pseudo-class.
   * @param property The CSS property to read.
   */
  function declaredBySelector(fragments: string[], property: string): string[] {
    return Array.from(document.styleSheets)
      .flatMap((sheet: CSSStyleSheet) => Array.from(sheet.cssRules))
      .filter((rule: CSSRule): rule is CSSStyleRule => rule instanceof CSSStyleRule)
      .filter((rule: CSSStyleRule) => fragments.every((fragment: string) => rule.selectorText.includes(fragment)))
      .map((rule: CSSStyleRule) => rule.style.getPropertyValue(property))
      .filter((value: string) => value !== '');
  }

  it('renders the screenshot with the featured size, image and text', async () => {
    await render(PROJECT);
    const img: HTMLImageElement | null = element.querySelector('app-screenshot img');
    expect(img?.getAttribute('width')).toBe('527');
    expect(img?.getAttribute('height')).toBe('436');
    expect(img?.getAttribute('src')).toBe(PROJECT.image);
    expect(img?.getAttribute('alt')).toBe(PROJECT.imageText);
  });

  it('renders the name as an h3 and the description', async () => {
    await render(PROJECT);
    expect(text(element.querySelector('h3'))).toBe(PROJECT.name);
    expect(element.textContent).toContain(PROJECT.description);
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

  it('renders no fact sheet when facts are empty, as by default', async () => {
    await render(PROJECT);
    expect(element.querySelector('dl')).toBeNull();
  });

  it('renders the fact sheet as a dl with one dt and dd pair per fact, in order', async () => {
    await render(PROJECT);
    fixture.componentRef.setInput('facts', FACTS);
    await fixture.whenStable();
    const pairs: HTMLDivElement[] = Array.from(element.querySelectorAll('dl.facts > div'));

    expect(pairs.length).toBe(FACTS.length);
    pairs.forEach((pair: HTMLDivElement, index: number) => {
      expect(pair.querySelectorAll('dt').length).toBe(1);
      expect(pair.querySelectorAll('dd').length).toBe(1);
      expect(text(pair.querySelector('dt'))).toBe(FACTS[index].label);
      expect(text(pair.querySelector('dd'))).toBe(FACTS[index].value);
    });
  });

  it('renders "Destacado" first with the soft class, then one outline tag per tag', async () => {
    await render(PROJECT);
    const tags: HTMLLIElement[] = Array.from(element.querySelectorAll('ul.tags li'));
    expect(tags.length).toBe((PROJECT.tags ?? []).length + 1);
    expect(tags[0].classList).toContain('soft');
    expect(text(tags[0])).toBe('Destacado');
    tags.slice(1).forEach((tag: HTMLLIElement, index: number) => {
      expect(tag.classList).toContain('outline');
      expect(text(tag)).toBe(PROJECT.tags?.[index]);
    });
  });

  it('renders one list item per point', async () => {
    await render(PROJECT);
    const points: string[] = Array.from(element.querySelectorAll('ul.points li')).map((li: Element) => text(li));
    expect(points).toEqual(PROJECT.points);
  });

  it('renders no link or button without a valid slug', async () => {
    await render(PROJECT);
    expect(element.querySelector('a, button')).toBeNull();

    fixture.componentRef.setInput('project', { ...PROJECT, slug: '   ' });
    await fixture.whenStable();
    expect(element.querySelector('a, button')).toBeNull();
  });

  it('links the name inside its heading and adds the project page button with a valid slug', async () => {
    await render({ ...PROJECT, slug: 'test-project' });
    const links: HTMLAnchorElement[] = Array.from(element.querySelectorAll('a'));
    const button: HTMLAnchorElement | null = element.querySelector('a.button');

    expect(links.length).toBe(2);
    expect(element.querySelector('h3.name > a')?.getAttribute('href')).toBe('/projects/test-project');
    expect(text(element.querySelector('h3.name > a'))).toBe(PROJECT.name);
    expect(button?.getAttribute('href')).toBe('/projects/test-project');
    expect(text(button)).toBe(PROJECT_PAGE_LINK_LABEL);
    expect(element.querySelector('button')).toBeNull();
  });

  it('puts the button after the fact sheet, or after the description without facts, and before the points', async () => {
    await render({ ...PROJECT, slug: 'test-project' });
    fixture.componentRef.setInput('facts', FACTS);
    await fixture.whenStable();

    expect(element.querySelector('a.button')?.previousElementSibling?.matches('dl.facts')).toBe(true);
    expect(element.querySelector('a.button')?.nextElementSibling?.matches('ul.points')).toBe(true);

    fixture.componentRef.setInput('facts', []);
    await fixture.whenStable();

    expect(element.querySelector('a.button')?.previousElementSibling?.matches('p')).toBe(true);
  });

  it('renders only "Destacado" without own tags', async () => {
    await render({ ...PROJECT, tags: [] });
    const tags: HTMLLIElement[] = Array.from(element.querySelectorAll('ul.tags li'));
    expect(tags.length).toBe(1);
    expect(text(tags[0])).toBe('Destacado');
  });

  it('renders no points list without points', async () => {
    await render({ ...PROJECT, points: [] });
    expect(element.querySelector('ul.points')).toBeNull();
  });

  describe('styles', () => {
    beforeEach(async () => render(PROJECT));

    it('frames the card with the surface background, default border, 16 px radius and hidden overflow', () => {
      const card: Element = element.querySelector('article') as Element;

      expect(declared(card, 'background-color').outside).toEqual(['var(--color-bg-surface)']);
      expect(declared(card, 'border').outside).toEqual(['1px solid var(--color-border-default)']);
      expect(declared(card, 'border-radius').outside).toEqual(['16px']);
      expect(declared(card, 'overflow').outside).toEqual(['hidden']);
    });

    it('stacks the card in a column with a 220 px screenshot, and splits it 527fr 607fr with a 436 px one from 1024 px', () => {
      const card: Element = element.querySelector('article') as Element;
      const screenshot: Element = element.querySelector('app-screenshot') as Element;

      expect(declared(card, 'display')).toEqual({ outside: ['flex'], inQuery: ['grid'] });
      expect(declared(card, 'flex-direction').outside).toEqual(['column']);
      expect(declared(card, 'grid-template-columns').inQuery).toEqual(['var(--featured-project-columns, 527fr 607fr)']);
      expect(declared(screenshot, '--screenshot-height')).toEqual({ outside: ['220px'], inQuery: ['var(--featured-project-screenshot-height, 436px)'] });
    });

    it('lays the fact sheet in a wrapping row with a 20 px gap, and 32 px from 1024 px', async () => {
      fixture.componentRef.setInput('facts', FACTS);
      await fixture.whenStable();
      const sheet: Element = element.querySelector('dl.facts') as Element;
      const pair: Element = element.querySelector('dl.facts > div') as Element;

      expect(declared(sheet, 'display').outside).toEqual(['flex']);
      expect(declared(sheet, 'flex-wrap').outside).toEqual(['wrap']);
      expect(declared(sheet, 'gap')).toEqual({ outside: ['20px'], inQuery: ['32px'] });
      expect(declared(pair, 'display').outside).toEqual(['flex']);
      expect(declared(pair, 'flex-direction').outside).toEqual(['column']);
      expect(declared(pair, 'gap').outside).toEqual(['4px']);
    });

    it('styles the fact labels in muted mono 12 px and the values in primary SemiBold 15 px', async () => {
      fixture.componentRef.setInput('facts', FACTS);
      await fixture.whenStable();
      const label: Element = element.querySelector('dl.facts dt') as Element;
      const value: Element = element.querySelector('dl.facts dd') as Element;

      expect(declared(label, 'font-family').outside).toEqual(['var(--font-mono), monospace']);
      expect(declared(label, 'font-size').outside).toEqual(['0.75rem']);
      expect(declared(label, 'line-height').outside).toEqual(['1.8']);
      expect(declared(label, 'color').outside).toEqual(['var(--color-text-muted)']);
      expect(declared(value, 'font-size').outside).toEqual(['0.9375rem']);
      expect(declared(value, 'font-weight').outside).toEqual(['600']);
      expect(declared(value, 'line-height').outside).toEqual(['1.2']);
      expect(declared(value, 'color').outside).toEqual(['var(--color-text-primary)']);
    });

    it('pads the content 22 px, and 40 px from 1024 px, with 14/18 px between blocks', () => {
      const content: Element = element.querySelector('.content') as Element;

      expect(declared(content, 'padding')).toEqual({ outside: ['22px'], inQuery: ['40px'] });
      expect(declared(content, 'gap')).toEqual({ outside: ['14px'], inQuery: ['18px'] });
      expect(declared(content, 'min-width').outside).toEqual(['0px']);
    });

    it('sizes an h2 name like the default h3', async () => {
      fixture.componentRef.setInput('headingLevel', 2);
      await fixture.whenStable();
      const name: Element = element.querySelector('h2') as Element;

      expect(declared(name, 'font-size')).toEqual({ outside: ['1.75rem'], inQuery: ['2.25rem'] });
      expect(declared(name, 'line-height').outside).toEqual(['1.1']);
      expect(declared(name, 'letter-spacing').outside).toEqual(['-0.035em']);
    });

    it('sizes the name 28 px, and 36 px from 1024 px, with tight line height and spacing', () => {
      const name: Element = element.querySelector('h3') as Element;

      expect(declared(name, 'font-size')).toEqual({ outside: ['1.75rem'], inQuery: ['2.25rem'] });
      expect(declared(name, 'line-height').outside).toEqual(['1.1']);
      expect(declared(name, 'letter-spacing').outside).toEqual(['-0.035em']);
      expect(declared(name, 'overflow-wrap').outside).toEqual(['break-word']);
    });

    it('wraps the tags with 6/8 px gaps and styles them with the soft and outline tokens', () => {
      const list: Element = element.querySelector('ul.tags') as Element;
      const soft: Element = element.querySelector('ul.tags li.soft') as Element;
      const outline: Element = element.querySelector('ul.tags li.outline') as Element;

      expect(declared(list, 'flex-wrap').outside).toEqual(['wrap']);
      expect(declared(list, 'gap')).toEqual({ outside: ['6px'], inQuery: ['8px'] });
      [soft, outline].forEach((tag: Element) => {
        expect(declared(tag, 'padding').outside).toEqual(['5px 10px']);
        expect(declared(tag, 'border-radius').outside).toEqual(['999px']);
        expect(declared(tag, 'font-size').outside).toEqual(['0.75rem']);
        expect(declared(tag, 'line-height').outside).toEqual(['1.4']);
        expect(declared(tag, 'font-family').outside).toEqual(['var(--font-mono), monospace']);
      });
      expect(declared(soft, 'background-color').outside).toEqual(['var(--color-bg-accent-soft)']);
      expect(declared(soft, 'color').outside).toEqual(['var(--color-text-accent-strong)']);
      expect(declared(outline, 'border').outside).toEqual(['1px solid var(--color-border-default)']);
      expect(declared(outline, 'color').outside).toEqual(['var(--color-text-primary)']);
    });

    it('sizes the description and the points in the body color', () => {
      const description: Element = element.querySelector('.content > p') as Element;
      const points: Element = element.querySelector('ul.points') as Element;

      expect(declared(description, 'font-size')).toEqual({ outside: ['0.9375rem'], inQuery: ['1.0625rem'] });
      expect(declared(description, 'line-height').outside).toEqual(['1.6']);
      expect(declared(description, 'color').outside).toEqual(['var(--color-text-body)']);
      expect(declared(points, 'font-size')).toEqual({ outside: ['0.875rem'], inQuery: ['0.9375rem'] });
      expect(declared(points, 'line-height')).toEqual({ outside: ['1.75'], inQuery: ['1.8'] });
      expect(declared(points, 'color').outside).toEqual(['var(--color-text-body)']);
    });

    it('draws the bullet with CSS content and an empty alternative text', () => {
      const bullets: string[] = declaredBySelector(['.points', ' li', '::before'], 'content');

      expect(bullets.length).toBe(1);
      expect(bullets[0].replace(/"/g, "'")).toBe("'• ' / ''");
    });

    it('styles the project page button as the primary button, full width below 1024 px', async () => {
      fixture.componentRef.setInput('project', { ...PROJECT, slug: 'test-project' });
      await fixture.whenStable();
      const button: Element = element.querySelector('a.button') as Element;

      expect(declared(button, 'background-color').outside).toEqual(['var(--color-action-primary-bg)']);
      expect(declared(button, 'color').outside).toEqual(['var(--color-action-primary-fg)']);
      expect(declared(button, 'padding').outside).toEqual(['16px 24px']);
      expect(declared(button, 'border-radius').outside).toEqual(['10px']);
      expect(declared(button, 'font-weight').outside).toEqual(['600']);
      expect(declared(button, 'width')).toEqual({ outside: ['100%'], inQuery: ['auto'] });
      expect(declared(button, 'align-self').inQuery).toEqual(['flex-start']);
    });

    it('lets the name link inherit the heading color without underline, underlined on hover', async () => {
      fixture.componentRef.setInput('project', { ...PROJECT, slug: 'test-project' });
      await fixture.whenStable();
      const link: Element = element.querySelector('.name a') as Element;

      expect(declared(link, 'color').outside).toEqual(['inherit']);
      expect(declared(link, 'text-decoration').outside).toEqual(['none']);
      expect(declaredBySelector(['.name', ' a', ':hover'], 'text-decoration-line')).toEqual(['underline']);
    });
  });
});
