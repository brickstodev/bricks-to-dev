import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { SuiThemeService } from '@brickstodev/smooth-ui';
import { THEME_COLOR } from '../constants/theme.constants';
import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  let changeSystem: (matches: boolean) => void;

  function stubMatchMedia(matches: boolean): void {
    let listener: ((event: { matches: boolean }) => void) | undefined;
    const query = {
      matches,
      addEventListener: vi.fn((_type: string, callback: typeof listener) => (listener = callback)),
      removeEventListener: vi.fn(),
    };
    vi.stubGlobal(
      'matchMedia',
      vi.fn(() => query),
    );
    changeSystem = (value) => {
      query.matches = value;
      listener?.({ matches: value });
      TestBed.tick();
    };
  }

  function createService(platform = 'browser'): SuiThemeService {
    TestBed.configureTestingModule({ providers: [{ provide: PLATFORM_ID, useValue: platform }] });
    TestBed.inject(ThemeService);
    TestBed.tick();
    return TestBed.inject(SuiThemeService);
  }

  function toggle(sui: SuiThemeService): void {
    sui.toggle();
    TestBed.tick();
  }

  function themeColors(): (string | null)[] {
    return Array.from(document.querySelectorAll('meta[name="theme-color"]'), (meta) => meta.getAttribute('content'));
  }

  beforeEach(() => {
    stubMatchMedia(false);
    for (const media of ['(prefers-color-scheme: light)', '(prefers-color-scheme: dark)']) {
      const meta = document.createElement('meta');
      meta.name = 'theme-color';
      meta.media = media;
      meta.content = media.includes('dark') ? THEME_COLOR.dark : THEME_COLOR.light;
      document.head.append(meta);
    }
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
    document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => meta.remove());
  });

  it('writes the theme color of the current theme in both theme-color metas', () => {
    stubMatchMedia(true);
    const sui = createService();
    expect(themeColors()).toEqual([THEME_COLOR.dark, THEME_COLOR.dark]);

    toggle(sui);
    expect(themeColors()).toEqual([THEME_COLOR.light, THEME_COLOR.light]);
  });

  it('follows a system change without a choice and leaves sui-theme empty', () => {
    const sui = createService();
    changeSystem(true);
    expect(sui.theme()).toBe('dark');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(themeColors()).toEqual([THEME_COLOR.dark, THEME_COLOR.dark]);
    expect(localStorage.getItem('sui-theme')).toBeNull();

    changeSystem(false);
    expect(sui.theme()).toBe('light');
    expect(localStorage.getItem('sui-theme')).toBeNull();
  });

  it('does not follow the system after a choice', () => {
    const sui = createService();
    toggle(sui);
    changeSystem(true);
    changeSystem(false);
    expect(sui.theme()).toBe('dark');
    expect(localStorage.getItem('sui-theme')).toBe('dark');
  });

  it('does not follow the system with a stored choice', () => {
    localStorage.setItem('sui-theme', 'light');
    const sui = createService();
    changeSystem(true);
    expect(sui.theme()).toBe('light');
  });

  it('does not follow the system after a choice when storage throws', () => {
    for (const method of ['getItem', 'setItem', 'removeItem'] as const) {
      vi.spyOn(Storage.prototype, method).mockImplementation(() => {
        throw new Error('blocked');
      });
    }
    const sui = createService();
    expect(() => toggle(sui)).not.toThrow();
    expect(() => changeSystem(true)).not.toThrow();
    expect(() => changeSystem(false)).not.toThrow();
    expect(sui.theme()).toBe('dark');
  });

  it('does not touch localStorage, matchMedia or theme-color on the server', () => {
    const getItem = vi.spyOn(Storage.prototype, 'getItem');
    const setItem = vi.spyOn(Storage.prototype, 'setItem');
    const removeItem = vi.spyOn(Storage.prototype, 'removeItem');
    createService('server');
    expect(getItem).not.toHaveBeenCalled();
    expect(setItem).not.toHaveBeenCalled();
    expect(removeItem).not.toHaveBeenCalled();
    expect(matchMedia).not.toHaveBeenCalled();
    expect(themeColors()).toEqual([THEME_COLOR.light, THEME_COLOR.dark]);
  });
});
