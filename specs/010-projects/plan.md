# Plan 010 — Página de proyectos

Status: implemented

## Archivos y responsabilidades

Nuevos:

- `src/app/core/types/project-category.types.ts`: `ProjectCategoryId`.
- `src/app/core/interfaces/project.interface.ts`: `Project` (traído de la portada, con los campos nuevos), `ProjectCategory` y `ProjectFact`.
- `src/app/core/constants/projects.constants.ts` y su `.spec.ts`: `PROJECTS` (traído de la portada) y `PROJECT_CATEGORIES`. Los campos nuevos empiezan con marcadores: identificadores `proyecto-1`, `proyecto-2` y `proyecto-3`; categorías Web y Móvil en el primero, Web en el segundo y Open source en el tercero; y en el destacado, rol «[ROL]», stack «[STACK]» y año «[AÑO]». El `.spec.ts` recoge los tests de datos que hoy están en la portada y suma los nuevos.
- `src/app/core/constants/cv.constants.ts`: `CV_URL`, la única dirección del CV, que leen «Sobre mí» y el pie.
- `src/app/core/utils/project-data.utils.ts` y su `.spec.ts`: `isValidSlug` y `hasValidCategories`, las reglas de los datos.
- `src/app/core/interfaces/filter-option.interface.ts`: `FilterOption<T>`.
- `src/app/core/components/filter-pills/` (`.ts`, `.html`, `.scss`, `.spec.ts`): `FilterPillsComponent`, que sustituye al de los filtros del blog con el mismo HTML y el mismo SCSS, y suma el nombre del grupo como input.
- `src/app/core/components/project-card/` (los cuatro archivos): se mueve desde la portada y suma el nivel del encabezado.
- `src/app/core/components/featured-project/` (los cuatro archivos): se mueve desde la portada y suma el nivel del encabezado, la ficha y dos variables CSS para el reparto y el alto de la captura.
- `src/app/features/projects/types/projects-filter.types.ts`: `ProjectsFilter`.
- `src/app/features/projects/interfaces/projects-page.interface.ts`: `ProjectsPageTexts` y `ProjectsPageView`.
- `src/app/features/projects/constants/projects-page.constants.ts` y su `.spec.ts`: `PROJECTS_PAGE`, con los textos de Figma, y `SITE_TITLE`.
- `src/app/features/projects/utils/projects-page.utils.ts` y su `.spec.ts`: `getProjectsPage` y `formatProjectCount`.
- `src/app/features/projects/projects-page.component.*`: `ProjectsPageComponent`, la ruta. Lleva la cabecera, los filtros, el recuento y el listado, y fija el título y la descripción.
- `src/app/features/projects/components/in-progress/*`: `InProgressComponent`, el bloque «En obra».
- `src/app/features/projects/components/project-contact/*`: `ProjectContactComponent`, el bloque de contacto de la página.

Modificados:

- `app.routes.ts`: ruta `projects` con `loadComponent`, antes de `**`.
- `app.routes.server.ts`: `projects` en modo `Prerender`.
- `features/home/interfaces/project.interface.ts`: solo conserva `ProjectsSection`, que importa `Project` de `core/`.
- `features/home/constants/projects.constants.ts`: solo conserva `ALL_PROJECTS_URL`, que pasa a valer `'/projects'`. Su `.spec.ts` solo conserva el test de esa dirección.
- `features/home/utils/projects.utils.ts` y su `.spec.ts`: cambian las rutas de los imports.
- `features/home/components/projects/projects.component.ts`, `.html` y `.spec.ts`: cambian los imports y suman `RouterLink`. Los dos «Ver todos» pasan de `[href]` a `[routerLink]` y conservan su `@if` para el caso sin dirección. Los tests montan el componente con `provideRouter([])`, comprueban que el `href` generado es `ALL_PROJECTS_URL` y siguen cubriendo el caso sin enlace.
- `features/home/components/blog/blog.component.ts`, `.html` y `.spec.ts`: usan `app-filter-pills` con `label="Filtrar entradas por categoría"`. Los tests buscan `app-filter-pills button`.
- `features/home/constants/about.constants.ts`: `cvUrl: CV_URL`. Sus tests no cambian.
- `features/home/components/contact/contact.component.html`, `.scss` y `.spec.ts`: la sección `#contacto` gana `tabindex="-1"` y, en el `.scss`, va sin contorno al recibir el foco, igual que el `<main>`. Hace falta porque `AppComponent` llama a `focus()` sobre el elemento del fragmento, y sin `tabindex` el foco se queda en `body` al llegar desde «Hablemos» o desde «Contacto» del pie. El test comprueba el `tabindex="-1"`, que la sección recibe el foco con `focus()` y la regla sin contorno, leída con `document.styleSheets`.
- `layout/header/header.component.ts`, `.html`, `.scss` y `.spec.ts`: el enlace activo.
- `layout/footer/interfaces/footer.interface.ts`, `constants/footer.constants.ts` y su `.spec.ts`, y `footer.component.ts`, `.html`, `.scss` y `.spec.ts`: la columna «MÁS».

