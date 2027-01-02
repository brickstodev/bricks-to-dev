import { PROJECT_DETAIL } from './project-detail.constants';

/**
 * Collects every value of a value, walking objects and arrays.
 *
 * @param value The value to walk.
 */
function strings(value: unknown): unknown[] {
  return typeof value === 'object' && value !== null ? Object.values(value).flatMap(strings) : [value];
}

describe('PROJECT_DETAIL', () => {
  it('uses texts that are not empty once trimmed', () => {
    const texts: unknown[] = strings(PROJECT_DETAIL);

    expect(texts.length).toBeGreaterThan(0);
    expect(texts.every((text: unknown) => typeof text === 'string' && text.trim() !== '')).toBe(true);
  });

  it('gives the contact no prompt', () => {
    expect(PROJECT_DETAIL.contact.prompt).toBeUndefined();
  });

  it('writes the store labels without brackets', () => {
    expect([PROJECT_DETAIL.linkLabels.appStore, PROJECT_DETAIL.linkLabels.googlePlay].some((label: string) => /[[\]]/.test(label))).toBe(false);
  });
});
