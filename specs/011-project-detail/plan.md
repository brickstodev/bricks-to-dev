# Plan 011 — Detalle de proyecto

Status: approved

## Archivos y responsabilidades

Nuevos:

Todo lo que solo usa el detalle vive en su propia funcionalidad, `src/app/features/project-detail/`. En `features/projects/` queda la página «/projects» con sus piezas, y lo compartido sigue en `core/`.

- `src/app/features/project-detail/project-detail.component.{ts,html,scss,spec.ts}`: `ProjectDetailComponent`, la página. Lleva la miga, la cabecera con los botones, la captura y la colocación de la ficha, anterior y siguiente, y el contacto. Fija el título y la descripción.
- `src/app/features/project-detail/components/project-facts/*`: `ProjectFactsComponent`, la ficha de cuatro celdas.
- `src/app/features/project-detail/components/project-pager/*`: `ProjectPagerComponent`, anterior y siguiente.
- `src/app/features/project-detail/interfaces/project-detail.interface.ts`: `ProjectDetailTexts`, `ProjectDetailView`, `ProjectLink` y `ProjectPagerLink`.
- `src/app/features/project-detail/constants/project-detail.constants.ts` y su `.spec.ts`: `PROJECT_DETAIL`, los textos fijos de Figma (con «App Store» y «Google Play» sin corchetes).
- `src/app/features/project-detail/utils/project-detail.utils.ts` y su `.spec.ts`: `getProjectDetail`.
- `src/app/core/interfaces/project-contact.interface.ts`: `ProjectContactTexts`.
- `src/app/core/constants/site.constants.ts` y su `.spec.ts`: `SITE_TITLE`, que se mueve desde las constantes de «/projects» porque lo usan las dos páginas; su test se mueve con él.
- `src/app/core/components/project-contact/*`: el bloque de contacto, que se mueve desde `features/projects/components/` porque lo usan dos páginas.
- `src/styles/_buttons.scss`: los mixins `button`, `button-primary` y `button-secondary`. Es el tercer uso de estos estilos («En obra», el destacado y el detalle). Va sin comentarios, como los demás parciales.

Modificados:

- `app.routes.ts`: nueva ruta `projects/:slug` con `loadComponent` desde `./features/project-detail/project-detail.component` y un `canMatch` que solo llama a `isProjectSlug(PROJECTS, slug)` con el primer segmento de la ruta, sin lógica propia. Va entre `projects` y `**`.
- `app.routes.server.ts`: la ruta `projects/:slug` pasa a `Prerender`, con `getPrerenderParams` a partir de `getProjectPages(PROJECTS)`.
- `features/not-found/not-found.component.ts` y su `.spec.ts`: fija el estado 404 con `RESPONSE_INIT` (ver decisiones).
- `core/interfaces/project.interface.ts`: `Project` suma `summary`, `platforms`, `demoUrl`, `githubUrl`, `appStoreUrl` y `googlePlayUrl`, todos `string` opcionales.
- `core/constants/projects.constants.ts` y su `.spec.ts`:
  - suma `PROJECT_PAGE_LINK_LABEL = 'Ver el proyecto'`, que la spec del caso de estudio cambiará;
  - suma los valores iniciales de los campos nuevos: en el destacado, el resumen «[Resumen del proyecto en 2–3 frases: qué es, para quién y qué lo hace distinto.]» y las plataformas «[PLATAFORMAS]»; las cuatro direcciones quedan vacías, así que no sale ningún botón hasta que el autor ponga las reales;
  - los tests comprueban que las cuatro direcciones están vacías o son http(s), que `summary` y `platforms` son texto y que los nombres son únicos, porque `track project.name` ya lo necesita.
- `core/utils/project-data.utils.ts` y su `.spec.ts`: suma `getProjectPath`, `getProjectPages` e `isProjectSlug`.
- `core/utils/url.utils.ts` y su `.spec.ts`: suma `isExternalUrl`.
- `core/components/project-card/*`: el nombre pasa a ser un enlace cuando hay página. El test «ignores tags and points and renders no links» pasa a comprobar que sin identificador no hay enlace y que con él solo el nombre es enlace.
- `core/components/featured-project/*`:
  - el nombre pasa a ser un enlace y se añade el botón «Ver el proyecto», los dos solo con página;
  - el botón usa el mixin `button-primary`;
  - el test «renders no link or button» se sustituye por los dos casos, con y sin identificador.
