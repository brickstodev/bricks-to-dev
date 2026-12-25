# CLAUDE.md — bricks-to-dev

Página web y blog de noticias de Alex Brito de las Cuevas (BricksToDev): perfil profesional, blog de noticias, aplicaciones/sistemas/webs desarrolladas (finalizadas o en construcción), logros, certificados y contacto para negocios, trabajo o colaboración en proyectos.

## Stack y estructura

- Angular 22.3 standalone + zoneless, SSR con `@angular/ssr` en Cloudflare Workers (`wrangler.jsonc`, sin Express), TypeScript 6.0, Vitest 5 (jsdom), SCSS, Prettier. Gestor de paquetes: **pnpm**.
- **No es un workspace Nx.** Las instrucciones de `~/Trabajo/CLAUDE.md` sobre Nx, `smooth-ui`, `--sui-*` y NgRx no aplican aquí; sí aplican sus reglas generales de Angular v22 (signals, control flow, accesibilidad, legacy prohibido).
- `src/server.ts` — handler `fetch` del Worker con `AngularAppEngine` (plataforma `neutral`: nada de APIs de Node). `allowedHosts`: `localhost`, `bricksto.dev` y `*.workers.dev`.
- `src/app/app.routes.server.ts` — modo de render por ruta: la portada se prerenderiza y `**` se sirve por SSR con 404.
- `src/app/app.routes.ts` — rutas del navegador: portada y "no encontrada" para el resto.
- `src/app/app.component.html` — raíz: encabezado y `<main>` con el `<router-outlet>`.
- `public/` — assets estáticos copiados tal cual al build.

### Estructura de carpetas

```
src/styles.scss              # solo importa src/styles/
src/styles/                  # _themes.scss (variables CSS claro/oscuro), _reset.scss, _typography.scss
src/app/
├─ app.component.*           # raíz: encabezado + <router-outlet> + pie
├─ theme/                    # tema claro/oscuro (hoy lo lleva SuiThemeService de smooth-ui; carpeta vacía)
├─ layout/                   # lo que se ve en todas las páginas: header/, footer/
├─ core/                     # lo reutilizado en 2+ sitios: types/, interfaces/, constants/, services/, components/
└─ features/                 # una carpeta por página o sección del sitio
   ├─ home/                  # portada: home.* (ruta '') + una carpeta por sección (hero/…)
   ├─ blog/                  # blog-list/, blog-post/, types/, utils/
   ├─ projects/              # apps, sistemas y webs
   ├─ achievements/          # logros y certificados
   └─ contact/
```

1. Primer nivel por funcionalidad (`core/`, `layout/`, `theme/`, `features/*`). Dentro de cada una, subcarpetas por tipo de archivo cuando haga falta: `types/`, `interfaces/`, `constants/`, `utils/`, `services/` y una carpeta por componente.
2. `core/` guarda todo lo que se usa en 2 o más sitios y no es de uso particular de un solo componente: types, interfaces, constants, services y componentes compartidos por más de una funcionalidad o componente (`core/components/`). Lo que solo usa una funcionalidad se queda dentro de ella.
3. Nombres: los componentes con sufijo `.component`, con su carpeta y `nombre.component.ts/.html/.scss/.spec.ts` (`header.component.ts`, clase `HeaderComponent`); el resto con sufijo de tipo: `.types.ts`, `.interface.ts`, `.constants.ts`, `.utils.ts`, `.service.ts`. El test va junto al código con `.spec.ts`.
4. La lógica va en archivos propios sin DOM (`*.utils.ts`), no en el componente. Cada página se carga con `loadComponent` en `app.routes.ts`.
5. Las carpetas ya existen (algunas vacías) y no llevan `README.md`; los archivos de código llegan solo con su spec.
6. El encabezado y el pie van en `layout/` y se colocan en `app.component.html`, no dentro de `features/home/`.

## Comandos

