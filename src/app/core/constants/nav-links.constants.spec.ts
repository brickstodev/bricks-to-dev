import { NavLink } from '../interfaces/nav-link.interface';
import { NAV_LINKS } from './nav-links.constants';

describe('NAV_LINKS', () => {
  it('has at least one link', () => {
    expect(NAV_LINKS.length).toBeGreaterThan(0);
  });

  it('uses non-empty, unique labels', () => {
    const labels: string[] = NAV_LINKS.map((link: NavLink) => link.label);

    expect(labels.every((label: string) => label.trim() !== '')).toBe(true);
    expect(new Set(labels).size).toBe(labels.length);
  });

  it('uses unique paths that start with a slash', () => {
    const paths: string[] = NAV_LINKS.map((link: NavLink) => link.path);

    expect(paths.every((path: string) => path.startsWith('/'))).toBe(true);
    expect(new Set(paths).size).toBe(paths.length);
  });

  it('marks every link as shown or hidden in the footer', () => {
    expect(NAV_LINKS.every((link: NavLink) => typeof link.inFooter === 'boolean')).toBe(true);
  });
});
