import { RenderMode, ServerRoute } from '@angular/ssr';
import { PROJECTS } from './core/constants/projects.constants';
import { Project } from './core/interfaces/project.interface';
import { getProjectPages } from './core/utils/project-data.utils';

export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'projects', renderMode: RenderMode.Prerender },
  {
    path: 'projects/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async (): Promise<Record<string, string>[]> => getProjectPages(PROJECTS).map((project: Project) => ({ slug: project.slug?.trim() ?? '' })),
  },
  { path: '**', renderMode: RenderMode.Server, status: 404 },
];