Eliminados: `features/home/components/post-filters/*`, `features/home/components/project-card/*` y `features/home/components/featured-project/*`, que pasan a `core/`.

No se tocan `app.config.ts`, `src/index.html`, `_themes.scss`, `_layout.scss`, `server.ts` ni `NAV_LINKS`.

## API pública

- `ProjectCategoryId = 'web' | 'mobile' | 'open-source'`.
- `ProjectCategory`: `{ readonly id: ProjectCategoryId; readonly label: string }`.
- `PROJECT_CATEGORIES: readonly ProjectCategory[]`: Web, Móvil y Open source, en ese orden.
- `Project`: lo de hoy más `slug?`, `categories?: readonly ProjectCategoryId[]`, `role?`, `stack?` y `year?`, todos `string` salvo las categorías. El año va como texto para admitir «[AÑO]».
- `ProjectFact`: `{ readonly label: string; readonly value: string }`.
- `isValidSlug(slug: string): boolean`: vale `/^[a-z0-9]+(?:-[a-z0-9]+)*$/` sobre el texto recortado. Un identificador vacío o con solo espacios cuenta como ausente y no se valida.
- `hasValidCategories(project: Project, categories: readonly ProjectCategory[]): boolean`: todas las categorías están en la lista y ninguna se repite.
- `CV_URL: string`: vacío, como hoy.
- `FilterOption<T extends string>`: `{ readonly id: T; readonly label: string; readonly pressed: boolean }`. `BlogFilterOption` sigue igual, porque ya tiene esa forma.
- `FilterPillsComponent<T extends string>` (`app-filter-pills`): `label: input.required<string>()`, `options: input.required<readonly FilterOption<T>[]>()` y `filterChange: output<T>()`.
- `ProjectCardComponent`: suma `headingLevel: input<2 | 3>(3)`.
- `FeaturedProjectComponent`: suma `headingLevel: input<2 | 3>(3)` y `facts: input<readonly ProjectFact[]>([])`. Las variables CSS `--featured-project-columns` (por defecto `527fr 607fr`) y `--featured-project-screenshot-height` (por defecto 436 px) solo actúan desde 1024 px.
- `ProjectsFilter = ProjectCategoryId | 'all'`.
- `ProjectsPageTexts`: `eyebrow`, `title`, `intro`, `allFilterLabel` («Todos»), `countSingular` («proyecto»), `countPlural` («proyectos»), `factLabels` (`{ role, stack, year }`), `inProgress` (`{ eyebrow, text, linkLabel, url }`, con `url: ''`) y `contact` (`{ prompt, title, text, linkLabel }`).
- `PROJECTS_PAGE: ProjectsPageTexts` y `SITE_TITLE = 'BricksToDev'`.
- `ProjectsPageView`: `{ filters: readonly FilterOption<ProjectsFilter>[]; featured: Project | null; facts: readonly ProjectFact[]; others: readonly Project[]; count: string }`.
- `getProjectsPage(projects, categories, texts, filter): ProjectsPageView | null`: devuelve `null` si no hay proyectos.
- `formatProjectCount(count: number, singular: string, plural: string): string`: «1 proyecto» o «N proyectos».
- `Footer`: suma `moreTitle` («MÁS»), `contactLabel`, `contactFragment` («contacto»), `rssLabel`, `rssUrl` (vacío) y `cvLabel`.

