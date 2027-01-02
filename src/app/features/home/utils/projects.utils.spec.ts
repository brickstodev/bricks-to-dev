import { Project } from '../../../core/interfaces/project.interface';
import { ProjectsSection } from '../interfaces/project.interface';
import { getProjectsSection } from './projects.utils';

describe('getProjectsSection', () => {
  it('returns null when there are no projects', () => {
    expect(getProjectsSection([], '/projects')).toBeNull();
  });

  it('puts every project in others, in their order, when none is featured', () => {
    const projects: Project[] = [{ name: 'A' }, { name: 'B' }, { name: 'C' }];

    const section: ProjectsSection | null = getProjectsSection(projects, '');

    expect(section?.featured).toBeNull();
    expect(section?.others.map((project: Project) => project.name)).toEqual(['A', 'B', 'C']);
  });

  it('features only the first marked project and keeps the rest in others, in their order', () => {
    const projects: Project[] = [{ name: 'A' }, { name: 'B', featured: true }, { name: 'C', featured: true }, { name: 'D' }];

    const section: ProjectsSection | null = getProjectsSection(projects, '');

    expect(section?.featured?.name).toBe('B');
    expect(section?.others.map((project: Project) => project.name)).toEqual(['A', 'C', 'D']);
  });

  it('returns a null all-projects address when it is empty or blank and trims it otherwise', () => {
    const projects: Project[] = [{ name: 'A' }];

    expect(getProjectsSection(projects, '')?.allProjectsUrl).toBeNull();
    expect(getProjectsSection(projects, '  \t')?.allProjectsUrl).toBeNull();
    expect(getProjectsSection(projects, ' /projects ')?.allProjectsUrl).toBe('/projects');
  });

  it('gives the featured project empty tags and points when they are missing and keeps them otherwise', () => {
    const missing: ProjectsSection | null = getProjectsSection([{ name: 'A', featured: true }], '');
    const present: ProjectsSection | null = getProjectsSection([{ name: 'A', featured: true, tags: ['Web'], points: ['One'] }], '');

    expect(missing?.featured?.tags).toEqual([]);
    expect(missing?.featured?.points).toEqual([]);
    expect(present?.featured?.tags).toEqual(['Web']);
    expect(present?.featured?.points).toEqual(['One']);
  });

  it('does not modify its input', () => {
    const projects: Project[] = [
      { name: 'A', featured: true },
      { name: 'B', tags: ['Web'] },
    ];
    const snapshot: Project[] = structuredClone(projects);

    getProjectsSection(projects, ' /projects ');

    expect(projects).toEqual(snapshot);
  });
});
