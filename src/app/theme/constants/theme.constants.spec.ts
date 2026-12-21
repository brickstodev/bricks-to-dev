import { THEME_COLOR, THEME_STORAGE_KEY } from './theme.constants';

describe('theme constants', () => {
  it('uses the same theme-color values as index.html', () => {
    expect(THEME_COLOR).toEqual({ light: '#ffffff', dark: '#111e38' });
  });

  it('uses the library storage key', () => {
    expect(THEME_STORAGE_KEY).toBe('sui-theme');
  });
});