- `features/projects/projects-page.component.ts`, `.html` y `.spec.ts`, y `features/projects/interfaces/projects-page.interface.ts`: importan el contacto de `core/` y tipan `contact` con `ProjectContactTexts`.
- `features/projects/constants/projects-page.constants.ts` y su `.spec.ts`: la constante deja de declarar `SITE_TITLE` y el `.spec.ts` pierde su test, que pasa a `core/constants/site.constants.spec.ts`.
- `features/projects/projects-page.component.ts` y su `.spec.ts`, y `features/project-detail/project-detail.component.ts` y su `.spec.ts`: importan `SITE_TITLE` de `core/constants/site.constants.ts`.
- `features/projects/components/in-progress/in-progress.component.scss`: su botón usa `button-secondary`, sin cambios a la vista.
- `features/home/components/projects/projects.component.spec.ts`: el test que cuenta cero enlaces sin «Ver todos» solo cuenta los `a.all`, porque ahora los nombres pueden ser enlaces.

Eliminados: `features/projects/components/project-contact/*`, que pasa a `core/`.

No se tocan el encabezado (su CSS está en 3273 B), `app.config.ts`, `server.ts`, `src/index.html`, `_themes.scss` ni `_layout.scss`.

## API pública

- `Project` suma `summary?`, `platforms?`, `demoUrl?`, `githubUrl?`, `appStoreUrl?` y `googlePlayUrl?`.
- `PROJECT_PAGE_LINK_LABEL: string`.
- `getProjectPath(project: Project): string | null`: devuelve `/projects/<identificador recortado>` si el identificador recortado no está vacío y cumple `isValidSlug`; si no, `null`.
- `isExternalUrl(url: string): boolean`: vacía, con solo espacios o http(s).
- `ProjectContactTexts`: `{ readonly prompt?: string; readonly title: string; readonly text: string; readonly linkLabel: string }`.
- `ProjectContactComponent` (`app-project-contact`):
  - `texts: input.required<ProjectContactTexts>()`;
  - el indicador solo sale si `prompt` tiene texto;
  - las variables CSS `--project-contact-padding` (por defecto `48px 56px`), `--project-contact-title-size` (`2.25rem`) y `--project-contact-gap` (`12px`) solo actúan desde 1024 px.
- `ProjectCardComponent` y `FeaturedProjectComponent`: sin inputs nuevos. Cada uno calcula su `path = computed(() => getProjectPath(this.project()))`.
- `ProjectDetailTexts`:
  - `breadcrumbLabel` («Miga de pan») y `breadcrumbParent` («Proyectos»);
  - `factLabels` (`{ role, year, stack, platforms }`);
  - `linkLabels` (`{ demo, github, appStore, googlePlay }`);
  - `previousLabel` («Anterior») y `nextLabel` («Siguiente»);
  - `contact: ProjectContactTexts`, sin `prompt`.
- `ProjectLink`: `{ readonly label: string; readonly url: string; readonly kind: 'primary' | 'secondary' | 'store' }`.
- `ProjectPagerLink`: `{ readonly name: string; readonly path: string }`.
- `ProjectDetailView`: `{ project: Project; subtitle: string | null; facts: readonly ProjectFact[]; links: readonly ProjectLink[]; previous: ProjectPagerLink | null; next: ProjectPagerLink | null }`.
- `getProjectPages(projects: readonly Project[]): Project[]`: el orden de los proyectos, es decir, el primer destacado y después los demás en su orden, solo los que tienen `getProjectPath`.
- `isProjectSlug(projects: readonly Project[], slug: string): boolean`: dice si `slug` es, distinguiendo mayúsculas, el identificador recortado de algún proyecto de `getProjectPages`. Es la comprobación de la ruta.
- `getProjectDetail(projects, slug, texts): ProjectDetailView | null`:
  - busca en `getProjectPages` el proyecto cuyo identificador recortado es igual a `slug`, distinguiendo mayúsculas;
  - `subtitle` es `summary` recortado o, si no, `description` recortada, o `null`;
  - `facts` lleva Rol, Año, Stack y Plataformas recortados, sin los vacíos;
  - `links` son las direcciones recortadas que no están vacías, en el orden demo, GitHub, App Store y Google Play;
  - `previous` y `next` son los vecinos en `getProjectPages`, sin dar la vuelta.
