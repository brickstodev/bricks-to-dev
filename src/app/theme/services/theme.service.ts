import { isPlatformBrowser } from '@angular/common';
import { DestroyRef, DOCUMENT, effect, inject, Injectable, PLATFORM_ID } from '@angular/core';
import { SUI_THEME, SuiThemeService } from '@brickstodev/smooth-ui';
import { THEME_COLOR, THEME_STORAGE_KEY } from '../constants/theme.constants';
import { parseTheme, shouldFollowSystem } from '../utils/theme.utils';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly _document: Document = inject(DOCUMENT);
  private readonly _suiTheme: SuiThemeService = inject(SuiThemeService);

  constructor() {
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;

    effect(() => {
      const theme: SUI_THEME | null = this._suiTheme.theme();

      if (theme) this._document.querySelectorAll('meta[name="theme-color"]').forEach((meta: Element) => meta.setAttribute('content', THEME_COLOR[theme]));
    });

    try {
      const query: MediaQueryList = matchMedia('(prefers-color-scheme: dark)');
      let followed: SUI_THEME = query.matches ? 'dark' : 'light';
      const onChange: (event: { matches: boolean }) => void = (event: { matches: boolean }) => {
        if (!shouldFollowSystem(this._readStored(), this._suiTheme.theme(), followed)) return;

        followed = event.matches ? 'dark' : 'light';
        this._suiTheme.setTheme(followed);
        this._removeStored();
      };
      query.addEventListener('change', onChange);
      inject(DestroyRef).onDestroy(() => query.removeEventListener('change', onChange));
    } catch {
      return;
    }
  }

  private _readStored(): SUI_THEME | null {
    try {
      return parseTheme(localStorage.getItem(THEME_STORAGE_KEY));
    } catch {
      return null;
    }
  }

  private _removeStored(): void {
    try {
      localStorage.removeItem(THEME_STORAGE_KEY);
    } catch {
      return;
    }
  }
}