## Estado y derivados

- `ProjectsPageComponent`:
  - `filter: WritableSignal<ProjectsFilter> = signal('all')`;
  - `view: Signal<ProjectsPageView | null> = computed(() => getProjectsPage(PROJECTS, PROJECT_CATEGORIES, PROJECTS_PAGE, this.filter()))`;
  - los textos van en `protected readonly PROJECTS_PAGE`.

  Es el mismo patrón que el blog.

- `getProjectsPage`, sin tocar la entrada:
  - El destacado es el primero marcado de toda la lista, y solo sale si pasa el filtro.
  - Se le quitan los puntos (`points: []`).
  - `facts` lleva Rol, Stack y Año recortados, sin los vacíos.
  - `others` son los demás proyectos que pasan el filtro, en su orden.
  - `count` aplica `formatProjectCount` al destacado visible más `others`.
  - Un proyecto pasa el filtro con `'all'` o si sus categorías incluyen la del filtro, así que sin categoría solo pasa con «Todos».
- Filtros visibles en `getProjectsPage`:
  - Salen las categorías con al menos un proyecto, en el orden de la lista, precedidas de «Todos».
  - La lista se queda vacía si todas esas categorías incluyen todos los proyectos. Eso cubre que ninguno tenga categoría, que todos compartan una sola y que haya un solo proyecto.
  - `pressed` se calcula con el filtro activo.
- Pie: `moreLinks` se calcula en el `.ts` como `webLinks`. Son `contactFragment`, `rssUrl` y `CV_URL` recortados, cada uno con su etiqueta, y cada enlace sale solo si su dirección no está vacía.
- «En obra»: `InProgressComponent` expone en su `.ts` el texto y la dirección ya recortados como valores `readonly`, igual que `moreLinks` en el pie, y la plantilla solo los lee con `@if`, sin llamar a `.trim()`.
- Encabezado: no gana estado. `routerLinkActive` hace el trabajo.

## Efectos secundarios del navegador

- **Título y descripción.** `ProjectsPageComponent` inyecta `Title` y `Meta`:
  - en el constructor llama a ``setTitle(`Proyectos · ${SITE_TITLE}`)``, con el título construido a partir de la constante y no escrito literal, y a `updateTag({ name: 'description', content: PROJECTS_PAGE.intro })`;
  - con `DestroyRef.onDestroy` llama a `setTitle(SITE_TITLE)` y a `removeTag("name='description'")`.

  Los dos servicios funcionan en el prerender, que escribe el título y la meta en el HTML. En el servidor, la destrucción llega después de serializar. No se usa `getTitle()` para restaurar, porque al entrar directamente en `/projects` el título inicial ya sería el de la página.

- **Filtros.** No tienen efectos. El `scrollIntoView` al recibir el foco viaja con el componente de filtros, que solo lo llama tras una interacción, igual que hoy.
- **Prerender y sin JavaScript.** Con `filter = 'all'` sale todo visible y «Todos» pulsado. Hasta hidratar, los filtros no responden, como en el blog. La página no carga nada de terceros.
- **Página actual.** `routerLinkActive` y `ariaCurrentWhenActive` se resuelven también en el prerender, así que el HTML de `/projects` ya sale marcado.

## Plantilla y accesibilidad

- **Página:**
  - `<section aria-labelledby="projects-page-title">` con la cabecera: `<p class="eyebrow">`, con el mixin `eyebrow`; `<h1 id="projects-page-title">`, a 64/40 px con interlineado 1,04 y -0,04 em; y `<p class="intro">`, a 20/17 px, con interlineado 1,55 y `max-width: 760px`.
  - Rellenos de la cabecera: 80/48 px en vertical con hueco de 20 px desde 1024 px; 40/32 px con hueco de 16 px por debajo. En horizontal, `--page-gutter`.