- `ProjectFactsComponent`: `facts: input.required<readonly ProjectFact[]>()`.
- `ProjectPagerComponent`: `previous` y `next` (`input<ProjectPagerLink | null>`), y `previousLabel` y `nextLabel`. Calcula los nombres accesibles «<etiqueta>: <nombre>» en dos `computed` de tipo `Signal<string | null>`.

## Estado y derivados

- `ProjectDetailComponent`:
  - `slug: Signal<string> = toSignal(route.paramMap.pipe(map((params) => params.get('slug') ?? '')), { requireSync: true })`;
  - `view = computed(() => getProjectDetail(PROJECTS, this.slug(), PROJECT_DETAIL))`.

  El router reutiliza el componente al pasar de un proyecto a otro, así que `slug` cambia y la vista se recalcula.

- Gracias al `canMatch`, `view()` nunca es `null` cuando la página se muestra. La plantilla aun así envuelve todo en `@if (view(); as view)` para que el tipo no admita `null`.
- La ficha, los enlaces y anterior/siguiente solo se leen de `view`. La plantilla no calcula nada.
- `ProjectCard` y `FeaturedProject` derivan `path` con `computed`. La plantilla solo hace `@if (path(); as path)`.

## Efectos secundarios del navegador

- **Título y descripción:**
  - En el constructor del detalle, una suscripción a `route.paramMap` con `takeUntilDestroyed` llama a ``setTitle(`${name} · ${SITE_TITLE}`)`` y a `updateTag({ name: 'description', content: subtitle })`, o a `removeTag` si no hay subtítulo.
  - El `paramMap` emite de forma síncrona, así que el prerender ya escribe el título y la meta.
  - `DestroyRef.onDestroy` restaura `SITE_TITLE`, importado de `core/constants/site.constants.ts`, y quita la meta, como en «/projects».
  - No se usa `effect` para no depender del orden de ejecución en SSR.
- **404:** lo resuelven el `canMatch` y `RESPONSE_INIT`, en el servidor y en el navegador (ver decisiones).
- **Barra final:** Cloudflare redirige con un 307 `/projects/x` a `/projects/x/` en las cargas directas de las páginas prerenderizadas. El router normaliza la barra final, así que la ruta casa igual. Se comprueba en `pnpm preview`.
- **Foco:** al pasar de proyecto, `AppComponent` ya lleva el foco al `<main>` en cada `NavigationEnd`.
- **Sin JavaScript:** todo es contenido estático del prerender. No hay nada de terceros y las imágenes son del propio dominio.

## Plantilla y accesibilidad

Medidas de Figma, en escritorio / móvil. El margen lateral es siempre `--page-gutter`.

- **Cabecera:**
  - `<header class="intro">` con relleno 56/40 arriba y 40/28 abajo, en columna con 22/16 px de hueco.
  - Miga: `<nav [attr.aria-label]="texts.breadcrumbLabel"><ol role="list">` en fila.
    - El primer `li` lleva `<a routerLink="/projects"><span aria-hidden="true">← </span>Proyectos</a>`. El espacio tras «←» va dentro del `span` oculto, así que el enlace se lee «Proyectos» sin espacio delante.
    - El separador `<li aria-hidden="true">/</li>` es decorativo.
    - El último `li` lleva `<span aria-current="page">` con el nombre.
    - Mono 14/13 px, interlineado 1,8, `--color-text-muted`.
  - Etiquetas: `<ul role="list">` con cada una en contorno (borde por defecto, radio 999, relleno 5 × 10, mono 12 px, interlineado 1,4, `--color-text-primary`). Hueco de 8/6 px, con salto de línea. Sin la etiqueta «Destacado».
  - `<h1>`: ExtraBold 64/42 px, interlineado 1,04, -0,04 em, primario, `overflow-wrap: break-word`.
  - Subtítulo: `<p>` a 20/17 px, interlineado 1,55, `--color-text-body`, `max-width: 780px`.
