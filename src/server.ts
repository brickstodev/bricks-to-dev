import { AngularAppEngine, createRequestHandler } from '@angular/ssr';

/**
 * Hosts allowed to be rendered on the server (SSRF protection).
 * localhost is for local development; workers.dev is the Cloudflare preview subdomain.
 */
const angularApp: AngularAppEngine = new AngularAppEngine({ allowedHosts: ['localhost', 'bricksto.dev', '*.workers.dev'] });

/**
 * Request handler used by the Angular CLI (dev-server and build) and by the Cloudflare Worker.
 * Static files are served by Workers static assets before reaching it.
 */
export const reqHandler = createRequestHandler(async (req: Request): Promise<Response> => (await angularApp.handle(req)) ?? new Response('Page not found.', { status: 404 }));

export default { fetch: reqHandler };