- **Filtros y recuento:**
  - `@if (view.filters.length)` envuelve `<app-filter-pills label="Filtrar proyectos por categoría">`.
  - El recuento va siempre en `<p class="count" role="status">{{ view.count }}</p>`, en mono 14 px, interlineado 1,8 y `--color-text-muted`.
  - El `role="status"` está presente desde la carga, así que el valor inicial no se anuncia y cada cambio de texto sí.
  - Si se pulsa el filtro activo, el `computed` da el mismo valor, el DOM no cambia y no se anuncia nada.
  - Fila: desde 1024 px, `justify-content: space-between`, `align-items: center` (el recuento queda centrado en vertical con los filtros) y `padding-top: 12px`; por debajo, en columna con 12 px de hueco y sin relleno superior, así que los filtros quedan a los 16 px de hueco de la cabecera.
  - El foco no se mueve: los botones solo llaman a `filter.set`.
- **Listado:**
  - `@if (view.featured)` muestra `<app-featured-project [headingLevel]="2" [facts]="view.facts">` solo con `--featured-project-screenshot-height: 100%`; el reparto es el de por defecto, `527fr 607fr`, igual que en la portada y en Figma. La celda de la rejilla se estira, así que la captura iguala el alto del contenido.
  - Después, `<ul class="cards" role="list">` con `app-project-card [headingLevel]="2"` y `track project.name`, para que al filtrar no se vuelvan a crear las tarjetas que siguen visibles. Desde 1024 px, dos columnas con 24 px de hueco; por debajo, una con 20 px. Debajo, 96/56 px.
  - Ficha en `FeaturedProjectComponent`: `@if (facts().length)` envuelve un `<dl class="facts">`, con cada `<div>` formado por `<dt>` (mono 12, interlineado 1,8, muted) y `<dd>` (SemiBold 15, interlineado 1,2, primario). Va en fila con 32 px de hueco desde 1024 px y con salto de línea y 20 px por debajo.
  - Los nombres usan `@if (headingLevel() === 2) { <h2> } @else { <h3> }` con la misma clase de estilo.
- **En obra** (`InProgressComponent`):
  - `@if` sobre el texto recortado del `.ts` envuelve `<div class="in-progress">`, con fondo de página, borde discontinuo de 1 px `--color-border-strong` y radio 16.
  - Desde 1024 px va en fila con `space-between` y relleno de 28 × 32; por debajo, en columna con 10 px de hueco y relleno de 22 × 20. Entre la etiqueta y el texto hay 6 px desde 1024 px y 10 px por debajo.
  - Dentro, `<p class="eyebrow">` y `<p class="text">` (ExtraBold 22/18 px, interlineado 1,25). No es un encabezado.
  - `@if (url)` muestra `<a class="button secondary" [href]>` con «Seguir la bitácora →» y la flecha en `aria-hidden`, en la misma pestaña y a todo el ancho por debajo de 1024 px.
  - El borde es decorativo, a unos 2,9:1 en claro.
- **Contacto** (`ProjectContactComponent`):
  - `<section aria-labelledby="project-contact-title">` con un `<div class="block">`, con fondo inverso y radio 20/18. Desde 1024 px va en fila con `space-between` y relleno de 48 × 56; por debajo, en columna con 14 px de hueco y relleno de 28 × 22. Entre el indicador, el título y el texto hay 12 px desde 1024 px y 14 px por debajo.
  - Dentro:
    - `<p class="prompt" aria-hidden="true">`, en todos los anchos;
    - `<h2 id="project-contact-title">`, a 36/28 px;
    - `<p>`, a 17/15 px;
    - `<a class="talk" routerLink="/" fragment="contacto">Hablemos</a>`, con fondo de acción de acento.
  - Al no estar en el menú, el enlace no necesita la lógica de `onNavigate`. El foco al navegar lo pone `AppComponent` en el `<main>`.
- **Encabezado:**
  - Los dos `@for` de enlaces suman `routerLinkActive="active"`, `ariaCurrentWhenActive="page"` y `[routerLinkActiveOptions]="{ exact: false }"`, así que `/projects/:slug` también marca «Proyectos».
  - En `.scss`, una sola regla mínima que sirve a la barra y al menú: `a.active { color: var(--color-text-accent); font-weight: 600 }`, sin estados propios de hover ni de foco.
- **Pie:**
  - Nuevo `<nav aria-labelledby="footer-more-title">` entre «WEB» y «REDES», con `@if (moreLinks.length)` y su título.
  - Contacto: `<a routerLink="/" [fragment]="contactFragment">`.
  - RSS: `<a [href]>`.
  - CV: `<a [href] download>`.
  - El `@if` exterior de `.columns` también cuenta `moreLinks`. Las columnas ya tienen `flex: 1 1 0` en móvil, así que tres quedan a partes iguales.
  - El pie no marca la página actual.