- **Botones** (`<ul class="links" role="list">`):
  - Cada uno es `<a [href] target="_blank" rel="noopener noreferrer">` con su texto y `<span class="visually-hidden"> (abre en una pestaña nueva)</span>`, como las redes. El nombre accesible empieza por el texto visible.
  - Demo con `button-primary`; GitHub y las tiendas con `button-secondary`. Relleno 16 × 24, radio 10, SemiBold 16 px, interlineado 1,2.
  - Desde 1024 px, en fila con 12 px de hueco.
  - Por debajo, en columna con 10 px de hueco y a todo el ancho. Las tiendas van en un `li` propio con una fila de 10 px de hueco y `flex: 1 1 0`, así que una sola tienda ocupa todo el ancho.
- **Ficha** (`ProjectFactsComponent`):
  - `@if (facts().length)` envuelve un `<dl>`, con fondo de superficie, borde por defecto y radio 14, y 40/28 px debajo.
  - Desde 1024 px: `display: grid`, `grid-auto-flow: column` y `grid-auto-columns: 1fr`, así que las celdas que haya se reparten el ancho. Cada celda tiene relleno 20 × 24, columna con 6 px de hueco y `border-left` por defecto salvo la primera.
  - Por debajo: una columna, celdas con relleno 14 × 16, 4 px de hueco y sin separadores.
  - `<dt>`: mono 12/11 px, interlineado 1,4, +0,06 em, mayúsculas con `text-transform`, muted.
  - `<dd>`: SemiBold 16/14 px, interlineado 1,2, primario, `overflow-wrap: break-word`.
- **Captura:**
  - `<app-screenshot [src]="project.image" [text]="project.imageText ?? ''" [width]="1136" [height]="640">`. El componente ya da el texto alternativo con imagen, el recuadro con el texto sin imagen y el recuadro vacío y decorativo sin texto.
  - Su host lleva radio 14 y `overflow: hidden`.
  - Alto: `--screenshot-height: 220px` en móvil. Desde 1024 px, `aspect-ratio: 16 / 9` en el host y `--screenshot-height: 100%`.
  - Debajo, 80/40 px.
- **Anterior y siguiente** (`ProjectPagerComponent`):
  - `@if (previous() || next())` envuelve un `<ul role="list">` sin landmark, para no sumar otra navegación a la miga, el encabezado y el pie, en rejilla de dos columnas iguales con 24 px de hueco desde 1024 px, y en columna con 12 px por debajo. Debajo, 88/48 px.
  - El anterior va en la columna 1 y el siguiente en la 2 con `grid-column: 2`, así que cada uno se queda en su mitad aunque falte el otro.
  - Cada uno es `<a [routerLink]>` en tarjeta de superficie, con borde por defecto y radio 14, relleno 24 × 28 / 18 × 20 y columna con 6/4 px de hueco.
    - Primera línea: `<span class="label"><span aria-hidden="true">← </span>Anterior</span>`, en mono 13/12 px, interlineado 1,8, muted.
    - Segunda línea: `<span class="name">`, en ExtraBold 22/19 px, interlineado 1,25, -0,01 em, primario.
    - El nombre accesible «Anterior: <nombre>» / «Siguiente: <nombre>» va en `[attr.aria-label]`, a partir de `computed` tipados del componente. No se usa un «:» oculto con `visually-hidden`, porque Chrome leía «Anterior : …» con un espacio de más, así que el componente no usa ese mixin. El nombre sigue conteniendo el texto visible (WCAG 2.5.3).
  - El siguiente alinea su texto a la derecha desde 1024 px y a la izquierda en móvil.
