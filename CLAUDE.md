# CLAUDE.md — bricks-to-dev

Página web y blog de noticias de Alex Brito de las Cuevas (BricksToDev): perfil profesional, blog de noticias, aplicaciones/sistemas/webs desarrolladas (finalizadas o en construcción), logros, certificados y contacto para negocios, trabajo o colaboración en proyectos.

## Stack y estructura

- Angular 22.3 standalone + zoneless, SSR con `@angular/ssr` + Express 5, TypeScript 6.0, Vitest 5 (jsdom), SCSS, Prettier. Gestor de paquetes: **pnpm**.
- **No es un workspace Nx.** Las instrucciones de `~/Trabajo/CLAUDE.md` sobre Nx, `smooth-ui`, `--sui-*` y NgRx no aplican aquí; sí aplican sus reglas generales de Angular v22 (signals, control flow, accesibilidad, legacy prohibido).
- `src/server.ts` — servidor Express de SSR. Aquí irían endpoints `/api/*` si hicieran falta.
- `src/app/app.routes.server.ts` — modo de render por ruta. Hoy todo es `RenderMode.Prerender` (`**`).
- `src/app/app.routes.ts` — rutas del navegador (vacías por ahora).
- `src/app/app.html` — plantilla placeholder de Angular CLI, pendiente de sustituir.
- `public/` — assets estáticos copiados tal cual al build.

### Estructura de carpetas (por funcionalidad, guía de estilo de Angular)

```
src/styles.scss              # solo importa src/styles/
src/styles/                  # _themes.scss (variables CSS claro/oscuro), _reset.scss, _typography.scss
src/app/
├─ app.*                     # raíz: encabezado + <router-outlet> + pie
├─ layout/                   # lo que se ve en todas las páginas: header/, footer/
├─ theme/                    # theme.ts (servicio claro/oscuro, sin interfaz) + theme-toggle/
└─ features/                 # una carpeta por página o sección del sitio
   ├─ home/                  # portada: home.* (ruta '') + una carpeta por sección (hero/…)
   ├─ blog/                  # blog-list/, blog-post/, post.ts (tipo y funciones)
   ├─ projects/              # apps, sistemas y webs
   ├─ achievements/          # logros y certificados
   └─ contact/
```

1. Carpetas por funcionalidad, nunca por tipo de código (nada de `components/` ni `services/`).
2. Una carpeta por componente con `nombre.ts/.html/.scss/.spec.ts`; el test junto al código.
3. La lógica va en archivos propios sin DOM (`theme.ts`, `post.ts`), no en el componente.
4. Cada página se carga con `loadComponent` en `app.routes.ts`.
5. Las carpetas ya existen, cada una con un `README.md` que dice qué va dentro; los archivos de código llegan solo con su spec. `shared/` no existe hasta que algo lo usen 2+ funcionalidades.
6. El encabezado y el pie van en `layout/` y se colocan en `app.html`, no dentro de `features/home/`.

## Comandos

```bash
pnpm start                            # ng serve (desarrollo, http://localhost:4200)
pnpm build                            # build de producción (browser + server)
pnpm test                             # Vitest vía @angular/build:unit-test
pnpm serve:ssr:bricks-to-dev          # sirve el build SSR (http://localhost:4000)
pnpm lint                             # ESLint (angular-eslint, incluye reglas de accesibilidad)
pnpm exec prettier --check .          # formato
pnpm exec tsc -p tsconfig.app.json --noEmit   # typecheck
```

ESLint se configura en `eslint.config.js` (flat config); no cambies sus reglas sin preguntar.

## Convenciones

- Código e identificadores en **inglés**; textos visibles de la web y comentarios en **español**.
- Prefijo de selector `app-`. Archivos `nombre.ts/.html/.scss/.spec.ts` (estilo CLI v22, sin sufijo `.component`).
- Signals (`input()`, `output()`, `model()`, `computed()`), `inject()`, control flow `@if/@for/@switch`, `host: {}`.
- No escribir `standalone: true` ni `changeDetection: OnPush` (son el valor por defecto).
- Formato según `.prettierrc` (200 columnas, comillas simples; los `.md` sin cortar líneas).
- Archivo de referencia de componente: `src/app/app.ts` (hasta que exista uno de feature mejor).

## Reglas de dominio / trampas conocidas

- **SSR/prerender**: nada de `window`, `document`, `localStorage` ni `new Date()`/`Math.random()` en render; usar `afterNextRender` o comprobar plataforma. El prerender corre en Node durante el build.
- Rutas con parámetros (p. ej. `/blog/:slug`) necesitan `getPrerenderParams` en `app.routes.server.ts` o cambiar su `renderMode`; si no, el build falla.
- `app.spec.ts` espera el `<h1>` "Hello, bricks-to-dev" del placeholder: al cambiar `app.html`, actualiza el test.
- Datos personales y de contacto son públicos en la web, pero nunca metas emails/teléfonos en el código sin confirmarlo.
- Presupuestos de build: inicial 500 kB (warn) / 1 MB (error); estilos por componente 4 kB / 8 kB.

## Forma de trabajar

- Planifica antes de tocar código si el cambio afecta a más de un archivo, a rutas, a SSR o a la estructura de datos.
- Cambios pequeños y revisables: una funcionalidad por vez.
- Al terminar, explica en 1–3 frases qué cambió, qué no verificaste y cualquier riesgo.

## Límites

- ✅ Siempre: leer archivos, ejecutar test/build/typecheck, seguir las convenciones de arriba y actualizar `MEMORY.md` al terminar cada tarea.
- ⚠ Pregunta antes: dependencias nuevas, archivos nuevos, cambios en el formato de datos (posts, proyectos, certificados), cambios en `angular.json`, `tsconfig*`, `package.json` o `src/server.ts`, cualquier comando git.
- 🚫 Nunca: commitear secretos o `.env`, debilitar opciones de TypeScript, editar `pnpm-lock.yaml` a mano, `git push` o reescribir historial sin permiso, tocar `.idea/` o `.vscode/`.

## Verificación

1. `pnpm test` en verde (y test nuevo para comportamiento nuevo).
2. `pnpm lint` sin errores.
3. `pnpm build` sin errores ni avisos de presupuesto nuevos (valida también el prerender).
4. `pnpm exec prettier --check .` limpio.
5. Para cambios de UI: revisar en `pnpm start` y comprobar accesibilidad (AXE sin violaciones, WCAG AA).

## Memoria

- Al empezar, lee `MEMORY.md` para conocer el estado del proyecto y las decisiones tomadas.
- Al terminar una tarea, actualízalo: estado actual, decisiones importantes (con su porqué) y errores a evitar.
- Mantenlo breve (máximo ~50 líneas): resume o elimina lo que ya no aporte.
- Si algo se convierte en una regla permanente, propón moverlo a `CLAUDE.md` en lugar de dejarlo en la memoria.
- No guardes nunca datos sensibles (claves, tokens, datos personales).

## Reglas

- Lee `docs/constitution.md` y la spec activa (`specs/NNN-*/`) antes de tocar código.
