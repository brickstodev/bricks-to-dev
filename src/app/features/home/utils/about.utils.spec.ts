import { About, AboutSection } from '../interfaces/about.interface';
import { getAboutSection } from './about.utils';

/**
 * Builds a made-up "about me" content with any field overridden.
 *
 * @param extra Fields to add or override.
 * @returns The made-up content.
 */
function about(extra: Partial<About> = {}): About {
  return {
    story: 'Story text',
    stages: [
      { title: 'Stage one', years: '2020 — today' },
      { title: 'Stage two', years: '2018 — 2020' },
    ],
    now: {
      updated: 'May 2026',
      items: [
        { label: 'Label one', value: 'Value one' },
        { label: 'Label two', value: 'Value two' },
      ],
    },
    cvUrl: '/cv.pdf',
    ...extra,
  };
}

describe('getAboutSection', () => {
  it('keeps the story and the stages as written and in their order', () => {
    const input: About = about();
    const section: AboutSection = getAboutSection(input);

    expect(section.story).toBe(input.story);
    expect(section.stages).toEqual(input.stages);
  });

  it('returns no card when there are no rows, even with a date', () => {
    const section: AboutSection = getAboutSection(about({ now: { updated: 'May 2026', items: [] } }));

    expect(section.now).toBeNull();
  });

  it('keeps the rows in their order', () => {
    const input: About = about();

    expect(getAboutSection(input).now?.items).toEqual(input.now.items);
  });

  it.each([undefined, '', '   '])('returns a null date when it is %j', (updated: string | undefined) => {
    const section: AboutSection = getAboutSection(about({ now: { updated, items: [{ label: 'L', value: 'V' }] } }));

    expect(section.now?.updated).toBeNull();
  });

  it('trims the date', () => {
    const section: AboutSection = getAboutSection(about({ now: { updated: '  May 2026  ', items: [{ label: 'L', value: 'V' }] } }));

    expect(section.now?.updated).toBe('May 2026');
  });

  it.each(['', '   '])('returns a null CV address when it is %j', (cvUrl: string) => {
    expect(getAboutSection(about({ cvUrl })).cvUrl).toBeNull();
  });

  it('trims the CV address', () => {
    expect(getAboutSection(about({ cvUrl: '  /cv.pdf  ' })).cvUrl).toBe('/cv.pdf');
  });

  it('does not change the input', () => {
    const input: About = about({ now: { updated: '  May 2026  ', items: [{ label: 'L', value: 'V' }] }, cvUrl: '  /cv.pdf  ' });
    const copy: About = structuredClone(input);

    getAboutSection(input);

    expect(input).toEqual(copy);
  });
});