- **Contacto:** `<app-project-contact [texts]="texts.contact">` con `--project-contact-padding: 44px 56px`, `--project-contact-title-size: 2rem` y `--project-contact-gap: 10px`. En móvil, los valores actuales.
- **Acceso desde el listado:**
  - En la tarjeta, el nombre queda como `<h2|h3 class="name"><a [routerLink]="path">nombre</a></h2|h3>`. El enlace hereda el color, va sin subrayado y se subraya al pasar el puntero. El resto de la tarjeta no es enlace.
  - En el destacado, lo mismo para el nombre, y tras la descripción o la ficha va `<a class="button" [routerLink]="path">{{ PROJECT_PAGE_LINK_LABEL }}</a>`, a todo el ancho por debajo de 1024 px.
- **Común:** foco con el anillo global, pulsación de al menos 24 × 24 px, un solo `h1` y una línea en blanco entre bloques hermanos.

## Decisiones

- **404 con `canMatch` en la ruta y estado fijado en «no encontrada».** Si el identificador no es de un proyecto con página, la ruta no casa, el router cae en `**` y muestra `NotFoundComponent`, que fija `status: 404` en `RESPONSE_INIT`. El token se importa de `@angular/core` (no existe en `@angular/ssr`) y es un `InjectionToken<ResponseInit | null>`, así que se inyecta con `{ optional: true }` y solo se escribe si no es `null`, es decir, en el servidor. Hace falta porque en el servidor la URL casa con la ruta `projects/:slug` de `serverRoutes`, que no lleva estado, y sin eso saldría un 200.
  - Se descarta una redirección a una dirección de 404, porque cambiaría la URL y daría un 3xx.
  - Se descarta pintar la página de 404 dentro del detalle, porque duplicaría la plantilla de «no encontrada» y complicaría el componente con un caso `null`.
  - Se descarta `PrerenderFallback.None`, porque devolvería el texto plano del Worker y no la página del sitio.
- **`getProjectPages` y `getProjectPath` en `core/`:** los usan el listado, las tarjetas, la ruta, el prerender y el detalle. El orden «destacado primero» se calcula aquí, frente a reutilizar `getProjectsPage`, que depende del filtro y de los textos.
- **El contacto pasa a `core/` con variables CSS para las diferencias de escritorio,** frente a un input de variante: es el mismo patrón que el destacado y no añade lógica.
- **Mixin de botones en `_buttons.scss`,** porque es el tercer uso: la regla del proyecto extrae los estilos al tercero. «En obra» pasa a usarlo sin cambiar a la vista. El botón de acento del contacto no entra, porque es otra variante y solo lo usan los bloques de contacto.
- **El patrón de enlace externo se repite en el detalle** (`target`, `rel` y el aviso oculto), frente a generalizar `SocialLinksComponent`, que está atado a la lista de redes. Es el segundo uso y no hay lógica que compartir.
- **Ficha y anterior/siguiente en componentes propios,** para que la página no pase de 4 kB de CSS. Las etiquetas de contorno se repiten del destacado: son dos usos.
- **`paramMap` con suscripción para el título,** frente a `withComponentInputBinding`, que exige tocar `app.config.ts`.

## Riesgos

- **Presupuesto de 4 kB por componente.** Se estima así:
  - detalle, unos 2,8 kB;
  - ficha, unos 0,7 kB;
  - anterior y siguiente, unos 0,8 kB;
  - destacado, de 1981 B a unos 2,5 kB;
  - tarjeta, unos 0,9 kB;
  - contacto, igual.
- **Enlace activo en un 404:** en una dirección `/projects/xyz` desconocida, «Proyectos» sigue marcado como activo en el encabezado, porque la URL cuelga de `/projects`. Se acepta.
- **Mayúsculas en la dirección:** el router no normaliza mayúsculas, así que `/projects/Proyecto-1` da 404 como pide la spec. Hay que comprobarlo también en el Worker, donde Cloudflare podría servir el asset prerenderizado si el sistema de archivos no distingue mayúsculas.

## Tests con Vitest y TestBed

