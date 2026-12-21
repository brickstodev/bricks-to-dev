# BricksToDev

Web personal y blog de noticias de BricksToDev: perfil profesional, blog, aplicaciones, sistemas y webs desarrolladas (finalizadas o en construcción), logros y certificados, y contacto para negocios, trabajo o colaboración en proyectos.

> En construcción: de momento están el encabezado, la portada vacía y la página «no encontrada».

## Stack

- Angular 22 standalone y zoneless, con signals.
- SSR con `@angular/ssr` en Cloudflare Workers; la portada se prerenderiza en el build y se sirve como archivo estático.
- Componentes y tema claro/oscuro de [`@brickstodev/smooth-ui`](https://www.npmjs.com/package/@brickstodev/smooth-ui).
- TypeScript 6, SCSS, Vitest 5 (jsdom), ESLint (angular-eslint) y Prettier.
- Gestor de paquetes: pnpm.

## Puesta en marcha

```bash
pnpm install
pnpm start                     # desarrollo en http://localhost:4200
```

## Comandos

```bash
pnpm build                     # build de producción (navegador + servidor + prerender)
pnpm preview                   # build + Worker en local (wrangler dev) en http://localhost:8787
pnpm run deploy                # build + wrangler deploy (`pnpm deploy` a secas es otro comando de pnpm)
pnpm test                      # tests unitarios
pnpm lint                      # ESLint, con reglas de accesibilidad
pnpm exec prettier --check .   # formato
pnpm exec tsc -p tsconfig.app.json --noEmit   # typecheck
```

## Despliegue

Se publica en [bricksto.dev](https://bricksto.dev) con Cloudflare Workers. Workers Builds, conectado a este repositorio, construye y despliega en cada push a `main` (build: `pnpm build`, deploy: `pnpm exec wrangler deploy`). La configuración del Worker y del dominio está en `wrangler.jsonc`.

El SSR solo renderiza los hosts de `allowedHosts` en `src/server.ts` (`localhost`, `bricksto.dev` y `*.workers.dev`): un dominio nuevo hay que añadirlo ahí.

## Estructura

```
public/                 # assets estáticos (fuentes, favicon, monograma, scripts/theme-init.js)
src/
├─ index.html           # carga scripts/theme-init.js para aplicar el tema guardado antes del primer pintado
├─ server.ts            # handler del Worker de Cloudflare para el SSR
├─ styles/              # tema claro/oscuro, reset, tipografía y layout globales
└─ app/
   ├─ layout/           # lo que se ve en todas las páginas (encabezado, pie)
   ├─ core/             # lo reutilizado en 2 o más sitios
   └─ features/         # una carpeta por página o sección
docs/constitution.md    # principios del proyecto
specs/                  # specs, planes y tareas (Spec-Driven Development)
```

## Forma de trabajar

Cada funcionalidad sigue Spec-Driven Development: spec → plan → tareas → implementación con tests → validación. Las convenciones de código están en [`CLAUDE.md`](CLAUDE.md) y los principios en [`docs/constitution.md`](docs/constitution.md).

Antes de cada commit tiene que pasar:

```bash
pnpm exec prettier --check . && pnpm lint && pnpm exec tsc -p tsconfig.app.json --noEmit && pnpm test && pnpm build
```

Los commits siguen Conventional Commits y se escriben en inglés.
