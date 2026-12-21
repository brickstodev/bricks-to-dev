import { SUI_THEME } from '@brickstodev/smooth-ui';

export function parseTheme(value: string | null): SUI_THEME | null {
  return value === 'light' || value === 'dark' ? value : null;
}

export function shouldFollowSystem(stored: SUI_THEME | null, current: SUI_THEME | null, followed: SUI_THEME): boolean {
  return stored === null && current === followed;
}
