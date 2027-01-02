import { isValidUrl } from '../../../core/utils/url.utils';
import { PROJECTS_PAGE, SITE_TITLE } from './projects-page.constants';

/**
 * Collects every string of a value, walking objects and arrays.
 *
 * @param value The value to walk.
 */
function strings(value: unknown): unknown[] {
  return typeof value === 'object' && value !== null ? Object.values(value).flatMap(strings) : [value];
}

describe('PROJECTS_PAGE', () => {
  it('uses texts that are not empty once trimmed, apart from the in-progress address', () => {
    const texts: unknown[] = strings({ ...PROJECTS_PAGE, inProgress: { ...PROJECTS_PAGE.inProgress, url: 'x' } });

    expect(texts.length).toBeGreaterThan(0);
    expect(texts.every((text: unknown) => typeof text === 'string' && text.trim() !== '')).toBe(true);
  });

  it('uses an empty, internal or http(s) address for the in-progress link', () => {
    expect(typeof PROJECTS_PAGE.inProgress.url).toBe('string');
    expect(isValidUrl(PROJECTS_PAGE.inProgress.url)).toBe(true);
  });
});

describe('SITE_TITLE', () => {
  it('is not empty once trimmed', () => {
    expect(SITE_TITLE.trim()).not.toBe('');
  });
});
