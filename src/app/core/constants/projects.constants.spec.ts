import { Project, ProjectCategory } from '../interfaces/project.interface';
import { hasValidCategories, isValidSlug } from '../utils/project-data.utils';
import { PROJECT_CATEGORIES, PROJECTS } from './projects.constants';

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

  it('uses only listed categories, without repeating any', () => {
    expect(PROJECTS.every((project: Project) => hasValidCategories(project, PROJECT_CATEGORIES))).toBe(true);
  });

  it('gives valid and unique slugs to the projects that have one', () => {
    const slugs: string[] = PROJECTS.map((project: Project) => project.slug?.trim() ?? '').filter((slug: string) => slug !== '');

    expect(slugs.every(isValidSlug)).toBe(true);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});

describe('PROJECT_CATEGORIES', () => {
  it('gives every category a label that is not empty once trimmed', () => {
    expect(PROJECT_CATEGORIES.every((category: ProjectCategory) => category.label.trim() !== '')).toBe(true);
  });

  it('does not repeat ids', () => {
    const ids: string[] = PROJECT_CATEGORIES.map((category: ProjectCategory) => category.id);

    expect(new Set(ids).size).toBe(ids.length);
  });
});
