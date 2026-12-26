import { Project } from '../interfaces/project.interface';
import { ALL_PROJECTS_URL, PROJECTS } from './projects.constants';

/**
 * Tells whether an address is empty, only spaces, internal (a single leading slash) or http(s).
 *
 * @param url The address to check.
 */
function isValidUrl(url: string): boolean {
  const trimmed: string = url.trim();

  return trimmed === '' || /^\/(?!\/)/.test(trimmed) || /^https?:\/\/\S+$/.test(trimmed);
}

describe('isValidUrl', () => {
  it('accepts empty, internal and http(s) addresses and rejects the rest', () => {
    expect(['', '   ', '/projects', ' /blog/post ', 'https://example.com', 'http://example.com/a'].every(isValidUrl)).toBe(true);
    expect(['//example.com', 'projects', 'ftp://example.com', 'javascript:alert(1)', 'https://'].some(isValidUrl)).toBe(false);
  });
});

describe('PROJECTS', () => {
  it('gives every project a name that is not empty once trimmed', () => {
    expect(PROJECTS.every((project: Project) => typeof project.name === 'string' && project.name.trim() !== '')).toBe(true);
  });

  it('serves every screenshot from a path of the own domain', () => {
    const images: string[] = PROJECTS.flatMap((project: Project) => (project.image === undefined ? [] : [project.image]));

    expect(images.every((image: string) => /^\/(?!\/)\S+$/.test(image))).toBe(true);
  });

  it('uses texts for tags and points', () => {
    const texts: unknown[] = PROJECTS.flatMap((project: Project) => [...(project.tags ?? []), ...(project.points ?? [])]);

    expect(texts.every((text: unknown) => typeof text === 'string')).toBe(true);
  });
});

describe('ALL_PROJECTS_URL', () => {
  it('is an empty, internal or http(s) address', () => {
    expect(isValidUrl(ALL_PROJECTS_URL)).toBe(true);
  });
});
