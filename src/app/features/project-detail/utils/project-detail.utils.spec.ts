import { Project, ProjectFact } from '../../../core/interfaces/project.interface';
import { ProjectDetailTexts, ProjectDetailView, ProjectLink } from '../interfaces/project-detail.interface';
import { getProjectDetail } from './project-detail.utils';

const TEXTS: ProjectDetailTexts = {
  breadcrumbLabel: 'Miga',
  breadcrumbParent: 'Padre',
  factLabels: { role: 'R', year: 'Y', stack: 'S', platforms: 'P' },
  linkLabels: { demo: 'Demo', github: 'Code', appStore: 'Apple', googlePlay: 'Google' },
  previousLabel: 'Prev',
  nextLabel: 'Next',
  contact: { title: 'T', text: 'X', linkLabel: 'L' },
};

const A: Project = { name: 'A', slug: 'a' };
const B: Project = { name: 'B', slug: 'b', featured: true };
const C: Project = { name: 'C', slug: 'c' };

/**
 * Resolves the detail of a project that must exist, failing the test otherwise.
 *
 * @param projects The projects of the data.
 * @param slug The slug to look for.
 */
function detail(projects: readonly Project[], slug: string): ProjectDetailView {
  const view: ProjectDetailView | null = getProjectDetail(projects, slug, TEXTS);

  if (view === null) {
    throw new Error(`No detail for ${slug}`);
  }

  return view;
}

describe('getProjectDetail', () => {
  it('finds a project by its trimmed slug', () => {
    expect(detail([{ name: 'A', slug: ' a ' }], 'a').project.name).toBe('A');
  });

  it('gives null for an unknown slug, one with capitals or a project without a page', () => {
    expect(getProjectDetail([A, { name: 'X', slug: 'Bad Slug' }], 'z', TEXTS)).toBeNull();
    expect(getProjectDetail([A], 'A', TEXTS)).toBeNull();
    expect(getProjectDetail([A, { name: 'X', slug: 'Bad Slug' }], 'Bad Slug', TEXTS)).toBeNull();
  });

  it('uses the trimmed summary as the subtitle, then the description, then null', () => {
    expect(detail([{ ...A, summary: ' Sum ', description: 'Desc' }], 'a').subtitle).toBe('Sum');
    expect(detail([{ ...A, summary: '   ', description: ' Desc ' }], 'a').subtitle).toBe('Desc');
    expect(detail([{ ...A, summary: '', description: '  ' }], 'a').subtitle).toBeNull();
    expect(detail([A], 'a').subtitle).toBeNull();
  });

  it('builds the facts in role, year, stack and platforms order, trimmed and without empty values', () => {
    const full: Project = { ...A, role: ' Dev ', year: '2026', stack: 'Angular', platforms: ' Web ' };

    expect(detail([full], 'a').facts).toEqual([
      { label: 'R', value: 'Dev' },
      { label: 'Y', value: '2026' },
      { label: 'S', value: 'Angular' },
      { label: 'P', value: 'Web' },
    ]);
    expect(detail([{ ...full, role: '   ', stack: '' }], 'a').facts.map((fact: ProjectFact) => fact.label)).toEqual(['Y', 'P']);
    expect(detail([A], 'a').facts).toEqual([]);
  });

  it('builds the links in demo, GitHub, App Store and Google Play order, trimmed', () => {
    const project: Project = {
      ...A,
      googlePlayUrl: 'https://example.com/play',
      appStoreUrl: 'https://example.com/ios',
      githubUrl: ' https://example.com/code ',
      demoUrl: 'https://example.com/demo',
    };

    expect(detail([project], 'a').links).toEqual([
      { label: 'Demo', url: 'https://example.com/demo', kind: 'primary' },
      { label: 'Code', url: 'https://example.com/code', kind: 'secondary' },
      { label: 'Apple', url: 'https://example.com/ios', kind: 'store' },
      { label: 'Google', url: 'https://example.com/play', kind: 'store' },
    ]);
  });

  it('leaves out the links without an address or with one that is not http(s)', () => {
    const project: Project = { ...A, demoUrl: '', githubUrl: '   ', appStoreUrl: '/internal', googlePlayUrl: 'https://example.com/play' };

    expect(detail([project], 'a').links.map((link: ProjectLink) => link.label)).toEqual(['Google']);
    expect(detail([A], 'a').links).toEqual([]);
  });

  it('links the previous and next pages in page order, without wrapping around', () => {
    const projects: readonly Project[] = [A, B, { name: 'X' }, C];

    expect(detail(projects, 'b').previous).toBeNull();
    expect(detail(projects, 'b').next).toEqual({ name: 'A', path: '/projects/a' });
    expect(detail(projects, 'a').previous).toEqual({ name: 'B', path: '/projects/b' });
    expect(detail(projects, 'a').next).toEqual({ name: 'C', path: '/projects/c' });
    expect(detail(projects, 'c').next).toBeNull();
  });

  it('gives neither previous nor next with a single page', () => {
    const view: ProjectDetailView = detail([A, { name: 'X' }], 'a');

    expect(view.previous).toBeNull();
    expect(view.next).toBeNull();
  });
});