- **Común:**
  - Los textos vienen de los datos.
  - Contraste: el activo de los filtros, con fondo y texto de acción primaria, da unos 17:1 en los dos temas. Muted, acento y primario sobre superficie y página pasan 4,5:1, con los valores de la 009.
  - Foco con el anillo global y área de pulsación de al menos 24 × 24 px en botones y enlaces.
  - Una línea en blanco entre bloques hermanos, según `CLAUDE.md`.

## Decisiones

- **`Project`, `PROJECTS` y `PROJECT_CATEGORIES` pasan a `core/`,** porque los usan la portada y la página, frente a importarlos desde `features/home`: la regla de estructura manda lo compartido a `core/`. `ProjectsSection` y `ALL_PROJECTS_URL` se quedan en la portada, porque solo los usa ella.
- **`ProjectCard` y `FeaturedProject` pasan a `core/` con `headingLevel`**, y el destacado suma la ficha y dos variables CSS. La alternativa descartada era un destacado propio de la página, que duplicaría unas 90 líneas de SCSS (etiquetas, nombre y rellenos) iguales salvo el alto de la captura. Los puntos se quitan en el util y la portada sigue igual porque no pasa ficha.
- **Un componente de filtros común en `core/`**, el de hoy con el nombre del grupo como input y genérico en el id, frente a otro para proyectos: así los filtros se ven y se comportan igual en todo el sitio, como pide la spec. Es un cambio de nombre y de sitio; el HTML y el SCSS no cambian.
- **Las etiquetas no se reutilizan aparte.** Siguen dentro del destacado, el único que las usa.
- **Contacto propio de la página,** frente a reutilizar el de la portada, porque cambian el botón (navegación frente a `mailto`), la disposición y el indicador decorativo.
- **`routerLinkActive` con `ariaCurrentWhenActive`,** frente a `isActive` en un `computed` por enlace: es la directiva del router, funciona en el prerender y cubre las subrutas con `exact: false`.
- **Título y meta con `Title`/`Meta` en el componente,** frente a la propiedad `title` de las rutas: el `TitleStrategy` no restaura nada al volver a una ruta sin título y la meta tampoco tiene equivalente en las rutas.
- **`CV_URL` en `core/`,** frente a que el pie importe `ABOUT` de la portada: `layout/` no depende de `features/`.
- **«Ver todos» con `routerLink`,** frente a mantener `[href]`: navega sin recargar, como el resto de enlaces internos, a cambio de un cambio pequeño en la plantilla y en sus tests.
- **Validación de los datos en los `.spec.ts` de las constantes,** con los utils de reglas, frente a validar al ejecutar: la spec pide que falle un test.

## Riesgos

- **Anuncio del recuento.** Si dos filtros dan el mismo número, el texto no cambia y el lector de pantalla no lo vuelve a anunciar. Se acepta: el botón ya anuncia su estado pulsado.
- **Presupuesto de 4 kB de CSS por componente.** Se estima así:
  - la página, unos 2,5 kB. Si se acerca al límite, la cabecera se saca a un componente.
  - el destacado, de 1488 B comprimidos a unos 1,9 kB: suma la ficha (unos 300 B), las dos variables y el selector del `h2`.
  - el encabezado, de 3188 B a unos 3,25 kB, cerca del límite. La tarea del encabezado mide su CSS compilado y comprimido. Si pasa de 4 kB, se recorta uniendo las reglas que hoy se repiten entre la barra y el menú y quitando las declaraciones que ya da el reset.
  - el pie crece unos 100 B.
- **Mover tres componentes a `core/`** obliga a cambiar imports y a mover sus tests. El diff es grande, pero solo mecánico.

## Tests con Vitest y TestBed

Los tests no fijan los datos reales. Sacan lo esperado de `PROJECTS`, `PROJECT_CATEGORIES`, `PROJECTS_PAGE`, `FOOTER` y `NAV_LINKS`, y los estilos se leen con `document.styleSheets` como en la 009.

