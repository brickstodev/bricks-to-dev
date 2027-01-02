import { SITE_TITLE } from './site.constants';

describe('SITE_TITLE', () => {
  it('is not empty once trimmed', () => {
    expect(SITE_TITLE.trim()).not.toBe('');
  });
});
