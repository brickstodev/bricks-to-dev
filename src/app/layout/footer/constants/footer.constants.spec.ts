import { isValidUrl } from '../../../core/utils/url.utils';
import { FOOTER } from './footer.constants';

describe('FOOTER', () => {
  it('has a tagline and a copyright that are not empty once trimmed', () => {
    expect(FOOTER.tagline.trim()).not.toBe('');
    expect(FOOTER.copyright.trim()).not.toBe('');
  });

  it('writes the column titles in upper case', () => {
    for (const title of [FOOTER.webTitle, FOOTER.moreTitle, FOOTER.socialTitle]) {
      expect(title.trim()).not.toBe('');
      expect(title).toBe(title.toLocaleUpperCase('es'));
    }
  });

  it('has contact, RSS and CV labels that are not empty once trimmed', () => {
    for (const label of [FOOTER.contactLabel, FOOTER.rssLabel, FOOTER.cvLabel]) {
      expect(label.trim()).not.toBe('');
    }
  });

  it('points the contact link to an id fragment, without the hash', () => {
    expect(FOOTER.contactFragment).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  });

  it('uses an empty, internal or http(s) address for the RSS feed', () => {
    expect(isValidUrl(FOOTER.rssUrl)).toBe(true);
  });
});