```bash
pnpm start                            # ng serve (desarrollo, http://localhost:4200)
pnpm build                            # build de producción (browser + server)
pnpm test                             # Vitest vía @angular/build:unit-test
pnpm preview                          # build + Worker en local con wrangler dev (http://localhost:8787)
pnpm run deploy                       # build + wrangler deploy (normalmente lo hace Workers Builds al hacer push a main)
pnpm lint                             # ESLint (angular-eslint, incluye reglas de accesibilidad)
pnpm exec prettier --check .          # formato
pnpm exec tsc -p tsconfig.app.json --noEmit   # typecheck
```

ESLint se configura en `eslint.config.js` (flat config); no cambies sus reglas sin preguntar.

## Convenciones

- Código, identificadores y comentarios en **inglés**; textos visibles de la web en **español**.
- Al terminar todas las tareas de una spec, se eliminan **todos** los comentarios del código (`.ts`, `.html`, `.scss`, `src/index.html`), sea cual sea su contenido, salvo los bloques de documentación `/* … */` o `/** … */` de varias líneas (con `*` al inicio de cada línea), que se conservan. Lo que haga falta recordar va a la spec, al plan o a `MEMORY.md`.
- Prefijo de selector `app-`. Componentes en `nombre.component.ts/.html/.scss/.spec.ts` con clase `NombreComponent`; el resto de archivos, con su sufijo de tipo (regla 3 de la estructura).
- Signals (`input()`, `output()`, `model()`, `computed()`), `inject()`, control flow `@if/@for/@switch`, `host: {}`.
- No escribir `standalone: true` ni `changeDetection: OnPush` (son el valor por defecto).
- Constantes de valor fijo en `UPPER_SNAKE_CASE` (`NAV_LINKS`, `THEME_COLOR`), también como propiedades de clase; las que se calculan (`computed()` o derivadas de otros valores) en `camelCase` (`menuButtonLabel`).
- Tipar los datos siempre que sea posible: propiedades, variables, parámetros y retornos con su tipo explícito (`Signal<string>`, `Record<SUI_THEME, string>`…), sin `any`.
- Cada método o función lleva un bloque `/** … */` de varias líneas, breve y explicativo, con `@param` para cada parámetro.
- SCSS en notación anidada siempre que sea posible (hijos, `&.clase`, `&::after`, `&:hover`, `@media` dentro del selector): un único selector raíz por bloque, salvo `:host`, que va siempre aparte como bloque propio.
- HTML: una línea en blanco entre bloques hermanos (elementos del mismo nivel), para leerlo mejor; entre dos hermanos de una sola línea no se deja, solo cuando al menos uno de los dos ocupa varias líneas o es un componente (`<app-…>`, `<sui-…>`).
- Tests: no fijan los valores de los datos (constantes como `SOCIAL_LINKS`, `STATS` o `STACK_COLUMNS`, que pueden cambiar o venir de un backend); comprueban su forma y sacan lo esperado (número, orden, textos) de la propia constante. Los datos inventados dentro de un test sí pueden ser fijos.
- Formato según `.prettierrc` (200 columnas, comillas simples; los `.md` sin cortar líneas).
- Archivo de referencia de componente: `src/app/layout/header/header.component.ts`.

## Reglas de dominio / trampas conocidas

- **SSR/prerender**: nada de `window`, `document`, `localStorage` ni `new Date()`/`Math.random()` en render; usar `afterNextRender` o comprobar plataforma. El prerender corre en Node durante el build.
- Rutas con parámetros (p. ej. `/blog/:slug`) necesitan `getPrerenderParams` en `app.routes.server.ts` o cambiar su `renderMode`; si no, el build falla.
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
5. Para cambios de UI: revisar en `pnpm start` y comprobar accesibilidad (AXE sin violaciones, WCAG 2.2 AA).

## Memoria

- Al empezar, lee `MEMORY.md` para conocer el estado del proyecto y las decisiones tomadas.
- Al terminar una tarea, actualízalo: estado actual, decisiones importantes (con su porqué) y errores a evitar.
- Mantenlo breve (máximo ~50 líneas): resume o elimina lo que ya no aporte.
- Si algo se convierte en una regla permanente, propón moverlo a `CLAUDE.md` en lugar de dejarlo en la memoria.
- No guardes nunca datos sensibles (claves, tokens, datos personales).

## Reglas

- Lee `docs/constitution.md` y la spec activa (`specs/NNN-*/`) antes de tocar código.
