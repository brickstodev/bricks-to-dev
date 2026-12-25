import { SocialLink } from '../interfaces/social-link.interface';
import { SOCIAL_LINKS } from './social-links.constants';

describe('SOCIAL_LINKS', () => {
  it('has at least one link', () => {
    expect(SOCIAL_LINKS.length).toBeGreaterThan(0);
  });

  it('uses non-empty, unique labels', () => {
    const labels: string[] = SOCIAL_LINKS.map((link: SocialLink) => link.label);

    expect(labels.every((label: string) => label.trim() !== '')).toBe(true);
    expect(new Set(labels).size).toBe(labels.length);
  });

  it('points every link to an absolute https URL', () => {
    expect(SOCIAL_LINKS.every((link: SocialLink) => URL.canParse(link.url) && new URL(link.url).protocol === 'https:')).toBe(true);
  });
});
