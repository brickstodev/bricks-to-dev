import { NavLink } from '../interfaces/nav-link.interface';

/**
 * Site pages linked from the header and the mobile menu, in display order; the footer shows those marked `inFooter`.
 */
export const NAV_LINKS: readonly NavLink[] = [
  { label: 'Proyectos', path: '/projects', inFooter: true },
  { label: 'Blog', path: '/blog', inFooter: true },
  { label: 'Sobre mí', path: '/about-me', inFooter: true },
  { label: 'Ahora', path: '/in-progress', inFooter: false },
];
