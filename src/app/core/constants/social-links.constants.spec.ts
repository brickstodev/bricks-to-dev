import { SocialLink } from '../interfaces/social-link.interface';
import { SOCIAL_LINKS } from './social-links.constants';

describe('SOCIAL_LINKS', () => {
  it('lists GitHub and LinkedIn in that order with their exact URLs', () => {
    const expected: readonly SocialLink[] = [
      { label: 'GitHub', url: 'https://github.com/brickstodev' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/alex-brito-de-las-cuevas/' },
    ];

    expect(SOCIAL_LINKS).toEqual(expected);
  });
});