- **Datos:**
  - lo de hoy de `PROJECTS`, más:
    - categorías válidas y sin repetir con `hasValidCategories`;
    - identificadores no vacíos válidos con `isValidSlug` y únicos;
  - `PROJECTS_PAGE` con textos no vacíos y `inProgress.url` vacía o válida con `isValidUrl`;
  - `FOOTER` con `moreTitle` en mayúsculas y `rssUrl` vacía o válida;
  - `ALL_PROJECTS_URL` válida.
- **Utils de reglas:** `isValidSlug` acepta `a`, `a-1` y `abc-def-9`, y rechaza mayúsculas, acentos, guiones al principio, al final o dobles, y espacios internos. `hasValidCategories` rechaza una repetida y una fuera de la lista.
- **`getProjectsPage`** con datos inventados:
  - `null` sin proyectos;
  - el orden de los filtros, sin las categorías vacías;
  - lista vacía con cero categorías, con una común a todos y con un solo proyecto;
  - `pressed`;
  - con cada filtro, sus proyectos en orden, y sin categoría solo con «Todos»;
  - el destacado, que es el primero marcado, desaparece si no pasa el filtro y va sin puntos;
  - `facts` sin los vacíos;
  - el recuento con el destacado incluido, en singular y en plural;
  - la entrada no cambia.
- **`FilterPillsComponent`:** los tests de hoy, más el nombre del grupo desde `label`. El blog sigue en verde con el selector nuevo.
- **`ProjectCard` y `FeaturedProject`:**
  - `h3` por defecto y `h2` con `headingLevel` 2;
  - ficha `dl` con sus pares, que no sale si `facts` está vacío;
  - las variables CSS, con su valor por defecto en el SCSS.
- **`ProjectsPageComponent`:**
  - cabecera con un `h1` y la entradilla;
  - filtros con su nombre y «Todos» pulsado;
  - al pulsar un filtro, `aria-pressed` cambia, se ven solo sus proyectos, el `role="status"` tiene el nuevo recuento y `document.activeElement` sigue en el botón;
  - pulsar el activo no cambia el texto;
  - sin filtros en los casos límite, con `Object.assign`;
  - nombres en `h2`;
  - título y meta puestos al crear, y `SITE_TITLE` sin meta tras `fixture.destroy()`;
  - sin imágenes de terceros, scripts ni iframes.
- **`InProgressComponent`:** sin texto no hay bloque; sin dirección no hay botón; con dirección, el `href` es el de los datos y no lleva `target`.
- **`ProjectContactComponent`:** un `h2` que nombra la sección, el indicador con `aria-hidden` y «Hablemos» con `href` a `/#contacto`.
- **Encabezado:** con el router en `/projects` y en `/projects/x`, «Proyectos» lleva la clase `active` y `aria-current="page"` en la barra y en el menú, y los demás no. En `/`, ninguno.
- **Pie:**
  - «MÁS» entre «WEB» y «REDES», con nombre propio;
  - Contacto con `href` a `/#contacto`;
  - sin RSS ni CV con las direcciones vacías, y con ellas, el CV con `download`;
  - sin ningún enlace, no hay columna.
- **Rutas:** `/projects` carga `ProjectsPageComponent` y está en `serverRoutes` con `Prerender`.

**En el navegador**, en `pnpm start` y `pnpm preview`, en los dos temas:

- Figma ±2 px a 1440 y 390, con las excepciones de la spec: en móvil se ven el recuento, la ficha y el indicador; filtros como los del blog; «Ahora» en el encabezado.
- Barrido de 320 a 1439 px y zoom al 200 % sobre 640 px, sin desplazamiento horizontal ni cortes, salvo el carril de filtros.
- Lighthouse a11y sin violaciones en `/projects` y en la portada, en los dos temas.
- En el árbol de accesibilidad: el recuento anunciado al filtrar y «Proyectos» con `aria-current`.
- `pnpm build` genera `projects/index.html` prerenderizado con el título, la meta, todos los proyectos y «Proyectos» marcado, y sin avisos de presupuesto.
- Al ir de `/projects` a la portada, el título vuelve a «BricksToDev» y desaparece la meta.
- El CSS compilado y comprimido del encabezado, de la página y del destacado, medido por debajo de 4 kB cada uno.