Los tests no fijan los datos reales. Sacan lo esperado de `PROJECTS`, `PROJECT_DETAIL` y `PROJECT_PAGE_LINK_LABEL`; los datos inventados sí pueden ser fijos.

- **Utils:**
  - `isExternalUrl`: admite vacía y http(s), y rechaza las internas.
  - `getProjectPath`: recorta el identificador y da `null` si falta, si solo tiene espacios o si no es válido.
  - `getProjectPages`: el destacado primero y solo los que tienen página.
  - `isProjectSlug`: admite el identificador de un proyecto con página y rechaza uno desconocido, uno con mayúsculas y el de un proyecto sin identificador válido.
  - `getProjectDetail`:
    - `null` si el identificador no existe o lleva mayúsculas;
    - el subtítulo, con el resumen, con la descripción como respaldo y `null` si faltan los dos;
    - la ficha sin valores vacíos ni con solo espacios;
    - los enlaces en su orden y solo con dirección;
    - anterior y siguiente sin dar la vuelta, y ninguno con un solo proyecto.
- **Datos:** las direcciones válidas con `isExternalUrl`, los nombres únicos y los textos de `PROJECT_DETAIL` no vacíos.
- **Tarjeta y destacado:**
  - con identificador, el nombre es un `a` con `href` a `/projects/<id>`, y es el único enlace de la tarjeta;
  - el destacado además tiene el botón con `PROJECT_PAGE_LINK_LABEL`;
  - sin identificador, no hay enlaces.
- **Contacto:** sin `prompt` no hay indicador; las tres variables tienen sus valores por defecto desde 1024 px.
- **Detalle**, montado con `provideRouter` en `/projects/<id>` con `RouterTestingHarness`:
  - la miga, con su `nav` con nombre, el enlace a `/projects`, la barra y la flecha en `aria-hidden` y el nombre con `aria-current="page"`;
  - un solo `h1` con el nombre;
  - las etiquetas y el subtítulo;
  - los botones con `target="_blank"`, `rel="noopener noreferrer"` y el aviso oculto, y ninguno sin dirección;
  - la ficha y anterior/siguiente con sus nombres accesibles;
  - el contacto sin indicador;
  - el título y la meta al entrar, al navegar a otro proyecto y tras salir;
  - los estilos del plan con `document.styleSheets`.
- **Ruta:** una dirección desconocida y otra con mayúsculas llevan a `NotFoundComponent`; `getPrerenderParams` devuelve solo los identificadores válidos.
- **«No encontrada»:** con un `RESPONSE_INIT` falso, el estado queda en 404; sin él no falla.

**En el navegador**, en `pnpm start` y `pnpm preview`, en los dos temas:

- Figma ±2 px a 1440 y 390.
- Barrido de 320 a 1439 px y zoom al 200 % sobre 640 px.
- Lighthouse a11y sin violaciones.
- `curl -I` de una dirección desconocida y de otra con mayúsculas en `pnpm preview`: 404 con la página del sitio.
- La redirección 307 con la barra final en una dirección válida.
- La portada y «/projects» se ven igual salvo los enlaces nuevos.
- `pnpm build` prerenderiza una página por proyecto con página, sin avisos de presupuesto.

## Estimación de tareas

Diez, sin dividir la spec:

1. Datos nuevos, `isExternalUrl`, `getProjectPath` y el texto del botón.
2. Utils y textos del detalle.
3. El contacto a `core/` con el indicador opcional y las variables.
4. La ruta con `canMatch`, el prerender, el 404 con `RESPONSE_INIT` y el esqueleto del detalle con título y meta.
5. La cabecera con la miga, las etiquetas, el nombre y el subtítulo, y la captura.
6. Los botones de enlace con el mixin de botones y «En obra» pasado al mixin.
7. La ficha.
8. Anterior y siguiente, y el contacto en el detalle.
9. El acceso desde el listado: el nombre enlazado y «Ver el proyecto».
10. Verificación final.

La revisión en el navegador sería la undécima. Si no se quiere pasar de 10, puede ir dentro de la verificación final.
