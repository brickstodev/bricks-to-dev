import { parseTheme, shouldFollowSystem } from './theme.utils';

describe('parseTheme', () => {
  it('accepts light and dark', () => {
    expect(parseTheme('light')).toBe('light');
    expect(parseTheme('dark')).toBe('dark');
  });

  it('returns null for an invalid value or null', () => {
    expect(parseTheme('blue')).toBeNull();
    expect(parseTheme('')).toBeNull();
    expect(parseTheme(null)).toBeNull();
  });
});

describe('shouldFollowSystem', () => {
  it('follows the system without a stored choice while the theme is the one from the system', () => {
    expect(shouldFollowSystem(null, 'light', 'light')).toBe(true);
    expect(shouldFollowSystem(null, 'dark', 'dark')).toBe(true);
  });

  it('does not follow the system with a stored choice', () => {
    expect(shouldFollowSystem('dark', 'dark', 'dark')).toBe(false);
    expect(shouldFollowSystem('light', 'light', 'dark')).toBe(false);
  });

  it('does not follow the system after a choice kept only in memory', () => {
    expect(shouldFollowSystem(null, 'dark', 'light')).toBe(false);
  });
});
