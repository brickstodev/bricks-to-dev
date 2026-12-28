import { isValidUrl } from '../../../core/utils/url.utils';
import { Project } from '../interfaces/project.interface';
import { ALL_PROJECTS_URL, PROJECTS } from './projects.constants';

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
