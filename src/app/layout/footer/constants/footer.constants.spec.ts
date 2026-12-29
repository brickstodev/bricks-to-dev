import { FOOTER } from './footer.constants';

describe('FOOTER', () => {
  it('has a tagline and a copyright that are not empty once trimmed', () => {
    expect(FOOTER.tagline.trim()).not.toBe('');
    expect(FOOTER.copyright.trim()).not.toBe('');
  });

  it('writes the column titles in upper case', () => {
    for (const title of [FOOTER.webTitle, FOOTER.socialTitle]) {
      expect(title.trim()).not.toBe('');
      expect(title).toBe(title.toLocaleUpperCase('es'));
    }
  });
});
