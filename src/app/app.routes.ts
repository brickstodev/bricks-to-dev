import { Routes, UrlSegment } from '@angular/router';
import { PROJECTS } from './core/constants/projects.constants';
import { isProjectSlug } from './core/utils/project-data.utils';

export const routes: Routes = [
  { path: '', pathMatch: 'full', loadComponent: () => import('./features/home/home.component').then((m) => m.HomeComponent) },
  { path: 'projects', loadComponent: () => import('./features/projects/projects-page.component').then((m) => m.ProjectsPageComponent) },
  {
    path: 'projects/:slug',
    canMatch: [
      /**
       * Lets the route match only the slug of a project with a page, so any other address falls through to "not found".
       *
       * @param _route The route being matched, unused.
       * @param segments The segments of the address, `projects` and the slug.
       */
      (_route: unknown, segments: UrlSegment[]): boolean => isProjectSlug(PROJECTS, segments[1]?.path),
    ],
    loadComponent: () => import('./features/project-detail/project-detail.component').then((m) => m.ProjectDetailComponent),
  },
  { path: '**', loadComponent: () => import('./features/not-found/not-found.component').then((m) => m.NotFoundComponent) },
];
