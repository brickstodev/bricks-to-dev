import { Route } from '@angular/router';
import { routes } from '../../../app.routes';
import { isValidUrl } from '../../../core/utils/url.utils';
import { ALL_PROJECTS_URL } from './projects.constants';

describe('ALL_PROJECTS_URL', () => {
  it('is an empty, internal or http(s) address', () => {
    expect(isValidUrl(ALL_PROJECTS_URL)).toBe(true);
  });

  it('points to a route of the app when it is not empty', () => {
    const url: string = ALL_PROJECTS_URL.trim();

    expect(url === '' || routes.some((route: Route) => route.path !== '**' && `/${route.path}` === url)).toBe(true);
  });
});
